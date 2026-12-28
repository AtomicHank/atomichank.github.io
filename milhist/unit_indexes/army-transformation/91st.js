// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=431",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=435",
    /* 2 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=437",
    /* 3 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=296",
    /* 4 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=297",
    /* 5 */ "https://www.army.mil/MedalOfHonor/citations16.html",
    /* 6 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=433",
    /* 7 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 8 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 9 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=434",
    /* 10 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=370",
    /* 11 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=511",
    /* 12 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 13 */ "https://www.worldwar1centennial.org/images/official-bulletin/pdf/19-01/3-513-january-16-1919-ww1-official-bulletin.pdf#page=28",
    /* 14 */ "https://www.worldwar1centennial.org/images/official-bulletin/pdf/18-12/2-500-december-31-1918-ww1-official-bulletin.pdf#page=12",
    /* 15 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=512",
    /* 16 */ "https://www.worldwar1centennial.org/images/official-bulletin/pdf/19-01/3-505-january-07-1919-ww1-official-bulletin.pdf#page=25",
    /* 17 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=439",
    /* 18 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=513",
    /* 19 */ "https://www.worldwar1centennial.org/images/official-bulletin/pdf/19-03/3-571-march-26-1919-ww1-official-bulletin.pdf#page=36",
    /* 20 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 21 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter36/",
    /* 22 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 23 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "361-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "361-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "361-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-361-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "346-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "346-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-346-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-347-fa-a": "Battery headquarters, special details, two firing platoons with two 4.7-inch guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-348-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "316-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "346-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-316-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "316-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "316-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "316-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "316-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "316-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "316-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "316-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "316-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "316-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "316-san-amb-361": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "316-san-amb-364": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "316-hosp-fh-361": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "316-hosp-fh-364": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 91,
    name: "91st Division",
    subtitle: "Wild West Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "181st Infantry Brigade", ["361-inf", "362-inf", "347-mg"]],
        ["brigade-2", "182nd Infantry Brigade", ["363-inf", "364-inf", "348-mg"]],
        ["artillery", "166th Field Artillery Brigade", ["346-fa", "347-fa", "348-fa", "316-mortar"]],
        ["troop-title", "Division troops", ["346-mg", "316-eng", "316-sig"]],
        ["trains", "Division trains", ["316-mp", "316-ammo", "316-supply", "316-eng-train", "316-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "181st Brigade", "182nd Brigade", "166th Artillery", "Division troops", "Trains"],
    notes: [
        "The original draft area covered California, Idaho, Montana, Nevada, Oregon, Utah, Washington and Wyoming. Training began in September. Transfers reduced the division to fewer than 20,000 men by March 1918.",
        "The first cards show the National Army mobilization. The Organized Reserve cards show headquarters after demobilization. Reserve stations identify the later headquarters. Wartime recruits often came from other places.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Army War College · Field service"],
        [source[2], "Army War College · Operations and return"],
        [source[3], "Clay · Division headquarters after the war"],
        [source[4], "Clay · Organized Reserve stations, 1922 and 1939"],
        [source[5], "U.S. Army · World War I Medal of Honor citations"],
        [source[6], "Army War College · Formation and movements"],
        [source[7], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/d91-division.svg",
    markers: {
      "hq": "../US%20Divisions/1918/91ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/91ID/units/brigade-1.png",
      "361-inf": "../US%20Divisions/1918/91ID/units/361-inf.png",
      "1-361-inf": "../US%20Divisions/1918/91ID/units/1-361.png",
      "2-361-inf": "../US%20Divisions/1918/91ID/units/2-361.png",
      "3-361-inf": "../US%20Divisions/1918/91ID/units/3-361.png",
      "362-inf": "../US%20Divisions/1918/91ID/units/362-inf.png",
      "1-362-inf": "../US%20Divisions/1918/91ID/units/1-362.png",
      "2-362-inf": "../US%20Divisions/1918/91ID/units/2-362.png",
      "3-362-inf": "../US%20Divisions/1918/91ID/units/3-362.png",
      "347-mg": "../US%20Divisions/1918/91ID/units/347-mg.png",
      "brigade-2": "../US%20Divisions/1918/91ID/units/brigade-2.png",
      "363-inf": "../US%20Divisions/1918/91ID/units/363-inf.png",
      "1-363-inf": "../US%20Divisions/1918/91ID/units/1-363.png",
      "2-363-inf": "../US%20Divisions/1918/91ID/units/2-363.png",
      "3-363-inf": "../US%20Divisions/1918/91ID/units/3-363.png",
      "364-inf": "../US%20Divisions/1918/91ID/units/364-inf.png",
      "1-364-inf": "../US%20Divisions/1918/91ID/units/1-364.png",
      "2-364-inf": "../US%20Divisions/1918/91ID/units/2-364.png",
      "3-364-inf": "../US%20Divisions/1918/91ID/units/3-364.png",
      "348-mg": "../US%20Divisions/1918/91ID/units/348-mg.png",
      "artillery": "../US%20Divisions/1918/91ID/units/artillery.png",
      "346-fa": "../US%20Divisions/1918/91ID/units/346-fa.png",
      "1-346-fa": "../US%20Divisions/1918/91ID/units/1-346-fa.png",
      "2-346-fa": "../US%20Divisions/1918/91ID/units/2-346-fa.png",
      "347-fa": "../US%20Divisions/1918/91ID/units/347-fa.png",
      "1-347-fa": "../US%20Divisions/1918/91ID/units/1-347-fa.png",
      "2-347-fa": "../US%20Divisions/1918/91ID/units/2-347-fa.png",
      "3-347-fa": "../US%20Divisions/1918/91ID/units/3-347-fa.png",
      "348-fa": "../US%20Divisions/1918/91ID/units/348-fa.png",
      "1-348-fa": "../US%20Divisions/1918/91ID/units/1-348-fa.png",
      "2-348-fa": "../US%20Divisions/1918/91ID/units/2-348-fa.png",
      "3-348-fa": "../US%20Divisions/1918/91ID/units/3-348-fa.png",
      "316-mortar": "../US%20Divisions/1918/91ID/units/316-mortar.png",
      "trains": "../US%20Divisions/1918/91ID/units/trains.png",
      "316-mp": "../US%20Divisions/1918/91ID/units/316-mp.png",
      "316-ammo": "../US%20Divisions/1918/91ID/units/316-ammo.png",
      "316-supply": "../US%20Divisions/1918/91ID/units/316-supply.png",
      "316-eng-train": "../US%20Divisions/1918/91ID/units/316-eng-train.png",
      "316-san": "../US%20Divisions/1918/91ID/units/316-san.png",
      "troop-title": "../US%20Divisions/1918/91ID/units/troop-title.png",
      "346-mg": "../US%20Divisions/1918/91ID/units/346-mg.png",
      "316-eng": "../US%20Divisions/1918/91ID/units/316-eng.png",
      "1-316-eng": "../US%20Divisions/1918/91ID/units/1-316-eng.png",
      "2-316-eng": "../US%20Divisions/1918/91ID/units/2-316-eng.png",
      "316-sig": "../US%20Divisions/1918/91ID/units/316-sig.png",
      "hq-troop": "../US%20Divisions/1918/91ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "91st Division",
        origin: "National Army",
        stages: [
          {symbol: "US.48.inf.div.91", year: "5 Aug 1917", title: "National Army", sub: "War Department authorization", ref: source[6]},
          {symbol: "US.48.hq.div.91", year: "26 Aug 1917", title: "91st Division", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@hq", year: "1918", title: "91st Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "US.48.hq.div.91", year: "Nov 1921", title: "91st Division", sub: "San Francisco, CA · Organized Reserve", ref: source[3]}
        ],
        body: [
          ["Mobilization", "Henry A. Greene took command at Camp Lewis. The original draft area covered California, Idaho, Montana, Nevada, Oregon, Utah, Washington and Wyoming. Training began in September. Transfers reduced the division to fewer than 20,000 men by March 1918."],
          ["Demobilization and return to the reserve", "The Army demobilized division headquarters on 13 May 1919 at the Presidio of San Francisco. It reconstituted the division in the Organized Reserve on 24 June 1921. The reserve division drew its units from California. Headquarters occupied Building 88 at the Presidio."],
          ["1918 order of battle", "The 91st Division fought in the Meuse-Argonne in September 1918 and in the Ypres-Lys offensive that autumn. French and Belgian units supported it in Flanders."]
        ],
        rows: [],
        links: [
          [source[3], "Clay · Interwar division history"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "Camp Lewis · Washington",
        stages: [
          {symbol: "US.48.hq.co.HQ.91", year: "1917", title: "Headquarters Troop", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "91st Division headquarters", ref: source[0]}
        ],
        body: [
          ["Headquarters service", "Headquarters moved from Gondrecourt to Sorcy-sur-Meuse on 11 September. The division was in reserve at the opening of the Saint-Mihiel offensive."]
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
                {symbol: "US.48.hq.co.HQ.91", year: "1917", title: "Headquarters Troop", sub: "Camp Lewis · Washington", ref: source[6]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[9], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "181st Infantry Brigade",
        origin: "Camp Lewis · Washington",
        stages: [
          {symbol: "US.48.inf.bde.181", year: "1917", title: "181st Infantry Brigade", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@brigade-1", year: "1918", title: "181st Infantry Brigade", sub: "91st Division", ref: source[0]},
          {symbol: "US.48.inf.bde.181", year: "1922", title: "181st Brigade", sub: "San Francisco, CA · Organized Reserve", ref: source[10]}
        ],
        body: [
          ["Two temporary commands", "On 7 October the 362nd went to the 1st Division while the 361st and 347th Machine Gun Battalion served with the 32nd. The 181st then fought as a brigade under both divisions in turn."],
          ["1918 organization", "361st Infantry, 362nd Infantry and the 347th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[0], "Army War College · Service record"],
          [source[6], "Army War College · Formation and movements"],
          [source[10], "181st Brigade · 1922"]
        ]
      },
      "361-inf": {
        name: "361st Infantry",
        origin: "Camp Lewis · Washington",
        stages: [
          {symbol: "US.48.inf.reg.361", year: "1917", title: "361st Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@361-inf", year: "1918", title: "361st Infantry", sub: "181st Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.361", year: "1921", title: "361st Infantry", sub: "Sacramento, CA · Organized Reserve", ref: source[11]}
        ],
        body: [
          ["With the 32nd Division", "On 7 October the regiment and the 347th Machine Gun Battalion served with the 32nd Division. The brigade then operated with the 1st Division."],
          ["Reserve battalions", "The Army reconstituted the regiment in the Organized Reserve in 1921. Regimental headquarters opened in Sacramento. In numerical order the three battalion headquarters were in Chico, Santa Rosa and Sacramento."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "361-inf-hq",
            label: "HQ Company",
            station: "361st Infantry",
            group: "Regimental companies",
            info: description["361-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.361", year: "1917", title: "361st Infantry", sub: "Camp Lewis · Washington", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "361-inf-mg",
            label: "Machine Gun Company",
            station: "361st Infantry",
            group: "Regimental companies",
            info: description["361-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.361", year: "1917", title: "361st Infantry", sub: "Camp Lewis · Washington", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "361-inf-supply",
            label: "Supply Company",
            station: "361st Infantry",
            group: "Regimental companies",
            info: description["361-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.361", year: "1917", title: "361st Infantry", sub: "Camp Lewis · Washington", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "1-361-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.361", year: "1917", title: "361st Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@1-361-inf", year: "1918", title: "1st Battalion", sub: "361st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-361-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.361", year: "1917", title: "361st Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@1-361-inf", year: "1918", title: "1st Battalion", sub: "361st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-361-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.361", year: "1917", title: "361st Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@1-361-inf", year: "1918", title: "1st Battalion", sub: "361st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-361-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.361", year: "1917", title: "361st Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@1-361-inf", year: "1918", title: "1st Battalion", sub: "361st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-361-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.361", year: "1917", title: "361st Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@2-361-inf", year: "1918", title: "2nd Battalion", sub: "361st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-361-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.361", year: "1917", title: "361st Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@2-361-inf", year: "1918", title: "2nd Battalion", sub: "361st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-361-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.361", year: "1917", title: "361st Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@2-361-inf", year: "1918", title: "2nd Battalion", sub: "361st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-361-h",
            label: "Company H",
            station: "Audenarde · Belgium",
            group: "2nd Battalion",
            info: description["1-361-a"],
            history: "On 1 November 1918 a reconnaissance patrol that included Sgt. Richard M. Kirk of Company H located enemy firing positions inside buildings in Audenarde.",
            stages: [
                {symbol: "US.48.inf.reg.361", year: "1917", title: "361st Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@2-361-inf", year: "1918", title: "2nd Battalion", sub: "361st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-361-i",
            label: "Company I",
            station: "Gesnes · France",
            group: "3rd Battalion",
            info: description["1-361-a"],
            history: "The citation for Pvt. Wallace Smith of Company I records his efforts to recover wounded soldiers near Gesnes from 28 September to 1 October 1918.",
            stages: [
                {symbol: "US.48.inf.reg.361", year: "1917", title: "361st Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@3-361-inf", year: "1918", title: "3rd Battalion", sub: "361st Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "3-361-k",
            label: "Company K",
            station: "Gesnes · France",
            group: "3rd Battalion",
            info: description["1-361-a"],
            history: "Sgt. Nat R. Smith of Company K led a reconnaissance patrol under machine gun fire near Gesnes on 26 September 1918.",
            stages: [
                {symbol: "US.48.inf.reg.361", year: "1917", title: "361st Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@3-361-inf", year: "1918", title: "3rd Battalion", sub: "361st Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "3-361-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.361", year: "1917", title: "361st Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@3-361-inf", year: "1918", title: "3rd Battalion", sub: "361st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-361-m",
            label: "Company M",
            station: "Gesnes · France",
            group: "3rd Battalion",
            info: description["1-361-a"],
            history: "The Army credited Sgt. John Rees of Company M with leading his platoon under fire near Gesnes on 29 September 1918.",
            stages: [
                {symbol: "US.48.inf.reg.361", year: "1917", title: "361st Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@3-361-inf", year: "1918", title: "3rd Battalion", sub: "361st Infantry", ref: source[0]}
              ],
            ref: source[14]
          }
        ],
        related: ["362-inf", "347-mg"],
        links: [
          [source[2], "Army War College · Service record"],
          [source[11], "Clay · Regimental and battalion stations"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "362-inf": {
        name: "362nd Infantry",
        origin: "Camp Lewis · Washington",
        stages: [
          {symbol: "US.48.inf.reg.362", year: "1917", title: "362nd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@362-inf", year: "1918", title: "362nd Infantry", sub: "181st Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.362", year: "1921", title: "362nd Infantry", sub: "Oakland, CA · Organized Reserve", ref: source[15]}
        ],
        body: [
          ["With the 1st Division", "The 362nd went to the 1st Division on 7 October while the rest of the brigade supported the 32nd. The brigade reunited during the fighting near Gesnes."],
          ["Reserve battalions", "The Army reconstituted the regiment in the Organized Reserve in 1921. Regimental headquarters opened in Oakland. In numerical order the three battalion headquarters were in Stockton, San Francisco and Oakland."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "362-inf-hq",
            label: "HQ Company",
            station: "362nd Infantry",
            group: "Regimental companies",
            info: description["361-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.362", year: "1917", title: "362nd Infantry", sub: "Camp Lewis · Washington", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "362-inf-mg",
            label: "Machine Gun Company",
            station: "362nd Infantry",
            group: "Regimental companies",
            info: description["361-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.362", year: "1917", title: "362nd Infantry", sub: "Camp Lewis · Washington", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "362-inf-supply",
            label: "Supply Company",
            station: "362nd Infantry",
            group: "Regimental companies",
            info: description["361-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.362", year: "1917", title: "362nd Infantry", sub: "Camp Lewis · Washington", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "1-362-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.362", year: "1917", title: "362nd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@1-362-inf", year: "1918", title: "1st Battalion", sub: "362nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-362-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.362", year: "1917", title: "362nd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@1-362-inf", year: "1918", title: "1st Battalion", sub: "362nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-362-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.362", year: "1917", title: "362nd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@1-362-inf", year: "1918", title: "1st Battalion", sub: "362nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-362-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.362", year: "1917", title: "362nd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@1-362-inf", year: "1918", title: "1st Battalion", sub: "362nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-362-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.362", year: "1917", title: "362nd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@2-362-inf", year: "1918", title: "2nd Battalion", sub: "362nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-362-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.362", year: "1917", title: "362nd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@2-362-inf", year: "1918", title: "2nd Battalion", sub: "362nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-362-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.362", year: "1917", title: "362nd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@2-362-inf", year: "1918", title: "2nd Battalion", sub: "362nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-362-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.362", year: "1917", title: "362nd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@2-362-inf", year: "1918", title: "2nd Battalion", sub: "362nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-362-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.362", year: "1917", title: "362nd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@3-362-inf", year: "1918", title: "3rd Battalion", sub: "362nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-362-k",
            label: "Company K",
            station: "Gesnes · France",
            group: "3rd Battalion",
            info: description["1-361-a"],
            history: "Sgt. Rudolph P. Hassler of Company K continued to command his platoon overnight after suffering a wound at Gesnes on 29 September 1918.",
            stages: [
                {symbol: "US.48.inf.reg.362", year: "1917", title: "362nd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@3-362-inf", year: "1918", title: "3rd Battalion", sub: "362nd Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-362-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.362", year: "1917", title: "362nd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@3-362-inf", year: "1918", title: "3rd Battalion", sub: "362nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-362-m",
            label: "Company M",
            station: "Gesnes · France",
            group: "3rd Battalion",
            info: description["1-361-a"],
            history: "On 29 September 1918 Cpl. Joseph J. Sullivan of Company M took a patrol out to cover the regiment’s exposed left flank. Pvt. Eugene F. Knoke served as the company runner that day.",
            stages: [
                {symbol: "US.48.inf.reg.362", year: "1917", title: "362nd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@3-362-inf", year: "1918", title: "3rd Battalion", sub: "362nd Infantry", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        related: ["361-inf", "347-mg"],
        links: [
          [source[1], "Army War College · Service record"],
          [source[15], "Clay · Regimental and battalion stations"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "347-mg": {
        name: "347th Machine Gun Battalion",
        origin: "Camp Lewis · Washington",
        stages: [
          {symbol: "US.48.mg.bn.347", year: "1917", title: "347th Machine Gun Battalion", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@347-mg", year: "1918", title: "347th Machine Gun Battalion", sub: "181st Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["181st Brigade", "The battalion accompanied the 361st Infantry when both went to the 32nd Division on 7 October."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "347-mg-a",
            label: "Company A",
            station: "347th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["361-inf-mg"],
            stages: [
                {symbol: "@347-mg", year: "1918", title: "347th Machine Gun Battalion", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "347-mg-b",
            label: "Company B",
            station: "347th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["361-inf-mg"],
            stages: [
                {symbol: "@347-mg", year: "1918", title: "347th Machine Gun Battalion", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "347-mg-c",
            label: "Company C",
            station: "347th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["361-inf-mg"],
            stages: [
                {symbol: "@347-mg", year: "1918", title: "347th Machine Gun Battalion", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "347-mg-d",
            label: "Company D",
            station: "347th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["361-inf-mg"],
            stages: [
                {symbol: "@347-mg", year: "1918", title: "347th Machine Gun Battalion", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["361-inf", "362-inf"],
        links: [
          [source[2], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "182nd Infantry Brigade",
        origin: "Camp Lewis · Washington",
        stages: [
          {symbol: "US.48.inf.bde.182", year: "1917", title: "182nd Infantry Brigade", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@brigade-2", year: "1918", title: "182nd Infantry Brigade", sub: "91st Division", ref: source[0]},
          {symbol: "US.48.inf.bde.182", year: "1921", title: "182nd Brigade", sub: "Los Angeles, CA · Organized Reserve", ref: source[10]}
        ],
        body: [
          ["Return to Camp Lewis", "The brigade served in the Meuse-Argonne and in Flanders. Its headquarters demobilized at Camp Lewis on 28 April 1919."],
          ["1918 organization", "363rd Infantry, 364th Infantry and the 348th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[17], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[10], "182nd Brigade · 1921"]
        ]
      },
      "363-inf": {
        name: "363rd Infantry",
        origin: "Camp Lewis · Washington",
        stages: [
          {symbol: "US.48.inf.reg.363", year: "1917", title: "363rd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@363-inf", year: "1918", title: "363rd Infantry", sub: "182nd Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.363", year: "1921", title: "363rd Infantry", sub: "Fresno, CA · Organized Reserve", ref: source[15]}
        ],
        body: [
          ["26 September", "The actions of Phillip Katz of Company C near Éclisfontaine and Chester West of Company D near Bois de Cheppy place both companies in the opening attack."],
          ["Reserve battalions", "The Army reconstituted the regiment in the Organized Reserve in 1921. Regimental headquarters opened in Fresno. In numerical order the three battalion headquarters were in Fresno, Bakersfield and Santa Barbara."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "363-inf-hq",
            label: "HQ Company",
            station: "363rd Infantry",
            group: "Regimental companies",
            info: description["361-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.363", year: "1917", title: "363rd Infantry", sub: "Camp Lewis · Washington", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "363-inf-mg",
            label: "Machine Gun Company",
            station: "363rd Infantry",
            group: "Regimental companies",
            info: description["361-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.363", year: "1917", title: "363rd Infantry", sub: "Camp Lewis · Washington", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "363-inf-supply",
            label: "Supply Company",
            station: "363rd Infantry",
            group: "Regimental companies",
            info: description["361-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.363", year: "1917", title: "363rd Infantry", sub: "Camp Lewis · Washington", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "1-363-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.363", year: "1917", title: "363rd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@1-363-inf", year: "1918", title: "1st Battalion", sub: "363rd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-363-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.363", year: "1917", title: "363rd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@1-363-inf", year: "1918", title: "1st Battalion", sub: "363rd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-363-c",
            label: "Company C",
            station: "Éclisfontaine · September",
            group: "1st Battalion",
            info: description["1-361-a"],
            history: "The Army records Phillip Katz serving with this company near Éclisfontaine at the opening of the Meuse-Argonne attack.",
            stages: [
                {symbol: "US.48.inf.reg.363", year: "1917", title: "363rd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@1-363-inf", year: "1918", title: "1st Battalion", sub: "363rd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "1-363-d",
            label: "Company D",
            station: "Bois de Cheppy · September",
            group: "1st Battalion",
            info: description["1-361-a"],
            history: "The Army records Chester West serving with this company near Bois de Cheppy at the opening of the Meuse-Argonne attack.",
            stages: [
                {symbol: "US.48.inf.reg.363", year: "1917", title: "363rd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@1-363-inf", year: "1918", title: "1st Battalion", sub: "363rd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "2-363-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.363", year: "1917", title: "363rd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@2-363-inf", year: "1918", title: "2nd Battalion", sub: "363rd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-363-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.363", year: "1917", title: "363rd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@2-363-inf", year: "1918", title: "2nd Battalion", sub: "363rd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-363-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.363", year: "1917", title: "363rd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@2-363-inf", year: "1918", title: "2nd Battalion", sub: "363rd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-363-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.363", year: "1917", title: "363rd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@2-363-inf", year: "1918", title: "2nd Battalion", sub: "363rd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-363-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.363", year: "1917", title: "363rd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@3-363-inf", year: "1918", title: "3rd Battalion", sub: "363rd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-363-k",
            label: "Company K",
            station: "Meuse-Argonne",
            group: "3rd Battalion",
            info: description["1-361-a"],
            history: "The Army cited John T. McGill of Company K for advancing with a squad against machine guns that had halted the attack on 29 September 1918.",
            stages: [
                {symbol: "US.48.inf.reg.363", year: "1917", title: "363rd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@3-363-inf", year: "1918", title: "3rd Battalion", sub: "363rd Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "3-363-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.363", year: "1917", title: "363rd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@3-363-inf", year: "1918", title: "3rd Battalion", sub: "363rd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-363-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.363", year: "1917", title: "363rd Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@3-363-inf", year: "1918", title: "3rd Battalion", sub: "363rd Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["364-inf", "348-mg"],
        links: [
          [source[5], "U.S. Army · Medal of Honor citations"],
          [source[15], "Clay · Regimental and battalion stations"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "364-inf": {
        name: "364th Infantry",
        origin: "Camp Lewis · Washington",
        stages: [
          {symbol: "US.48.inf.reg.364", year: "1917", title: "364th Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@364-inf", year: "1918", title: "364th Infantry", sub: "182nd Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.364", year: "1921", title: "364th Infantry", sub: "Los Angeles, CA · Organized Reserve", ref: source[18]}
        ],
        body: [
          ["The first two days", "The Army cites Lloyd Seibert of Company F near Épinonville and Deming Bronson of Company H near Éclisfontaine during the opening days of the Meuse-Argonne operation."],
          ["Reserve battalions", "The Army reconstituted the regiment in the Organized Reserve in 1921. Regimental headquarters opened in Los Angeles. In numerical order the three battalion headquarters were in Hollywood, Santa Ana and San Diego."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "364-inf-hq",
            label: "HQ Company",
            station: "364th Infantry",
            group: "Regimental companies",
            info: description["361-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.364", year: "1917", title: "364th Infantry", sub: "Camp Lewis · Washington", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "364-inf-mg",
            label: "Machine Gun Company",
            station: "364th Infantry",
            group: "Regimental companies",
            info: description["361-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.364", year: "1917", title: "364th Infantry", sub: "Camp Lewis · Washington", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "364-inf-supply",
            label: "Supply Company",
            station: "364th Infantry",
            group: "Regimental companies",
            info: description["361-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.364", year: "1917", title: "364th Infantry", sub: "Camp Lewis · Washington", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "1-364-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.364", year: "1917", title: "364th Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@1-364-inf", year: "1918", title: "1st Battalion", sub: "364th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-364-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.364", year: "1917", title: "364th Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@1-364-inf", year: "1918", title: "1st Battalion", sub: "364th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-364-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.364", year: "1917", title: "364th Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@1-364-inf", year: "1918", title: "1st Battalion", sub: "364th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-364-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.364", year: "1917", title: "364th Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@1-364-inf", year: "1918", title: "1st Battalion", sub: "364th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-364-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.364", year: "1917", title: "364th Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@2-364-inf", year: "1918", title: "2nd Battalion", sub: "364th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-364-f",
            label: "Company F",
            station: "Épinonville · September",
            group: "2nd Battalion",
            info: description["1-361-a"],
            history: "The Army records Lloyd Seibert serving with this company near Épinonville at the opening of the Meuse-Argonne attack.",
            stages: [
                {symbol: "US.48.inf.reg.364", year: "1917", title: "364th Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@2-364-inf", year: "1918", title: "2nd Battalion", sub: "364th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "2-364-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.364", year: "1917", title: "364th Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@2-364-inf", year: "1918", title: "2nd Battalion", sub: "364th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-364-h",
            label: "Company H",
            station: "Éclisfontaine · September",
            group: "2nd Battalion",
            info: description["1-361-a"],
            history: "The Army records Deming Bronson serving with this company near Éclisfontaine at the opening of the Meuse-Argonne attack.",
            stages: [
                {symbol: "US.48.inf.reg.364", year: "1917", title: "364th Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@2-364-inf", year: "1918", title: "2nd Battalion", sub: "364th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "3-364-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.364", year: "1917", title: "364th Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@3-364-inf", year: "1918", title: "3rd Battalion", sub: "364th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-364-k",
            label: "Company K",
            station: "Éclisfontaine · France",
            group: "3rd Battalion",
            info: description["1-361-a"],
            history: "On 28 September 1918 Pfc. Harry H. Palmer of Company K and five other volunteers went beyond the front line to retrieve wounded men.",
            stages: [
                {symbol: "US.48.inf.reg.364", year: "1917", title: "364th Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@3-364-inf", year: "1918", title: "3rd Battalion", sub: "364th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "3-364-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.364", year: "1917", title: "364th Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@3-364-inf", year: "1918", title: "3rd Battalion", sub: "364th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-364-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-361-a"],
            stages: [
                {symbol: "US.48.inf.reg.364", year: "1917", title: "364th Infantry", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@3-364-inf", year: "1918", title: "3rd Battalion", sub: "364th Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["363-inf", "348-mg"],
        links: [
          [source[5], "U.S. Army · Medal of Honor citations"],
          [source[18], "Clay · Regimental and battalion stations"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "348-mg": {
        name: "348th Machine Gun Battalion",
        origin: "Camp Lewis · Washington",
        stages: [
          {symbol: "US.48.mg.bn.348", year: "1917", title: "348th Machine Gun Battalion", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@348-mg", year: "1918", title: "348th Machine Gun Battalion", sub: "182nd Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["182nd Brigade", "The battalion served with the 363rd and 364th in the 182nd Brigade. In October the other infantry brigade fought on attachment after the division left the front."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "348-mg-a",
            label: "Company A",
            station: "348th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["361-inf-mg"],
            stages: [
                {symbol: "@348-mg", year: "1918", title: "348th Machine Gun Battalion", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "348-mg-b",
            label: "Company B",
            station: "348th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["361-inf-mg"],
            stages: [
                {symbol: "@348-mg", year: "1918", title: "348th Machine Gun Battalion", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "348-mg-c",
            label: "Company C",
            station: "348th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["361-inf-mg"],
            stages: [
                {symbol: "@348-mg", year: "1918", title: "348th Machine Gun Battalion", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "348-mg-d",
            label: "Company D",
            station: "348th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["361-inf-mg"],
            stages: [
                {symbol: "@348-mg", year: "1918", title: "348th Machine Gun Battalion", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["363-inf", "364-inf"],
        links: [
          [source[1], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "166th Field Artillery Brigade",
        origin: "Camp Lewis · Washington",
        stages: [
          {symbol: "US.48.art.bde.166", year: "1917", title: "166th Field Artillery Brigade", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@artillery", year: "1918", title: "166th Field Artillery Brigade", sub: "91st Division", ref: source[0]},
          {symbol: "US.48.art.bde.166", year: "1922", title: "166th Field Artillery Brigade", sub: "San Francisco, CA · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["Corps artillery", "The brigade served in army reserve during the last week of the war. The headquarters and two regiments then entered Germany as VII Corps artillery."],
          ["1918 organization", "346th Field Artillery, 347th Field Artillery, 348th Field Artillery and the 316th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[17], "Army War College · Service record"],
          [source[1], "Army War College · Artillery training"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[4], "166th Field Artillery Brigade · 1922"]
        ]
      },
      "346-fa": {
        name: "346th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.reg.346", year: "1917", title: "346th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@346-fa", year: "1918", title: "346th Field Artillery", sub: "75 mm guns · 166th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.346", year: "1922", title: "346th Field Artillery", sub: "San Francisco, CA · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["Near Bordeaux", "The 346th trained south of Bordeaux with the 347th. It stayed behind when the brigade entered Germany and sailed from Brest on 2 January 1919."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "346-fa-hq",
            label: "HQ Company",
            station: "346th Field Artillery",
            group: "Regimental companies",
            info: description["346-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.346", year: "1917", title: "346th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]}
              ],
            ref: source[20]
          },
          {
            id: "346-fa-supply",
            label: "Supply Company",
            station: "346th Field Artillery",
            group: "Regimental companies",
            info: description["346-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.346", year: "1917", title: "346th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]}
              ],
            ref: source[20]
          },
          {
            id: "1-346-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-346-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.346", year: "1917", title: "346th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@1-346-fa", year: "1918", title: "1st Battalion", sub: "346th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "1-346-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-346-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.346", year: "1917", title: "346th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@1-346-fa", year: "1918", title: "1st Battalion", sub: "346th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "1-346-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-346-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.346", year: "1917", title: "346th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@1-346-fa", year: "1918", title: "1st Battalion", sub: "346th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "2-346-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-346-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.346", year: "1917", title: "346th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@2-346-fa", year: "1918", title: "2nd Battalion", sub: "346th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "2-346-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-346-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.346", year: "1917", title: "346th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@2-346-fa", year: "1918", title: "2nd Battalion", sub: "346th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "2-346-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-346-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.346", year: "1917", title: "346th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@2-346-fa", year: "1918", title: "2nd Battalion", sub: "346th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          }
        ],
        related: ["347-fa", "348-fa", "316-mortar"],
        links: [
          [source[17], "Army War College · Service record"],
          [source[1], "Army War College · Artillery training"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[20], "AEF organization tables · 1918"],
          [source[4], "346th Field Artillery · 1922"]
        ]
      },
      "347-fa": {
        name: "347th Field Artillery",
        origin: "4.7-inch guns",
        stages: [
          {symbol: "US.48.art.reg.347", year: "1917", title: "347th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@347-fa", year: "1918", title: "347th Field Artillery", sub: "4.7-inch guns · 166th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.347", year: "1922", title: "347th Field Artillery", sub: "Los Angeles, CA · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["4.7-inch guns", "The Army lists 4.7-inch guns for this regiment. It trained south of Bordeaux and later served in Germany with VII Corps near Wittlich."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 4.7-inch guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "347-fa-hq",
            label: "HQ Company",
            station: "347th Field Artillery",
            group: "Regimental companies",
            info: description["346-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.347", year: "1917", title: "347th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]}
              ],
            ref: source[20]
          },
          {
            id: "347-fa-supply",
            label: "Supply Company",
            station: "347th Field Artillery",
            group: "Regimental companies",
            info: description["346-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.347", year: "1917", title: "347th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]}
              ],
            ref: source[20]
          },
          {
            id: "1-347-fa-a",
            label: "Battery A",
            station: "4.7-inch guns",
            group: "1st Battalion",
            info: description["1-347-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.347", year: "1917", title: "347th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@1-347-fa", year: "1918", title: "1st Battalion", sub: "347th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "1-347-fa-b",
            label: "Battery B",
            station: "4.7-inch guns",
            group: "1st Battalion",
            info: description["1-347-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.347", year: "1917", title: "347th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@1-347-fa", year: "1918", title: "1st Battalion", sub: "347th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "2-347-fa-c",
            label: "Battery C",
            station: "4.7-inch guns",
            group: "2nd Battalion",
            info: description["1-347-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.347", year: "1917", title: "347th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@2-347-fa", year: "1918", title: "2nd Battalion", sub: "347th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "2-347-fa-d",
            label: "Battery D",
            station: "4.7-inch guns",
            group: "2nd Battalion",
            info: description["1-347-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.347", year: "1917", title: "347th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@2-347-fa", year: "1918", title: "2nd Battalion", sub: "347th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "3-347-fa-e",
            label: "Battery E",
            station: "4.7-inch guns",
            group: "3rd Battalion",
            info: description["1-347-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.347", year: "1917", title: "347th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@3-347-fa", year: "1918", title: "3rd Battalion", sub: "347th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "3-347-fa-f",
            label: "Battery F",
            station: "4.7-inch guns",
            group: "3rd Battalion",
            info: description["1-347-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.347", year: "1917", title: "347th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@3-347-fa", year: "1918", title: "3rd Battalion", sub: "347th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          }
        ],
        related: ["346-fa", "348-fa", "316-mortar"],
        links: [
          [source[17], "Army War College · Service record"],
          [source[1], "Army War College · Artillery training"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[20], "AEF organization tables · 1918"],
          [source[4], "347th Field Artillery · 1922"]
        ]
      },
      "348-fa": {
        name: "348th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "US.48.art.reg.348", year: "1917", title: "348th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@348-fa", year: "1918", title: "348th Field Artillery", sub: "155 mm howitzers · 166th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.348", year: "1922", title: "348th Field Artillery", sub: "Los Angeles, CA · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["Heavy howitzers", "The 348th trained in the Clermont-Ferrand area. It accompanied the 347th into Germany in December to serve as corps artillery."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "348-fa-hq",
            label: "HQ Company",
            station: "348th Field Artillery",
            group: "Regimental companies",
            info: description["346-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.348", year: "1917", title: "348th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]}
              ],
            ref: source[20]
          },
          {
            id: "348-fa-supply",
            label: "Supply Company",
            station: "348th Field Artillery",
            group: "Regimental companies",
            info: description["346-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.348", year: "1917", title: "348th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]}
              ],
            ref: source[20]
          },
          {
            id: "1-348-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-348-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.348", year: "1917", title: "348th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@1-348-fa", year: "1918", title: "1st Battalion", sub: "348th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "1-348-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-348-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.348", year: "1917", title: "348th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@1-348-fa", year: "1918", title: "1st Battalion", sub: "348th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "2-348-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-348-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.348", year: "1917", title: "348th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@2-348-fa", year: "1918", title: "2nd Battalion", sub: "348th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "2-348-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-348-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.348", year: "1917", title: "348th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@2-348-fa", year: "1918", title: "2nd Battalion", sub: "348th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "3-348-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-348-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.348", year: "1917", title: "348th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@3-348-fa", year: "1918", title: "3rd Battalion", sub: "348th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "3-348-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-348-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.348", year: "1917", title: "348th Field Artillery", sub: "Camp Lewis · Washington", ref: source[6]},
                {symbol: "@3-348-fa", year: "1918", title: "3rd Battalion", sub: "348th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          }
        ],
        related: ["346-fa", "347-fa", "316-mortar"],
        links: [
          [source[17], "Army War College · Service record"],
          [source[1], "Army War College · Artillery training"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[20], "AEF organization tables · 1918"],
          [source[4], "348th Field Artillery · 1922"]
        ]
      },
      "316-mortar": {
        name: "316th Trench Mortar Battery",
        origin: "Camp Lewis · Washington",
        stages: [
          {symbol: "US.48.art.co.316", year: "1917", title: "316th Trench Mortar Battery", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@316-mortar", year: "1918", title: "316th Trench Mortar Battery", sub: "166th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Detached from the column", "The battery stayed behind with the 346th Field Artillery when the brigade entered Germany. It sailed from Saint-Nazaire on 23 February 1919."]
        ],
        caption: "",
        rows: [
          {
            id: "316-mortar-battery",
            label: "Mortar Battery",
            station: "166th Field Artillery Brigade",
            group: "Wartime organization",
            info: description["316-mortar-battery"],
            stages: [
                {symbol: "US.48.art.co.316", year: "1917", title: "316th Trench Mortar Battery", sub: "Camp Lewis · Washington", ref: source[6]}
              ],
            ref: source[20]
          }
        ],
        related: ["346-fa", "347-fa", "348-fa"],
        links: [
          [source[17], "Army War College · Service record"],
          [source[1], "Army War College · Artillery training"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[20], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "91st Division headquarters",
        stages: [
          {symbol: "US.48.hq.div.91", year: "1917", title: "91st Division headquarters", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "91st Division · Support units", ref: source[0]}
        ],
        body: [
          ["Division troops", "The 346th Machine Gun Battalion remained a division asset when the 347th deployed with the 361st Infantry. The other division troops were the 316th Engineers and 316th Field Signal Battalion."]
        ],
        rows: [],
        links: [
          [source[2], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"]
        ]
      },
      "346-mg": {
        name: "346th Machine Gun Battalion",
        origin: "Camp Lewis · Washington",
        stages: [
          {symbol: "US.48.mg.bn.346", year: "1917", title: "346th Machine Gun Battalion", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@346-mg", year: "1918", title: "346th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Division machine guns", "The division controlled the 346th directly. In October the 347th moved with the 361st Infantry to the 32nd Division while the 348th served the 182nd Brigade."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "346-mg-a",
            label: "Company A",
            station: "346th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["346-mg-a"],
            stages: [
                {symbol: "@346-mg", year: "1918", title: "346th Machine Gun Battalion", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "346-mg-b",
            label: "Company B",
            station: "346th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["346-mg-a"],
            stages: [
                {symbol: "@346-mg", year: "1918", title: "346th Machine Gun Battalion", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["316-eng", "316-sig"],
        links: [
          [source[2], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "316-eng": {
        name: "316th Engineers",
        origin: "Camp Lewis · Washington",
        stages: [
          {symbol: "US.48.eng.reg.316", year: "1917", title: "316th Engineers", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@316-eng", year: "1918", title: "316th Engineers", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.eng.reg.316", year: "1922", title: "316th Engineers", sub: "Los Angeles, CA · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["Regiment and train", "The 316th formed at Camp Lewis. Its engineer train belonged to division trains while the regiment reported through division troops. The reserve regiment later made its home in Los Angeles."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-316-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-316-eng-a"],
            stages: [
                {symbol: "@316-eng", year: "1918", title: "316th Engineers", sub: "Parent unit · 91st Division", ref: source[0]},
                {symbol: "@1-316-eng", year: "1918", title: "1st Battalion", sub: "316th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-316-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-316-eng-a"],
            stages: [
                {symbol: "@316-eng", year: "1918", title: "316th Engineers", sub: "Parent unit · 91st Division", ref: source[0]},
                {symbol: "@1-316-eng", year: "1918", title: "1st Battalion", sub: "316th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-316-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-316-eng-a"],
            stages: [
                {symbol: "@316-eng", year: "1918", title: "316th Engineers", sub: "Parent unit · 91st Division", ref: source[0]},
                {symbol: "@1-316-eng", year: "1918", title: "1st Battalion", sub: "316th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-316-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-316-eng-a"],
            stages: [
                {symbol: "@316-eng", year: "1918", title: "316th Engineers", sub: "Parent unit · 91st Division", ref: source[0]},
                {symbol: "@2-316-eng", year: "1918", title: "2nd Battalion", sub: "316th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-316-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-316-eng-a"],
            stages: [
                {symbol: "@316-eng", year: "1918", title: "316th Engineers", sub: "Parent unit · 91st Division", ref: source[0]},
                {symbol: "@2-316-eng", year: "1918", title: "2nd Battalion", sub: "316th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-316-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-316-eng-a"],
            stages: [
                {symbol: "@316-eng", year: "1918", title: "316th Engineers", sub: "Parent unit · 91st Division", ref: source[0]},
                {symbol: "@2-316-eng", year: "1918", title: "2nd Battalion", sub: "316th Engineers", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["316-eng-train"],
        links: [
          [source[0], "Army War College · Service record"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"],
          [source[4], "316th Engineers · 1922"]
        ]
      },
      "316-sig": {
        name: "316th Field Signal Battalion",
        origin: "Camp Lewis · Washington",
        stages: [
          {symbol: "US.48.sig.bn.316", year: "1917", title: "316th Field Signal Battalion", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@316-sig", year: "1918", title: "316th Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Field communications", "The signal battalion served the division in France and Flanders. The move to the Group of Armies of Flanders in October took headquarters toward Ypres."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "316-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["316-sig-a"],
            stages: [
                {symbol: "@316-sig", year: "1918", title: "316th Field Signal Battalion", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "316-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["316-sig-b"],
            stages: [
                {symbol: "@316-sig", year: "1918", title: "316th Field Signal Battalion", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "316-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["316-sig-c"],
            stages: [
                {symbol: "@316-sig", year: "1918", title: "316th Field Signal Battalion", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["346-mg", "316-eng"],
        links: [
          [source[2], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "Camp Lewis · Washington",
        stages: [
          {symbol: "US.48.trn.unit.91", year: "1917", title: "Division trains", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "91st Division · Support units", ref: source[0]}
        ],
        body: [
          ["Transport and support", "The supply train and military police crossed in the later sailing group with the artillery. The other trains sailed with the main body."]
        ],
        rows: [],
        links: [
          [source[6], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "316-mp": {
        name: "316th Train Headquarters and Military Police",
        origin: "Train HQ and military police",
        stages: [
          {symbol: "US.48.mp.unit.316", year: "1917", title: "Train HQ and military police", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@316-mp", year: "1918", title: "316th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Route control", "The train headquarters and military police sailed on 14 July with the 316th Supply Train and landed in England on 26 July."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "316-mp-1",
            label: "1st MP Company",
            station: "316th Train Headquarters and Military Police",
            group: "Military police",
            info: description["316-mp-1"],
            stages: [
                {symbol: "@316-mp", year: "1918", title: "316th Train Headquarters and Military Police", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "316-mp-2",
            label: "2nd MP Company",
            station: "316th Train Headquarters and Military Police",
            group: "Military police",
            info: description["316-mp-1"],
            stages: [
                {symbol: "@316-mp", year: "1918", title: "316th Train Headquarters and Military Police", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[6], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "316-ammo": {
        name: "316th Ammunition Train",
        origin: "Camp Lewis · Washington",
        stages: [
          {symbol: "US.48.ammo.unit.316", year: "1917", title: "316th Ammunition Train", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@316-ammo", year: "1918", title: "316th Ammunition Train", sub: "Division trains", ref: source[0]},
          {symbol: "US.48.ammo.unit.316", year: "1922", title: "316th Ammunition Train", sub: "San Francisco, CA · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["Ammunition columns", "The ammunition train crossed separately from the artillery brigade. The 91st later drew temporary support from other divisions’ ammunition trains in France and Flanders."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "316-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["316-ammo-a"],
            stages: [
                {symbol: "@316-ammo", year: "1918", title: "316th Ammunition Train", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "316-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["316-ammo-a"],
            stages: [
                {symbol: "@316-ammo", year: "1918", title: "316th Ammunition Train", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "316-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["316-ammo-a"],
            stages: [
                {symbol: "@316-ammo", year: "1918", title: "316th Ammunition Train", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "316-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["316-ammo-a"],
            stages: [
                {symbol: "@316-ammo", year: "1918", title: "316th Ammunition Train", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "316-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["316-ammo-e"],
            stages: [
                {symbol: "@316-ammo", year: "1918", title: "316th Ammunition Train", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "316-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["316-ammo-e"],
            stages: [
                {symbol: "@316-ammo", year: "1918", title: "316th Ammunition Train", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "316-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["316-ammo-g"],
            stages: [
                {symbol: "@316-ammo", year: "1918", title: "316th Ammunition Train", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[0], "Army War College · Service record"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"],
          [source[4], "316th Ammunition Train · 1922"]
        ]
      },
      "316-supply": {
        name: "316th Supply Train",
        origin: "Camp Lewis · Washington",
        stages: [
          {symbol: "US.48.sup.unit.316", year: "1917", title: "316th Supply Train", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@316-supply", year: "1918", title: "316th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Supply columns", "The supply train sailed with the military police and the 166th Field Artillery Brigade on 14 July. They reached England on 26 July."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "316-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["316-supply-a"],
            stages: [
                {symbol: "@316-supply", year: "1918", title: "316th Supply Train", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "316-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["316-supply-a"],
            stages: [
                {symbol: "@316-supply", year: "1918", title: "316th Supply Train", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "316-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["316-supply-a"],
            stages: [
                {symbol: "@316-supply", year: "1918", title: "316th Supply Train", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "316-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["316-supply-a"],
            stages: [
                {symbol: "@316-supply", year: "1918", title: "316th Supply Train", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "316-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["316-supply-a"],
            stages: [
                {symbol: "@316-supply", year: "1918", title: "316th Supply Train", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "316-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["316-supply-a"],
            stages: [
                {symbol: "@316-supply", year: "1918", title: "316th Supply Train", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[6], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "316-eng-train": {
        name: "316th Engineer Train",
        origin: "316th Engineers",
        stages: [
          {symbol: "US.48.eng.unit.316", year: "1917", title: "316th Engineer Train", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@316-eng-train", year: "1918", title: "316th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Engineer transport", "The transport element formed part of the 316th trains. The corresponding regiment appears among division troops. Both bore the same number as the signal battalion."]
        ],
        caption: "",
        rows: [
          {
            id: "316-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["316-eng-train-train"],
            stages: [
                {symbol: "US.48.eng.unit.316", year: "1917", title: "316th Engineer Train", sub: "Camp Lewis · Washington", ref: source[6]}
              ],
            ref: source[8]
          }
        ],
        related: ["316-eng"],
        links: [
          [source[0], "Army War College · Service record"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "316-san": {
        name: "316th Sanitary Train",
        origin: "Camp Lewis · Washington",
        stages: [
          {symbol: "US.48.med.unit.316", year: "1917", title: "316th Sanitary Train", sub: "Camp Lewis · Washington", ref: source[6]},
          {symbol: "@316-san", year: "1918", title: "316th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Medical service", "The medical roster paired ambulance companies 361 through 364 with four field hospitals of the same numbers."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 364 and Field Hospital 364 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "316-san-amb-361",
            label: "Ambulance Co. 361",
            station: "Waereghem · Belgium",
            group: "Ambulance companies",
            info: description["316-san-amb-361"],
            history: "A detachment crossed the Lys on 31 October 1918 and opened a dressing station by a railway crossing. On 1 November the company opened a station at Waereghem and moved it to Leeuwken hours later.",
            stages: [
                {symbol: "@316-san", year: "1918", title: "316th Sanitary Train", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "316-san-amb-362",
            label: "Ambulance Co. 362",
            station: "Audenarde · Belgium",
            group: "Ambulance companies",
            info: description["316-san-amb-361"],
            history: "The company advanced from Château Mooregem to Audenarde on 10 November. Litter bearers carried patients across a footbridge from its station to Ambulance Company 361.",
            stages: [
                {symbol: "@316-san", year: "1918", title: "316th Sanitary Train", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "316-san-amb-363",
            label: "Ambulance Co. 363",
            station: "Eename · Belgium",
            group: "Ambulance companies",
            info: description["316-san-amb-361"],
            history: "After duty in reserve at Oyghem, the company moved to Waereghem on 2 November. Its dressing station crossed the Scheldt from Ruybroek to Eename on 10 November.",
            stages: [
                {symbol: "@316-san", year: "1918", title: "316th Sanitary Train", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "316-san-amb-364",
            label: "Ambulance Co. 364",
            station: "Château Mooregem · Belgium",
            group: "Ambulance companies",
            info: description["316-san-amb-364"],
            history: "On 3 November one noncommissioned officer and four privates opened a temporary forward station near the château. Most of the company withdrew to Waereghem that afternoon.",
            stages: [
                {symbol: "@316-san", year: "1918", title: "316th Sanitary Train", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "316-hosp-fh-361",
            label: "Field Hospital 361",
            station: "Roulers · Belgium",
            group: "Field hospitals",
            info: description["316-hosp-fh-361"],
            history: "On 31 October the hospital operated in a convent at Roulers while two other field hospitals worked near Oyghem.",
            stages: [
                {symbol: "@316-san", year: "1918", title: "316th Sanitary Train", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "316-hosp-fh-362",
            label: "Field Hospital 362",
            station: "Oyghem · Belgium",
            group: "Field hospitals",
            info: description["316-hosp-fh-361"],
            history: "The hospital treated surgical patients north of Oyghem on 31 October. Long distances to evacuation hospitals meant that division surgeons had to perform more operations locally.",
            stages: [
                {symbol: "@316-san", year: "1918", title: "316th Sanitary Train", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "316-hosp-fh-363",
            label: "Field Hospital 363",
            station: "Waereghem · Belgium",
            group: "Field hospitals",
            info: description["316-hosp-fh-361"],
            history: "The hospital handled triage and gas casualties north of Oyghem on 31 October. At Waereghem it received patients evacuated across the Scheldt on 10 November.",
            stages: [
                {symbol: "@316-san", year: "1918", title: "316th Sanitary Train", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "316-hosp-fh-364",
            label: "Field Hospital 364",
            station: "Audenarde · Belgium",
            group: "Field hospitals",
            info: description["316-hosp-fh-364"],
            history: "On 11 November ambulances used the bridge at Audenarde to bring casualties directly from the dressing stations to this hospital.",
            stages: [
                {symbol: "@316-san", year: "1918", title: "316th Sanitary Train", sub: "Parent unit · 91st Division", ref: source[0]}
              ],
            ref: source[21]
          }
        ],
        links: [
          [source[0], "Army War College · Service record"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"],
          [source[22], "Army Medical Department · Sanitary train organization, chapter IV"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[23]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[23]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[23]}
              ],
            ref: source[23]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[23], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
