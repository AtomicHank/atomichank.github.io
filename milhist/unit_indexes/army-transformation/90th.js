// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=421",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=425",
    /* 2 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=427",
    /* 3 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=295",
    /* 4 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=296",
    /* 5 */ "https://www.90thdivisionassoc.org/History/UnitHistories/PDF/WW1/357%20Inf%20Regt.pdf#page=1",
    /* 6 */ "https://www.90thdivisionassoc.org/History/UnitHistories/PDF/WW1/358%20Inf%20Regt.pdf#page=1",
    /* 7 */ "https://www.90thdivisionassoc.org/History/UnitHistories/PDF/WW1/360%20Inf%20Regt.pdf#page=1",
    /* 8 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=423",
    /* 9 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 10 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 11 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=424",
    /* 12 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=369",
    /* 13 */ "https://www.90thdivisionassoc.org/History/UnitHistories/PDF/WW1/358%20Inf%20Regt.pdf#page=5",
    /* 14 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=509",
    /* 15 */ "https://www.90thdivisionassoc.org/History/UnitHistories/PDF/WW1/357%20Inf%20Regt.pdf#page=7",
    /* 16 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 17 */ "https://www.90thdivisionassoc.org/History/UnitHistories/PDF/WW1/358%20Inf%20Regt.pdf#page=7",
    /* 18 */ "https://www.90thdivisionassoc.org/History/UnitHistories/PDF/WW1/360%20Inf%20Regt.pdf#page=14",
    /* 19 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=510",
    /* 20 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=511",
    /* 21 */ "https://www.90thdivisionassoc.org/History/UnitHistories/PDF/WW1/360%20Inf%20Regt.pdf#page=19",
    /* 22 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 23 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=429",
    /* 24 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 25 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter32/",
    /* 26 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "357-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "357-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "357-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-357-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "343-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "343-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-343-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-345-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "315-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "343-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-315-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "315-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "315-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "315-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "315-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "315-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "315-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "315-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "315-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "315-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "315-san-amb-357": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "315-san-amb-360": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "315-hosp-fh-357": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "315-hosp-fh-360": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 90,
    name: "90th Division",
    subtitle: "Texas–Oklahoma Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "179th Infantry Brigade", ["357-inf", "358-inf", "344-mg"]],
        ["brigade-2", "180th Infantry Brigade", ["359-inf", "360-inf", "345-mg"]],
        ["artillery", "165th Field Artillery Brigade", ["343-fa", "344-fa", "345-fa", "315-mortar"]],
        ["troop-title", "Division troops", ["343-mg", "315-eng", "315-sig"]],
        ["trains", "Division trains", ["315-mp", "315-ammo", "315-supply", "315-eng-train", "315-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "179th Brigade", "180th Brigade", "165th Artillery", "Division troops", "Trains"],
    notes: [
        "The original draft drew on Texas and Oklahoma. Officers came from the Regular Army and the training camp at Leon Springs. In May 1918 men from Illinois, Minnesota and the Dakotas arrived from Camp Dodge.",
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
        [source[5], "357th Infantry · Regimental history"],
        [source[6], "358th Infantry · Regimental history"],
        [source[7], "360th Infantry · Regimental history"],
        [source[8], "Army War College · Formation and movements"],
        [source[9], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Divisions/1918/90ID/patch.png",
    markers: {
      "hq": "../US%20Divisions/1918/90ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/90ID/units/brigade-1.png",
      "357-inf": "../US%20Divisions/1918/90ID/units/357-inf.png",
      "1-357-inf": "../US%20Divisions/1918/90ID/units/1-357.png",
      "2-357-inf": "../US%20Divisions/1918/90ID/units/2-357.png",
      "3-357-inf": "../US%20Divisions/1918/90ID/units/3-357.png",
      "358-inf": "../US%20Divisions/1918/90ID/units/358-inf.png",
      "1-358-inf": "../US%20Divisions/1918/90ID/units/1-358.png",
      "2-358-inf": "../US%20Divisions/1918/90ID/units/2-358.png",
      "3-358-inf": "../US%20Divisions/1918/90ID/units/3-358.png",
      "344-mg": "../US%20Divisions/1918/90ID/units/344-mg.png",
      "brigade-2": "../US%20Divisions/1918/90ID/units/brigade-2.png",
      "359-inf": "../US%20Divisions/1918/90ID/units/359-inf.png",
      "1-359-inf": "../US%20Divisions/1918/90ID/units/1-359.png",
      "2-359-inf": "../US%20Divisions/1918/90ID/units/2-359.png",
      "3-359-inf": "../US%20Divisions/1918/90ID/units/3-359.png",
      "360-inf": "../US%20Divisions/1918/90ID/units/360-inf.png",
      "1-360-inf": "../US%20Divisions/1918/90ID/units/1-360.png",
      "2-360-inf": "../US%20Divisions/1918/90ID/units/2-360.png",
      "3-360-inf": "../US%20Divisions/1918/90ID/units/3-360.png",
      "345-mg": "../US%20Divisions/1918/90ID/units/345-mg.png",
      "artillery": "../US%20Divisions/1918/90ID/units/artillery.png",
      "343-fa": "../US%20Divisions/1918/90ID/units/343-fa.png",
      "1-343-fa": "../US%20Divisions/1918/90ID/units/1-343-fa.png",
      "2-343-fa": "../US%20Divisions/1918/90ID/units/2-343-fa.png",
      "344-fa": "../US%20Divisions/1918/90ID/units/344-fa.png",
      "1-344-fa": "../US%20Divisions/1918/90ID/units/1-344-fa.png",
      "2-344-fa": "../US%20Divisions/1918/90ID/units/2-344-fa.png",
      "345-fa": "../US%20Divisions/1918/90ID/units/345-fa.png",
      "1-345-fa": "../US%20Divisions/1918/90ID/units/1-345-fa.png",
      "2-345-fa": "../US%20Divisions/1918/90ID/units/2-345-fa.png",
      "3-345-fa": "../US%20Divisions/1918/90ID/units/3-345-fa.png",
      "315-mortar": "../US%20Divisions/1918/90ID/units/315-mortar.png",
      "trains": "../US%20Divisions/1918/90ID/units/trains.png",
      "315-mp": "../US%20Divisions/1918/90ID/units/315-mp.png",
      "315-ammo": "../US%20Divisions/1918/90ID/units/315-ammo.png",
      "315-supply": "../US%20Divisions/1918/90ID/units/315-supply.png",
      "315-eng-train": "../US%20Divisions/1918/90ID/units/315-eng-train.png",
      "315-san": "../US%20Divisions/1918/90ID/units/315-san.png",
      "troop-title": "../US%20Divisions/1918/90ID/units/troop-title.png",
      "343-mg": "../US%20Divisions/1918/90ID/units/343-mg.png",
      "315-eng": "../US%20Divisions/1918/90ID/units/315-eng.png",
      "1-315-eng": "../US%20Divisions/1918/90ID/units/1-315-eng.png",
      "2-315-eng": "../US%20Divisions/1918/90ID/units/2-315-eng.png",
      "315-sig": "../US%20Divisions/1918/90ID/units/315-sig.png",
      "hq-troop": "../US%20Divisions/1918/90ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "90th Division",
        origin: "National Army",
        stages: [
          {symbol: "US.48.inf.div.90", year: "5 Aug 1917", title: "National Army", sub: "War Department authorization", ref: source[8]},
          {symbol: "US.48.hq.div.90", year: "25 Aug 1917", title: "90th Division", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@hq", year: "1918", title: "90th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "US.48.hq.div.90", year: "8 Aug 1921", title: "90th Division", sub: "Fort Sam Houston, TX · Organized Reserve", ref: source[3]}
        ],
        body: [
          ["Mobilization", "Henry T. Allen took command at Camp Travis. The original draft drew on Texas and Oklahoma. Officers came from the Regular Army and the training camp at Leon Springs. In May 1918 men from Illinois, Minnesota and the Dakotas arrived from Camp Dodge."],
          ["Demobilization and return to the reserve", "The Army demobilized division headquarters on 17 June 1919 at Camp Bowie. It reconstituted the division in the Organized Reserve on 24 June 1921. Headquarters opened in the corps area library at Fort Sam Houston before moving into San Antonio in September."],
          ["1918 order of battle", "At Saint-Mihiel the 90th Division drew support from the 78th Division’s artillery and a battalion of the 82nd Division’s 328th Infantry."]
        ],
        rows: [],
        links: [
          [source[3], "Clay · Interwar division history"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "Camp Travis · Texas",
        stages: [
          {symbol: "US.48.hq.co.HQ.90", year: "1917", title: "Headquarters Troop", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "90th Division headquarters", ref: source[0]}
        ],
        body: [
          ["Headquarters service", "The headquarters sailed on 21 June and landed at Le Havre on 7 July. It occupied Aignay-le-Duc in the 14th Training Area."]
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
                {symbol: "US.48.hq.co.HQ.90", year: "1917", title: "Headquarters Troop", sub: "Camp Travis · Texas", ref: source[8]}
              ],
            ref: source[10]
          }
        ],
        links: [
          [source[11], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "179th Infantry Brigade",
        origin: "Camp Travis · Texas",
        stages: [
          {symbol: "US.48.inf.bde.179", year: "1917", title: "179th Infantry Brigade", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@brigade-1", year: "1918", title: "179th Infantry Brigade", sub: "90th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.179", year: "1921", title: "179th Brigade", sub: "Fort Worth, TX · Organized Reserve", ref: source[12]}
        ],
        body: [
          ["Oklahoma brigade", "The division initially grouped the Oklahoma draftees in the 179th. The 358th tried to keep men from the same counties together."],
          ["1918 organization", "357th Infantry, 358th Infantry and the 344th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[13], "90th Division Association · Regimental history"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[12], "179th Brigade · 1921"]
        ]
      },
      "357-inf": {
        name: "357th Infantry",
        origin: "Camp Travis · Texas",
        stages: [
          {symbol: "US.48.inf.reg.357", year: "1917", title: "357th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@357-inf", year: "1918", title: "357th Infantry", sub: "179th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.357", year: "1921", title: "357th Infantry", sub: "San Antonio, TX · Organized Reserve", ref: source[14]}
        ],
        body: [
          ["Aignay-le-Duc", "In July regimental headquarters and its headquarters company occupied Aignay-le-Duc. The other companies spread across villages in the 14th Training Area."],
          ["Reserve battalions", "The Army reconstituted the regiment in the Organized Reserve in 1921. Regimental headquarters opened in San Antonio. In numerical order the three battalion headquarters were in San Antonio, Austin and Brownsville."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "357-inf-hq",
            label: "HQ Company",
            station: "Aignay-le-Duc · July",
            group: "Regimental companies",
            info: description["357-inf-hq"],
            history: "The regimental account places the company at Aignay-le-Duc during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.357", year: "1917", title: "357th Infantry", sub: "Camp Travis · Texas", ref: source[8]}
              ],
            ref: source[15]
          },
          {
            id: "357-inf-mg",
            label: "Machine Gun Company",
            station: "Driesine · July",
            group: "Regimental companies",
            info: description["357-inf-mg"],
            history: "The regimental account places the company at Driesine during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.357", year: "1917", title: "357th Infantry", sub: "Camp Travis · Texas", ref: source[8]}
              ],
            ref: source[15]
          },
          {
            id: "357-inf-supply",
            label: "Supply Company",
            station: "Bellenod to Beaunotte · July",
            group: "Regimental companies",
            info: description["357-inf-supply"],
            history: "The supply company moved from Bellenod to Beaunotte about 25 July.",
            stages: [
                {symbol: "US.48.inf.reg.357", year: "1917", title: "357th Infantry", sub: "Camp Travis · Texas", ref: source[8]}
              ],
            ref: source[15]
          },
          {
            id: "1-357-a",
            label: "Company A",
            station: "Cosne · July",
            group: "1st Battalion",
            info: description["1-357-a"],
            history: "The regimental account places the company at Cosne during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.357", year: "1917", title: "357th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@1-357-inf", year: "1918", title: "1st Battalion", sub: "357th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-357-b",
            label: "Company B",
            station: "Quemigny · July",
            group: "1st Battalion",
            info: description["1-357-a"],
            history: "The regimental account places the company at Quemigny during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.357", year: "1917", title: "357th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@1-357-inf", year: "1918", title: "1st Battalion", sub: "357th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-357-c",
            label: "Company C",
            station: "Quemigny-Rote · July",
            group: "1st Battalion",
            info: description["1-357-a"],
            history: "The regimental account places the company at Quemigny-Rote during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.357", year: "1917", title: "357th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@1-357-inf", year: "1918", title: "1st Battalion", sub: "357th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-357-d",
            label: "Company D",
            station: "Quemigny-Rote · July",
            group: "1st Battalion",
            info: description["1-357-a"],
            history: "The regimental account places the company at Quemigny-Rote during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.357", year: "1917", title: "357th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@1-357-inf", year: "1918", title: "1st Battalion", sub: "357th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-357-e",
            label: "Company E",
            station: "Bellenod · July",
            group: "2nd Battalion",
            info: description["1-357-a"],
            history: "The regimental account places the company at Bellenod during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.357", year: "1917", title: "357th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@2-357-inf", year: "1918", title: "2nd Battalion", sub: "357th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-357-f",
            label: "Company F",
            station: "Meulson · July",
            group: "2nd Battalion",
            info: description["1-357-a"],
            history: "The regimental account places the company at Meulson during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.357", year: "1917", title: "357th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@2-357-inf", year: "1918", title: "2nd Battalion", sub: "357th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-357-g",
            label: "Company G",
            station: "Molivilly · July",
            group: "2nd Battalion",
            info: description["1-357-a"],
            history: "The regimental account places the company at Molivilly during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.357", year: "1917", title: "357th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@2-357-inf", year: "1918", title: "2nd Battalion", sub: "357th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-357-h",
            label: "Company H",
            station: "Molivilly · July",
            group: "2nd Battalion",
            info: description["1-357-a"],
            history: "The regimental account places the company at Molivilly during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.357", year: "1917", title: "357th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@2-357-inf", year: "1918", title: "2nd Battalion", sub: "357th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-357-i",
            label: "Company I",
            station: "Bellenod · July",
            group: "3rd Battalion",
            info: description["1-357-a"],
            history: "The regimental account places the company at Bellenod during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.357", year: "1917", title: "357th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@3-357-inf", year: "1918", title: "3rd Battalion", sub: "357th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-357-k",
            label: "Company K",
            station: "Oriony · July",
            group: "3rd Battalion",
            info: description["1-357-a"],
            history: "The regimental account places the company at Oriony during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.357", year: "1917", title: "357th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@3-357-inf", year: "1918", title: "3rd Battalion", sub: "357th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-357-l",
            label: "Company L",
            station: "Saint-Marc-sur-Seine · July",
            group: "3rd Battalion",
            info: description["1-357-a"],
            history: "The regimental account places the company at Saint-Marc-sur-Seine during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.357", year: "1917", title: "357th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@3-357-inf", year: "1918", title: "3rd Battalion", sub: "357th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-357-m",
            label: "Company M",
            station: "Saint-Marc-sur-Seine · July",
            group: "3rd Battalion",
            info: description["1-357-a"],
            history: "The regimental account places the company at Saint-Marc-sur-Seine during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.357", year: "1917", title: "357th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@3-357-inf", year: "1918", title: "3rd Battalion", sub: "357th Infantry", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["358-inf", "344-mg"],
        links: [
          [source[15], "90th Division Association · Regimental history"],
          [source[14], "Clay · Regimental and battalion stations"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "358-inf": {
        name: "358th Infantry",
        origin: "Camp Travis · Texas",
        stages: [
          {symbol: "US.48.inf.reg.358", year: "1917", title: "358th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@358-inf", year: "1918", title: "358th Infantry", sub: "179th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.358", year: "1921", title: "358th Infantry", sub: "Fort Worth, TX · Organized Reserve", ref: source[14]}
        ],
        body: [
          ["County groups", "The regiment tried to keep men from the same county together in its provisional companies. In France the men trained in villages around Minot."],
          ["Reserve battalions", "The Army reconstituted the regiment in the Organized Reserve in 1921. Regimental headquarters opened in Fort Worth. In numerical order the three battalion headquarters were in Fort Worth, Waco and Amarillo."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "358-inf-hq",
            label: "HQ Company",
            station: "Minot · July",
            group: "Regimental companies",
            info: description["357-inf-hq"],
            history: "The regimental account places the company at Minot during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.358", year: "1917", title: "358th Infantry", sub: "Camp Travis · Texas", ref: source[8]}
              ],
            ref: source[17]
          },
          {
            id: "358-inf-mg",
            label: "Machine Gun Company",
            station: "Minot · July",
            group: "Regimental companies",
            info: description["357-inf-mg"],
            history: "The regimental account places the company at Minot during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.358", year: "1917", title: "358th Infantry", sub: "Camp Travis · Texas", ref: source[8]}
              ],
            ref: source[17]
          },
          {
            id: "358-inf-supply",
            label: "Supply Company",
            station: "Minot · July",
            group: "Regimental companies",
            info: description["357-inf-supply"],
            history: "The regimental account places the company at Minot during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.358", year: "1917", title: "358th Infantry", sub: "Camp Travis · Texas", ref: source[8]}
              ],
            ref: source[17]
          },
          {
            id: "1-358-a",
            label: "Company A",
            station: "Minot · July",
            group: "1st Battalion",
            info: description["1-357-a"],
            history: "The regimental account places the company at Minot during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.358", year: "1917", title: "358th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@1-358-inf", year: "1918", title: "1st Battalion", sub: "358th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-358-b",
            label: "Company B",
            station: "Minot · July",
            group: "1st Battalion",
            info: description["1-357-a"],
            history: "The regimental account places the company at Minot during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.358", year: "1917", title: "358th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@1-358-inf", year: "1918", title: "1st Battalion", sub: "358th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-358-c",
            label: "Company C",
            station: "Moitron · July",
            group: "1st Battalion",
            info: description["1-357-a"],
            history: "The regimental account places the company at Moitron during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.358", year: "1917", title: "358th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@1-358-inf", year: "1918", title: "1st Battalion", sub: "358th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-358-d",
            label: "Company D",
            station: "Moitron · July",
            group: "1st Battalion",
            info: description["1-357-a"],
            history: "The regimental account places the company at Moitron during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.358", year: "1917", title: "358th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@1-358-inf", year: "1918", title: "1st Battalion", sub: "358th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-358-e",
            label: "Company E",
            station: "Saint-Broing · July",
            group: "2nd Battalion",
            info: description["1-357-a"],
            history: "The regimental account places the company at Saint-Broing during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.358", year: "1917", title: "358th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@2-358-inf", year: "1918", title: "2nd Battalion", sub: "358th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-358-f",
            label: "Company F",
            station: "Saint-Broing · July",
            group: "2nd Battalion",
            info: description["1-357-a"],
            history: "The regimental account places the company at Saint-Broing during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.358", year: "1917", title: "358th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@2-358-inf", year: "1918", title: "2nd Battalion", sub: "358th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-358-g",
            label: "Company G",
            station: "Saint-Broing · July",
            group: "2nd Battalion",
            info: description["1-357-a"],
            history: "The regimental account places the company at Saint-Broing during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.358", year: "1917", title: "358th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@2-358-inf", year: "1918", title: "2nd Battalion", sub: "358th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-358-h",
            label: "Company H",
            station: "Saint-Broing · July",
            group: "2nd Battalion",
            info: description["1-357-a"],
            history: "The regimental account places the company at Saint-Broing during July training in France.",
            stages: [
                {symbol: "US.48.inf.reg.358", year: "1917", title: "358th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@2-358-inf", year: "1918", title: "2nd Battalion", sub: "358th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-358-i",
            label: "Company I",
            station: "Montmoyen and Essarois · July",
            group: "3rd Battalion",
            info: description["1-357-a"],
            history: "The battalion shared these two villages. The regimental account gives no separate location for each company.",
            stages: [
                {symbol: "US.48.inf.reg.358", year: "1917", title: "358th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@3-358-inf", year: "1918", title: "3rd Battalion", sub: "358th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-358-k",
            label: "Company K",
            station: "Montmoyen and Essarois · July",
            group: "3rd Battalion",
            info: description["1-357-a"],
            history: "The battalion shared these two villages. The regimental account gives no separate location for each company.",
            stages: [
                {symbol: "US.48.inf.reg.358", year: "1917", title: "358th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@3-358-inf", year: "1918", title: "3rd Battalion", sub: "358th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-358-l",
            label: "Company L",
            station: "Montmoyen and Essarois · July",
            group: "3rd Battalion",
            info: description["1-357-a"],
            history: "The battalion shared these two villages. The regimental account gives no separate location for each company.",
            stages: [
                {symbol: "US.48.inf.reg.358", year: "1917", title: "358th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@3-358-inf", year: "1918", title: "3rd Battalion", sub: "358th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-358-m",
            label: "Company M",
            station: "Montmoyen and Essarois · July",
            group: "3rd Battalion",
            info: description["1-357-a"],
            history: "The battalion shared these two villages. The regimental account gives no separate location for each company.",
            stages: [
                {symbol: "US.48.inf.reg.358", year: "1917", title: "358th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@3-358-inf", year: "1918", title: "3rd Battalion", sub: "358th Infantry", ref: source[0]}
              ],
            ref: source[17]
          }
        ],
        related: ["357-inf", "344-mg"],
        links: [
          [source[13], "90th Division Association · Regimental history"],
          [source[14], "Clay · Regimental and battalion stations"],
          [source[17], "July 1918 · Company billets"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "344-mg": {
        name: "344th Machine Gun Battalion",
        origin: "Camp Travis · Texas",
        stages: [
          {symbol: "US.48.mg.bn.344", year: "1917", title: "344th Machine Gun Battalion", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@344-mg", year: "1918", title: "344th Machine Gun Battalion", sub: "179th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["179th Brigade", "The battalion sailed on 21 June alongside division headquarters. It reached London on 8 July while the staff landed in France."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "344-mg-a",
            label: "Company A",
            station: "344th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["357-inf-mg"],
            stages: [
                {symbol: "@344-mg", year: "1918", title: "344th Machine Gun Battalion", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "344-mg-b",
            label: "Company B",
            station: "344th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["357-inf-mg"],
            stages: [
                {symbol: "@344-mg", year: "1918", title: "344th Machine Gun Battalion", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "344-mg-c",
            label: "Company C",
            station: "344th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["357-inf-mg"],
            stages: [
                {symbol: "@344-mg", year: "1918", title: "344th Machine Gun Battalion", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "344-mg-d",
            label: "Company D",
            station: "344th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["357-inf-mg"],
            stages: [
                {symbol: "@344-mg", year: "1918", title: "344th Machine Gun Battalion", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        related: ["357-inf", "358-inf"],
        links: [
          [source[8], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "180th Infantry Brigade",
        origin: "Camp Travis · Texas",
        stages: [
          {symbol: "US.48.inf.bde.180", year: "1917", title: "180th Infantry Brigade", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@brigade-2", year: "1918", title: "180th Infantry Brigade", sub: "90th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.180", year: "1921", title: "180th Brigade", sub: "Houston, TX · Organized Reserve", ref: source[12]}
        ],
        body: [
          ["Texas brigade", "The original plan put the Texas draftees in the 180th. Its two regiments later returned to the reserve roster in Texas."],
          ["1918 organization", "359th Infantry, 360th Infantry and the 345th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[18], "90th Division Association · Regimental history"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[12], "180th Brigade · 1921"]
        ]
      },
      "359-inf": {
        name: "359th Infantry",
        origin: "Camp Travis · Texas",
        stages: [
          {symbol: "US.48.inf.reg.359", year: "1917", title: "359th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@359-inf", year: "1918", title: "359th Infantry", sub: "180th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.359", year: "1921", title: "359th Infantry", sub: "Dallas, TX · Organized Reserve", ref: source[19]}
        ],
        body: [
          ["180th Brigade", "The 359th and 360th formed the infantry of the original Texas brigade at Camp Travis. The 345th provided its machine gun battalion."],
          ["Reserve battalions", "The Army reconstituted the regiment in the Organized Reserve in 1921. Regimental headquarters opened in Dallas. In numerical order the three battalion headquarters were in Dallas, Marshall and Greenville."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "359-inf-hq",
            label: "HQ Company",
            station: "359th Infantry",
            group: "Regimental companies",
            info: description["357-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.359", year: "1917", title: "359th Infantry", sub: "Camp Travis · Texas", ref: source[8]}
              ],
            ref: source[16]
          },
          {
            id: "359-inf-mg",
            label: "Machine Gun Company",
            station: "359th Infantry",
            group: "Regimental companies",
            info: description["357-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.359", year: "1917", title: "359th Infantry", sub: "Camp Travis · Texas", ref: source[8]}
              ],
            ref: source[16]
          },
          {
            id: "359-inf-supply",
            label: "Supply Company",
            station: "359th Infantry",
            group: "Regimental companies",
            info: description["357-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.359", year: "1917", title: "359th Infantry", sub: "Camp Travis · Texas", ref: source[8]}
              ],
            ref: source[16]
          },
          {
            id: "1-359-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-357-a"],
            stages: [
                {symbol: "US.48.inf.reg.359", year: "1917", title: "359th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@1-359-inf", year: "1918", title: "1st Battalion", sub: "359th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-359-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-357-a"],
            stages: [
                {symbol: "US.48.inf.reg.359", year: "1917", title: "359th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@1-359-inf", year: "1918", title: "1st Battalion", sub: "359th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-359-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-357-a"],
            stages: [
                {symbol: "US.48.inf.reg.359", year: "1917", title: "359th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@1-359-inf", year: "1918", title: "1st Battalion", sub: "359th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-359-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-357-a"],
            stages: [
                {symbol: "US.48.inf.reg.359", year: "1917", title: "359th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@1-359-inf", year: "1918", title: "1st Battalion", sub: "359th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-359-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-357-a"],
            stages: [
                {symbol: "US.48.inf.reg.359", year: "1917", title: "359th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@2-359-inf", year: "1918", title: "2nd Battalion", sub: "359th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-359-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-357-a"],
            stages: [
                {symbol: "US.48.inf.reg.359", year: "1917", title: "359th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@2-359-inf", year: "1918", title: "2nd Battalion", sub: "359th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-359-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-357-a"],
            stages: [
                {symbol: "US.48.inf.reg.359", year: "1917", title: "359th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@2-359-inf", year: "1918", title: "2nd Battalion", sub: "359th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-359-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-357-a"],
            stages: [
                {symbol: "US.48.inf.reg.359", year: "1917", title: "359th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@2-359-inf", year: "1918", title: "2nd Battalion", sub: "359th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-359-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-357-a"],
            stages: [
                {symbol: "US.48.inf.reg.359", year: "1917", title: "359th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@3-359-inf", year: "1918", title: "3rd Battalion", sub: "359th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-359-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-357-a"],
            stages: [
                {symbol: "US.48.inf.reg.359", year: "1917", title: "359th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@3-359-inf", year: "1918", title: "3rd Battalion", sub: "359th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-359-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-357-a"],
            stages: [
                {symbol: "US.48.inf.reg.359", year: "1917", title: "359th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@3-359-inf", year: "1918", title: "3rd Battalion", sub: "359th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-359-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-357-a"],
            stages: [
                {symbol: "US.48.inf.reg.359", year: "1917", title: "359th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@3-359-inf", year: "1918", title: "3rd Battalion", sub: "359th Infantry", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        related: ["360-inf", "345-mg"],
        links: [
          [source[18], "90th Division Association · Regimental history"],
          [source[19], "Clay · Regimental and battalion stations"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "360-inf": {
        name: "360th Infantry",
        origin: "Camp Travis · Texas",
        stages: [
          {symbol: "US.48.inf.reg.360", year: "1917", title: "360th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@360-inf", year: "1918", title: "360th Infantry", sub: "180th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.360", year: "1921", title: "360th Infantry", sub: "Houston, TX · Organized Reserve", ref: source[20]}
        ],
        body: [
          ["Southampton", "The 360th was one of the few elements in the first crossing to disembark at Southampton. Most of the others landed at Liverpool."],
          ["Reserve battalions", "The Army reconstituted the regiment in the Organized Reserve in 1921. Regimental headquarters opened in Houston. In numerical order the three battalion headquarters were in Houston, Beaumont and Lufkin."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "360-inf-hq",
            label: "HQ Company",
            station: "360th Infantry",
            group: "Regimental companies",
            info: description["357-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.360", year: "1917", title: "360th Infantry", sub: "Camp Travis · Texas", ref: source[8]}
              ],
            ref: source[16]
          },
          {
            id: "360-inf-mg",
            label: "Machine Gun Company",
            station: "360th Infantry",
            group: "Regimental companies",
            info: description["357-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.360", year: "1917", title: "360th Infantry", sub: "Camp Travis · Texas", ref: source[8]}
              ],
            ref: source[16]
          },
          {
            id: "360-inf-supply",
            label: "Supply Company",
            station: "360th Infantry",
            group: "Regimental companies",
            info: description["357-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.360", year: "1917", title: "360th Infantry", sub: "Camp Travis · Texas", ref: source[8]}
              ],
            ref: source[16]
          },
          {
            id: "1-360-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-357-a"],
            stages: [
                {symbol: "US.48.inf.reg.360", year: "1917", title: "360th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@1-360-inf", year: "1918", title: "1st Battalion", sub: "360th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-360-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-357-a"],
            stages: [
                {symbol: "US.48.inf.reg.360", year: "1917", title: "360th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@1-360-inf", year: "1918", title: "1st Battalion", sub: "360th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-360-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-357-a"],
            stages: [
                {symbol: "US.48.inf.reg.360", year: "1917", title: "360th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@1-360-inf", year: "1918", title: "1st Battalion", sub: "360th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-360-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-357-a"],
            stages: [
                {symbol: "US.48.inf.reg.360", year: "1917", title: "360th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@1-360-inf", year: "1918", title: "1st Battalion", sub: "360th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-360-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-357-a"],
            stages: [
                {symbol: "US.48.inf.reg.360", year: "1917", title: "360th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@2-360-inf", year: "1918", title: "2nd Battalion", sub: "360th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-360-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-357-a"],
            stages: [
                {symbol: "US.48.inf.reg.360", year: "1917", title: "360th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@2-360-inf", year: "1918", title: "2nd Battalion", sub: "360th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-360-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-357-a"],
            stages: [
                {symbol: "US.48.inf.reg.360", year: "1917", title: "360th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@2-360-inf", year: "1918", title: "2nd Battalion", sub: "360th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-360-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-357-a"],
            stages: [
                {symbol: "US.48.inf.reg.360", year: "1917", title: "360th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@2-360-inf", year: "1918", title: "2nd Battalion", sub: "360th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-360-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-357-a"],
            stages: [
                {symbol: "US.48.inf.reg.360", year: "1917", title: "360th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@3-360-inf", year: "1918", title: "3rd Battalion", sub: "360th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-360-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-357-a"],
            stages: [
                {symbol: "US.48.inf.reg.360", year: "1917", title: "360th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@3-360-inf", year: "1918", title: "3rd Battalion", sub: "360th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-360-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-357-a"],
            stages: [
                {symbol: "US.48.inf.reg.360", year: "1917", title: "360th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@3-360-inf", year: "1918", title: "3rd Battalion", sub: "360th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-360-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-357-a"],
            stages: [
                {symbol: "US.48.inf.reg.360", year: "1917", title: "360th Infantry", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@3-360-inf", year: "1918", title: "3rd Battalion", sub: "360th Infantry", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        related: ["359-inf", "345-mg"],
        links: [
          [source[8], "Army War College · Service record"],
          [source[20], "Clay · Regimental and battalion stations"],
          [source[0], "Army War College · Assigned units"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "345-mg": {
        name: "345th Machine Gun Battalion",
        origin: "Camp Travis · Texas",
        stages: [
          {symbol: "US.48.mg.bn.345", year: "1917", title: "345th Machine Gun Battalion", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@345-mg", year: "1918", title: "345th Machine Gun Battalion", sub: "180th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["180th Brigade", "The battalion formed with the Texas brigade. Its Company D supported the 360th Infantry, whose regimental history records the gun crews accompanying the advance."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "345-mg-a",
            label: "Company A",
            station: "345th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["357-inf-mg"],
            stages: [
                {symbol: "@345-mg", year: "1918", title: "345th Machine Gun Battalion", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "345-mg-b",
            label: "Company B",
            station: "345th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["357-inf-mg"],
            stages: [
                {symbol: "@345-mg", year: "1918", title: "345th Machine Gun Battalion", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "345-mg-c",
            label: "Company C",
            station: "345th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["357-inf-mg"],
            stages: [
                {symbol: "@345-mg", year: "1918", title: "345th Machine Gun Battalion", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "345-mg-d",
            label: "Company D",
            station: "With the 360th Infantry",
            group: "Machine gun companies",
            info: description["357-inf-mg"],
            history: "The 360th’s history describes Company D gun crews following Major Allen’s troops.",
            stages: [
                {symbol: "@345-mg", year: "1918", title: "345th Machine Gun Battalion", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[21]
          }
        ],
        related: ["359-inf", "360-inf"],
        links: [
          [source[21], "90th Division Association · Regimental history"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "165th Field Artillery Brigade",
        origin: "Camp Travis · Texas",
        stages: [
          {symbol: "US.48.art.bde.165", year: "1917", title: "165th Field Artillery Brigade", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@artillery", year: "1918", title: "165th Field Artillery Brigade", sub: "90th Division", ref: source[0]},
          {symbol: "US.48.art.bde.165", year: "1922", title: "165th Field Artillery Brigade", sub: "Dallas, TX · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["Camp Hunt", "The brigade and ammunition train left for Camp Hunt at Le Courneau in July. The brigade returned to the division on 22 November, just before the march into Germany."],
          ["1918 organization", "343rd Field Artillery, 344th Field Artillery, 345th Field Artillery and the 315th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[2], "Army War College · Service record"],
          [source[1], "Army War College · Artillery training"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[4], "165th Field Artillery Brigade · 1922"]
        ]
      },
      "343-fa": {
        name: "343rd Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.reg.343", year: "1917", title: "343rd Field Artillery", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@343-fa", year: "1918", title: "343rd Field Artillery", sub: "75 mm guns · 165th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.343", year: "1922", title: "343rd Field Artillery", sub: "Fort Worth, TX · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["Manchester", "The regiment and brigade headquarters landed at Manchester on 16 July. The 343rd later sailed home with brigade headquarters on 26 May 1919."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "343-fa-hq",
            label: "HQ Company",
            station: "343rd Field Artillery",
            group: "Regimental companies",
            info: description["343-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.343", year: "1917", title: "343rd Field Artillery", sub: "Camp Travis · Texas", ref: source[8]}
              ],
            ref: source[22]
          },
          {
            id: "343-fa-supply",
            label: "Supply Company",
            station: "343rd Field Artillery",
            group: "Regimental companies",
            info: description["343-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.343", year: "1917", title: "343rd Field Artillery", sub: "Camp Travis · Texas", ref: source[8]}
              ],
            ref: source[22]
          },
          {
            id: "1-343-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-343-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.343", year: "1917", title: "343rd Field Artillery", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@1-343-fa", year: "1918", title: "1st Battalion", sub: "343rd Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "1-343-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-343-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.343", year: "1917", title: "343rd Field Artillery", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@1-343-fa", year: "1918", title: "1st Battalion", sub: "343rd Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "1-343-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-343-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.343", year: "1917", title: "343rd Field Artillery", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@1-343-fa", year: "1918", title: "1st Battalion", sub: "343rd Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "2-343-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-343-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.343", year: "1917", title: "343rd Field Artillery", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@2-343-fa", year: "1918", title: "2nd Battalion", sub: "343rd Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "2-343-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-343-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.343", year: "1917", title: "343rd Field Artillery", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@2-343-fa", year: "1918", title: "2nd Battalion", sub: "343rd Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "2-343-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-343-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.343", year: "1917", title: "343rd Field Artillery", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@2-343-fa", year: "1918", title: "2nd Battalion", sub: "343rd Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          }
        ],
        related: ["344-fa", "345-fa", "315-mortar"],
        links: [
          [source[23], "Army War College · Service record"],
          [source[1], "Army War College · Artillery training"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[22], "AEF organization tables · 1918"],
          [source[4], "343rd Field Artillery · 1922"]
        ]
      },
      "344-fa": {
        name: "344th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.reg.344", year: "1917", title: "344th Field Artillery", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@344-fa", year: "1918", title: "344th Field Artillery", sub: "75 mm guns · 165th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.344", year: "1922", title: "344th Field Artillery", sub: "Dallas, TX · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["Liverpool", "The regiment entered England through Liverpool in July. It trained with the brigade in France while other divisions supplied the guns on the 90th’s front."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "344-fa-hq",
            label: "HQ Company",
            station: "344th Field Artillery",
            group: "Regimental companies",
            info: description["343-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.344", year: "1917", title: "344th Field Artillery", sub: "Camp Travis · Texas", ref: source[8]}
              ],
            ref: source[22]
          },
          {
            id: "344-fa-supply",
            label: "Supply Company",
            station: "344th Field Artillery",
            group: "Regimental companies",
            info: description["343-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.344", year: "1917", title: "344th Field Artillery", sub: "Camp Travis · Texas", ref: source[8]}
              ],
            ref: source[22]
          },
          {
            id: "1-344-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-343-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.344", year: "1917", title: "344th Field Artillery", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@1-344-fa", year: "1918", title: "1st Battalion", sub: "344th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "1-344-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-343-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.344", year: "1917", title: "344th Field Artillery", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@1-344-fa", year: "1918", title: "1st Battalion", sub: "344th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "1-344-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-343-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.344", year: "1917", title: "344th Field Artillery", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@1-344-fa", year: "1918", title: "1st Battalion", sub: "344th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "2-344-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-343-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.344", year: "1917", title: "344th Field Artillery", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@2-344-fa", year: "1918", title: "2nd Battalion", sub: "344th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "2-344-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-343-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.344", year: "1917", title: "344th Field Artillery", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@2-344-fa", year: "1918", title: "2nd Battalion", sub: "344th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "2-344-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-343-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.344", year: "1917", title: "344th Field Artillery", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@2-344-fa", year: "1918", title: "2nd Battalion", sub: "344th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          }
        ],
        related: ["343-fa", "345-fa", "315-mortar"],
        links: [
          [source[8], "Army War College · Service record"],
          [source[1], "Army War College · Artillery training"],
          [source[0], "Army War College · Assigned units"],
          [source[22], "AEF organization tables · 1918"],
          [source[4], "344th Field Artillery · 1922"]
        ]
      },
      "345-fa": {
        name: "345th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "US.48.art.reg.345", year: "1917", title: "345th Field Artillery", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@345-fa", year: "1918", title: "345th Field Artillery", sub: "155 mm howitzers · 165th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.345", year: "1922", title: "345th Field Artillery", sub: "Harlingen, TX · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["Heavy artillery", "The heavy regiment landed through Liverpool and trained separately from the infantry. The brigade returned after the Armistice for occupation duty."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "345-fa-hq",
            label: "HQ Company",
            station: "345th Field Artillery",
            group: "Regimental companies",
            info: description["343-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.345", year: "1917", title: "345th Field Artillery", sub: "Camp Travis · Texas", ref: source[8]}
              ],
            ref: source[22]
          },
          {
            id: "345-fa-supply",
            label: "Supply Company",
            station: "345th Field Artillery",
            group: "Regimental companies",
            info: description["343-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.345", year: "1917", title: "345th Field Artillery", sub: "Camp Travis · Texas", ref: source[8]}
              ],
            ref: source[22]
          },
          {
            id: "1-345-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-345-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.345", year: "1917", title: "345th Field Artillery", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@1-345-fa", year: "1918", title: "1st Battalion", sub: "345th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "1-345-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-345-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.345", year: "1917", title: "345th Field Artillery", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@1-345-fa", year: "1918", title: "1st Battalion", sub: "345th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "2-345-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-345-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.345", year: "1917", title: "345th Field Artillery", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@2-345-fa", year: "1918", title: "2nd Battalion", sub: "345th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "2-345-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-345-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.345", year: "1917", title: "345th Field Artillery", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@2-345-fa", year: "1918", title: "2nd Battalion", sub: "345th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "3-345-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-345-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.345", year: "1917", title: "345th Field Artillery", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@3-345-fa", year: "1918", title: "3rd Battalion", sub: "345th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "3-345-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-345-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.345", year: "1917", title: "345th Field Artillery", sub: "Camp Travis · Texas", ref: source[8]},
                {symbol: "@3-345-fa", year: "1918", title: "3rd Battalion", sub: "345th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          }
        ],
        related: ["343-fa", "344-fa", "315-mortar"],
        links: [
          [source[2], "Army War College · Service record"],
          [source[1], "Army War College · Artillery training"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[22], "AEF organization tables · 1918"],
          [source[4], "345th Field Artillery · 1922"]
        ]
      },
      "315-mortar": {
        name: "315th Trench Mortar Battery",
        origin: "Camp Travis · Texas",
        stages: [
          {symbol: "US.48.art.co.315", year: "1917", title: "315th Trench Mortar Battery", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@315-mortar", year: "1918", title: "315th Trench Mortar Battery", sub: "165th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Earlier return", "The battery sailed home from Saint-Nazaire on 28 February 1919. The rest of the division began moving to the same port in May."]
        ],
        caption: "",
        rows: [
          {
            id: "315-mortar-battery",
            label: "Mortar Battery",
            station: "165th Field Artillery Brigade",
            group: "Wartime organization",
            info: description["315-mortar-battery"],
            stages: [
                {symbol: "US.48.art.co.315", year: "1917", title: "315th Trench Mortar Battery", sub: "Camp Travis · Texas", ref: source[8]}
              ],
            ref: source[22]
          }
        ],
        related: ["343-fa", "344-fa", "345-fa"],
        links: [
          [source[23], "Army War College · Service record"],
          [source[1], "Army War College · Artillery training"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[22], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "90th Division headquarters",
        stages: [
          {symbol: "US.48.hq.div.90", year: "1917", title: "90th Division headquarters", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "90th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Division troops", "The 343rd Machine Gun Battalion, 315th Engineers and 315th Field Signal Battalion crossed separately. The engineers left in June with the infantry while the signal troops landed at Avonmouth in July."]
        ],
        rows: [],
        links: [
          [source[8], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "343-mg": {
        name: "343rd Machine Gun Battalion",
        origin: "Camp Travis · Texas",
        stages: [
          {symbol: "US.48.mg.bn.343", year: "1917", title: "343rd Machine Gun Battalion", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@343-mg", year: "1918", title: "343rd Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Division machine guns", "The 343rd served under division headquarters. It sailed home on 26 May 1919 with the 345th and artillery brigade headquarters."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "343-mg-a",
            label: "Company A",
            station: "343rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["343-mg-a"],
            stages: [
                {symbol: "@343-mg", year: "1918", title: "343rd Machine Gun Battalion", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "343-mg-b",
            label: "Company B",
            station: "343rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["343-mg-a"],
            stages: [
                {symbol: "@343-mg", year: "1918", title: "343rd Machine Gun Battalion", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        related: ["315-eng", "315-sig"],
        links: [
          [source[23], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "315-eng": {
        name: "315th Engineers",
        origin: "Camp Travis · Texas",
        stages: [
          {symbol: "US.48.eng.reg.315", year: "1917", title: "315th Engineers", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@315-eng", year: "1918", title: "315th Engineers", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.eng.reg.315", year: "1922", title: "315th Engineers", sub: "San Antonio, TX · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["Regiment and train", "Two engineer companies landed at Southampton with the 360th Infantry. The regiment and train later served III Corps from 17 to 27 October."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-315-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-315-eng-a"],
            stages: [
                {symbol: "@315-eng", year: "1918", title: "315th Engineers", sub: "Parent unit · 90th Division", ref: source[0]},
                {symbol: "@1-315-eng", year: "1918", title: "1st Battalion", sub: "315th Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-315-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-315-eng-a"],
            stages: [
                {symbol: "@315-eng", year: "1918", title: "315th Engineers", sub: "Parent unit · 90th Division", ref: source[0]},
                {symbol: "@1-315-eng", year: "1918", title: "1st Battalion", sub: "315th Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-315-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-315-eng-a"],
            stages: [
                {symbol: "@315-eng", year: "1918", title: "315th Engineers", sub: "Parent unit · 90th Division", ref: source[0]},
                {symbol: "@1-315-eng", year: "1918", title: "1st Battalion", sub: "315th Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-315-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-315-eng-a"],
            stages: [
                {symbol: "@315-eng", year: "1918", title: "315th Engineers", sub: "Parent unit · 90th Division", ref: source[0]},
                {symbol: "@2-315-eng", year: "1918", title: "2nd Battalion", sub: "315th Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-315-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-315-eng-a"],
            stages: [
                {symbol: "@315-eng", year: "1918", title: "315th Engineers", sub: "Parent unit · 90th Division", ref: source[0]},
                {symbol: "@2-315-eng", year: "1918", title: "2nd Battalion", sub: "315th Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-315-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-315-eng-a"],
            stages: [
                {symbol: "@315-eng", year: "1918", title: "315th Engineers", sub: "Parent unit · 90th Division", ref: source[0]},
                {symbol: "@2-315-eng", year: "1918", title: "2nd Battalion", sub: "315th Engineers", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["315-eng-train"],
        links: [
          [source[0], "Army War College · Service record"],
          [source[8], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"],
          [source[4], "315th Engineers · 1922"]
        ]
      },
      "315-sig": {
        name: "315th Field Signal Battalion",
        origin: "Camp Travis · Texas",
        stages: [
          {symbol: "US.48.sig.bn.315", year: "1917", title: "315th Field Signal Battalion", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@315-sig", year: "1918", title: "315th Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Field communications", "The 315th Field Signal Battalion landed at Avonmouth on 10 July. The other elements of its sailing group used Liverpool and Manchester."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "315-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["315-sig-a"],
            stages: [
                {symbol: "@315-sig", year: "1918", title: "315th Field Signal Battalion", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "315-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["315-sig-b"],
            stages: [
                {symbol: "@315-sig", year: "1918", title: "315th Field Signal Battalion", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "315-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["315-sig-c"],
            stages: [
                {symbol: "@315-sig", year: "1918", title: "315th Field Signal Battalion", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["343-mg", "315-eng"],
        links: [
          [source[8], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "Camp Travis · Texas",
        stages: [
          {symbol: "US.48.trn.unit.90", year: "1917", title: "Division trains", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "90th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Transport and support", "The supply train remained behind as the infantry went to Aignay-le-Duc. The ammunition train went to Camp Hunt with the artillery."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"]
        ]
      },
      "315-mp": {
        name: "315th Train Headquarters and Military Police",
        origin: "Train HQ and military police",
        stages: [
          {symbol: "US.48.mp.unit.315", year: "1917", title: "Train HQ and military police", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@315-mp", year: "1918", title: "315th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Route control", "The train headquarters and military police were among the train elements that sailed between 28 June and 6 July and landed at Liverpool."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "315-mp-1",
            label: "1st MP Company",
            station: "315th Train Headquarters and Military Police",
            group: "Military police",
            info: description["315-mp-1"],
            stages: [
                {symbol: "@315-mp", year: "1918", title: "315th Train Headquarters and Military Police", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "315-mp-2",
            label: "2nd MP Company",
            station: "315th Train Headquarters and Military Police",
            group: "Military police",
            info: description["315-mp-1"],
            stages: [
                {symbol: "@315-mp", year: "1918", title: "315th Train Headquarters and Military Police", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        links: [
          [source[8], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "315-ammo": {
        name: "315th Ammunition Train",
        origin: "Camp Travis · Texas",
        stages: [
          {symbol: "US.48.ammo.unit.315", year: "1917", title: "315th Ammunition Train", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@315-ammo", year: "1918", title: "315th Ammunition Train", sub: "Division trains", ref: source[0]},
          {symbol: "US.48.ammo.unit.315", year: "1922", title: "315th Ammunition Train", sub: "Dallas, TX · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["Ammunition columns", "The train accompanied the artillery to Camp Hunt in July. Both remained detached while the infantry fought at Saint-Mihiel and in the Argonne."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "315-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["315-ammo-a"],
            stages: [
                {symbol: "@315-ammo", year: "1918", title: "315th Ammunition Train", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "315-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["315-ammo-a"],
            stages: [
                {symbol: "@315-ammo", year: "1918", title: "315th Ammunition Train", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "315-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["315-ammo-a"],
            stages: [
                {symbol: "@315-ammo", year: "1918", title: "315th Ammunition Train", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "315-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["315-ammo-a"],
            stages: [
                {symbol: "@315-ammo", year: "1918", title: "315th Ammunition Train", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "315-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["315-ammo-e"],
            stages: [
                {symbol: "@315-ammo", year: "1918", title: "315th Ammunition Train", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "315-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["315-ammo-e"],
            stages: [
                {symbol: "@315-ammo", year: "1918", title: "315th Ammunition Train", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "315-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["315-ammo-g"],
            stages: [
                {symbol: "@315-ammo", year: "1918", title: "315th Ammunition Train", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        links: [
          [source[0], "Army War College · Service record"],
          [source[8], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"],
          [source[4], "315th Ammunition Train · 1922"]
        ]
      },
      "315-supply": {
        name: "315th Supply Train",
        origin: "Camp Travis · Texas",
        stages: [
          {symbol: "US.48.sup.unit.315", year: "1917", title: "315th Supply Train", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@315-supply", year: "1918", title: "315th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Supply columns", "The division moved to the 14th Training Area without its supply train on 24 June. The trains crossed in the later sailing group."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "315-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["315-supply-a"],
            stages: [
                {symbol: "@315-supply", year: "1918", title: "315th Supply Train", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "315-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["315-supply-a"],
            stages: [
                {symbol: "@315-supply", year: "1918", title: "315th Supply Train", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "315-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["315-supply-a"],
            stages: [
                {symbol: "@315-supply", year: "1918", title: "315th Supply Train", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "315-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["315-supply-a"],
            stages: [
                {symbol: "@315-supply", year: "1918", title: "315th Supply Train", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "315-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["315-supply-a"],
            stages: [
                {symbol: "@315-supply", year: "1918", title: "315th Supply Train", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "315-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["315-supply-a"],
            stages: [
                {symbol: "@315-supply", year: "1918", title: "315th Supply Train", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        links: [
          [source[1], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "315-eng-train": {
        name: "315th Engineer Train",
        origin: "315th Engineers",
        stages: [
          {symbol: "US.48.eng.unit.315", year: "1917", title: "315th Engineer Train", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@315-eng-train", year: "1918", title: "315th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Engineer transport", "The train worked with the engineer regiment under III Corps for ten days in October during the Meuse-Argonne operation."]
        ],
        caption: "",
        rows: [
          {
            id: "315-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["315-eng-train-train"],
            stages: [
                {symbol: "US.48.eng.unit.315", year: "1917", title: "315th Engineer Train", sub: "Camp Travis · Texas", ref: source[8]}
              ],
            ref: source[10]
          }
        ],
        related: ["315-eng"],
        links: [
          [source[0], "Army War College · Service record"],
          [source[8], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "315-san": {
        name: "315th Sanitary Train",
        origin: "Camp Travis · Texas",
        stages: [
          {symbol: "US.48.med.unit.315", year: "1917", title: "315th Sanitary Train", sub: "Camp Travis · Texas", ref: source[8]},
          {symbol: "@315-san", year: "1918", title: "315th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Medical service", "The medical units numbered 357 through 360 shared the numbers of the infantry regiments. The Army medical history identifies the wagon ambulance company."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 360 used animal transport. Field Hospital 360 illustrates the matching wagon unit. Its transport assignment is an estimate."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "315-san-amb-357",
            label: "Ambulance Co. 357",
            station: "315th Sanitary Train",
            group: "Ambulance companies",
            info: description["315-san-amb-357"],
            stages: [
                {symbol: "@315-san", year: "1918", title: "315th Sanitary Train", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "315-san-amb-358",
            label: "Ambulance Co. 358",
            station: "315th Sanitary Train",
            group: "Ambulance companies",
            info: description["315-san-amb-357"],
            stages: [
                {symbol: "@315-san", year: "1918", title: "315th Sanitary Train", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "315-san-amb-359",
            label: "Ambulance Co. 359",
            station: "315th Sanitary Train",
            group: "Ambulance companies",
            info: description["315-san-amb-357"],
            stages: [
                {symbol: "@315-san", year: "1918", title: "315th Sanitary Train", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "315-san-amb-360",
            label: "Ambulance Co. 360",
            station: "315th Sanitary Train",
            group: "Ambulance companies",
            info: description["315-san-amb-360"],
            stages: [
                {symbol: "@315-san", year: "1918", title: "315th Sanitary Train", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "315-hosp-fh-357",
            label: "Field Hospital 357",
            station: "315th Sanitary Train",
            group: "Field hospitals",
            info: description["315-hosp-fh-357"],
            stages: [
                {symbol: "@315-san", year: "1918", title: "315th Sanitary Train", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "315-hosp-fh-358",
            label: "Field Hospital 358",
            station: "315th Sanitary Train",
            group: "Field hospitals",
            info: description["315-hosp-fh-357"],
            stages: [
                {symbol: "@315-san", year: "1918", title: "315th Sanitary Train", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "315-hosp-fh-359",
            label: "Field Hospital 359",
            station: "315th Sanitary Train",
            group: "Field hospitals",
            info: description["315-hosp-fh-357"],
            stages: [
                {symbol: "@315-san", year: "1918", title: "315th Sanitary Train", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "315-hosp-fh-360",
            label: "Field Hospital 360",
            station: "315th Sanitary Train",
            group: "Field hospitals",
            info: description["315-hosp-fh-360"],
            stages: [
                {symbol: "@315-san", year: "1918", title: "315th Sanitary Train", sub: "Parent unit · 90th Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        links: [
          [source[0], "Army War College · Service record"],
          [source[8], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"],
          [source[24], "Army Medical Department · Sanitary train organization, chapter IV"],
          [source[25], "Army Medical Department · Medical units of the 90th Division"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[26]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[26]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[26]}
              ],
            ref: source[26]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[26], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
