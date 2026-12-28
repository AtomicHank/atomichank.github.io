// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=385",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=389",
    /* 2 */ "https://www.goldenarrowresearch.com/wp-content/uploads/2020/05/U.S.-Army-Order-of-Battle-1919-1941.pdf#page=287",
    /* 3 */ "https://www.goldenarrowresearch.com/wp-content/uploads/2020/05/U.S.-Army-Order-of-Battle-1919-1941.pdf#page=288",
    /* 4 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=391",
    /* 5 */ "https://nmu.edu/beaumierheritagecenter/polar-bears",
    /* 6 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=387",
    /* 7 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 8 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 9 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=388",
    /* 10 */ "https://www.goldenarrowresearch.com/wp-content/uploads/2020/05/U.S.-Army-Order-of-Battle-1919-1941.pdf#page=365",
    /* 11 */ "https://www.goldenarrowresearch.com/wp-content/uploads/2020/05/U.S.-Army-Order-of-Battle-1919-1941.pdf#page=499",
    /* 12 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 13 */ "https://www.goldenarrowresearch.com/wp-content/uploads/2020/05/U.S.-Army-Order-of-Battle-1919-1941.pdf#page=366",
    /* 14 */ "https://www.goldenarrowresearch.com/wp-content/uploads/2020/05/U.S.-Army-Order-of-Battle-1919-1941.pdf#page=500",
    /* 15 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 16 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 17 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "337-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "337-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "337-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-337-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "328-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "328-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-328-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-330-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "310-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "328-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-310-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "310-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "310-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "310-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "310-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "310-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "310-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "310-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "310-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "310-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "310-san-amb-337": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "310-san-amb-340": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "310-hosp-fh-337": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "310-hosp-fh-340": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 85,
    name: "85th Division",
    subtitle: "Custer Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "169th Infantry Brigade", ["337-inf", "338-inf", "329-mg"]],
        ["brigade-2", "170th Infantry Brigade", ["339-inf", "340-inf", "330-mg"]],
        ["artillery", "160th Field Artillery Brigade", ["328-fa", "329-fa", "330-fa", "310-mortar"]],
        ["troop-title", "Division troops", ["328-mg", "310-eng", "310-sig"]],
        ["trains", "Division trains", ["310-mp", "310-ammo", "310-supply", "310-eng-train", "310-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "169th Brigade", "170th Brigade", "160th Artillery", "Division troops", "Trains"],
    notes: [
        "The 85th supplied replacements in France. Four organizations went to North Russia, and detached engineers, signal troops and artillery served corps and divisions on the Western Front.",
        "The Polar Bear Expedition included the entire 339th Infantry and only the 1st Battalion of the 310th Engineers. The diagrams follow the U.S. tables and do not depict the changes in equipment for Russian service.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Army War College · Operations and detachments"],
        [source[2], "Steven E. Clay · Division headquarters in the Organized Reserve"],
        [source[3], "U.S. Army Order of Battle · 1922 and 1939 stations"],
        [source[4], "Army War College · Artillery and corps detachments"],
        [source[5], "Northern Michigan University · The Polar Bears"],
        [source[6], "Army War College · Formation and movements"],
        [source[7], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/d85-division.svg",
    markers: {
      "hq": "../US%20Divisions/1918/85ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/85ID/units/brigade-1.png",
      "337-inf": "../US%20Divisions/1918/85ID/units/337-inf.png",
      "1-337-inf": "../US%20Divisions/1918/85ID/units/1-337.png",
      "2-337-inf": "../US%20Divisions/1918/85ID/units/2-337.png",
      "3-337-inf": "../US%20Divisions/1918/85ID/units/3-337.png",
      "338-inf": "../US%20Divisions/1918/85ID/units/338-inf.png",
      "1-338-inf": "../US%20Divisions/1918/85ID/units/1-338.png",
      "2-338-inf": "../US%20Divisions/1918/85ID/units/2-338.png",
      "3-338-inf": "../US%20Divisions/1918/85ID/units/3-338.png",
      "329-mg": "../US%20Divisions/1918/85ID/units/329-mg.png",
      "brigade-2": "../US%20Divisions/1918/85ID/units/brigade-2.png",
      "339-inf": "../US%20Divisions/1918/85ID/units/339-inf.png",
      "1-339-inf": "../US%20Divisions/1918/85ID/units/1-339.png",
      "2-339-inf": "../US%20Divisions/1918/85ID/units/2-339.png",
      "3-339-inf": "../US%20Divisions/1918/85ID/units/3-339.png",
      "340-inf": "../US%20Divisions/1918/85ID/units/340-inf.png",
      "1-340-inf": "../US%20Divisions/1918/85ID/units/1-340.png",
      "2-340-inf": "../US%20Divisions/1918/85ID/units/2-340.png",
      "3-340-inf": "../US%20Divisions/1918/85ID/units/3-340.png",
      "330-mg": "../US%20Divisions/1918/85ID/units/330-mg.png",
      "artillery": "../US%20Divisions/1918/85ID/units/artillery.png",
      "328-fa": "../US%20Divisions/1918/85ID/units/328-fa.png",
      "1-328-fa": "../US%20Divisions/1918/85ID/units/1-328-fa.png",
      "2-328-fa": "../US%20Divisions/1918/85ID/units/2-328-fa.png",
      "329-fa": "../US%20Divisions/1918/85ID/units/329-fa.png",
      "1-329-fa": "../US%20Divisions/1918/85ID/units/1-329-fa.png",
      "2-329-fa": "../US%20Divisions/1918/85ID/units/2-329-fa.png",
      "330-fa": "../US%20Divisions/1918/85ID/units/330-fa.png",
      "1-330-fa": "../US%20Divisions/1918/85ID/units/1-330-fa.png",
      "2-330-fa": "../US%20Divisions/1918/85ID/units/2-330-fa.png",
      "3-330-fa": "../US%20Divisions/1918/85ID/units/3-330-fa.png",
      "310-mortar": "../US%20Divisions/1918/85ID/units/310-mortar.png",
      "trains": "../US%20Divisions/1918/85ID/units/trains.png",
      "310-mp": "../US%20Divisions/1918/85ID/units/310-mp.png",
      "310-ammo": "../US%20Divisions/1918/85ID/units/310-ammo.png",
      "310-supply": "../US%20Divisions/1918/85ID/units/310-supply.png",
      "310-eng-train": "../US%20Divisions/1918/85ID/units/310-eng-train.png",
      "310-san": "../US%20Divisions/1918/85ID/units/310-san.png",
      "troop-title": "../US%20Divisions/1918/85ID/units/troop-title.png",
      "328-mg": "../US%20Divisions/1918/85ID/units/328-mg.png",
      "310-eng": "../US%20Divisions/1918/85ID/units/310-eng.png",
      "1-310-eng": "../US%20Divisions/1918/85ID/units/1-310-eng.png",
      "2-310-eng": "../US%20Divisions/1918/85ID/units/2-310-eng.png",
      "310-sig": "../US%20Divisions/1918/85ID/units/310-sig.png",
      "hq-troop": "../US%20Divisions/1918/85ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "85th Division",
        origin: "National Army",
        stages: [
          {symbol: "US.48.inf.div.85", year: "5 Aug 1917", title: "National Army", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "US.48.inf.div.85", year: "25 Aug 1917", title: "85th Division", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "@hq", year: "1918", title: "85th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "US.48.inf.div.85", year: "10 Sept 1921", title: "85th Division", sub: "Detroit, MI · Reserve HQ", ref: source[2]}
        ],
        body: [
          ["Camp Custer", "Maj. Gen. Joseph Dickman took command on 25 August 1917. Michigan and Wisconsin supplied the original draft area. Transfers took many men away. In June 1918, 4,000 men came from Camps Grant and Taylor to help fill the division."],
          ["4th Depot Division", "The Army designated the 85th a depot division on 28 July. At Cosne it classified incoming soldiers and sent out 3,948 replacements before its mission changed in October. As Second Army’s regional depot it issued arms and clothing to men returning from hospitals as well as incoming replacements."],
          ["Return to Michigan", "Division headquarters sailed from Brest in March 1919. The Army demobilized it at Camp Custer on 18 April and reconstituted the division in the Organized Reserve on 24 June 1921."],
          ["1918 order of battle", "The 85th Division sent the 339th Infantry to northern Russia in August 1918. The expedition also included the 1st Battalion of the 310th Engineers, Ambulance Company 337 and Field Hospital 337."]
        ],
        rows: [],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[4], "Army War College · Demobilization"],
          [source[2], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "Camp Custer · Michigan",
        stages: [
          {symbol: "US.48.hq.co.HQ", year: "1917", title: "Headquarters Troop", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "85th Division headquarters", ref: source[0]}
        ],
        body: [
          ["From the Loire to Toul", "The troop served division headquarters. The staff moved from Pouilly-sur-Loire to Cosne in October, then to the Toul area for Second Army replacement work. The staff itinerary gives no separate stop list for the troop."]
        ],
        caption: "",
        rows: [
          {
            id: "hq-troop-troop",
            label: "HQ Troop",
            station: "Division headquarters",
            group: "Wartime organization",
            info: description["hq-troop-troop"],
            stages: [
                {symbol: "US.48.hq.co.HQ", year: "1917", title: "Headquarters Troop", sub: "Camp Custer · Michigan", ref: source[6]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[9], "Army War College · Headquarters stations"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "169th Infantry Brigade",
        origin: "Camp Custer · Michigan",
        stages: [
          {symbol: "US.48.inf.bde.169", year: "1917", title: "169th Infantry Brigade", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "@brigade-1", year: "1918", title: "169th Infantry Brigade", sub: "85th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.169", year: "Feb 1923", title: "169th Infantry Brigade", sub: "Grand Rapids, MI · Reserve HQ", ref: source[10]}
        ],
        body: [
          ["Changes at Toul", "When the replacement depot moved toward Toul on 30 October, the 337th Infantry and 329th Machine Gun Battalion remained detached. The brigade staff and its regiments appear together in the January movement to Le Mans."],
          ["1918 organization", "337th Infantry, 338th Infantry and the 329th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[10], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "337-inf": {
        name: "337th Infantry",
        origin: "Camp Custer · Michigan",
        stages: [
          {symbol: "US.48.inf.reg.337", year: "1917", title: "337th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "@337-inf", year: "1918", title: "337th Infantry", sub: "169th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.337", year: "25 Nov 1921", title: "337th Infantry", sub: "Grand Rapids, MI · Reserve HQ", ref: source[11]}
        ],
        body: [
          ["Separate duty", "The regiment stayed behind when most of the depot moved to Second Army on 30 October. In January it moved to the Le Mans embarkation area. Some of its troops sailed with division headquarters on 23 March 1919."],
          ["Organized Reserve", "The Army reconstituted the 337th on 24 June 1921. Its new headquarters opened in Grand Rapids, MI. The initial battalion headquarters locations, in order, were Grand Rapids for both the 1st and 2nd, and Sault Ste. Marie for the 3rd."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "337-inf-hq",
            label: "HQ Company",
            station: "337th Infantry",
            group: "Regimental companies",
            info: description["337-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.337", year: "1917", title: "337th Infantry", sub: "Camp Custer · Michigan", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "337-inf-mg",
            label: "Machine Gun Company",
            station: "337th Infantry",
            group: "Regimental companies",
            info: description["337-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.337", year: "1917", title: "337th Infantry", sub: "Camp Custer · Michigan", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "337-inf-supply",
            label: "Supply Company",
            station: "337th Infantry",
            group: "Regimental companies",
            info: description["337-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.337", year: "1917", title: "337th Infantry", sub: "Camp Custer · Michigan", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "1-337-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.337", year: "1917", title: "337th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@1-337-inf", year: "1918", title: "1st Battalion", sub: "337th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-337-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.337", year: "1917", title: "337th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@1-337-inf", year: "1918", title: "1st Battalion", sub: "337th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-337-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.337", year: "1917", title: "337th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@1-337-inf", year: "1918", title: "1st Battalion", sub: "337th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-337-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.337", year: "1917", title: "337th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@1-337-inf", year: "1918", title: "1st Battalion", sub: "337th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-337-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.337", year: "1917", title: "337th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@2-337-inf", year: "1918", title: "2nd Battalion", sub: "337th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-337-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.337", year: "1917", title: "337th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@2-337-inf", year: "1918", title: "2nd Battalion", sub: "337th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-337-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.337", year: "1917", title: "337th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@2-337-inf", year: "1918", title: "2nd Battalion", sub: "337th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-337-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.337", year: "1917", title: "337th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@2-337-inf", year: "1918", title: "2nd Battalion", sub: "337th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-337-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.337", year: "1917", title: "337th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@3-337-inf", year: "1918", title: "3rd Battalion", sub: "337th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-337-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.337", year: "1917", title: "337th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@3-337-inf", year: "1918", title: "3rd Battalion", sub: "337th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-337-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.337", year: "1917", title: "337th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@3-337-inf", year: "1918", title: "3rd Battalion", sub: "337th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-337-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.337", year: "1917", title: "337th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@3-337-inf", year: "1918", title: "3rd Battalion", sub: "337th Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["338-inf", "329-mg"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[4], "Army War College · March embarkation"],
          [source[11], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "338-inf": {
        name: "338th Infantry",
        origin: "Camp Custer · Michigan",
        stages: [
          {symbol: "US.48.inf.reg.338", year: "1917", title: "338th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "@338-inf", year: "1918", title: "338th Infantry", sub: "169th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.338", year: "5 Nov 1921", title: "338th Infantry", sub: "Kalamazoo, MI · Reserve HQ", ref: source[11]}
        ],
        body: [
          ["Second Army replacements", "The regiment served in the replacement system that moved from the Loire to the Toul area. Its surviving organization went to Le Mans in January 1919. The Army demobilized the 338th at Camp Custer on 14 April."],
          ["Organized Reserve", "The Army reconstituted the 338th on 24 June 1921. Its new headquarters opened in Kalamazoo, MI. The initial battalion headquarters locations, in order, were Kalamazoo, Lansing and Ann Arbor."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "338-inf-hq",
            label: "HQ Company",
            station: "338th Infantry",
            group: "Regimental companies",
            info: description["337-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.338", year: "1917", title: "338th Infantry", sub: "Camp Custer · Michigan", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "338-inf-mg",
            label: "Machine Gun Company",
            station: "338th Infantry",
            group: "Regimental companies",
            info: description["337-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.338", year: "1917", title: "338th Infantry", sub: "Camp Custer · Michigan", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "338-inf-supply",
            label: "Supply Company",
            station: "338th Infantry",
            group: "Regimental companies",
            info: description["337-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.338", year: "1917", title: "338th Infantry", sub: "Camp Custer · Michigan", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "1-338-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.338", year: "1917", title: "338th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@1-338-inf", year: "1918", title: "1st Battalion", sub: "338th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-338-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.338", year: "1917", title: "338th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@1-338-inf", year: "1918", title: "1st Battalion", sub: "338th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-338-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.338", year: "1917", title: "338th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@1-338-inf", year: "1918", title: "1st Battalion", sub: "338th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-338-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.338", year: "1917", title: "338th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@1-338-inf", year: "1918", title: "1st Battalion", sub: "338th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-338-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.338", year: "1917", title: "338th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@2-338-inf", year: "1918", title: "2nd Battalion", sub: "338th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-338-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.338", year: "1917", title: "338th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@2-338-inf", year: "1918", title: "2nd Battalion", sub: "338th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-338-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.338", year: "1917", title: "338th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@2-338-inf", year: "1918", title: "2nd Battalion", sub: "338th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-338-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.338", year: "1917", title: "338th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@2-338-inf", year: "1918", title: "2nd Battalion", sub: "338th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-338-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.338", year: "1917", title: "338th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@3-338-inf", year: "1918", title: "3rd Battalion", sub: "338th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-338-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.338", year: "1917", title: "338th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@3-338-inf", year: "1918", title: "3rd Battalion", sub: "338th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-338-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.338", year: "1917", title: "338th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@3-338-inf", year: "1918", title: "3rd Battalion", sub: "338th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-338-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.338", year: "1917", title: "338th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@3-338-inf", year: "1918", title: "3rd Battalion", sub: "338th Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["337-inf", "329-mg"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[11], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "329-mg": {
        name: "329th Machine Gun Battalion",
        origin: "Camp Custer · Michigan",
        stages: [
          {symbol: "US.48.mg.bn.329", year: "1917", title: "329th Machine Gun Battalion", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "@329-mg", year: "1918", title: "329th Machine Gun Battalion", sub: "169th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Detached in October", "The battalion sailed with the first infantry movement in July. On 30 October the Army held it apart from the move toward Toul, along with the 337th Infantry and a battalion of the 340th."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "329-mg-a",
            label: "Company A",
            station: "329th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["337-inf-mg"],
            stages: [
                {symbol: "@329-mg", year: "1918", title: "329th Machine Gun Battalion", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "329-mg-b",
            label: "Company B",
            station: "329th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["337-inf-mg"],
            stages: [
                {symbol: "@329-mg", year: "1918", title: "329th Machine Gun Battalion", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "329-mg-c",
            label: "Company C",
            station: "329th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["337-inf-mg"],
            stages: [
                {symbol: "@329-mg", year: "1918", title: "329th Machine Gun Battalion", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "329-mg-d",
            label: "Company D",
            station: "329th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["337-inf-mg"],
            stages: [
                {symbol: "@329-mg", year: "1918", title: "329th Machine Gun Battalion", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["337-inf", "338-inf"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "170th Infantry Brigade",
        origin: "Camp Custer · Michigan",
        stages: [
          {symbol: "US.48.inf.bde.170", year: "1917", title: "170th Infantry Brigade", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "@brigade-2", year: "1918", title: "170th Infantry Brigade", sub: "85th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.170", year: "21 Mar 1922", title: "170th Infantry Brigade", sub: "Detroit, MI · Reserve HQ", ref: source[13]}
        ],
        body: [
          ["Two theaters", "The 170th lost the 339th to the expedition in North Russia on 9 August. The 340th remained in France, although its 3rd Battalion served separately when the division moved on Toul."],
          ["1918 organization", "339th Infantry, 340th Infantry and the 330th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[13], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "339-inf": {
        name: "339th Infantry",
        origin: "Camp Custer · Michigan",
        stages: [
          {symbol: "US.48.inf.reg.339", year: "1917", title: "339th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "US.48.inf.reg.339", year: "9 Aug 1918", title: "339th Infantry", sub: "AEF North Russia", ref: source[1]},
          {symbol: "@339-inf", year: "1918", title: "339th Infantry", sub: "170th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.339", year: "14 Oct 1921", title: "339th Infantry", sub: "Detroit, MI · Reserve HQ", ref: source[14]}
        ],
        body: [
          ["Polar Bears", "The Army detached the regiment in England on 9 August. Alongside engineers and medical units it joined a British-led expedition in northern Russia. The men took Russian rifles and winter gear. They landed at Archangel in September and remained in action after the armistice in France."],
          ["Return through Boston", "The regiment reached Boston aboard President Grant on 12 July 1919. Camp Custer demobilized its men from 18 to 22 July."],
          ["Organized Reserve", "The Army reconstituted the 339th on 24 June 1921. Its new headquarters opened in Detroit, MI. The initial battalion headquarters locations, in order, were Detroit for all three battalions."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "339-inf-hq",
            label: "HQ Company",
            station: "339th Infantry",
            group: "Regimental companies",
            info: description["337-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.339", year: "9 Aug 1918", title: "339th Infantry", sub: "AEF North Russia", ref: source[1]}
              ],
            ref: source[12]
          },
          {
            id: "339-inf-mg",
            label: "Machine Gun Company",
            station: "339th Infantry",
            group: "Regimental companies",
            info: description["337-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.339", year: "9 Aug 1918", title: "339th Infantry", sub: "AEF North Russia", ref: source[1]}
              ],
            ref: source[12]
          },
          {
            id: "339-inf-supply",
            label: "Supply Company",
            station: "339th Infantry",
            group: "Regimental companies",
            info: description["337-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.339", year: "9 Aug 1918", title: "339th Infantry", sub: "AEF North Russia", ref: source[1]}
              ],
            ref: source[12]
          },
          {
            id: "1-339-a",
            label: "Company A",
            station: "Ust Padenga · Vaga River",
            group: "1st Battalion",
            info: description["1-337-a"],
            history: "Company A defended Ust Padenga during the attack of 19 January 1919 and withdrew toward Shenkursk.",
            stages: [
                {symbol: "US.48.inf.reg.339", year: "9 Aug 1918", title: "339th Infantry", sub: "AEF North Russia", ref: source[1]},
                {symbol: "@1-339-inf", year: "1918", title: "1st Battalion", sub: "339th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "1-339-b",
            label: "Company B",
            station: "Toulgas · Dvina River",
            group: "1st Battalion",
            info: description["1-337-a"],
            history: "Company B helped defend Toulgas. On 11 November 1918 its Lewis gunners checked an attack on the western approach.",
            stages: [
                {symbol: "US.48.inf.reg.339", year: "9 Aug 1918", title: "339th Infantry", sub: "AEF North Russia", ref: source[1]},
                {symbol: "@1-339-inf", year: "1918", title: "1st Battalion", sub: "339th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "1-339-c",
            label: "Company C",
            station: "Toulgas · Dvina River",
            group: "1st Battalion",
            info: description["1-337-a"],
            history: "Company C moved up the Dvina with Companies B and D and took part in the November defense of Toulgas.",
            stages: [
                {symbol: "US.48.inf.reg.339", year: "9 Aug 1918", title: "339th Infantry", sub: "AEF North Russia", ref: source[1]},
                {symbol: "@1-339-inf", year: "1918", title: "1st Battalion", sub: "339th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "1-339-d",
            label: "Company D",
            station: "Toulgas · Dvina River",
            group: "1st Battalion",
            info: description["1-337-a"],
            history: "The Dvina detachment included Company D. The Americans fortified Toulgas with trenches and blockhouses before the November attack.",
            stages: [
                {symbol: "US.48.inf.reg.339", year: "9 Aug 1918", title: "339th Infantry", sub: "AEF North Russia", ref: source[1]},
                {symbol: "@1-339-inf", year: "1918", title: "1st Battalion", sub: "339th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "2-339-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.339", year: "9 Aug 1918", title: "339th Infantry", sub: "AEF North Russia", ref: source[1]},
                {symbol: "@2-339-inf", year: "1918", title: "2nd Battalion", sub: "339th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-339-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.339", year: "9 Aug 1918", title: "339th Infantry", sub: "AEF North Russia", ref: source[1]},
                {symbol: "@2-339-inf", year: "1918", title: "2nd Battalion", sub: "339th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-339-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.339", year: "9 Aug 1918", title: "339th Infantry", sub: "AEF North Russia", ref: source[1]},
                {symbol: "@2-339-inf", year: "1918", title: "2nd Battalion", sub: "339th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-339-h",
            label: "Company H",
            station: "Bolshie Ozerki · Russia",
            group: "2nd Battalion",
            info: description["1-337-a"],
            history: "On 23 March 1919 Company H and British troops counterattacked at Bolshie Ozerki. The spring thaw made crossing the surrounding marshes difficult.",
            stages: [
                {symbol: "US.48.inf.reg.339", year: "9 Aug 1918", title: "339th Infantry", sub: "AEF North Russia", ref: source[1]},
                {symbol: "@2-339-inf", year: "1918", title: "2nd Battalion", sub: "339th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "3-339-i",
            label: "Company I",
            station: "Obozerskaya · Russia",
            group: "3rd Battalion",
            info: description["1-337-a"],
            history: "Men of Company I reached this junction on the Archangel railway on 6 September, a day after landing.",
            stages: [
                {symbol: "US.48.inf.reg.339", year: "9 Aug 1918", title: "339th Infantry", sub: "AEF North Russia", ref: source[1]},
                {symbol: "@3-339-inf", year: "1918", title: "3rd Battalion", sub: "339th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "3-339-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.339", year: "9 Aug 1918", title: "339th Infantry", sub: "AEF North Russia", ref: source[1]},
                {symbol: "@3-339-inf", year: "1918", title: "3rd Battalion", sub: "339th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-339-l",
            label: "Company L",
            station: "Obozerskaya · Russia",
            group: "3rd Battalion",
            info: description["1-337-a"],
            history: "Men of Company L arrived with parties of I and M on 6 September. The village became a base for the 3rd Battalion on the railroad front.",
            stages: [
                {symbol: "US.48.inf.reg.339", year: "9 Aug 1918", title: "339th Infantry", sub: "AEF North Russia", ref: source[1]},
                {symbol: "@3-339-inf", year: "1918", title: "3rd Battalion", sub: "339th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "3-339-m",
            label: "Company M",
            station: "Vologda–Archangel railway",
            group: "3rd Battalion",
            info: description["1-337-a"],
            history: "Company M fought along the railway from September. In spring 1919 troops of M and H helped defend the approaches to Bolshie Ozerki.",
            stages: [
                {symbol: "US.48.inf.reg.339", year: "9 Aug 1918", title: "339th Infantry", sub: "AEF North Russia", ref: source[1]},
                {symbol: "@3-339-inf", year: "1918", title: "3rd Battalion", sub: "339th Infantry", ref: source[0]}
              ],
            ref: source[5]
          }
        ],
        related: ["340-inf", "330-mg"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[5], "Northern Michigan University · Russian fronts"],
          [source[14], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "340-inf": {
        name: "340th Infantry",
        origin: "Camp Custer · Michigan",
        stages: [
          {symbol: "US.48.inf.reg.340", year: "1917", title: "340th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "@340-inf", year: "1918", title: "340th Infantry", sub: "170th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.340", year: "3 Nov 1921", title: "340th Infantry", sub: "Flint, MI · Reserve HQ", ref: source[14]}
        ],
        body: [
          ["Different ports", "Part of the regiment went straight to Le Havre while other elements landed in England. The 3rd Battalion remained detached during the move to Toul. The regiment later went to Le Mans in January."],
          ["Organized Reserve", "The Army reconstituted the 340th on 24 June 1921. Its new headquarters opened in Flint, MI. The initial battalion headquarters locations, in order, were Saginaw, Flint and Port Huron."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "340-inf-hq",
            label: "HQ Company",
            station: "340th Infantry",
            group: "Regimental companies",
            info: description["337-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.340", year: "1917", title: "340th Infantry", sub: "Camp Custer · Michigan", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "340-inf-mg",
            label: "Machine Gun Company",
            station: "340th Infantry",
            group: "Regimental companies",
            info: description["337-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.340", year: "1917", title: "340th Infantry", sub: "Camp Custer · Michigan", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "340-inf-supply",
            label: "Supply Company",
            station: "340th Infantry",
            group: "Regimental companies",
            info: description["337-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.340", year: "1917", title: "340th Infantry", sub: "Camp Custer · Michigan", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "1-340-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.340", year: "1917", title: "340th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@1-340-inf", year: "1918", title: "1st Battalion", sub: "340th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-340-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.340", year: "1917", title: "340th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@1-340-inf", year: "1918", title: "1st Battalion", sub: "340th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-340-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.340", year: "1917", title: "340th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@1-340-inf", year: "1918", title: "1st Battalion", sub: "340th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-340-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.340", year: "1917", title: "340th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@1-340-inf", year: "1918", title: "1st Battalion", sub: "340th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-340-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.340", year: "1917", title: "340th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@2-340-inf", year: "1918", title: "2nd Battalion", sub: "340th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-340-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.340", year: "1917", title: "340th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@2-340-inf", year: "1918", title: "2nd Battalion", sub: "340th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-340-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.340", year: "1917", title: "340th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@2-340-inf", year: "1918", title: "2nd Battalion", sub: "340th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-340-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.340", year: "1917", title: "340th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@2-340-inf", year: "1918", title: "2nd Battalion", sub: "340th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-340-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.340", year: "1917", title: "340th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@3-340-inf", year: "1918", title: "3rd Battalion", sub: "340th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-340-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.340", year: "1917", title: "340th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@3-340-inf", year: "1918", title: "3rd Battalion", sub: "340th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-340-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.340", year: "1917", title: "340th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@3-340-inf", year: "1918", title: "3rd Battalion", sub: "340th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-340-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-337-a"],
            stages: [
                {symbol: "US.48.inf.reg.340", year: "1917", title: "340th Infantry", sub: "Camp Custer · Michigan", ref: source[6]},
                {symbol: "@3-340-inf", year: "1918", title: "3rd Battalion", sub: "340th Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["339-inf", "330-mg"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[14], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "330-mg": {
        name: "330th Machine Gun Battalion",
        origin: "Camp Custer · Michigan",
        stages: [
          {symbol: "US.48.mg.bn.330", year: "1917", title: "330th Machine Gun Battalion", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "@330-mg", year: "1918", title: "330th Machine Gun Battalion", sub: "170th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Later crossing", "The battalion and the 340th Infantry followed the main infantry group in late July. The 330th later trained machine gun replacements in France and moved toward Le Mans in January."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "330-mg-a",
            label: "Company A",
            station: "330th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["337-inf-mg"],
            stages: [
                {symbol: "@330-mg", year: "1918", title: "330th Machine Gun Battalion", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "330-mg-b",
            label: "Company B",
            station: "330th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["337-inf-mg"],
            stages: [
                {symbol: "@330-mg", year: "1918", title: "330th Machine Gun Battalion", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "330-mg-c",
            label: "Company C",
            station: "330th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["337-inf-mg"],
            stages: [
                {symbol: "@330-mg", year: "1918", title: "330th Machine Gun Battalion", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "330-mg-d",
            label: "Company D",
            station: "330th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["337-inf-mg"],
            stages: [
                {symbol: "@330-mg", year: "1918", title: "330th Machine Gun Battalion", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["339-inf", "340-inf"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "160th Field Artillery Brigade",
        origin: "Camp Custer · Michigan",
        stages: [
          {symbol: "US.48.art.bde.160", year: "1917", title: "160th Field Artillery Brigade", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "US.48.art.bde.160", year: "12 Aug 1918", title: "160th Field Artillery Brigade", sub: "Coëtquidan · France", ref: source[4]},
          {symbol: "@artillery", year: "1918", title: "160th Field Artillery Brigade", sub: "85th Division", ref: source[0]},
          {symbol: "US.48.art.bde.160", year: "1939", title: "160th Field Artillery Brigade", sub: "Detroit, MI · Reserve roster", ref: source[3]}
        ],
        body: [
          ["A brigade split among corps", "The brigade trained at Coëtquidan, then moved to the Rimaucourt area in October. Two regiments went to the front. The heavy regiment stayed behind. The two forward regiments returned to division control on 20 February 1919."],
          ["1918 organization", "328th Field Artillery, 329th Field Artillery, 330th Field Artillery and the 310th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[4], "Army War College · Detached units and return"],
          [source[3], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "328-fa": {
        name: "328th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.reg.328", year: "1917", title: "328th Field Artillery", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "US.48.art.reg.328", year: "Oct 1918", title: "328th Field Artillery", sub: "VI Corps · Lorraine", ref: source[4]},
          {symbol: "@328-fa", year: "1918", title: "328th Field Artillery", sub: "75 mm guns · 160th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.328", year: "1939", title: "328th Field Artillery", sub: "Detroit, MI · Reserve roster", ref: source[3]}
        ],
        body: [
          ["Marbache sector", "VI Corps attached the regiment to the 92nd Division’s 167th Field Artillery Brigade. It served in the Marbache sector from 31 October through the armistice and later joined the 7th and 91st Divisions."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "328-fa-hq",
            label: "HQ Company",
            station: "328th Field Artillery",
            group: "Regimental companies",
            info: description["328-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.328", year: "Oct 1918", title: "328th Field Artillery", sub: "VI Corps · Lorraine", ref: source[4]}
              ],
            ref: source[15]
          },
          {
            id: "328-fa-supply",
            label: "Supply Company",
            station: "328th Field Artillery",
            group: "Regimental companies",
            info: description["328-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.328", year: "Oct 1918", title: "328th Field Artillery", sub: "VI Corps · Lorraine", ref: source[4]}
              ],
            ref: source[15]
          },
          {
            id: "1-328-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-328-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.328", year: "Oct 1918", title: "328th Field Artillery", sub: "VI Corps · Lorraine", ref: source[4]},
                {symbol: "@1-328-fa", year: "1918", title: "1st Battalion", sub: "328th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-328-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-328-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.328", year: "Oct 1918", title: "328th Field Artillery", sub: "VI Corps · Lorraine", ref: source[4]},
                {symbol: "@1-328-fa", year: "1918", title: "1st Battalion", sub: "328th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-328-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-328-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.328", year: "Oct 1918", title: "328th Field Artillery", sub: "VI Corps · Lorraine", ref: source[4]},
                {symbol: "@1-328-fa", year: "1918", title: "1st Battalion", sub: "328th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-328-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-328-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.328", year: "Oct 1918", title: "328th Field Artillery", sub: "VI Corps · Lorraine", ref: source[4]},
                {symbol: "@2-328-fa", year: "1918", title: "2nd Battalion", sub: "328th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-328-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-328-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.328", year: "Oct 1918", title: "328th Field Artillery", sub: "VI Corps · Lorraine", ref: source[4]},
                {symbol: "@2-328-fa", year: "1918", title: "2nd Battalion", sub: "328th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-328-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-328-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.328", year: "Oct 1918", title: "328th Field Artillery", sub: "VI Corps · Lorraine", ref: source[4]},
                {symbol: "@2-328-fa", year: "1918", title: "2nd Battalion", sub: "328th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["329-fa", "330-fa", "310-mortar"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[4], "Army War College · Detached units and return"],
          [source[3], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[15], "AEF organization tables · 1918"]
        ]
      },
      "329-fa": {
        name: "329th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.reg.329", year: "1917", title: "329th Field Artillery", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "US.48.art.reg.329", year: "Oct 1918", title: "329th Field Artillery", sub: "IV Corps · Lorraine", ref: source[4]},
          {symbol: "@329-fa", year: "1918", title: "329th Field Artillery", sub: "75 mm guns · 160th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.329", year: "1939", title: "329th Field Artillery", sub: "Grand Rapids, MI · Reserve roster", ref: source[3]}
        ],
        body: [
          ["Two supported divisions", "IV Corps split the regiment between two divisions in Lorraine. The regiment later went to the 7th Division on 13 January 1919 and the 91st on 1 February."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "329-fa-hq",
            label: "HQ Company",
            station: "329th Field Artillery",
            group: "Regimental companies",
            info: description["328-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.329", year: "Oct 1918", title: "329th Field Artillery", sub: "IV Corps · Lorraine", ref: source[4]}
              ],
            ref: source[15]
          },
          {
            id: "329-fa-supply",
            label: "Supply Company",
            station: "329th Field Artillery",
            group: "Regimental companies",
            info: description["328-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.329", year: "Oct 1918", title: "329th Field Artillery", sub: "IV Corps · Lorraine", ref: source[4]}
              ],
            ref: source[15]
          },
          {
            id: "1-329-fa-a",
            label: "Battery A",
            station: "7th Division · Lorraine",
            group: "1st Battalion",
            info: description["1-328-fa-a"],
            history: "The 1st Battalion supported the 7th Division from 31 October to 11 November 1918. The assignment covers the battalion’s three batteries.",
            stages: [
                {symbol: "US.48.art.reg.329", year: "Oct 1918", title: "329th Field Artillery", sub: "IV Corps · Lorraine", ref: source[4]},
                {symbol: "@1-329-fa", year: "1918", title: "1st Battalion", sub: "329th Field Artillery", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "1-329-fa-b",
            label: "Battery B",
            station: "7th Division · Lorraine",
            group: "1st Battalion",
            info: description["1-328-fa-a"],
            history: "The 1st Battalion supported the 7th Division from 31 October to 11 November 1918. The assignment covers the battalion’s three batteries.",
            stages: [
                {symbol: "US.48.art.reg.329", year: "Oct 1918", title: "329th Field Artillery", sub: "IV Corps · Lorraine", ref: source[4]},
                {symbol: "@1-329-fa", year: "1918", title: "1st Battalion", sub: "329th Field Artillery", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "1-329-fa-c",
            label: "Battery C",
            station: "7th Division · Lorraine",
            group: "1st Battalion",
            info: description["1-328-fa-a"],
            history: "The 1st Battalion supported the 7th Division from 31 October to 11 November 1918. The assignment covers the battalion’s three batteries.",
            stages: [
                {symbol: "US.48.art.reg.329", year: "Oct 1918", title: "329th Field Artillery", sub: "IV Corps · Lorraine", ref: source[4]},
                {symbol: "@1-329-fa", year: "1918", title: "1st Battalion", sub: "329th Field Artillery", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "2-329-fa-d",
            label: "Battery D",
            station: "28th Division · Lorraine",
            group: "2nd Battalion",
            info: description["1-328-fa-a"],
            history: "The 2nd Battalion supported the 28th Division from 31 October to 11 November 1918. The assignment covers the battalion’s three batteries.",
            stages: [
                {symbol: "US.48.art.reg.329", year: "Oct 1918", title: "329th Field Artillery", sub: "IV Corps · Lorraine", ref: source[4]},
                {symbol: "@2-329-fa", year: "1918", title: "2nd Battalion", sub: "329th Field Artillery", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "2-329-fa-e",
            label: "Battery E",
            station: "28th Division · Lorraine",
            group: "2nd Battalion",
            info: description["1-328-fa-a"],
            history: "The 2nd Battalion supported the 28th Division from 31 October to 11 November 1918. The assignment covers the battalion’s three batteries.",
            stages: [
                {symbol: "US.48.art.reg.329", year: "Oct 1918", title: "329th Field Artillery", sub: "IV Corps · Lorraine", ref: source[4]},
                {symbol: "@2-329-fa", year: "1918", title: "2nd Battalion", sub: "329th Field Artillery", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "2-329-fa-f",
            label: "Battery F",
            station: "28th Division · Lorraine",
            group: "2nd Battalion",
            info: description["1-328-fa-a"],
            history: "The 2nd Battalion supported the 28th Division from 31 October to 11 November 1918. The assignment covers the battalion’s three batteries.",
            stages: [
                {symbol: "US.48.art.reg.329", year: "Oct 1918", title: "329th Field Artillery", sub: "IV Corps · Lorraine", ref: source[4]},
                {symbol: "@2-329-fa", year: "1918", title: "2nd Battalion", sub: "329th Field Artillery", ref: source[0]}
              ],
            ref: source[4]
          }
        ],
        related: ["328-fa", "330-fa", "310-mortar"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[4], "Army War College · Detached units and return"],
          [source[3], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[15], "AEF organization tables · 1918"]
        ]
      },
      "330-fa": {
        name: "330th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "US.48.art.reg.330", year: "1917", title: "330th Field Artillery", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "US.48.art.reg.330", year: "Nov 1918", title: "330th Field Artillery", sub: "Rimaucourt · France", ref: source[4]},
          {symbol: "@330-fa", year: "1918", title: "330th Field Artillery", sub: "155 mm howitzers · 160th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Advance Section", "VI Corps received the heavy regiment on 4 November. It stayed at Rimaucourt with the Advance Section of the Services of Supply while the light regiments supported front-line divisions."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "330-fa-hq",
            label: "HQ Company",
            station: "330th Field Artillery",
            group: "Regimental companies",
            info: description["328-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.330", year: "Nov 1918", title: "330th Field Artillery", sub: "Rimaucourt · France", ref: source[4]}
              ],
            ref: source[15]
          },
          {
            id: "330-fa-supply",
            label: "Supply Company",
            station: "330th Field Artillery",
            group: "Regimental companies",
            info: description["328-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.330", year: "Nov 1918", title: "330th Field Artillery", sub: "Rimaucourt · France", ref: source[4]}
              ],
            ref: source[15]
          },
          {
            id: "1-330-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-330-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.330", year: "Nov 1918", title: "330th Field Artillery", sub: "Rimaucourt · France", ref: source[4]},
                {symbol: "@1-330-fa", year: "1918", title: "1st Battalion", sub: "330th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-330-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-330-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.330", year: "Nov 1918", title: "330th Field Artillery", sub: "Rimaucourt · France", ref: source[4]},
                {symbol: "@1-330-fa", year: "1918", title: "1st Battalion", sub: "330th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-330-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-330-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.330", year: "Nov 1918", title: "330th Field Artillery", sub: "Rimaucourt · France", ref: source[4]},
                {symbol: "@2-330-fa", year: "1918", title: "2nd Battalion", sub: "330th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-330-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-330-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.330", year: "Nov 1918", title: "330th Field Artillery", sub: "Rimaucourt · France", ref: source[4]},
                {symbol: "@2-330-fa", year: "1918", title: "2nd Battalion", sub: "330th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-330-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-330-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.330", year: "Nov 1918", title: "330th Field Artillery", sub: "Rimaucourt · France", ref: source[4]},
                {symbol: "@3-330-fa", year: "1918", title: "3rd Battalion", sub: "330th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-330-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-330-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.330", year: "Nov 1918", title: "330th Field Artillery", sub: "Rimaucourt · France", ref: source[4]},
                {symbol: "@3-330-fa", year: "1918", title: "3rd Battalion", sub: "330th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["328-fa", "329-fa", "310-mortar"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[4], "Army War College · Detached units and return"],
          [source[0], "Army War College · Assigned units"],
          [source[15], "AEF organization tables · 1918"]
        ]
      },
      "310-mortar": {
        name: "310th Trench Mortar Battery",
        origin: "Camp Custer · Michigan",
        stages: [
          {symbol: "US.48.art.co.310", year: "1917", title: "310th Trench Mortar Battery", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "US.48.art.co.310", year: "17 Dec 1918", title: "310th Trench Mortar Battery", sub: "Detached from brigade", ref: source[4]},
          {symbol: "@310-mortar", year: "1918", title: "310th Trench Mortar Battery", sub: "160th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Separate return", "The battery left the artillery brigade on 17 December and sailed from Saint-Nazaire on 28 February 1919, ahead of division headquarters."]
        ],
        caption: "",
        rows: [
          {
            id: "310-mortar-battery",
            label: "Mortar Battery",
            station: "160th Field Artillery Brigade",
            group: "Wartime organization",
            info: description["310-mortar-battery"],
            stages: [
                {symbol: "US.48.art.co.310", year: "17 Dec 1918", title: "310th Trench Mortar Battery", sub: "Detached from brigade", ref: source[4]}
              ],
            ref: source[15]
          }
        ],
        related: ["328-fa", "329-fa", "330-fa"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[4], "Army War College · Detached units and return"],
          [source[0], "Army War College · Assigned units"],
          [source[15], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "Camp Custer · Michigan",
        stages: [
          {symbol: "US.48.hq.unit", year: "1917", title: "Division troops", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "85th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Separate missions", "One engineer battalion went to Russia and the other served with V Corps. The field signal battalion joined IV Corps near Toul. The 328th Machine Gun Battalion stayed with the division’s replacement troops."]
        ],
        rows: [],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "328-mg": {
        name: "328th Machine Gun Battalion",
        origin: "Camp Custer · Michigan",
        stages: [
          {symbol: "US.48.mg.bn.328", year: "1917", title: "328th Machine Gun Battalion", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "@328-mg", year: "1918", title: "328th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Division machine guns", "The separate battalion belonged to the division’s training force in France. On 13 January it moved to Le Mans with the two brigade machine gun battalions."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "328-mg-a",
            label: "Company A",
            station: "328th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["328-mg-a"],
            stages: [
                {symbol: "@328-mg", year: "1918", title: "328th Machine Gun Battalion", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "328-mg-b",
            label: "Company B",
            station: "328th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["328-mg-a"],
            stages: [
                {symbol: "@328-mg", year: "1918", title: "328th Machine Gun Battalion", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["310-eng", "310-sig"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "310-eng": {
        name: "310th Engineers",
        origin: "Camp Custer · Michigan",
        stages: [
          {symbol: "US.48.eng.reg.310", year: "1917", title: "310th Engineers", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "@310-eng", year: "1918", title: "310th Engineers", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.eng.reg.310", year: "1939", title: "310th Engineers", sub: "Detroit, MI · Reserve roster", ref: source[3]}
        ],
        body: [
          ["Russia and France", "The 1st Battalion went to North Russia with the 339th Infantry. The 2nd joined V Corps in France and served at Saint-Mihiel and in the Meuse-Argonne. In November the 2nd joined VII Corps for occupation duty."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-310-eng-a",
            label: "Company A",
            station: "North Russia",
            group: "1st Battalion",
            info: description["1-310-eng-a"],
            history: "The 1st Battalion left the division in England for North Russia. Its engineers built shelters and repaired roads and bridges.",
            stages: [
                {symbol: "@310-eng", year: "1918", title: "310th Engineers", sub: "Parent unit · 85th Division", ref: source[0]},
                {symbol: "@1-310-eng", year: "1918", title: "1st Battalion", sub: "310th Engineers", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "1-310-eng-b",
            label: "Company B",
            station: "North Russia",
            group: "1st Battalion",
            info: description["1-310-eng-a"],
            history: "The 1st Battalion left the division in England for North Russia. Its engineers built shelters and repaired roads and bridges.",
            stages: [
                {symbol: "@310-eng", year: "1918", title: "310th Engineers", sub: "Parent unit · 85th Division", ref: source[0]},
                {symbol: "@1-310-eng", year: "1918", title: "1st Battalion", sub: "310th Engineers", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "1-310-eng-c",
            label: "Company C",
            station: "North Russia",
            group: "1st Battalion",
            info: description["1-310-eng-a"],
            history: "The 1st Battalion left the division in England for North Russia. Its engineers built shelters and repaired roads and bridges.",
            stages: [
                {symbol: "@310-eng", year: "1918", title: "310th Engineers", sub: "Parent unit · 85th Division", ref: source[0]},
                {symbol: "@1-310-eng", year: "1918", title: "1st Battalion", sub: "310th Engineers", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "2-310-eng-d",
            label: "Company D",
            station: "V Corps · France",
            group: "2nd Battalion",
            info: description["1-310-eng-a"],
            history: "The 2nd Battalion served with V Corps in the Saint-Mihiel and Meuse-Argonne operations. It later joined VII Corps for occupation duty.",
            stages: [
                {symbol: "@310-eng", year: "1918", title: "310th Engineers", sub: "Parent unit · 85th Division", ref: source[0]},
                {symbol: "@2-310-eng", year: "1918", title: "2nd Battalion", sub: "310th Engineers", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "2-310-eng-e",
            label: "Company E",
            station: "V Corps · France",
            group: "2nd Battalion",
            info: description["1-310-eng-a"],
            history: "The 2nd Battalion served with V Corps in the Saint-Mihiel and Meuse-Argonne operations. It later joined VII Corps for occupation duty.",
            stages: [
                {symbol: "@310-eng", year: "1918", title: "310th Engineers", sub: "Parent unit · 85th Division", ref: source[0]},
                {symbol: "@2-310-eng", year: "1918", title: "2nd Battalion", sub: "310th Engineers", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "2-310-eng-f",
            label: "Company F",
            station: "V Corps · France",
            group: "2nd Battalion",
            info: description["1-310-eng-a"],
            history: "The 2nd Battalion served with V Corps in the Saint-Mihiel and Meuse-Argonne operations. It later joined VII Corps for occupation duty.",
            stages: [
                {symbol: "@310-eng", year: "1918", title: "310th Engineers", sub: "Parent unit · 85th Division", ref: source[0]},
                {symbol: "@2-310-eng", year: "1918", title: "2nd Battalion", sub: "310th Engineers", ref: source[0]}
              ],
            ref: source[4]
          }
        ],
        related: ["310-eng-train"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[5], "Northern Michigan University · Engineers in Russia"],
          [source[4], "Army War College · Detached units and return"],
          [source[3], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "310-sig": {
        name: "310th Field Signal Battalion",
        origin: "Camp Custer · Michigan",
        stages: [
          {symbol: "US.48.sig.bn.310", year: "1917", title: "310th Field Signal Battalion", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "US.48.sig.bn.310", year: "Aug 1918", title: "310th Field Signal Battalion", sub: "IV Corps · Toul", ref: source[4]},
          {symbol: "@310-sig", year: "1918", title: "310th Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["IV Corps", "The signal battalion joined IV Corps near Toul in August. It served the forward divisions during the Saint-Mihiel operation. On 17 November it joined Third Army with the other IV Corps troops for occupation duty."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "310-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["310-sig-a"],
            stages: [
                {symbol: "@310-sig", year: "1918", title: "310th Field Signal Battalion", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "310-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["310-sig-b"],
            stages: [
                {symbol: "@310-sig", year: "1918", title: "310th Field Signal Battalion", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "310-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["310-sig-c"],
            stages: [
                {symbol: "@310-sig", year: "1918", title: "310th Field Signal Battalion", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["328-mg", "310-eng"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[4], "Army War College · Detached units and return"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "Camp Custer · Michigan",
        stages: [
          {symbol: "US.48.trn.unit", year: "1917", title: "Division trains", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "85th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Three assignments", "The ammunition train left the division with the artillery. Medical units went to North Russia and V Corps. The train staff and supply and sanitary personnel later marched toward Le Mans with the replacement force."]
        ],
        rows: [],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "310-mp": {
        name: "310th Train Headquarters and Military Police",
        origin: "Camp Custer · Michigan",
        stages: [
          {symbol: "US.48.mp.unit.310", year: "1917", title: "310th Train Headquarters and Military Police", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "@310-mp", year: "1918", title: "310th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Police at the depot", "The January embarkation record distinguishes the 310th Train Headquarters from the 85th Division Military Police Company. Both moved to Le Mans on 13 January."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "310-mp-1",
            label: "1st MP Company",
            station: "310th Train Headquarters and Military Police",
            group: "Military police",
            info: description["310-mp-1"],
            stages: [
                {symbol: "@310-mp", year: "1918", title: "310th Train Headquarters and Military Police", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "310-mp-2",
            label: "2nd MP Company",
            station: "310th Train Headquarters and Military Police",
            group: "Military police",
            info: description["310-mp-1"],
            stages: [
                {symbol: "@310-mp", year: "1918", title: "310th Train Headquarters and Military Police", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "310-ammo": {
        name: "310th Ammunition Train",
        origin: "Camp Custer · Michigan",
        stages: [
          {symbol: "US.48.ammo.unit.310", year: "1917", title: "310th Ammunition Train", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "US.48.ammo.unit.310", year: "Aug 1918", title: "310th Ammunition Train", sub: "Coëtquidan · France", ref: source[4]},
          {symbol: "@310-ammo", year: "1918", title: "310th Ammunition Train", sub: "Division trains", ref: source[0]},
          {symbol: "US.48.ammo.unit.310", year: "1939", title: "310th Ammunition Train", sub: "Detroit, MI · Reserve roster", ref: source[3]}
        ],
        body: [
          ["Services of Supply", "The train went to Coëtquidan with the artillery for training in August. The division’s detachment table records its subsequent service outside the parent division."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "310-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["310-ammo-a"],
            stages: [
                {symbol: "@310-ammo", year: "1918", title: "310th Ammunition Train", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "310-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["310-ammo-a"],
            stages: [
                {symbol: "@310-ammo", year: "1918", title: "310th Ammunition Train", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "310-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["310-ammo-a"],
            stages: [
                {symbol: "@310-ammo", year: "1918", title: "310th Ammunition Train", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "310-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["310-ammo-a"],
            stages: [
                {symbol: "@310-ammo", year: "1918", title: "310th Ammunition Train", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "310-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["310-ammo-e"],
            stages: [
                {symbol: "@310-ammo", year: "1918", title: "310th Ammunition Train", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "310-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["310-ammo-e"],
            stages: [
                {symbol: "@310-ammo", year: "1918", title: "310th Ammunition Train", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "310-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["310-ammo-g"],
            stages: [
                {symbol: "@310-ammo", year: "1918", title: "310th Ammunition Train", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[4], "Army War College · Detached units and return"],
          [source[3], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "310-supply": {
        name: "310th Supply Train",
        origin: "Camp Custer · Michigan",
        stages: [
          {symbol: "US.48.sup.unit.310", year: "1917", title: "310th Supply Train", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "@310-supply", year: "1918", title: "310th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Last men home", "The supply train moved toward Le Mans with the main party in January. One detachment reached Hoboken on 17 August 1919, the last element of the 85th to return."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "310-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["310-supply-a"],
            stages: [
                {symbol: "@310-supply", year: "1918", title: "310th Supply Train", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "310-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["310-supply-a"],
            stages: [
                {symbol: "@310-supply", year: "1918", title: "310th Supply Train", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "310-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["310-supply-a"],
            stages: [
                {symbol: "@310-supply", year: "1918", title: "310th Supply Train", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "310-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["310-supply-a"],
            stages: [
                {symbol: "@310-supply", year: "1918", title: "310th Supply Train", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "310-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["310-supply-a"],
            stages: [
                {symbol: "@310-supply", year: "1918", title: "310th Supply Train", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "310-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["310-supply-a"],
            stages: [
                {symbol: "@310-supply", year: "1918", title: "310th Supply Train", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[4], "Army War College · Detached units and return"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "310-eng-train": {
        name: "310th Engineer Train",
        origin: "Camp Custer · Michigan",
        stages: [
          {symbol: "US.48.wagon.unit.310", year: "1917", title: "310th Engineer Train", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "@310-eng-train", year: "1918", title: "310th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Engineer transport", "The Army listed the train separately from the 310th Engineers. Its North Russia roster specifies the 1st Battalion of that regiment. The train has no separate entry on the expedition roster."]
        ],
        caption: "",
        rows: [
          {
            id: "310-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["310-eng-train-train"],
            stages: [
                {symbol: "US.48.wagon.unit.310", year: "1917", title: "310th Engineer Train", sub: "Camp Custer · Michigan", ref: source[6]}
              ],
            ref: source[8]
          }
        ],
        related: ["310-eng"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "310-san": {
        name: "310th Sanitary Train",
        origin: "Camp Custer · Michigan",
        stages: [
          {symbol: "US.48.med.unit.310", year: "1917", title: "310th Sanitary Train", sub: "Camp Custer · Michigan", ref: source[6]},
          {symbol: "@310-san", year: "1918", title: "310th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Hospitals on separate fronts", "The 337th ambulance and hospital units went to Russia. Field Hospitals 338 and 339 served with V Corps during parts of the Meuse-Argonne operation. Two ambulance companies later joined those hospitals on corps duty."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 340 and Field Hospital 340 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "310-san-amb-337",
            label: "Ambulance Co. 337",
            station: "North Russia",
            group: "Ambulance companies",
            info: description["310-san-amb-337"],
            history: "The Army detached this unit with the North Russia force in England on 9 August 1918.",
            stages: [
                {symbol: "@310-san", year: "1918", title: "310th Sanitary Train", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[0]
          },
          {
            id: "310-san-amb-338",
            label: "Ambulance Co. 338",
            station: "V Corps · France",
            group: "Ambulance companies",
            info: description["310-san-amb-337"],
            history: "The ambulance company served with V Corps between November 1918 and February 1919.",
            stages: [
                {symbol: "@310-san", year: "1918", title: "310th Sanitary Train", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[0]
          },
          {
            id: "310-san-amb-339",
            label: "Ambulance Co. 339",
            station: "V Corps · France",
            group: "Ambulance companies",
            info: description["310-san-amb-337"],
            history: "The ambulance company served with V Corps between November 1918 and February 1919.",
            stages: [
                {symbol: "@310-san", year: "1918", title: "310th Sanitary Train", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[0]
          },
          {
            id: "310-san-amb-340",
            label: "Ambulance Co. 340",
            station: "310th Sanitary Train",
            group: "Ambulance companies",
            info: description["310-san-amb-340"],
            stages: [
                {symbol: "@310-san", year: "1918", title: "310th Sanitary Train", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "310-hosp-fh-337",
            label: "Field Hospital 337",
            station: "North Russia",
            group: "Field hospitals",
            info: description["310-hosp-fh-337"],
            history: "The Army detached this unit with the North Russia force in England on 9 August 1918.",
            stages: [
                {symbol: "@310-san", year: "1918", title: "310th Sanitary Train", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[0]
          },
          {
            id: "310-hosp-fh-338",
            label: "Field Hospital 338",
            station: "V Corps · France",
            group: "Field hospitals",
            info: description["310-hosp-fh-337"],
            history: "The hospital supported V Corps during parts of the Meuse-Argonne operation and again after the armistice.",
            stages: [
                {symbol: "@310-san", year: "1918", title: "310th Sanitary Train", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[0]
          },
          {
            id: "310-hosp-fh-339",
            label: "Field Hospital 339",
            station: "V Corps · France",
            group: "Field hospitals",
            info: description["310-hosp-fh-337"],
            history: "The hospital supported V Corps during parts of the Meuse-Argonne operation and again after the armistice.",
            stages: [
                {symbol: "@310-san", year: "1918", title: "310th Sanitary Train", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[0]
          },
          {
            id: "310-hosp-fh-340",
            label: "Field Hospital 340",
            station: "310th Sanitary Train",
            group: "Field hospitals",
            info: description["310-hosp-fh-340"],
            stages: [
                {symbol: "@310-san", year: "1918", title: "310th Sanitary Train", sub: "Parent unit · 85th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"],
          [source[16], "Army Medical Department · Sanitary train organization, chapter IV"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[17]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[17]}
        ],
        body: [
          ["Attachment", "The ordnance shop supported the division trains. The 1918 tables describe a mobile repair shop attached to a division. The illustration follows that table. The division roster gives no separate predecessor for the shop."]
        ],
        caption: "",
        rows: [
          {
            id: "ord-shop",
            label: "Mobile Ordnance Repair Shop",
            station: "Division trains",
            group: "Wartime organization",
            info: description["ord-shop"],
            stages: [
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[17]}
              ],
            ref: source[17]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[17], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
