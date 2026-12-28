// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=321",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=325",
    /* 2 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=329",
    /* 3 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=276",
    /* 4 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=277",
    /* 5 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=360",
    /* 6 */ "https://achh.army.mil/history/book-wwi-fieldoperations-combatdivs/",
    /* 7 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter25/",
    /* 8 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=323",
    /* 9 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 10 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 11 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=485",
    /* 12 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 13 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=486",
    /* 14 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=487",
    /* 15 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 16 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=327",
    /* 17 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter15/",
    /* 18 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 19 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "309-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "309-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "309-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-309-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "307-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "307-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-307-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-309-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "303-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "307-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-303-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "303-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "303-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "303-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "303-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "303-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "303-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "303-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "303-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "303-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "303-san-amb-309": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "303-san-amb-312": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "303-hosp-fh-309": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "303-hosp-fh-312": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 78,
    name: "78th Division",
    subtitle: "Lightning Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "155th Infantry Brigade", ["309-inf", "310-inf", "308-mg"]],
        ["brigade-2", "156th Infantry Brigade", ["311-inf", "312-inf", "309-mg"]],
        ["artillery", "153rd Field Artillery Brigade", ["307-fa", "308-fa", "309-fa", "303-mortar"]],
        ["troop-title", "Division troops", ["307-mg", "303-eng", "303-sig"]],
        ["trains", "Division trains", ["303-mp", "303-ammo", "303-supply", "303-eng-train", "303-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "155th Brigade", "156th Brigade", "153rd Artillery", "Division troops", "Trains"],
    notes: [
        "The artillery brigade and ammunition train supported other divisions during major operations. Their cards follow those assignments.",
        "The Army raised this National Army division from cadres and drafts. States in the recruiting plan describe the sources of personnel. The later station cards show Organized Reserve headquarters after demobilization.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Army War College · Operations in France"],
        [source[2], "Army War College · Return and demobilization"],
        [source[3], "Steven E. Clay · Division headquarters"],
        [source[4], "Army order of battle · Organized Reserve stations"],
        [source[5], "Army order of battle · Infantry brigades"],
        [source[6], "Army Medical Department · Division medical services"],
        [source[7], "Army Medical Department · Meuse-Argonne operations"],
        [source[8], "Army War College · Formation and movements"],
        [source[9], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/d78-division.svg",
    markers: {
      "hq": "../US%20Divisions/1918/78ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/78ID/units/brigade-1.png",
      "309-inf": "../US%20Divisions/1918/78ID/units/309-inf.png",
      "1-309-inf": "../US%20Divisions/1918/78ID/units/1-309.png",
      "2-309-inf": "../US%20Divisions/1918/78ID/units/2-309.png",
      "3-309-inf": "../US%20Divisions/1918/78ID/units/3-309.png",
      "310-inf": "../US%20Divisions/1918/78ID/units/310-inf.png",
      "1-310-inf": "../US%20Divisions/1918/78ID/units/1-310.png",
      "2-310-inf": "../US%20Divisions/1918/78ID/units/2-310.png",
      "3-310-inf": "../US%20Divisions/1918/78ID/units/3-310.png",
      "308-mg": "../US%20Divisions/1918/78ID/units/308-mg.png",
      "brigade-2": "../US%20Divisions/1918/78ID/units/brigade-2.png",
      "311-inf": "../US%20Divisions/1918/78ID/units/311-inf.png",
      "1-311-inf": "../US%20Divisions/1918/78ID/units/1-311.png",
      "2-311-inf": "../US%20Divisions/1918/78ID/units/2-311.png",
      "3-311-inf": "../US%20Divisions/1918/78ID/units/3-311.png",
      "312-inf": "../US%20Divisions/1918/78ID/units/312-inf.png",
      "1-312-inf": "../US%20Divisions/1918/78ID/units/1-312.png",
      "2-312-inf": "../US%20Divisions/1918/78ID/units/2-312.png",
      "3-312-inf": "../US%20Divisions/1918/78ID/units/3-312.png",
      "309-mg": "../US%20Divisions/1918/78ID/units/309-mg.png",
      "artillery": "../US%20Divisions/1918/78ID/units/artillery.png",
      "307-fa": "../US%20Divisions/1918/78ID/units/307-fa.png",
      "1-307-fa": "../US%20Divisions/1918/78ID/units/1-307-fa.png",
      "2-307-fa": "../US%20Divisions/1918/78ID/units/2-307-fa.png",
      "308-fa": "../US%20Divisions/1918/78ID/units/308-fa.png",
      "1-308-fa": "../US%20Divisions/1918/78ID/units/1-308-fa.png",
      "2-308-fa": "../US%20Divisions/1918/78ID/units/2-308-fa.png",
      "309-fa": "../US%20Divisions/1918/78ID/units/309-fa.png",
      "1-309-fa": "../US%20Divisions/1918/78ID/units/1-309-fa.png",
      "2-309-fa": "../US%20Divisions/1918/78ID/units/2-309-fa.png",
      "3-309-fa": "../US%20Divisions/1918/78ID/units/3-309-fa.png",
      "303-mortar": "../US%20Divisions/1918/78ID/units/303-mortar.png",
      "trains": "../US%20Divisions/1918/78ID/units/trains.png",
      "303-mp": "../US%20Divisions/1918/78ID/units/303-mp.png",
      "303-ammo": "../US%20Divisions/1918/78ID/units/303-ammo.png",
      "303-supply": "../US%20Divisions/1918/78ID/units/303-supply.png",
      "303-eng-train": "../US%20Divisions/1918/78ID/units/303-eng-train.png",
      "303-san": "../US%20Divisions/1918/78ID/units/303-san.png",
      "troop-title": "../US%20Divisions/1918/78ID/units/troop-title.png",
      "307-mg": "../US%20Divisions/1918/78ID/units/307-mg.png",
      "303-eng": "../US%20Divisions/1918/78ID/units/303-eng.png",
      "1-303-eng": "../US%20Divisions/1918/78ID/units/1-303-eng.png",
      "2-303-eng": "../US%20Divisions/1918/78ID/units/2-303-eng.png",
      "303-sig": "../US%20Divisions/1918/78ID/units/303-sig.png",
      "hq-troop": "../US%20Divisions/1918/78ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "78th Division",
        origin: "National Army",
        stages: [
          {symbol: "US.48.inf.unit", year: "5 Aug 1917", title: "National Army", sub: "Delaware, New Jersey and New York", ref: source[8]},
          {symbol: "US.48.inf.div.78", year: "Aug 1917", title: "78th Division", sub: "Camp Dix · New Jersey", ref: source[8]},
          {symbol: "@hq", year: "1918", title: "78th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "US.48.hq.div.78", year: "1 July 1921", title: "78th Division", sub: "Manhattan, NY · Organized Reserve", ref: source[3]},
          {symbol: "US.48.hq.div.78", year: "26 Mar 1924", title: "78th Division", sub: "Newark, NJ · Organized Reserve", ref: source[3]}
        ],
        body: [
          ["Organizing at Camp Dix", "Maj. Gen. Chase W. Kennedy took command on 23 August. The first 2,000 selectees reached Camp Dix in early September. Transfers reduced the division to 10,000 men by March. New arrivals included men from Illinois and New England."],
          ["Service in France", "The infantry trained with British divisions in Flanders. In September it relieved troops in the Limey sector while its own field artillery supported the 90th. The division took the citadel of Grandpré on 23 October."],
          ["Organized Reserve", "The Army reconstituted the division on 24 June 1921. Its headquarters opened in Manhattan. It moved to Newark, New Jersey, in March 1924."],
          ["1918 order of battle", "The 78th Division held the Limey sector in September 1918. Its own 153rd Field Artillery Brigade supported the 90th Division at Saint-Mihiel."]
        ],
        rows: [],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[3], "78th Division · 1 July 1921"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "78th Division",
        stages: [
          {symbol: "US.48.inf.div.78", year: "5 Aug 1917", title: "78th Division", sub: "Camp Dix · New Jersey", ref: source[8]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "78th Division headquarters", ref: source[0]}
        ],
        body: [
          ["Wartime service", "Headquarters and infantry sailed on 19–21 May. The other division troops and trains embarked between 27 May and 6 June. The troop supported the staff through the change from British training to American operations."]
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
                {symbol: "US.48.inf.div.78", year: "5 Aug 1917", title: "78th Division", sub: "Camp Dix · New Jersey", ref: source[8]}
              ],
            ref: source[10]
          }
        ],
        links: [
          [source[8], "Army War College · Headquarters Troop"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "155th Infantry Brigade",
        origin: "78th Division",
        stages: [
          {symbol: "US.48.inf.div.78", year: "5 Aug 1917", title: "78th Division", sub: "Camp Dix · New Jersey", ref: source[8]},
          {symbol: "@brigade-1", year: "1918", title: "155th Infantry Brigade", sub: "78th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.155", year: "6 Dec 1921", title: "155th Infantry Brigade", sub: "Elizabeth, NJ · 78th Division", ref: source[5]},
          {symbol: "US.48.inf.bde.155", year: "1937", title: "155th Infantry Brigade", sub: "Englewood, NJ · 78th Division", ref: source[5]}
        ],
        body: [
          ["Wartime service", "On the night of 15–16 September the brigade relieved the 2nd Division’s infantry near Xammes. In October it attacked the Bois des Loges."],
          ["1918 organization", "309th Infantry, 310th Infantry and the 308th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · 155th Infantry Brigade"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[5], "155th Infantry Brigade · 6 Dec 1921"]
        ]
      },
      "309-inf": {
        name: "309th Infantry",
        origin: "Camp Dix · New Jersey",
        stages: [
          {symbol: "US.48.inf.reg.309", year: "1917", title: "309th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
          {symbol: "@309-inf", year: "1918", title: "309th Infantry", sub: "155th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.309", year: "1 Oct 1921", title: "309th Infantry", sub: "Camden, NJ · 78th Division", ref: source[11]}
        ],
        body: [
          ["Wartime service", "The 309th served in the 155th Brigade, which relieved the 2nd Division’s infantry overnight on 15–16 September. The regiment returned to Hoboken on 28 May 1919."],
          ["Organized Reserve", "The three battalion headquarters opened in Camden, Atlantic City and New Brunswick. The 3rd Battalion moved to Trenton in 1922 and to Wilmington, Delaware, in 1937."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "309-inf-hq",
            label: "HQ Company",
            station: "309th Infantry",
            group: "Regimental companies",
            info: description["309-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.309", year: "1917", title: "309th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]}
              ],
            ref: source[12]
          },
          {
            id: "309-inf-mg",
            label: "Machine Gun Company",
            station: "309th Infantry",
            group: "Regimental companies",
            info: description["309-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.309", year: "1917", title: "309th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]}
              ],
            ref: source[12]
          },
          {
            id: "309-inf-supply",
            label: "Supply Company",
            station: "309th Infantry",
            group: "Regimental companies",
            info: description["309-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.309", year: "1917", title: "309th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]}
              ],
            ref: source[12]
          },
          {
            id: "1-309-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.309", year: "1917", title: "309th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@1-309-inf", year: "1918", title: "1st Battalion", sub: "309th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-309-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.309", year: "1917", title: "309th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@1-309-inf", year: "1918", title: "1st Battalion", sub: "309th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-309-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.309", year: "1917", title: "309th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@1-309-inf", year: "1918", title: "1st Battalion", sub: "309th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-309-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.309", year: "1917", title: "309th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@1-309-inf", year: "1918", title: "1st Battalion", sub: "309th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-309-e",
            label: "Company E",
            station: "Bois des Loges",
            group: "2nd Battalion",
            info: description["1-309-a"],
            history: "The 2nd Battalion took part in the opening advance from the ridge northwest of Sommerance.",
            stages: [
                {symbol: "US.48.inf.reg.309", year: "1917", title: "309th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@2-309-inf", year: "1918", title: "2nd Battalion", sub: "309th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "2-309-f",
            label: "Company F",
            station: "Bois des Loges",
            group: "2nd Battalion",
            info: description["1-309-a"],
            history: "The 2nd Battalion took part in the opening advance from the ridge northwest of Sommerance.",
            stages: [
                {symbol: "US.48.inf.reg.309", year: "1917", title: "309th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@2-309-inf", year: "1918", title: "2nd Battalion", sub: "309th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "2-309-g",
            label: "Company G",
            station: "Bois des Loges",
            group: "2nd Battalion",
            info: description["1-309-a"],
            history: "The 2nd Battalion took part in the opening advance from the ridge northwest of Sommerance.",
            stages: [
                {symbol: "US.48.inf.reg.309", year: "1917", title: "309th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@2-309-inf", year: "1918", title: "2nd Battalion", sub: "309th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "2-309-h",
            label: "Company H",
            station: "Bois des Loges",
            group: "2nd Battalion",
            info: description["1-309-a"],
            history: "The 2nd Battalion took part in the opening advance from the ridge northwest of Sommerance.",
            stages: [
                {symbol: "US.48.inf.reg.309", year: "1917", title: "309th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@2-309-inf", year: "1918", title: "2nd Battalion", sub: "309th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "3-309-i",
            label: "Company I",
            station: "Bois des Loges",
            group: "3rd Battalion",
            info: description["1-309-a"],
            history: "The 3rd Battalion took part in the opening advance from the ridge northwest of Sommerance.",
            stages: [
                {symbol: "US.48.inf.reg.309", year: "1917", title: "309th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@3-309-inf", year: "1918", title: "3rd Battalion", sub: "309th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "3-309-k",
            label: "Company K",
            station: "Bois des Loges",
            group: "3rd Battalion",
            info: description["1-309-a"],
            history: "The 3rd Battalion took part in the opening advance from the ridge northwest of Sommerance.",
            stages: [
                {symbol: "US.48.inf.reg.309", year: "1917", title: "309th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@3-309-inf", year: "1918", title: "3rd Battalion", sub: "309th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "3-309-l",
            label: "Company L",
            station: "Bois des Loges",
            group: "3rd Battalion",
            info: description["1-309-a"],
            history: "The 3rd Battalion took part in the opening advance from the ridge northwest of Sommerance.",
            stages: [
                {symbol: "US.48.inf.reg.309", year: "1917", title: "309th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@3-309-inf", year: "1918", title: "3rd Battalion", sub: "309th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "3-309-m",
            label: "Company M",
            station: "Bois des Loges",
            group: "3rd Battalion",
            info: description["1-309-a"],
            history: "The 3rd Battalion took part in the opening advance from the ridge northwest of Sommerance.",
            stages: [
                {symbol: "US.48.inf.reg.309", year: "1917", title: "309th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@3-309-inf", year: "1918", title: "3rd Battalion", sub: "309th Infantry", ref: source[0]}
              ],
            ref: source[7]
          }
        ],
        related: ["310-inf", "308-mg"],
        links: [
          [source[11], "Steven E. Clay · 309th Infantry"],
          [source[1], "Army War College · Operations"],
          [source[2], "Army War College · Regiment and brigade movements"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "310-inf": {
        name: "310th Infantry",
        origin: "Camp Dix · New Jersey",
        stages: [
          {symbol: "US.48.inf.reg.310", year: "1917", title: "310th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
          {symbol: "@310-inf", year: "1918", title: "310th Infantry", sub: "155th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.310", year: "5 Oct 1921", title: "310th Infantry", sub: "Jersey City, NJ · 78th Division", ref: source[13]},
          {symbol: "US.48.inf.reg.310", year: "1937", title: "310th Infantry", sub: "Englewood, NJ · 78th Division", ref: source[13]}
        ],
        body: [
          ["Wartime service", "The 310th shared the 155th Brigade’s assignment on the Limey front. It reached New York aboard Tiger on 31 May 1919 and demobilized at Camp Dix on 6 June."],
          ["Organized Reserve", "The three battalion headquarters opened in Jersey City, Hoboken and Bayonne. Regimental headquarters moved to Englewood in 1937."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "310-inf-hq",
            label: "HQ Company",
            station: "310th Infantry",
            group: "Regimental companies",
            info: description["309-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.310", year: "1917", title: "310th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]}
              ],
            ref: source[12]
          },
          {
            id: "310-inf-mg",
            label: "Machine Gun Company",
            station: "310th Infantry",
            group: "Regimental companies",
            info: description["309-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.310", year: "1917", title: "310th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]}
              ],
            ref: source[12]
          },
          {
            id: "310-inf-supply",
            label: "Supply Company",
            station: "310th Infantry",
            group: "Regimental companies",
            info: description["309-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.310", year: "1917", title: "310th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]}
              ],
            ref: source[12]
          },
          {
            id: "1-310-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.310", year: "1917", title: "310th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@1-310-inf", year: "1918", title: "1st Battalion", sub: "310th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-310-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.310", year: "1917", title: "310th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@1-310-inf", year: "1918", title: "1st Battalion", sub: "310th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-310-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.310", year: "1917", title: "310th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@1-310-inf", year: "1918", title: "1st Battalion", sub: "310th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-310-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.310", year: "1917", title: "310th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@1-310-inf", year: "1918", title: "1st Battalion", sub: "310th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-310-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.310", year: "1917", title: "310th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@2-310-inf", year: "1918", title: "2nd Battalion", sub: "310th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-310-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.310", year: "1917", title: "310th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@2-310-inf", year: "1918", title: "2nd Battalion", sub: "310th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-310-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.310", year: "1917", title: "310th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@2-310-inf", year: "1918", title: "2nd Battalion", sub: "310th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-310-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.310", year: "1917", title: "310th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@2-310-inf", year: "1918", title: "2nd Battalion", sub: "310th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-310-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.310", year: "1917", title: "310th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@3-310-inf", year: "1918", title: "3rd Battalion", sub: "310th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-310-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.310", year: "1917", title: "310th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@3-310-inf", year: "1918", title: "3rd Battalion", sub: "310th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-310-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.310", year: "1917", title: "310th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@3-310-inf", year: "1918", title: "3rd Battalion", sub: "310th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-310-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.310", year: "1917", title: "310th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@3-310-inf", year: "1918", title: "3rd Battalion", sub: "310th Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["309-inf", "308-mg"],
        links: [
          [source[13], "Steven E. Clay · 310th Infantry"],
          [source[1], "Army War College · Operations"],
          [source[2], "Army War College · Regiment and brigade movements"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "308-mg": {
        name: "308th Machine Gun Battalion",
        origin: "155th Infantry Brigade",
        stages: [
          {symbol: "@brigade-1", year: "1917–18", title: "155th Infantry Brigade", sub: "78th Division", ref: source[0]},
          {symbol: "@308-mg", year: "1918", title: "308th Machine Gun Battalion", sub: "155th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The 308th supported the 155th Brigade. It left for Marseille with the other machine gun battalions on 23 April 1919, ahead of the infantry’s return through Bordeaux."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "308-mg-a",
            label: "Company A",
            station: "308th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["309-inf-mg"],
            stages: [
                {symbol: "@308-mg", year: "1918", title: "308th Machine Gun Battalion", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "308-mg-b",
            label: "Company B",
            station: "308th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["309-inf-mg"],
            stages: [
                {symbol: "@308-mg", year: "1918", title: "308th Machine Gun Battalion", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "308-mg-c",
            label: "Company C",
            station: "308th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["309-inf-mg"],
            stages: [
                {symbol: "@308-mg", year: "1918", title: "308th Machine Gun Battalion", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "308-mg-d",
            label: "Company D",
            station: "308th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["309-inf-mg"],
            stages: [
                {symbol: "@308-mg", year: "1918", title: "308th Machine Gun Battalion", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["309-inf", "310-inf"],
        links: [
          [source[2], "Army War College · 308th Machine Gun Battalion"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "156th Infantry Brigade",
        origin: "78th Division",
        stages: [
          {symbol: "US.48.inf.div.78", year: "5 Aug 1917", title: "78th Division", sub: "Camp Dix · New Jersey", ref: source[8]},
          {symbol: "@brigade-2", year: "1918", title: "156th Infantry Brigade", sub: "78th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.156", year: "1 Oct 1921", title: "156th Infantry Brigade", sub: "Newark, NJ · 78th Division", ref: source[5]}
        ],
        body: [
          ["Wartime service", "On the night of 16–17 September the brigade took over from the 5th Division’s infantry. It fought for Grandpré in October."],
          ["1918 organization", "311th Infantry, 312th Infantry and the 309th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · 156th Infantry Brigade"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[5], "156th Infantry Brigade · 1 Oct 1921"]
        ]
      },
      "311-inf": {
        name: "311th Infantry",
        origin: "Camp Dix · New Jersey",
        stages: [
          {symbol: "US.48.inf.reg.311", year: "1917", title: "311th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
          {symbol: "@311-inf", year: "1918", title: "311th Infantry", sub: "156th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.311", year: "27 Sept 1921", title: "311th Infantry", sub: "New Jersey · 78th Division", ref: source[13]},
          {symbol: "US.48.inf.reg.311", year: "1928", title: "311th Infantry", sub: "Elizabeth, NJ · 78th Division", ref: source[13]}
        ],
        body: [
          ["Wartime service", "The 311th served in the 156th Brigade during the September relief of the 5th Division. It sailed from Bordeaux on 10 May 1919."],
          ["Organized Reserve", "The three battalion headquarters opened in New Brunswick, Elizabeth and Hackensack. Regimental headquarters moved to Elizabeth in 1928."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "311-inf-hq",
            label: "HQ Company",
            station: "311th Infantry",
            group: "Regimental companies",
            info: description["309-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.311", year: "1917", title: "311th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]}
              ],
            ref: source[12]
          },
          {
            id: "311-inf-mg",
            label: "Machine Gun Company",
            station: "311th Infantry",
            group: "Regimental companies",
            info: description["309-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.311", year: "1917", title: "311th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]}
              ],
            ref: source[12]
          },
          {
            id: "311-inf-supply",
            label: "Supply Company",
            station: "311th Infantry",
            group: "Regimental companies",
            info: description["309-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.311", year: "1917", title: "311th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]}
              ],
            ref: source[12]
          },
          {
            id: "1-311-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.311", year: "1917", title: "311th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@1-311-inf", year: "1918", title: "1st Battalion", sub: "311th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-311-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.311", year: "1917", title: "311th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@1-311-inf", year: "1918", title: "1st Battalion", sub: "311th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-311-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.311", year: "1917", title: "311th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@1-311-inf", year: "1918", title: "1st Battalion", sub: "311th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-311-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.311", year: "1917", title: "311th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@1-311-inf", year: "1918", title: "1st Battalion", sub: "311th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-311-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.311", year: "1917", title: "311th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@2-311-inf", year: "1918", title: "2nd Battalion", sub: "311th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-311-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.311", year: "1917", title: "311th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@2-311-inf", year: "1918", title: "2nd Battalion", sub: "311th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-311-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.311", year: "1917", title: "311th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@2-311-inf", year: "1918", title: "2nd Battalion", sub: "311th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-311-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.311", year: "1917", title: "311th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@2-311-inf", year: "1918", title: "2nd Battalion", sub: "311th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-311-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.311", year: "1917", title: "311th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@3-311-inf", year: "1918", title: "3rd Battalion", sub: "311th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-311-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.311", year: "1917", title: "311th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@3-311-inf", year: "1918", title: "3rd Battalion", sub: "311th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-311-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.311", year: "1917", title: "311th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@3-311-inf", year: "1918", title: "3rd Battalion", sub: "311th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-311-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.311", year: "1917", title: "311th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@3-311-inf", year: "1918", title: "3rd Battalion", sub: "311th Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["312-inf", "309-mg"],
        links: [
          [source[13], "Steven E. Clay · 311th Infantry"],
          [source[1], "Army War College · Operations"],
          [source[2], "Army War College · Regiment and brigade movements"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "312-inf": {
        name: "312th Infantry",
        origin: "Camp Dix · New Jersey",
        stages: [
          {symbol: "US.48.inf.reg.312", year: "1917", title: "312th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
          {symbol: "@312-inf", year: "1918", title: "312th Infantry", sub: "156th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.312", year: "17 Aug 1921", title: "312th Infantry", sub: "Newark, NJ · 78th Division", ref: source[14]}
        ],
        body: [
          ["Wartime service", "The 312th entered the Limey sector with the 156th Brigade. It reached Hoboken aboard Radnor on 24 May 1919 and demobilized at Camp Dix two days later."],
          ["Organized Reserve", "The three battalion headquarters opened in Newark, East Orange and Paterson."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "312-inf-hq",
            label: "HQ Company",
            station: "312th Infantry",
            group: "Regimental companies",
            info: description["309-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.312", year: "1917", title: "312th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]}
              ],
            ref: source[12]
          },
          {
            id: "312-inf-mg",
            label: "Machine Gun Company",
            station: "312th Infantry",
            group: "Regimental companies",
            info: description["309-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.312", year: "1917", title: "312th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]}
              ],
            ref: source[12]
          },
          {
            id: "312-inf-supply",
            label: "Supply Company",
            station: "312th Infantry",
            group: "Regimental companies",
            info: description["309-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.312", year: "1917", title: "312th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]}
              ],
            ref: source[12]
          },
          {
            id: "1-312-a",
            label: "Company A",
            station: "Aire River",
            group: "1st Battalion",
            info: description["1-309-a"],
            history: "The 1st Battalion forded the Aire under fire to reach the French near the road from Grandpré to Termes.",
            stages: [
                {symbol: "US.48.inf.reg.312", year: "1917", title: "312th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@1-312-inf", year: "1918", title: "1st Battalion", sub: "312th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "1-312-b",
            label: "Company B",
            station: "Aire River",
            group: "1st Battalion",
            info: description["1-309-a"],
            history: "The 1st Battalion forded the Aire under fire to reach the French near the road from Grandpré to Termes.",
            stages: [
                {symbol: "US.48.inf.reg.312", year: "1917", title: "312th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@1-312-inf", year: "1918", title: "1st Battalion", sub: "312th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "1-312-c",
            label: "Company C",
            station: "Aire River",
            group: "1st Battalion",
            info: description["1-309-a"],
            history: "The 1st Battalion forded the Aire under fire to reach the French near the road from Grandpré to Termes.",
            stages: [
                {symbol: "US.48.inf.reg.312", year: "1917", title: "312th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@1-312-inf", year: "1918", title: "1st Battalion", sub: "312th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "1-312-d",
            label: "Company D",
            station: "Aire River",
            group: "1st Battalion",
            info: description["1-309-a"],
            history: "The 1st Battalion forded the Aire under fire to reach the French near the road from Grandpré to Termes.",
            stages: [
                {symbol: "US.48.inf.reg.312", year: "1917", title: "312th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@1-312-inf", year: "1918", title: "1st Battalion", sub: "312th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "2-312-e",
            label: "Company E",
            station: "Grandpré",
            group: "2nd Battalion",
            info: description["1-309-a"],
            history: "The 2nd Battalion encountered German troops in Grandpré during the relief of the 77th. House-to-house fighting followed.",
            stages: [
                {symbol: "US.48.inf.reg.312", year: "1917", title: "312th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@2-312-inf", year: "1918", title: "2nd Battalion", sub: "312th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "2-312-f",
            label: "Company F",
            station: "Grandpré",
            group: "2nd Battalion",
            info: description["1-309-a"],
            history: "The 2nd Battalion encountered German troops in Grandpré during the relief of the 77th. House-to-house fighting followed.",
            stages: [
                {symbol: "US.48.inf.reg.312", year: "1917", title: "312th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@2-312-inf", year: "1918", title: "2nd Battalion", sub: "312th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "2-312-g",
            label: "Company G",
            station: "Grandpré",
            group: "2nd Battalion",
            info: description["1-309-a"],
            history: "The 2nd Battalion encountered German troops in Grandpré during the relief of the 77th. House-to-house fighting followed.",
            stages: [
                {symbol: "US.48.inf.reg.312", year: "1917", title: "312th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@2-312-inf", year: "1918", title: "2nd Battalion", sub: "312th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "2-312-h",
            label: "Company H",
            station: "Grandpré",
            group: "2nd Battalion",
            info: description["1-309-a"],
            history: "The 2nd Battalion encountered German troops in Grandpré during the relief of the 77th. House-to-house fighting followed.",
            stages: [
                {symbol: "US.48.inf.reg.312", year: "1917", title: "312th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@2-312-inf", year: "1918", title: "2nd Battalion", sub: "312th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "3-312-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.312", year: "1917", title: "312th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@3-312-inf", year: "1918", title: "3rd Battalion", sub: "312th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-312-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.312", year: "1917", title: "312th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@3-312-inf", year: "1918", title: "3rd Battalion", sub: "312th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-312-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.312", year: "1917", title: "312th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@3-312-inf", year: "1918", title: "3rd Battalion", sub: "312th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-312-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-309-a"],
            stages: [
                {symbol: "US.48.inf.reg.312", year: "1917", title: "312th Infantry", sub: "Camp Dix · New Jersey", ref: source[8]},
                {symbol: "@3-312-inf", year: "1918", title: "3rd Battalion", sub: "312th Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["311-inf", "309-mg"],
        links: [
          [source[14], "Steven E. Clay · 312th Infantry"],
          [source[1], "Army War College · Operations"],
          [source[2], "Army War College · Regiment and brigade movements"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "309-mg": {
        name: "309th Machine Gun Battalion",
        origin: "156th Infantry Brigade",
        stages: [
          {symbol: "@brigade-2", year: "1917–18", title: "156th Infantry Brigade", sub: "78th Division", ref: source[0]},
          {symbol: "@309-mg", year: "1918", title: "309th Machine Gun Battalion", sub: "156th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The 309th belonged to the brigade fighting for Grandpré. For the voyage home it moved to Marseille with the other machine gun battalions."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "309-mg-a",
            label: "Company A",
            station: "309th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["309-inf-mg"],
            stages: [
                {symbol: "@309-mg", year: "1918", title: "309th Machine Gun Battalion", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "309-mg-b",
            label: "Company B",
            station: "309th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["309-inf-mg"],
            stages: [
                {symbol: "@309-mg", year: "1918", title: "309th Machine Gun Battalion", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "309-mg-c",
            label: "Company C",
            station: "309th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["309-inf-mg"],
            stages: [
                {symbol: "@309-mg", year: "1918", title: "309th Machine Gun Battalion", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "309-mg-d",
            label: "Company D",
            station: "309th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["309-inf-mg"],
            stages: [
                {symbol: "@309-mg", year: "1918", title: "309th Machine Gun Battalion", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["311-inf", "312-inf"],
        links: [
          [source[2], "Army War College · 309th Machine Gun Battalion"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "153rd Field Artillery Brigade",
        origin: "78th Division",
        stages: [
          {symbol: "US.48.inf.div.78", year: "5 Aug 1917", title: "78th Division", sub: "Camp Dix · New Jersey", ref: source[8]},
          {symbol: "@artillery", year: "1918", title: "153rd Field Artillery Brigade", sub: "78th Division", ref: source[0]},
          {symbol: "US.48.art.bde.153", year: "1939", title: "153rd Field Artillery Brigade", sub: "Englewood, NJ · 78th Division", ref: source[4]}
        ],
        body: [
          ["Wartime service", "The brigade and its ammunition train trained at Camp de Meucon. They supported the 90th Division in the Saizerais sector, at Saint-Mihiel and in the Puvenelle sector."],
          ["1918 organization", "307th Field Artillery, 308th Field Artillery, 309th Field Artillery and the 303rd Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · 153rd Field Artillery Brigade"],
          [source[4], "Army order of battle · 1939 station"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"]
        ]
      },
      "307-fa": {
        name: "307th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "@artillery", year: "1917–18", title: "153rd Field Artillery Brigade", sub: "78th Division", ref: source[0]},
          {symbol: "@307-fa", year: "1918", title: "307th Field Artillery", sub: "75 mm guns · 153rd Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.307", year: "1939", title: "307th Field Artillery", sub: "Trenton, NJ · 78th Division", ref: source[4]}
        ],
        body: [
          ["Wartime service", "The 307th served in the artillery group sent from Camp de Meucon to Toul in August. The brigade supported the 90th Division during the Saint-Mihiel offensive."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "307-fa-hq",
            label: "HQ Company",
            station: "307th Field Artillery",
            group: "Regimental companies",
            info: description["307-fa-hq"],
            stages: [
                {symbol: "@307-fa", year: "1918", title: "307th Field Artillery", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "307-fa-supply",
            label: "Supply Company",
            station: "307th Field Artillery",
            group: "Regimental companies",
            info: description["307-fa-supply"],
            stages: [
                {symbol: "@307-fa", year: "1918", title: "307th Field Artillery", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-307-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-307-fa-a"],
            stages: [
                {symbol: "@307-fa", year: "1918", title: "307th Field Artillery", sub: "Parent unit · 78th Division", ref: source[0]},
                {symbol: "@1-307-fa", year: "1918", title: "1st Battalion", sub: "307th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-307-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-307-fa-a"],
            stages: [
                {symbol: "@307-fa", year: "1918", title: "307th Field Artillery", sub: "Parent unit · 78th Division", ref: source[0]},
                {symbol: "@1-307-fa", year: "1918", title: "1st Battalion", sub: "307th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-307-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-307-fa-a"],
            stages: [
                {symbol: "@307-fa", year: "1918", title: "307th Field Artillery", sub: "Parent unit · 78th Division", ref: source[0]},
                {symbol: "@1-307-fa", year: "1918", title: "1st Battalion", sub: "307th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-307-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-307-fa-a"],
            stages: [
                {symbol: "@307-fa", year: "1918", title: "307th Field Artillery", sub: "Parent unit · 78th Division", ref: source[0]},
                {symbol: "@2-307-fa", year: "1918", title: "2nd Battalion", sub: "307th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-307-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-307-fa-a"],
            stages: [
                {symbol: "@307-fa", year: "1918", title: "307th Field Artillery", sub: "Parent unit · 78th Division", ref: source[0]},
                {symbol: "@2-307-fa", year: "1918", title: "2nd Battalion", sub: "307th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-307-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-307-fa-a"],
            stages: [
                {symbol: "@307-fa", year: "1918", title: "307th Field Artillery", sub: "Parent unit · 78th Division", ref: source[0]},
                {symbol: "@2-307-fa", year: "1918", title: "2nd Battalion", sub: "307th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["308-fa", "309-fa", "303-mortar"],
        links: [
          [source[1], "Army War College · 307th Field Artillery"],
          [source[4], "Army order of battle · 1939 station"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"]
        ]
      },
      "308-fa": {
        name: "308th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "@artillery", year: "1917–18", title: "153rd Field Artillery Brigade", sub: "78th Division", ref: source[0]},
          {symbol: "@308-fa", year: "1918", title: "308th Field Artillery", sub: "75 mm guns · 153rd Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.308", year: "1939", title: "308th Field Artillery", sub: "Hoboken, NJ · 78th Division", ref: source[4]}
        ],
        body: [
          ["Wartime service", "The 308th was the second light regiment. Its brigade continued to support the 90th Division in the Puvenelle sector after Saint-Mihiel."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "308-fa-hq",
            label: "HQ Company",
            station: "308th Field Artillery",
            group: "Regimental companies",
            info: description["307-fa-hq"],
            stages: [
                {symbol: "@308-fa", year: "1918", title: "308th Field Artillery", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "308-fa-supply",
            label: "Supply Company",
            station: "308th Field Artillery",
            group: "Regimental companies",
            info: description["307-fa-supply"],
            stages: [
                {symbol: "@308-fa", year: "1918", title: "308th Field Artillery", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-308-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-307-fa-a"],
            stages: [
                {symbol: "@308-fa", year: "1918", title: "308th Field Artillery", sub: "Parent unit · 78th Division", ref: source[0]},
                {symbol: "@1-308-fa", year: "1918", title: "1st Battalion", sub: "308th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-308-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-307-fa-a"],
            stages: [
                {symbol: "@308-fa", year: "1918", title: "308th Field Artillery", sub: "Parent unit · 78th Division", ref: source[0]},
                {symbol: "@1-308-fa", year: "1918", title: "1st Battalion", sub: "308th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-308-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-307-fa-a"],
            stages: [
                {symbol: "@308-fa", year: "1918", title: "308th Field Artillery", sub: "Parent unit · 78th Division", ref: source[0]},
                {symbol: "@1-308-fa", year: "1918", title: "1st Battalion", sub: "308th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-308-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-307-fa-a"],
            stages: [
                {symbol: "@308-fa", year: "1918", title: "308th Field Artillery", sub: "Parent unit · 78th Division", ref: source[0]},
                {symbol: "@2-308-fa", year: "1918", title: "2nd Battalion", sub: "308th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-308-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-307-fa-a"],
            stages: [
                {symbol: "@308-fa", year: "1918", title: "308th Field Artillery", sub: "Parent unit · 78th Division", ref: source[0]},
                {symbol: "@2-308-fa", year: "1918", title: "2nd Battalion", sub: "308th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-308-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-307-fa-a"],
            stages: [
                {symbol: "@308-fa", year: "1918", title: "308th Field Artillery", sub: "Parent unit · 78th Division", ref: source[0]},
                {symbol: "@2-308-fa", year: "1918", title: "2nd Battalion", sub: "308th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["307-fa", "309-fa", "303-mortar"],
        links: [
          [source[1], "Army War College · 308th Field Artillery"],
          [source[4], "Army order of battle · 1939 station"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"]
        ]
      },
      "309-fa": {
        name: "309th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "@artillery", year: "1917–18", title: "153rd Field Artillery Brigade", sub: "78th Division", ref: source[0]},
          {symbol: "@309-fa", year: "1918", title: "309th Field Artillery", sub: "155 mm howitzers · 153rd Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.309", year: "1939", title: "309th Field Artillery", sub: "Brooklyn, NY · 78th Division", ref: source[4]}
        ],
        body: [
          ["Wartime service", "The heavy regiment belonged to the brigade that supported the 42nd and 6th Divisions in November. The artillery rejoined the 78th in December."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "309-fa-hq",
            label: "HQ Company",
            station: "309th Field Artillery",
            group: "Regimental companies",
            info: description["307-fa-hq"],
            stages: [
                {symbol: "@309-fa", year: "1918", title: "309th Field Artillery", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "309-fa-supply",
            label: "Supply Company",
            station: "309th Field Artillery",
            group: "Regimental companies",
            info: description["307-fa-supply"],
            stages: [
                {symbol: "@309-fa", year: "1918", title: "309th Field Artillery", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-309-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-309-fa-a"],
            stages: [
                {symbol: "@309-fa", year: "1918", title: "309th Field Artillery", sub: "Parent unit · 78th Division", ref: source[0]},
                {symbol: "@1-309-fa", year: "1918", title: "1st Battalion", sub: "309th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-309-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-309-fa-a"],
            stages: [
                {symbol: "@309-fa", year: "1918", title: "309th Field Artillery", sub: "Parent unit · 78th Division", ref: source[0]},
                {symbol: "@1-309-fa", year: "1918", title: "1st Battalion", sub: "309th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-309-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-309-fa-a"],
            stages: [
                {symbol: "@309-fa", year: "1918", title: "309th Field Artillery", sub: "Parent unit · 78th Division", ref: source[0]},
                {symbol: "@2-309-fa", year: "1918", title: "2nd Battalion", sub: "309th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-309-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-309-fa-a"],
            stages: [
                {symbol: "@309-fa", year: "1918", title: "309th Field Artillery", sub: "Parent unit · 78th Division", ref: source[0]},
                {symbol: "@2-309-fa", year: "1918", title: "2nd Battalion", sub: "309th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-309-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-309-fa-a"],
            stages: [
                {symbol: "@309-fa", year: "1918", title: "309th Field Artillery", sub: "Parent unit · 78th Division", ref: source[0]},
                {symbol: "@3-309-fa", year: "1918", title: "3rd Battalion", sub: "309th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-309-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-309-fa-a"],
            stages: [
                {symbol: "@309-fa", year: "1918", title: "309th Field Artillery", sub: "Parent unit · 78th Division", ref: source[0]},
                {symbol: "@3-309-fa", year: "1918", title: "3rd Battalion", sub: "309th Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["307-fa", "308-fa", "303-mortar"],
        links: [
          [source[16], "Army War College · 309th Field Artillery"],
          [source[4], "Army order of battle · 1939 station"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"]
        ]
      },
      "303-mortar": {
        name: "303rd Trench Mortar Battery",
        origin: "153rd Field Artillery Brigade",
        stages: [
          {symbol: "@artillery", year: "1917–18", title: "153rd Field Artillery Brigade", sub: "78th Division", ref: source[0]},
          {symbol: "@303-mortar", year: "1918", title: "303rd Trench Mortar Battery", sub: "153rd Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The battery sailed from Saint-Nazaire on 20 April 1919. The rest of the artillery moved to Marseille three days later."]
        ],
        caption: "",
        rows: [
          {
            id: "303-mortar-battery",
            label: "Mortar Battery",
            station: "153rd Field Artillery Brigade",
            group: "Wartime organization",
            info: description["303-mortar-battery"],
            stages: [
                {symbol: "@artillery", year: "1917–18", title: "153rd Field Artillery Brigade", sub: "78th Division", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["307-fa", "308-fa", "309-fa"],
        links: [
          [source[16], "Army War College · 303rd Trench Mortar Battery"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "78th Division",
        stages: [
          {symbol: "US.48.inf.div.78", year: "5 Aug 1917", title: "78th Division", sub: "Camp Dix · New Jersey", ref: source[8]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "78th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Wartime service", "Division troops sailed after the infantry. The division trained near Lumbres with the British 34th Division, then with the British 39th."]
        ],
        rows: [],
        links: [
          [source[8], "Army War College · Division troops"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "307-mg": {
        name: "307th Machine Gun Battalion",
        origin: "Division troops",
        stages: [
          {symbol: "@troop-title", year: "1917–18", title: "Division troops", sub: "78th Division", ref: source[0]},
          {symbol: "@307-mg", year: "1918", title: "307th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The division’s mobile battalion went to Marseille on 23 April 1919. The two brigade machine gun battalions traveled with it."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "307-mg-a",
            label: "Company A",
            station: "307th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["307-mg-a"],
            stages: [
                {symbol: "@307-mg", year: "1918", title: "307th Machine Gun Battalion", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "307-mg-b",
            label: "Company B",
            station: "307th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["307-mg-a"],
            stages: [
                {symbol: "@307-mg", year: "1918", title: "307th Machine Gun Battalion", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["303-eng", "303-sig"],
        links: [
          [source[2], "Army War College · 307th Machine Gun Battalion"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "303-eng": {
        name: "303rd Engineers",
        origin: "Division troops",
        stages: [
          {symbol: "@troop-title", year: "1917–18", title: "Division troops", sub: "78th Division", ref: source[0]},
          {symbol: "@303-eng", year: "1918", title: "303rd Engineers", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.eng.reg.303", year: "1939", title: "303rd Engineers", sub: "Paterson, NJ · 78th Division", ref: source[4]}
        ],
        body: [
          ["Wartime service", "The 303rd remained the division’s engineer regiment. The 7th Engineers from the 5th Division reinforced the 78th in the Limey sector from 17 to 24 September."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-303-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-303-eng-a"],
            stages: [
                {symbol: "@303-eng", year: "1918", title: "303rd Engineers", sub: "Parent unit · 78th Division", ref: source[0]},
                {symbol: "@1-303-eng", year: "1918", title: "1st Battalion", sub: "303rd Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-303-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-303-eng-a"],
            stages: [
                {symbol: "@303-eng", year: "1918", title: "303rd Engineers", sub: "Parent unit · 78th Division", ref: source[0]},
                {symbol: "@1-303-eng", year: "1918", title: "1st Battalion", sub: "303rd Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-303-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-303-eng-a"],
            stages: [
                {symbol: "@303-eng", year: "1918", title: "303rd Engineers", sub: "Parent unit · 78th Division", ref: source[0]},
                {symbol: "@1-303-eng", year: "1918", title: "1st Battalion", sub: "303rd Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-303-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-303-eng-a"],
            stages: [
                {symbol: "@303-eng", year: "1918", title: "303rd Engineers", sub: "Parent unit · 78th Division", ref: source[0]},
                {symbol: "@2-303-eng", year: "1918", title: "2nd Battalion", sub: "303rd Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-303-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-303-eng-a"],
            stages: [
                {symbol: "@303-eng", year: "1918", title: "303rd Engineers", sub: "Parent unit · 78th Division", ref: source[0]},
                {symbol: "@2-303-eng", year: "1918", title: "2nd Battalion", sub: "303rd Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-303-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-303-eng-a"],
            stages: [
                {symbol: "@303-eng", year: "1918", title: "303rd Engineers", sub: "Parent unit · 78th Division", ref: source[0]},
                {symbol: "@2-303-eng", year: "1918", title: "2nd Battalion", sub: "303rd Engineers", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["303-eng-train"],
        links: [
          [source[0], "Army War College · 303rd Engineers"],
          [source[4], "Army order of battle · 1939 station"],
          [source[8], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "303-sig": {
        name: "303rd Field Signal Battalion",
        origin: "Division troops",
        stages: [
          {symbol: "@troop-title", year: "1917–18", title: "Division troops", sub: "78th Division", ref: source[0]},
          {symbol: "@303-sig", year: "1918", title: "303rd Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Wartime service", "Part of the signal battalion moved to Marseille on 23 April 1919 with the field artillery and machine gun battalions."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "303-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["303-sig-a"],
            stages: [
                {symbol: "@303-sig", year: "1918", title: "303rd Field Signal Battalion", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "303-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["303-sig-b"],
            stages: [
                {symbol: "@303-sig", year: "1918", title: "303rd Field Signal Battalion", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "303-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["303-sig-c"],
            stages: [
                {symbol: "@303-sig", year: "1918", title: "303rd Field Signal Battalion", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["307-mg", "303-eng"],
        links: [
          [source[2], "Army War College · 303rd Field Signal Battalion"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "78th Division",
        stages: [
          {symbol: "US.48.inf.div.78", year: "5 Aug 1917", title: "78th Division", sub: "Camp Dix · New Jersey", ref: source[8]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "78th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The ammunition train followed the field artillery on detached service. The two rejoined the division on 9 December, after most troops had moved to the Semur training area."]
        ],
        rows: [],
        links: [
          [source[16], "Army War College · Division trains"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"]
        ]
      },
      "303-mp": {
        name: "303rd Train Headquarters and Military Police",
        origin: "Division trains",
        stages: [
          {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "78th Division", ref: source[0]},
          {symbol: "@303-mp", year: "1918", title: "303rd Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The staff and military police served the division’s trains. After leaving the Argonne in November the main body moved to Semur for training."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "303-mp-1",
            label: "1st MP Company",
            station: "303rd Train Headquarters and Military Police",
            group: "Military police",
            info: description["303-mp-1"],
            stages: [
                {symbol: "@303-mp", year: "1918", title: "303rd Train Headquarters and Military Police", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "303-mp-2",
            label: "2nd MP Company",
            station: "303rd Train Headquarters and Military Police",
            group: "Military police",
            info: description["303-mp-1"],
            stages: [
                {symbol: "@303-mp", year: "1918", title: "303rd Train Headquarters and Military Police", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        links: [
          [source[16], "Army War College · 303rd Train Headquarters and Military Police"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "303-ammo": {
        name: "303rd Ammunition Train",
        origin: "Division trains",
        stages: [
          {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "78th Division", ref: source[0]},
          {symbol: "@303-ammo", year: "1918", title: "303rd Ammunition Train", sub: "Division trains", ref: source[0]},
          {symbol: "US.48.ammo.unit.303", year: "1939", title: "303rd Ammunition Train", sub: "Trenton, NJ · 78th Division", ref: source[4]}
        ],
        body: [
          ["Wartime service", "The train accompanied the guns on detached service, including support to the 42nd and 6th Divisions in November. It returned to the 78th on 9 December."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "303-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["303-ammo-a"],
            stages: [
                {symbol: "@303-ammo", year: "1918", title: "303rd Ammunition Train", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "303-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["303-ammo-a"],
            stages: [
                {symbol: "@303-ammo", year: "1918", title: "303rd Ammunition Train", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "303-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["303-ammo-a"],
            stages: [
                {symbol: "@303-ammo", year: "1918", title: "303rd Ammunition Train", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "303-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["303-ammo-a"],
            stages: [
                {symbol: "@303-ammo", year: "1918", title: "303rd Ammunition Train", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "303-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["303-ammo-e"],
            stages: [
                {symbol: "@303-ammo", year: "1918", title: "303rd Ammunition Train", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "303-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["303-ammo-e"],
            stages: [
                {symbol: "@303-ammo", year: "1918", title: "303rd Ammunition Train", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "303-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["303-ammo-g"],
            stages: [
                {symbol: "@303-ammo", year: "1918", title: "303rd Ammunition Train", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        links: [
          [source[16], "Army War College · 303rd Ammunition Train"],
          [source[4], "Army order of battle · 1939 station"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "303-supply": {
        name: "303rd Supply Train",
        origin: "Division trains",
        stages: [
          {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "78th Division", ref: source[0]},
          {symbol: "@303-supply", year: "1918", title: "303rd Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The train crossed the Atlantic with the later group of division troops. It belonged to the supply service while a separate train carried ammunition for the detached artillery."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "303-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["303-supply-a"],
            stages: [
                {symbol: "@303-supply", year: "1918", title: "303rd Supply Train", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "303-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["303-supply-a"],
            stages: [
                {symbol: "@303-supply", year: "1918", title: "303rd Supply Train", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "303-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["303-supply-a"],
            stages: [
                {symbol: "@303-supply", year: "1918", title: "303rd Supply Train", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "303-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["303-supply-a"],
            stages: [
                {symbol: "@303-supply", year: "1918", title: "303rd Supply Train", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "303-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["303-supply-a"],
            stages: [
                {symbol: "@303-supply", year: "1918", title: "303rd Supply Train", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "303-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["303-supply-a"],
            stages: [
                {symbol: "@303-supply", year: "1918", title: "303rd Supply Train", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        links: [
          [source[8], "Army War College · 303rd Supply Train"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "303-eng-train": {
        name: "303rd Engineer Train",
        origin: "Division trains",
        stages: [
          {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "78th Division", ref: source[0]},
          {symbol: "@303-eng-train", year: "1918", title: "303rd Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The train carried tools and transport for the 303rd Engineers. The temporary attachment of the 7th Engineers in September left the division’s own train on the roster."]
        ],
        caption: "",
        rows: [
          {
            id: "303-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["303-eng-train-train"],
            stages: [
                {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "78th Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["303-eng"],
        links: [
          [source[0], "Army War College · 303rd Engineer Train"],
          [source[8], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "303-san": {
        name: "303rd Sanitary Train",
        origin: "Division trains",
        stages: [
          {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "78th Division", ref: source[0]},
          {symbol: "@303-san", year: "1918", title: "303rd Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Wartime service", "At Le Havre the Army sent half the sanitary train to an American training sector. The remaining half tried the British field ambulance system. In October two evacuation routes served the Argonne front."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 312 and Field Hospital 312 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "303-san-amb-309",
            label: "Ambulance Co. 309",
            station: "Le Havre",
            group: "Ambulance companies",
            info: description["303-san-amb-309"],
            history: "Ambulance Company 309 went to an American training sector after landing at Le Havre.",
            stages: [
                {symbol: "@303-san", year: "1918", title: "303rd Sanitary Train", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "303-san-amb-310",
            label: "Ambulance Co. 310",
            station: "Lançon",
            group: "Ambulance companies",
            info: description["303-san-amb-309"],
            history: "Ambulance Company 310 helped run triage at Lançon and sent a section to Apremont.",
            stages: [
                {symbol: "@303-san", year: "1918", title: "303rd Sanitary Train", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "303-san-amb-311",
            label: "Ambulance Co. 311",
            station: "Marcq",
            group: "Ambulance companies",
            info: description["303-san-amb-309"],
            history: "Ambulance Company 311 opened dressing stations at La Besogne and Marcq.",
            stages: [
                {symbol: "@303-san", year: "1918", title: "303rd Sanitary Train", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "303-san-amb-312",
            label: "Ambulance Co. 312",
            station: "Malassise Ferme",
            group: "Ambulance companies",
            info: description["303-san-amb-312"],
            history: "Ambulance Company 312 operated a dressing station at Malassise Ferme.",
            stages: [
                {symbol: "@303-san", year: "1918", title: "303rd Sanitary Train", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "303-hosp-fh-309",
            label: "Field Hospital 309",
            station: "Apremont",
            group: "Field hospitals",
            info: description["303-hosp-fh-309"],
            history: "Field Hospital 309 treated gas casualties at Apremont.",
            stages: [
                {symbol: "@303-san", year: "1918", title: "303rd Sanitary Train", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "303-hosp-fh-310",
            label: "Field Hospital 310",
            station: "Lançon",
            group: "Field hospitals",
            info: description["303-hosp-fh-309"],
            history: "Field Hospital 310 treated gas casualties at Lançon.",
            stages: [
                {symbol: "@303-san", year: "1918", title: "303rd Sanitary Train", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "303-hosp-fh-311",
            label: "Field Hospital 311",
            station: "Lançon",
            group: "Field hospitals",
            info: description["303-hosp-fh-309"],
            history: "Field Hospital 311 cared for the sick at Lançon.",
            stages: [
                {symbol: "@303-san", year: "1918", title: "303rd Sanitary Train", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "303-hosp-fh-312",
            label: "Field Hospital 312",
            station: "Apremont",
            group: "Field hospitals",
            info: description["303-hosp-fh-312"],
            history: "Field Hospital 312 cared for the sick at Apremont.",
            stages: [
                {symbol: "@303-san", year: "1918", title: "303rd Sanitary Train", sub: "Parent unit · 78th Division", ref: source[0]}
              ],
            ref: source[17]
          }
        ],
        links: [
          [source[1], "Army War College · 303rd Sanitary Train"],
          [source[17], "Army Medical Department · Ambulance and hospital stations"],
          [source[7], "Army Medical Department · Evacuation in the Argonne"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"],
          [source[18], "Army Medical Department · Sanitary train organization, chapter IV"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[19]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[19]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[19]}
              ],
            ref: source[19]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[19], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
