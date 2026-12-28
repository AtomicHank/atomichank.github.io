// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=351",
    /* 1 */ "https://media-cdn.dvidshub.net/pubs/pdf_39371.pdf#page=16",
    /* 2 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter33/",
    /* 3 */ "https://achh.army.mil/history/book-wwi-fieldoperations-combatdivs/",
    /* 4 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=355",
    /* 5 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=357",
    /* 6 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=280",
    /* 7 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=362",
    /* 8 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=491",
    /* 9 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=353",
    /* 10 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 11 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 12 */ "https://media-cdn.dvidshub.net/pubs/pdf_39371.pdf#page=17",
    /* 13 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 14 */ "https://media-cdn.dvidshub.net/pubs/pdf_39371.pdf#page=23",
    /* 15 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=492",
    /* 16 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=363",
    /* 17 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=493",
    /* 18 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=226",
    /* 19 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=282",
    /* 20 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 21 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-15.pdf#page=445",
    /* 22 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 23 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "321-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "321-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "321-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-321-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "316-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "316-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-316-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-317-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "306-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "316-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-306-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "306-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "306-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "306-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "306-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "306-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "306-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "306-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "306-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "306-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "306-san-amb-321": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "306-san-amb-324": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "306-hosp-fh-321": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "306-hosp-fh-324": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 81,
    name: "81st Division",
    subtitle: "Wildcat Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "161st Infantry Brigade", ["321-inf", "322-inf", "317-mg"]],
        ["brigade-2", "162nd Infantry Brigade", ["323-inf", "324-inf", "318-mg"]],
        ["artillery", "156th Field Artillery Brigade", ["316-fa", "317-fa", "318-fa", "306-mortar"]],
        ["troop-title", "Division troops", ["316-mg", "306-eng", "306-sig"]],
        ["trains", "Division trains", ["306-mp", "306-ammo", "306-supply", "306-eng-train", "306-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "161st Brigade", "162nd Brigade", "156th Artillery", "Division troops", "Trains"],
    notes: [
        "The Army sent most of the division from Camp Jackson to Camp Sevier in May 1918. The artillery stayed behind and later trained separately in France.",
        "The division’s own batteries appear here by assignment. The French 20th Division and the American 35th Division furnished artillery for its two principal sectors.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "81st Regional Support Command · The Wildcat, July–September 2017"],
        [source[2], "Army Medical Department · Operations east of the Meuse"],
        [source[3], "Army Medical Department · Saint-Dié hospitals"],
        [source[4], "Army War College · Lorraine and Verdun"],
        [source[5], "Army War College · Reassembly and return"],
        [source[6], "Steven E. Clay · Interwar division headquarters"],
        [source[7], "Clay · Infantry brigades in the Organized Reserve"],
        [source[8], "Clay · Infantry regiments and battalion stations"],
        [source[9], "Army War College · Formation and movements"],
        [source[10], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Divisions/1918/81ID/patch.png",
    markers: {
      "hq": "../US%20Divisions/1918/81ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/81ID/units/brigade-1.png",
      "321-inf": "../US%20Divisions/1918/81ID/units/321-inf.png",
      "1-321-inf": "../US%20Divisions/1918/81ID/units/1-321.png",
      "2-321-inf": "../US%20Divisions/1918/81ID/units/2-321.png",
      "3-321-inf": "../US%20Divisions/1918/81ID/units/3-321.png",
      "322-inf": "../US%20Divisions/1918/81ID/units/322-inf.png",
      "1-322-inf": "../US%20Divisions/1918/81ID/units/1-322.png",
      "2-322-inf": "../US%20Divisions/1918/81ID/units/2-322.png",
      "3-322-inf": "../US%20Divisions/1918/81ID/units/3-322.png",
      "317-mg": "../US%20Divisions/1918/81ID/units/317-mg.png",
      "brigade-2": "../US%20Divisions/1918/81ID/units/brigade-2.png",
      "323-inf": "../US%20Divisions/1918/81ID/units/323-inf.png",
      "1-323-inf": "../US%20Divisions/1918/81ID/units/1-323.png",
      "2-323-inf": "../US%20Divisions/1918/81ID/units/2-323.png",
      "3-323-inf": "../US%20Divisions/1918/81ID/units/3-323.png",
      "324-inf": "../US%20Divisions/1918/81ID/units/324-inf.png",
      "1-324-inf": "../US%20Divisions/1918/81ID/units/1-324.png",
      "2-324-inf": "../US%20Divisions/1918/81ID/units/2-324.png",
      "3-324-inf": "../US%20Divisions/1918/81ID/units/3-324.png",
      "318-mg": "../US%20Divisions/1918/81ID/units/318-mg.png",
      "artillery": "../US%20Divisions/1918/81ID/units/artillery.png",
      "316-fa": "../US%20Divisions/1918/81ID/units/316-fa.png",
      "1-316-fa": "../US%20Divisions/1918/81ID/units/1-316-fa.png",
      "2-316-fa": "../US%20Divisions/1918/81ID/units/2-316-fa.png",
      "3-316-fa": "../US%20Divisions/1918/81ID/units/3-316-fa.png",
      "317-fa": "../US%20Divisions/1918/81ID/units/317-fa.png",
      "1-317-fa": "../US%20Divisions/1918/81ID/units/1-317-fa.png",
      "2-317-fa": "../US%20Divisions/1918/81ID/units/2-317-fa.png",
      "318-fa": "../US%20Divisions/1918/81ID/units/318-fa.png",
      "1-318-fa": "../US%20Divisions/1918/81ID/units/1-318-fa.png",
      "2-318-fa": "../US%20Divisions/1918/81ID/units/2-318-fa.png",
      "306-mortar": "../US%20Divisions/1918/81ID/units/306-mortar.png",
      "trains": "../US%20Divisions/1918/81ID/units/trains.png",
      "306-mp": "../US%20Divisions/1918/81ID/units/306-mp.png",
      "306-ammo": "../US%20Divisions/1918/81ID/units/306-ammo.png",
      "306-supply": "../US%20Divisions/1918/81ID/units/306-supply.png",
      "306-eng-train": "../US%20Divisions/1918/81ID/units/306-eng-train.png",
      "306-san": "../US%20Divisions/1918/81ID/units/306-san.png",
      "troop-title": "../US%20Divisions/1918/81ID/units/troop-title.png",
      "316-mg": "../US%20Divisions/1918/81ID/units/316-mg.png",
      "306-eng": "../US%20Divisions/1918/81ID/units/306-eng.png",
      "1-306-eng": "../US%20Divisions/1918/81ID/units/1-306-eng.png",
      "2-306-eng": "../US%20Divisions/1918/81ID/units/2-306-eng.png",
      "306-sig": "../US%20Divisions/1918/81ID/units/306-sig.png",
      "hq-troop": "../US%20Divisions/1918/81ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "81st Division",
        origin: "National Army",
        stages: [
          {symbol: "FL+NC+SC.48.inf.unit", year: "5 Aug 1917", title: "National Army", sub: "Florida · North and South Carolina", ref: source[9]},
          {symbol: "US.48.hq.div.81", year: "25 Aug 1917", title: "81st Division", sub: "Camp Jackson · South Carolina", ref: source[9]},
          {symbol: "@hq", year: "1918", title: "81st Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "TN.48.hq.div.81", year: "23 Sept 1921", title: "81st Division", sub: "Knoxville · Organized Reserve", ref: source[6]}
        ],
        body: [
          ["Mobilization", "Brig. Gen. Charles H. Barth took command at Camp Jackson in Columbia. The Army transferred most enlisted men elsewhere in October. New drafts rebuilt the division, including 8,000 men from Alabama and 1,200 from New York in June 1918."],
          ["Organized Reserve", "The staff demobilized at Hoboken on 11 June 1919. The new reserve division covered Tennessee and North Carolina. Its headquarters occupied Knoxville’s Arnstein Building."],
          ["1918 order of battle", "French artillery supported the 81st Division in the Saint-Dié sector in October 1918. The 35th Division supplied artillery and ammunition support in the Meuse-Argonne in November."]
        ],
        rows: [],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[6], "81st Division · 23 Sept 1921"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "81st Division",
        stages: [
          {symbol: "US.48.inf.div.81", year: "5 Aug 1917", title: "81st Division", sub: "Camp Jackson · South Carolina", ref: source[9]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "81st Division headquarters", ref: source[0]}
        ],
        body: [
          ["From Columbia to Greenville", "The troop appears with the headquarters group in the Army roster. The nonartillery portion of the 81st left Camp Jackson for Camp Sevier on 16 May 1918 before moving north for embarkation."]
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
                {symbol: "US.48.inf.div.81", year: "5 Aug 1917", title: "81st Division", sub: "Camp Jackson · South Carolina", ref: source[9]}
              ],
            ref: source[11]
          }
        ],
        links: [
          [source[0], "Army War College · Lorraine and Verdun"],
          [source[9], "Army War College · Lorraine and Verdun"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "161st Infantry Brigade",
        origin: "81st Division",
        stages: [
          {symbol: "US.48.inf.div.81", year: "5 Aug 1917", title: "81st Division", sub: "Camp Jackson · South Carolina", ref: source[9]},
          {symbol: "@brigade-1", year: "1918", title: "161st Infantry Brigade", sub: "81st Division", ref: source[0]},
          {symbol: "NC.48.inf.bde.161", year: "9 Mar 1922", title: "161st Infantry Brigade", sub: "Greensboro · Organized Reserve", ref: source[7]}
        ],
        body: [
          ["Attack on the left", "The 322nd led the left column on 9 November with the 321st in reserve. The 321st led the brigade’s final attack toward Herméville on the morning of the Armistice."],
          ["1918 organization", "321st Infantry, 322nd Infantry and the 317th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[12], "81st Regional Support Command · The Wildcat, July–September 2017"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[7], "161st Infantry Brigade · 9 Mar 1922"]
        ]
      },
      "321-inf": {
        name: "321st Infantry",
        origin: "Camp Jackson · South Carolina",
        stages: [
          {symbol: "US.48.inf.reg.321", year: "1917", title: "321st Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
          {symbol: "@321-inf", year: "1918", title: "321st Infantry", sub: "161st Infantry Brigade", ref: source[0]},
          {symbol: "NC.48.inf.reg.321", year: "Mar 1922", title: "321st Infantry", sub: "Raleigh · Organized Reserve", ref: source[8]}
        ],
        body: [
          ["Last minutes of the war", "The 1st Battalion cleared Grimaucourt on 11 November. In heavy fog the 2nd Battalion advanced through a gap toward Hautecourt and reached the German wire before the ceasefire."],
          ["Battalion stations", "The reserve regiment established headquarters at Raleigh. The 1st, 2nd and 3rd Battalion headquarters opened at Raleigh, Goldsboro and Fayetteville, respectively."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "321-inf-hq",
            label: "HQ Company",
            station: "321st Infantry",
            group: "Regimental companies",
            info: description["321-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.321", year: "1917", title: "321st Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]}
              ],
            ref: source[13]
          },
          {
            id: "321-inf-mg",
            label: "Machine Gun Company",
            station: "321st Infantry",
            group: "Regimental companies",
            info: description["321-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.321", year: "1917", title: "321st Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]}
              ],
            ref: source[13]
          },
          {
            id: "321-inf-supply",
            label: "Supply Company",
            station: "321st Infantry",
            group: "Regimental companies",
            info: description["321-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.321", year: "1917", title: "321st Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]}
              ],
            ref: source[13]
          },
          {
            id: "1-321-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.321", year: "1917", title: "321st Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@1-321-inf", year: "1918", title: "1st Battalion", sub: "321st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-321-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.321", year: "1917", title: "321st Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@1-321-inf", year: "1918", title: "1st Battalion", sub: "321st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-321-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.321", year: "1917", title: "321st Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@1-321-inf", year: "1918", title: "1st Battalion", sub: "321st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-321-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.321", year: "1917", title: "321st Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@1-321-inf", year: "1918", title: "1st Battalion", sub: "321st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-321-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.321", year: "1917", title: "321st Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@2-321-inf", year: "1918", title: "2nd Battalion", sub: "321st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-321-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.321", year: "1917", title: "321st Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@2-321-inf", year: "1918", title: "2nd Battalion", sub: "321st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-321-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.321", year: "1917", title: "321st Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@2-321-inf", year: "1918", title: "2nd Battalion", sub: "321st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-321-h",
            label: "Company H",
            station: "Hautecourt",
            group: "2nd Battalion",
            info: description["1-321-a"],
            history: "Company H broke through the wire at about 10.55 a.m. on 11 November. Officers stopped the ensuing trench fight when the Armistice took effect.",
            stages: [
                {symbol: "US.48.inf.reg.321", year: "1917", title: "321st Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@2-321-inf", year: "1918", title: "2nd Battalion", sub: "321st Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "3-321-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.321", year: "1917", title: "321st Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@3-321-inf", year: "1918", title: "3rd Battalion", sub: "321st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-321-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.321", year: "1917", title: "321st Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@3-321-inf", year: "1918", title: "3rd Battalion", sub: "321st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-321-l",
            label: "Company L",
            station: "Saint-Dié sector",
            group: "3rd Battalion",
            info: description["1-321-a"],
            history: "On 9 October Company L repelled a raid that included flamethrower teams. Sergeant Sutherland received the Distinguished Service Cross for his part in the defense.",
            stages: [
                {symbol: "US.48.inf.reg.321", year: "1917", title: "321st Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@3-321-inf", year: "1918", title: "3rd Battalion", sub: "321st Infantry", ref: source[0]}
              ],
            ref: source[1]
          },
          {
            id: "3-321-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.321", year: "1917", title: "321st Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@3-321-inf", year: "1918", title: "3rd Battalion", sub: "321st Infantry", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["322-inf", "317-mg"],
        links: [
          [source[12], "81st Regional Support Command · The Wildcat, July–September 2017"],
          [source[14], "81st Regional Support Command · The Wildcat, July–September 2017"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"],
          [source[8], "321st Infantry · Mar 1922"]
        ]
      },
      "322-inf": {
        name: "322nd Infantry",
        origin: "Camp Jackson · South Carolina",
        stages: [
          {symbol: "US.48.inf.reg.322", year: "1917", title: "322nd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
          {symbol: "@322-inf", year: "1918", title: "322nd Infantry", sub: "161st Infantry Brigade", ref: source[0]},
          {symbol: "NC.48.inf.reg.322", year: "9 Jan 1922", title: "322nd Infantry", sub: "Greensboro · Organized Reserve", ref: source[15]}
        ],
        body: [
          ["Moranville", "The 2nd and 3rd Battalions cleared Moranville on 9 November. Heavy fire pinned down the 1st Battalion. The next day the regiment resumed the attack with its 2nd Battalion in reserve."],
          ["Battalion stations", "The reserve regiment established headquarters at Greensboro. The 1st, 2nd and 3rd Battalion headquarters opened at High Point, Monroe and Weaverville, respectively."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "322-inf-hq",
            label: "HQ Company",
            station: "322nd Infantry",
            group: "Regimental companies",
            info: description["321-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.322", year: "1917", title: "322nd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]}
              ],
            ref: source[13]
          },
          {
            id: "322-inf-mg",
            label: "Machine Gun Company",
            station: "322nd Infantry",
            group: "Regimental companies",
            info: description["321-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.322", year: "1917", title: "322nd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]}
              ],
            ref: source[13]
          },
          {
            id: "322-inf-supply",
            label: "Supply Company",
            station: "322nd Infantry",
            group: "Regimental companies",
            info: description["321-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.322", year: "1917", title: "322nd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]}
              ],
            ref: source[13]
          },
          {
            id: "1-322-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.322", year: "1917", title: "322nd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@1-322-inf", year: "1918", title: "1st Battalion", sub: "322nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-322-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.322", year: "1917", title: "322nd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@1-322-inf", year: "1918", title: "1st Battalion", sub: "322nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-322-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.322", year: "1917", title: "322nd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@1-322-inf", year: "1918", title: "1st Battalion", sub: "322nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-322-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.322", year: "1917", title: "322nd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@1-322-inf", year: "1918", title: "1st Battalion", sub: "322nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-322-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.322", year: "1917", title: "322nd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@2-322-inf", year: "1918", title: "2nd Battalion", sub: "322nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-322-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.322", year: "1917", title: "322nd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@2-322-inf", year: "1918", title: "2nd Battalion", sub: "322nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-322-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.322", year: "1917", title: "322nd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@2-322-inf", year: "1918", title: "2nd Battalion", sub: "322nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-322-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.322", year: "1917", title: "322nd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@2-322-inf", year: "1918", title: "2nd Battalion", sub: "322nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-322-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.322", year: "1917", title: "322nd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@3-322-inf", year: "1918", title: "3rd Battalion", sub: "322nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-322-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.322", year: "1917", title: "322nd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@3-322-inf", year: "1918", title: "3rd Battalion", sub: "322nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-322-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.322", year: "1917", title: "322nd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@3-322-inf", year: "1918", title: "3rd Battalion", sub: "322nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-322-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.322", year: "1917", title: "322nd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@3-322-inf", year: "1918", title: "3rd Battalion", sub: "322nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["321-inf", "317-mg"],
        links: [
          [source[12], "81st Regional Support Command · The Wildcat, July–September 2017"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"],
          [source[15], "322nd Infantry · 9 Jan 1922"]
        ]
      },
      "317-mg": {
        name: "317th Machine Gun Battalion",
        origin: "81st Division",
        stages: [
          {symbol: "US.48.inf.div.81", year: "5 Aug 1917", title: "81st Division", sub: "Camp Jackson · South Carolina", ref: source[9]},
          {symbol: "@317-mg", year: "1918", title: "317th Machine Gun Battalion", sub: "161st Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Left column support", "The 317th was the machine gun battalion of the 161st Brigade. The division’s history describes a machine gun company and an engineer company supporting each attack column in November."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "317-mg-a",
            label: "Company A",
            station: "317th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["321-inf-mg"],
            stages: [
                {symbol: "@317-mg", year: "1918", title: "317th Machine Gun Battalion", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "317-mg-b",
            label: "Company B",
            station: "317th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["321-inf-mg"],
            stages: [
                {symbol: "@317-mg", year: "1918", title: "317th Machine Gun Battalion", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "317-mg-c",
            label: "Company C",
            station: "317th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["321-inf-mg"],
            stages: [
                {symbol: "@317-mg", year: "1918", title: "317th Machine Gun Battalion", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "317-mg-d",
            label: "Company D",
            station: "317th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["321-inf-mg"],
            stages: [
                {symbol: "@317-mg", year: "1918", title: "317th Machine Gun Battalion", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["321-inf", "322-inf"],
        links: [
          [source[0], "Army War College · Lorraine and Verdun"],
          [source[1], "81st Regional Support Command · The Wildcat, July–September 2017"],
          [source[9], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "162nd Infantry Brigade",
        origin: "81st Division",
        stages: [
          {symbol: "US.48.inf.div.81", year: "5 Aug 1917", title: "81st Division", sub: "Camp Jackson · South Carolina", ref: source[9]},
          {symbol: "@brigade-2", year: "1918", title: "162nd Infantry Brigade", sub: "81st Division", ref: source[0]},
          {symbol: "TN.48.inf.bde.162", year: "9 Jan 1922", title: "162nd Infantry Brigade", sub: "Nashville · Organized Reserve", ref: source[16]}
        ],
        body: [
          ["Attack on the right", "The brigade sent the 324th forward first and held the 323rd behind it on 9 November. The two regiments exchanged positions after dark."],
          ["1918 organization", "323rd Infantry, 324th Infantry and the 318th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[12], "81st Regional Support Command · The Wildcat, July–September 2017"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[16], "162nd Infantry Brigade · 9 Jan 1922"]
        ]
      },
      "323-inf": {
        name: "323rd Infantry",
        origin: "Camp Jackson · South Carolina",
        stages: [
          {symbol: "US.48.inf.reg.323", year: "1917", title: "323rd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
          {symbol: "@323-inf", year: "1918", title: "323rd Infantry", sub: "162nd Infantry Brigade", ref: source[0]},
          {symbol: "TN.48.inf.reg.323", year: "14 Dec 1921", title: "323rd Infantry", sub: "Knoxville · Organized Reserve", ref: source[15]}
        ],
        body: [
          ["Relief at night", "The 323rd relieved the 324th during the night of 9–10 November. Its men strengthened their positions and rehearsed the next attack during the day on 10 November."],
          ["Battalion stations", "The reserve regiment established headquarters at Knoxville. The 1st, 2nd and 3rd Battalion headquarters opened at Knoxville, Chattanooga and Lebanon, respectively."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "323-inf-hq",
            label: "HQ Company",
            station: "323rd Infantry",
            group: "Regimental companies",
            info: description["321-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.323", year: "1917", title: "323rd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]}
              ],
            ref: source[13]
          },
          {
            id: "323-inf-mg",
            label: "Machine Gun Company",
            station: "323rd Infantry",
            group: "Regimental companies",
            info: description["321-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.323", year: "1917", title: "323rd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]}
              ],
            ref: source[13]
          },
          {
            id: "323-inf-supply",
            label: "Supply Company",
            station: "323rd Infantry",
            group: "Regimental companies",
            info: description["321-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.323", year: "1917", title: "323rd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]}
              ],
            ref: source[13]
          },
          {
            id: "1-323-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.323", year: "1917", title: "323rd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@1-323-inf", year: "1918", title: "1st Battalion", sub: "323rd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-323-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.323", year: "1917", title: "323rd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@1-323-inf", year: "1918", title: "1st Battalion", sub: "323rd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-323-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.323", year: "1917", title: "323rd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@1-323-inf", year: "1918", title: "1st Battalion", sub: "323rd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-323-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.323", year: "1917", title: "323rd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@1-323-inf", year: "1918", title: "1st Battalion", sub: "323rd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-323-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.323", year: "1917", title: "323rd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@2-323-inf", year: "1918", title: "2nd Battalion", sub: "323rd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-323-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.323", year: "1917", title: "323rd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@2-323-inf", year: "1918", title: "2nd Battalion", sub: "323rd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-323-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.323", year: "1917", title: "323rd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@2-323-inf", year: "1918", title: "2nd Battalion", sub: "323rd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-323-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.323", year: "1917", title: "323rd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@2-323-inf", year: "1918", title: "2nd Battalion", sub: "323rd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-323-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.323", year: "1917", title: "323rd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@3-323-inf", year: "1918", title: "3rd Battalion", sub: "323rd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-323-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.323", year: "1917", title: "323rd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@3-323-inf", year: "1918", title: "3rd Battalion", sub: "323rd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-323-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.323", year: "1917", title: "323rd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@3-323-inf", year: "1918", title: "3rd Battalion", sub: "323rd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-323-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.323", year: "1917", title: "323rd Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@3-323-inf", year: "1918", title: "3rd Battalion", sub: "323rd Infantry", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["324-inf", "318-mg"],
        links: [
          [source[12], "81st Regional Support Command · The Wildcat, July–September 2017"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"],
          [source[15], "323rd Infantry · 14 Dec 1921"]
        ]
      },
      "324-inf": {
        name: "324th Infantry",
        origin: "Camp Jackson · South Carolina",
        stages: [
          {symbol: "US.48.inf.reg.324", year: "1917", title: "324th Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
          {symbol: "@324-inf", year: "1918", title: "324th Infantry", sub: "162nd Infantry Brigade", ref: source[0]},
          {symbol: "TN.48.inf.reg.324", year: "7 Dec 1921", title: "324th Infantry", sub: "Memphis · Organized Reserve", ref: source[17]}
        ],
        body: [
          ["Exposed flank", "The 324th advanced on the right on 9 November. German machine guns that the leading troops had passed fired into the regiment. The brigade replaced it with the 323rd that night."],
          ["Battalion stations", "The reserve regiment established headquarters at Memphis. The 1st, 2nd and 3rd Battalion headquarters opened at Memphis, Jackson and Nashville, respectively."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "324-inf-hq",
            label: "HQ Company",
            station: "324th Infantry",
            group: "Regimental companies",
            info: description["321-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.324", year: "1917", title: "324th Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]}
              ],
            ref: source[13]
          },
          {
            id: "324-inf-mg",
            label: "Machine Gun Company",
            station: "324th Infantry",
            group: "Regimental companies",
            info: description["321-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.324", year: "1917", title: "324th Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]}
              ],
            ref: source[13]
          },
          {
            id: "324-inf-supply",
            label: "Supply Company",
            station: "324th Infantry",
            group: "Regimental companies",
            info: description["321-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.324", year: "1917", title: "324th Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]}
              ],
            ref: source[13]
          },
          {
            id: "1-324-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.324", year: "1917", title: "324th Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@1-324-inf", year: "1918", title: "1st Battalion", sub: "324th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-324-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.324", year: "1917", title: "324th Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@1-324-inf", year: "1918", title: "1st Battalion", sub: "324th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-324-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.324", year: "1917", title: "324th Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@1-324-inf", year: "1918", title: "1st Battalion", sub: "324th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-324-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.324", year: "1917", title: "324th Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@1-324-inf", year: "1918", title: "1st Battalion", sub: "324th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-324-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.324", year: "1917", title: "324th Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@2-324-inf", year: "1918", title: "2nd Battalion", sub: "324th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-324-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.324", year: "1917", title: "324th Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@2-324-inf", year: "1918", title: "2nd Battalion", sub: "324th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-324-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.324", year: "1917", title: "324th Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@2-324-inf", year: "1918", title: "2nd Battalion", sub: "324th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-324-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.324", year: "1917", title: "324th Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@2-324-inf", year: "1918", title: "2nd Battalion", sub: "324th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-324-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.324", year: "1917", title: "324th Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@3-324-inf", year: "1918", title: "3rd Battalion", sub: "324th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-324-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.324", year: "1917", title: "324th Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@3-324-inf", year: "1918", title: "3rd Battalion", sub: "324th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-324-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.324", year: "1917", title: "324th Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@3-324-inf", year: "1918", title: "3rd Battalion", sub: "324th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-324-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-321-a"],
            stages: [
                {symbol: "US.48.inf.reg.324", year: "1917", title: "324th Infantry", sub: "Camp Jackson · South Carolina", ref: source[9]},
                {symbol: "@3-324-inf", year: "1918", title: "3rd Battalion", sub: "324th Infantry", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["323-inf", "318-mg"],
        links: [
          [source[12], "81st Regional Support Command · The Wildcat, July–September 2017"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"],
          [source[17], "324th Infantry · 7 Dec 1921"]
        ]
      },
      "318-mg": {
        name: "318th Machine Gun Battalion",
        origin: "81st Division",
        stages: [
          {symbol: "US.48.inf.div.81", year: "5 Aug 1917", title: "81st Division", sub: "Camp Jackson · South Carolina", ref: source[9]},
          {symbol: "@318-mg", year: "1918", title: "318th Machine Gun Battalion", sub: "162nd Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Haudiomont", "A photograph reproduced in the division’s centennial history places the 318th Machine Gun Battalion awaiting orders near Haudiomont on 10 November, the day between the two brigade attacks."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "318-mg-a",
            label: "Company A",
            station: "318th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["321-inf-mg"],
            stages: [
                {symbol: "@318-mg", year: "1918", title: "318th Machine Gun Battalion", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "318-mg-b",
            label: "Company B",
            station: "318th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["321-inf-mg"],
            stages: [
                {symbol: "@318-mg", year: "1918", title: "318th Machine Gun Battalion", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "318-mg-c",
            label: "Company C",
            station: "318th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["321-inf-mg"],
            stages: [
                {symbol: "@318-mg", year: "1918", title: "318th Machine Gun Battalion", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "318-mg-d",
            label: "Company D",
            station: "318th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["321-inf-mg"],
            stages: [
                {symbol: "@318-mg", year: "1918", title: "318th Machine Gun Battalion", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["323-inf", "324-inf"],
        links: [
          [source[1], "81st Regional Support Command · The Wildcat, July–September 2017"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "156th Field Artillery Brigade",
        origin: "Camp Jackson · South Carolina",
        stages: [
          {symbol: "US.48.art.bde.156", year: "Sept 1917", title: "156th Field Artillery Brigade", sub: "Camp Jackson · South Carolina", ref: source[18]},
          {symbol: "@artillery", year: "1918", title: "156th Field Artillery Brigade", sub: "81st Division", ref: source[0]},
          {symbol: "NC.48.art.bde.156", year: "Oct 1922", title: "156th Field Artillery Brigade", sub: "Raleigh · Organized Reserve", ref: source[18]},
          {symbol: "US.48.art.bde.81", year: "30 Jan 1942", title: "81st Division Artillery", sub: "Headquarters and Headquarters Battery", ref: source[18]}
        ],
        body: [
          ["Separate training", "The brigade trained near Le Valdahon while the infantry went into the Vosges. The French 20th Division’s artillery supported the 81st in October. The 60th Field Artillery Brigade took on that duty in November."],
          ["1918 organization", "316th Field Artillery, 317th Field Artillery, 318th Field Artillery and the 306th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[0], "Army War College · Lorraine and Verdun"],
          [source[4], "Army War College · Lorraine and Verdun"],
          [source[18], "Army Lineage Series · Field artillery headquarters"],
          [source[9], "Army War College · Formation and movements"]
        ]
      },
      "316-fa": {
        name: "316th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "US.48.art.bde.156", year: "1917–18", title: "156th Field Artillery Brigade", sub: "Camp Jackson · South Carolina", ref: source[0]},
          {symbol: "@316-fa", year: "1918", title: "316th Field Artillery", sub: "155 mm howitzers · 156th Field Artillery Brigade", ref: source[0]},
          {symbol: "NC.48.art.reg.316", year: "1922", title: "316th Field Artillery", sub: "Raleigh · Reserve headquarters", ref: source[19]}
        ],
        body: [
          ["Detached through spring", "The 316th stayed at Saint-Blin through 21 March 1919 and then moved to Châteauvillain. It finally returned to the 81st on 15 May."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "316-fa-hq",
            label: "HQ Company",
            station: "316th Field Artillery",
            group: "Regimental companies",
            info: description["316-fa-hq"],
            stages: [
                {symbol: "@316-fa", year: "1918", title: "316th Field Artillery", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "316-fa-supply",
            label: "Supply Company",
            station: "316th Field Artillery",
            group: "Regimental companies",
            info: description["316-fa-supply"],
            stages: [
                {symbol: "@316-fa", year: "1918", title: "316th Field Artillery", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "1-316-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-316-fa-a"],
            stages: [
                {symbol: "@316-fa", year: "1918", title: "316th Field Artillery", sub: "Parent unit · 81st Division", ref: source[0]},
                {symbol: "@1-316-fa", year: "1918", title: "1st Battalion", sub: "316th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "1-316-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-316-fa-a"],
            stages: [
                {symbol: "@316-fa", year: "1918", title: "316th Field Artillery", sub: "Parent unit · 81st Division", ref: source[0]},
                {symbol: "@1-316-fa", year: "1918", title: "1st Battalion", sub: "316th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "2-316-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-316-fa-a"],
            stages: [
                {symbol: "@316-fa", year: "1918", title: "316th Field Artillery", sub: "Parent unit · 81st Division", ref: source[0]},
                {symbol: "@2-316-fa", year: "1918", title: "2nd Battalion", sub: "316th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "2-316-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-316-fa-a"],
            stages: [
                {symbol: "@316-fa", year: "1918", title: "316th Field Artillery", sub: "Parent unit · 81st Division", ref: source[0]},
                {symbol: "@2-316-fa", year: "1918", title: "2nd Battalion", sub: "316th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "3-316-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-316-fa-a"],
            stages: [
                {symbol: "@316-fa", year: "1918", title: "316th Field Artillery", sub: "Parent unit · 81st Division", ref: source[0]},
                {symbol: "@3-316-fa", year: "1918", title: "3rd Battalion", sub: "316th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "3-316-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-316-fa-a"],
            stages: [
                {symbol: "@316-fa", year: "1918", title: "316th Field Artillery", sub: "Parent unit · 81st Division", ref: source[0]},
                {symbol: "@3-316-fa", year: "1918", title: "3rd Battalion", sub: "316th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          }
        ],
        related: ["317-fa", "318-fa", "306-mortar"],
        links: [
          [source[5], "Army War College · Lorraine and Verdun"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[20], "AEF organization tables · 1918"],
          [source[19], "316th Field Artillery · 1922"]
        ]
      },
      "317-fa": {
        name: "317th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.bde.156", year: "1917–18", title: "156th Field Artillery Brigade", sub: "Camp Jackson · South Carolina", ref: source[0]},
          {symbol: "@317-fa", year: "1918", title: "317th Field Artillery", sub: "75 mm guns · 156th Field Artillery Brigade", ref: source[0]},
          {symbol: "TN.48.art.reg.317", year: "1922", title: "317th Field Artillery", sub: "Nashville · Reserve headquarters", ref: source[19]}
        ],
        body: [
          ["Late sailing", "The 317th belonged to the last group to leave the United States, sailing on 7–9 August. The regiment returned to the division in the Mussy-sur-Seine training area in December."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "317-fa-hq",
            label: "HQ Company",
            station: "317th Field Artillery",
            group: "Regimental companies",
            info: description["316-fa-hq"],
            stages: [
                {symbol: "@317-fa", year: "1918", title: "317th Field Artillery", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "317-fa-supply",
            label: "Supply Company",
            station: "317th Field Artillery",
            group: "Regimental companies",
            info: description["316-fa-supply"],
            stages: [
                {symbol: "@317-fa", year: "1918", title: "317th Field Artillery", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "1-317-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-317-fa-a"],
            stages: [
                {symbol: "@317-fa", year: "1918", title: "317th Field Artillery", sub: "Parent unit · 81st Division", ref: source[0]},
                {symbol: "@1-317-fa", year: "1918", title: "1st Battalion", sub: "317th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "1-317-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-317-fa-a"],
            stages: [
                {symbol: "@317-fa", year: "1918", title: "317th Field Artillery", sub: "Parent unit · 81st Division", ref: source[0]},
                {symbol: "@1-317-fa", year: "1918", title: "1st Battalion", sub: "317th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "1-317-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-317-fa-a"],
            stages: [
                {symbol: "@317-fa", year: "1918", title: "317th Field Artillery", sub: "Parent unit · 81st Division", ref: source[0]},
                {symbol: "@1-317-fa", year: "1918", title: "1st Battalion", sub: "317th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "2-317-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-317-fa-a"],
            stages: [
                {symbol: "@317-fa", year: "1918", title: "317th Field Artillery", sub: "Parent unit · 81st Division", ref: source[0]},
                {symbol: "@2-317-fa", year: "1918", title: "2nd Battalion", sub: "317th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "2-317-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-317-fa-a"],
            stages: [
                {symbol: "@317-fa", year: "1918", title: "317th Field Artillery", sub: "Parent unit · 81st Division", ref: source[0]},
                {symbol: "@2-317-fa", year: "1918", title: "2nd Battalion", sub: "317th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "2-317-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-317-fa-a"],
            stages: [
                {symbol: "@317-fa", year: "1918", title: "317th Field Artillery", sub: "Parent unit · 81st Division", ref: source[0]},
                {symbol: "@2-317-fa", year: "1918", title: "2nd Battalion", sub: "317th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          }
        ],
        related: ["316-fa", "318-fa", "306-mortar"],
        links: [
          [source[9], "Army War College · Lorraine and Verdun"],
          [source[5], "Army War College · Lorraine and Verdun"],
          [source[0], "Army War College · Assigned units"],
          [source[20], "AEF organization tables · 1918"],
          [source[19], "317th Field Artillery · 1922"]
        ]
      },
      "318-fa": {
        name: "318th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.bde.156", year: "1917–18", title: "156th Field Artillery Brigade", sub: "Camp Jackson · South Carolina", ref: source[0]},
          {symbol: "@318-fa", year: "1918", title: "318th Field Artillery", sub: "75 mm guns · 156th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Training in eastern France", "The 318th crossed with the 317th and the ammunition and sanitary trains in August. After the Armistice the brigade moved through Haute-Marne and Côte-d’Or before rejoining the division."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "318-fa-hq",
            label: "HQ Company",
            station: "318th Field Artillery",
            group: "Regimental companies",
            info: description["316-fa-hq"],
            stages: [
                {symbol: "@318-fa", year: "1918", title: "318th Field Artillery", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "318-fa-supply",
            label: "Supply Company",
            station: "318th Field Artillery",
            group: "Regimental companies",
            info: description["316-fa-supply"],
            stages: [
                {symbol: "@318-fa", year: "1918", title: "318th Field Artillery", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "1-318-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-317-fa-a"],
            stages: [
                {symbol: "@318-fa", year: "1918", title: "318th Field Artillery", sub: "Parent unit · 81st Division", ref: source[0]},
                {symbol: "@1-318-fa", year: "1918", title: "1st Battalion", sub: "318th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "1-318-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-317-fa-a"],
            stages: [
                {symbol: "@318-fa", year: "1918", title: "318th Field Artillery", sub: "Parent unit · 81st Division", ref: source[0]},
                {symbol: "@1-318-fa", year: "1918", title: "1st Battalion", sub: "318th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "1-318-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-317-fa-a"],
            stages: [
                {symbol: "@318-fa", year: "1918", title: "318th Field Artillery", sub: "Parent unit · 81st Division", ref: source[0]},
                {symbol: "@1-318-fa", year: "1918", title: "1st Battalion", sub: "318th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "2-318-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-317-fa-a"],
            stages: [
                {symbol: "@318-fa", year: "1918", title: "318th Field Artillery", sub: "Parent unit · 81st Division", ref: source[0]},
                {symbol: "@2-318-fa", year: "1918", title: "2nd Battalion", sub: "318th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "2-318-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-317-fa-a"],
            stages: [
                {symbol: "@318-fa", year: "1918", title: "318th Field Artillery", sub: "Parent unit · 81st Division", ref: source[0]},
                {symbol: "@2-318-fa", year: "1918", title: "2nd Battalion", sub: "318th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "2-318-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-317-fa-a"],
            stages: [
                {symbol: "@318-fa", year: "1918", title: "318th Field Artillery", sub: "Parent unit · 81st Division", ref: source[0]},
                {symbol: "@2-318-fa", year: "1918", title: "2nd Battalion", sub: "318th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          }
        ],
        related: ["316-fa", "317-fa", "306-mortar"],
        links: [
          [source[0], "Army War College · Lorraine and Verdun"],
          [source[9], "Army War College · Lorraine and Verdun"],
          [source[5], "Army War College · Lorraine and Verdun"],
          [source[20], "AEF organization tables · 1918"]
        ]
      },
      "306-mortar": {
        name: "306th Trench Mortar Battery",
        origin: "156th Field Artillery Brigade",
        stages: [
          {symbol: "US.48.art.bde.156", year: "1917–18", title: "156th Field Artillery Brigade", sub: "Camp Jackson · South Carolina", ref: source[0]},
          {symbol: "@306-mortar", year: "1918", title: "306th Trench Mortar Battery", sub: "156th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Saint-Nazaire", "The battery belonged to the detached 156th Brigade. It departed Saint-Nazaire on 9 March 1919, while the remainder of the brigade stayed in France until May."]
        ],
        caption: "",
        rows: [
          {
            id: "306-mortar-battery",
            label: "Mortar Battery",
            station: "156th Field Artillery Brigade",
            group: "Wartime organization",
            info: description["306-mortar-battery"],
            stages: [
                {symbol: "US.48.art.bde.156", year: "1917–18", title: "156th Field Artillery Brigade", sub: "Camp Jackson · South Carolina", ref: source[0]}
              ],
            ref: source[20]
          }
        ],
        related: ["316-fa", "317-fa", "318-fa"],
        links: [
          [source[5], "Army War College · Lorraine and Verdun"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[20], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "81st Division",
        stages: [
          {symbol: "US.48.inf.div.81", year: "5 Aug 1917", title: "81st Division", sub: "Camp Jackson · South Carolina", ref: source[9]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "81st Division · Support units", ref: source[0]}
        ],
        body: [
          ["From the Vosges to Verdun", "In September the 81st entered the Saint-Dié sector alongside the French 20th Division. After the Polish 1st Division relieved the northern sector, the Americans moved toward Verdun at the end of October."]
        ],
        rows: [],
        links: [
          [source[4], "Army War College · Lorraine and Verdun"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"]
        ]
      },
      "316-mg": {
        name: "316th Machine Gun Battalion",
        origin: "81st Division",
        stages: [
          {symbol: "US.48.inf.div.81", year: "5 Aug 1917", title: "81st Division", sub: "Camp Jackson · South Carolina", ref: source[9]},
          {symbol: "@316-mg", year: "1918", title: "316th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Division assignment", "The 316th served under division headquarters. Its two companies formed the division machine gun battalion, distinct from the four-company battalions in the 161st and 162nd Brigades."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "316-mg-a",
            label: "Company A",
            station: "316th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["316-mg-a"],
            stages: [
                {symbol: "@316-mg", year: "1918", title: "316th Machine Gun Battalion", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "316-mg-b",
            label: "Company B",
            station: "316th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["316-mg-a"],
            stages: [
                {symbol: "@316-mg", year: "1918", title: "316th Machine Gun Battalion", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["306-eng", "306-sig"],
        links: [
          [source[0], "Army War College · Lorraine and Verdun"],
          [source[9], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "306-eng": {
        name: "306th Engineers",
        origin: "81st Division",
        stages: [
          {symbol: "US.48.inf.div.81", year: "5 Aug 1917", title: "81st Division", sub: "Camp Jackson · South Carolina", ref: source[9]},
          {symbol: "@306-eng", year: "1918", title: "306th Engineers", sub: "Division troops", ref: source[0]},
          {symbol: "TN.48.eng.reg.306", year: "1922", title: "306th Engineers", sub: "Columbia · Reserve headquarters", ref: source[19]}
        ],
        body: [
          ["Forward defenses", "The 81st divided engineer support between the attack columns in November. Platoons of the 306th helped the infantry fortify its new outpost line near Moranville on 10 November."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-306-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-306-eng-a"],
            stages: [
                {symbol: "@306-eng", year: "1918", title: "306th Engineers", sub: "Parent unit · 81st Division", ref: source[0]},
                {symbol: "@1-306-eng", year: "1918", title: "1st Battalion", sub: "306th Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-306-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-306-eng-a"],
            stages: [
                {symbol: "@306-eng", year: "1918", title: "306th Engineers", sub: "Parent unit · 81st Division", ref: source[0]},
                {symbol: "@1-306-eng", year: "1918", title: "1st Battalion", sub: "306th Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-306-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-306-eng-a"],
            stages: [
                {symbol: "@306-eng", year: "1918", title: "306th Engineers", sub: "Parent unit · 81st Division", ref: source[0]},
                {symbol: "@1-306-eng", year: "1918", title: "1st Battalion", sub: "306th Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-306-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-306-eng-a"],
            stages: [
                {symbol: "@306-eng", year: "1918", title: "306th Engineers", sub: "Parent unit · 81st Division", ref: source[0]},
                {symbol: "@2-306-eng", year: "1918", title: "2nd Battalion", sub: "306th Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-306-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-306-eng-a"],
            stages: [
                {symbol: "@306-eng", year: "1918", title: "306th Engineers", sub: "Parent unit · 81st Division", ref: source[0]},
                {symbol: "@2-306-eng", year: "1918", title: "2nd Battalion", sub: "306th Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-306-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-306-eng-a"],
            stages: [
                {symbol: "@306-eng", year: "1918", title: "306th Engineers", sub: "Parent unit · 81st Division", ref: source[0]},
                {symbol: "@2-306-eng", year: "1918", title: "2nd Battalion", sub: "306th Engineers", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["306-eng-train"],
        links: [
          [source[1], "81st Regional Support Command · The Wildcat, July–September 2017"],
          [source[12], "81st Regional Support Command · The Wildcat, July–September 2017"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"],
          [source[19], "306th Engineers · 1922"]
        ]
      },
      "306-sig": {
        name: "306th Field Signal Battalion",
        origin: "Signal Corps battalion",
        stages: [
          {symbol: "US.48.sig.bn", year: "1 July 1916", title: "Signal Corps battalion", sub: "Enlisted Reserve Corps", ref: source[21]},
          {symbol: "US.48.sig.bn.8", year: "Mar–Oct 1917", title: "8th Reserve Field Signal Battalion", sub: "South Carolina", ref: source[21]},
          {symbol: "@306-sig", year: "1918", title: "306th Field Signal Battalion", sub: "Division troops", ref: source[0]},
          {symbol: "TN.48.sig.co.81", year: "Dec 1921", title: "81st Signal Company", sub: "Nashville · Organized Reserve", ref: source[21]}
        ],
        body: [
          ["From the Signal Reserve", "The Army called the 8th Reserve Field Signal Battalion into active service on 5 October 1917, renumbered it the 306th Field Signal Battalion and assigned it to the 81st Division."],
          ["Communications at the front", "The field signal battalion provided the radio, wire and outpost companies. On the final morning many ceasefire orders still had to travel from headquarters to the front by runner."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "306-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["306-sig-a"],
            stages: [
                {symbol: "@306-sig", year: "1918", title: "306th Field Signal Battalion", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "306-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["306-sig-b"],
            stages: [
                {symbol: "@306-sig", year: "1918", title: "306th Field Signal Battalion", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "306-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["306-sig-c"],
            stages: [
                {symbol: "@306-sig", year: "1918", title: "306th Field Signal Battalion", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["316-mg", "306-eng"],
        links: [
          [source[0], "Army War College · Lorraine and Verdun"],
          [source[14], "81st Regional Support Command · The Wildcat, July–September 2017"],
          [source[21], "Army Lineage Series · Signal Corps"],
          [source[9], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "81st Division",
        stages: [
          {symbol: "US.48.inf.div.81", year: "5 Aug 1917", title: "81st Division", sub: "Camp Jackson · South Carolina", ref: source[9]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "81st Division · Support units", ref: source[0]}
        ],
        body: [
          ["A divided movement", "The ammunition and sanitary trains sailed in the final group in August. In France the ammunition train worked with the artillery and the sanitary train deployed hospitals across the Saint-Dié sector."]
        ],
        rows: [],
        links: [
          [source[9], "Army War College · Lorraine and Verdun"],
          [source[3], "Army Medical Department · Saint-Dié hospitals"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "306-mp": {
        name: "306th Train Headquarters and Military Police",
        origin: "81st Division",
        stages: [
          {symbol: "US.48.inf.div.81", year: "5 Aug 1917", title: "81st Division", sub: "Camp Jackson · South Carolina", ref: source[9]},
          {symbol: "@306-mp", year: "1918", title: "306th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Road and traffic control", "The Army grouped the 306th Train Headquarters and Military Police under the division trains. Its two military police companies served the division as it moved from the Vosges to the Verdun area."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "306-mp-1",
            label: "1st MP Company",
            station: "306th Train Headquarters and Military Police",
            group: "Military police",
            info: description["306-mp-1"],
            stages: [
                {symbol: "@306-mp", year: "1918", title: "306th Train Headquarters and Military Police", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "306-mp-2",
            label: "2nd MP Company",
            station: "306th Train Headquarters and Military Police",
            group: "Military police",
            info: description["306-mp-1"],
            stages: [
                {symbol: "@306-mp", year: "1918", title: "306th Train Headquarters and Military Police", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        links: [
          [source[0], "Army War College · Lorraine and Verdun"],
          [source[4], "Army War College · Lorraine and Verdun"],
          [source[9], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "306-ammo": {
        name: "306th Ammunition Train",
        origin: "81st Division",
        stages: [
          {symbol: "US.48.inf.div.81", year: "5 Aug 1917", title: "81st Division", sub: "Camp Jackson · South Carolina", ref: source[9]},
          {symbol: "@306-ammo", year: "1918", title: "306th Ammunition Train", sub: "Division trains", ref: source[0]},
          {symbol: "NC.48.sup.unit.306", year: "1922", title: "306th Ammunition Train", sub: "Greensboro · Reserve headquarters", ref: source[19]}
        ],
        body: [
          ["With the 156th Brigade", "The 306th Ammunition Train accompanied the artillery in eastern France. The 110th Ammunition Train of the 35th Division supplied the supporting guns at the front in November."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "306-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["306-ammo-a"],
            stages: [
                {symbol: "@306-ammo", year: "1918", title: "306th Ammunition Train", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "306-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["306-ammo-a"],
            stages: [
                {symbol: "@306-ammo", year: "1918", title: "306th Ammunition Train", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "306-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["306-ammo-a"],
            stages: [
                {symbol: "@306-ammo", year: "1918", title: "306th Ammunition Train", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "306-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["306-ammo-a"],
            stages: [
                {symbol: "@306-ammo", year: "1918", title: "306th Ammunition Train", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "306-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["306-ammo-e"],
            stages: [
                {symbol: "@306-ammo", year: "1918", title: "306th Ammunition Train", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "306-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["306-ammo-e"],
            stages: [
                {symbol: "@306-ammo", year: "1918", title: "306th Ammunition Train", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "306-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["306-ammo-g"],
            stages: [
                {symbol: "@306-ammo", year: "1918", title: "306th Ammunition Train", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        links: [
          [source[0], "Army War College · Lorraine and Verdun"],
          [source[9], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"],
          [source[19], "306th Ammunition Train · 1922"]
        ]
      },
      "306-supply": {
        name: "306th Supply Train",
        origin: "81st Division",
        stages: [
          {symbol: "US.48.inf.div.81", year: "5 Aug 1917", title: "81st Division", sub: "Camp Jackson · South Carolina", ref: source[9]},
          {symbol: "@306-supply", year: "1918", title: "306th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Division transport", "The 306th Supply Train furnished the six truck companies shown here. It remained on the division roster during the separate assignment of the ammunition train to the artillery."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "306-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["306-supply-a"],
            stages: [
                {symbol: "@306-supply", year: "1918", title: "306th Supply Train", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "306-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["306-supply-a"],
            stages: [
                {symbol: "@306-supply", year: "1918", title: "306th Supply Train", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "306-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["306-supply-a"],
            stages: [
                {symbol: "@306-supply", year: "1918", title: "306th Supply Train", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "306-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["306-supply-a"],
            stages: [
                {symbol: "@306-supply", year: "1918", title: "306th Supply Train", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "306-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["306-supply-a"],
            stages: [
                {symbol: "@306-supply", year: "1918", title: "306th Supply Train", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "306-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["306-supply-a"],
            stages: [
                {symbol: "@306-supply", year: "1918", title: "306th Supply Train", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        links: [
          [source[0], "Army War College · Lorraine and Verdun"],
          [source[9], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "306-eng-train": {
        name: "306th Engineer Train",
        origin: "81st Division",
        stages: [
          {symbol: "US.48.inf.div.81", year: "5 Aug 1917", title: "81st Division", sub: "Camp Jackson · South Carolina", ref: source[9]},
          {symbol: "@306-eng-train", year: "1918", title: "306th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Regimental equipment", "The engineer train carried equipment for the 306th Engineers. The roster puts the transport under division trains and the regiment itself under division troops."]
        ],
        caption: "",
        rows: [
          {
            id: "306-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["306-eng-train-train"],
            stages: [
                {symbol: "US.48.inf.div.81", year: "5 Aug 1917", title: "81st Division", sub: "Camp Jackson · South Carolina", ref: source[9]}
              ],
            ref: source[11]
          }
        ],
        related: ["306-eng"],
        links: [
          [source[0], "Army War College · Lorraine and Verdun"],
          [source[9], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "306-san": {
        name: "306th Sanitary Train",
        origin: "81st Division",
        stages: [
          {symbol: "US.48.inf.div.81", year: "5 Aug 1917", title: "81st Division", sub: "Camp Jackson · South Carolina", ref: source[9]},
          {symbol: "@306-san", year: "1918", title: "306th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Two evacuation routes", "The wide Saint-Dié sector required evacuation toward both Baccarat and Bruyères. In November the train reorganized its hospitals east of the Meuse to handle triage and gas casualties."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 324 and Field Hospital 324 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "306-san-amb-321",
            label: "Ambulance Co. 321",
            station: "Escargot and Derame",
            group: "Ambulance companies",
            info: description["306-san-amb-321"],
            history: "The company opened two dressing stations when the 81st relieved the 35th Division in November.",
            stages: [
                {symbol: "@306-san", year: "1918", title: "306th Sanitary Train", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[2]
          },
          {
            id: "306-san-amb-322",
            label: "Ambulance Co. 322",
            station: "Les Petits Monthairons",
            group: "Ambulance companies",
            info: description["306-san-amb-321"],
            history: "The medical service held Company 322 in reserve with Company 324 and Field Hospital 321 during the relief.",
            stages: [
                {symbol: "@306-san", year: "1918", title: "306th Sanitary Train", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[2]
          },
          {
            id: "306-san-amb-323",
            label: "Ambulance Co. 323",
            station: "La Chevretterie and Bernatant",
            group: "Ambulance companies",
            info: description["306-san-amb-321"],
            history: "The company established the two dressing stations serving this part of the front in November.",
            stages: [
                {symbol: "@306-san", year: "1918", title: "306th Sanitary Train", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[2]
          },
          {
            id: "306-san-amb-324",
            label: "Ambulance Co. 324",
            station: "Saint-Dié sector",
            group: "Ambulance companies",
            info: description["306-san-amb-324"],
            history: "The company operated dressing stations at Celles, Veriges and Pierre-Percée during the division’s first sector assignment.",
            stages: [
                {symbol: "@306-san", year: "1918", title: "306th Sanitary Train", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "306-hosp-fh-321",
            label: "Field Hospital 321",
            station: "Bruyères and La Salle",
            group: "Field hospitals",
            info: description["306-hosp-fh-321"],
            history: "Hospital 321 relieved Hospital 367 of the 92nd Division at Bruyères. On 12 October it moved to La Salle to assist Hospital 322.",
            stages: [
                {symbol: "@306-san", year: "1918", title: "306th Sanitary Train", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "306-hosp-fh-322",
            label: "Field Hospital 322",
            station: "Fontaine Brillante",
            group: "Field hospitals",
            info: description["306-hosp-fh-321"],
            history: "Hospital 322 initially handled both triage and gas cases. On 9 November Hospital 321 took over triage.",
            stages: [
                {symbol: "@306-san", year: "1918", title: "306th Sanitary Train", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[2]
          },
          {
            id: "306-hosp-fh-323",
            label: "Field Hospital 323",
            station: "Les Petits Monthairons",
            group: "Field hospitals",
            info: description["306-hosp-fh-321"],
            history: "On 9 November Hospital 323 stood ready to move ahead of the triage station if the infantry advanced.",
            stages: [
                {symbol: "@306-san", year: "1918", title: "306th Sanitary Train", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[2]
          },
          {
            id: "306-hosp-fh-324",
            label: "Field Hospital 324",
            station: "Saint-Dié",
            group: "Field hospitals",
            info: description["306-hosp-fh-324"],
            history: "The hospital took over from Field Hospital 366 of the 92nd Division at Saint-Dié.",
            stages: [
                {symbol: "@306-san", year: "1918", title: "306th Sanitary Train", sub: "Parent unit · 81st Division", ref: source[0]}
              ],
            ref: source[3]
          }
        ],
        links: [
          [source[3], "Army Medical Department · Saint-Dié hospitals"],
          [source[2], "Army Medical Department · Operations east of the Meuse"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"],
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
          [source[9], "Army War College · Formation and movements"],
          [source[23], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
