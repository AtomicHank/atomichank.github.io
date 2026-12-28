// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=119",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=121",
    /* 2 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=123",
    /* 3 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=246",
    /* 4 */ "https://home.army.mil/carson/5916/4866/7507/historybook.pdf#page=82",
    /* 5 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 6 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 7 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/12th%20Infantry%20Regiment.pdf#page=1",
    /* 8 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 9 */ "https://history.army.mil/LinkClick.aspx?fileticket=90-yoWOD-2M%3D&portalid=143#page=1",
    /* 10 */ "https://en.wikipedia.org/wiki/62nd_Infantry_Regiment_(United_States)",
    /* 11 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/1st%20Battalion%208th%20Infantry%20Regiment.pdf#page=1",
    /* 12 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/2d%20Battalion%208th%20Infantry%20Regiment.pdf?ver=q5taSALW2N1ppHNvKPHaBA%3D%3D#page=1",
    /* 13 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/1st%20Battalion%2013th%20Infantry%20Regiment.pdf?ver=j1FkqsPeYJ1LF4hWI5WXTQ%3D%3D#page=1",
    /* 14 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=178",
    /* 15 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=380",
    /* 16 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 17 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=388",
    /* 18 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=384",
    /* 19 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=386",
    /* 20 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=382",
    /* 21 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=390",
    /* 22 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=264",
    /* 23 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=265",
    /* 24 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=266",
    /* 25 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=267",
    /* 26 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=268",
    /* 27 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=269",
    /* 28 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=289",
    /* 29 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=291",
    /* 30 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=293",
    /* 31 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=295",
    /* 32 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=297",
    /* 33 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=299",
    /* 34 */ "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/S%20PDF/signal-corps.pdf#page=241",
    /* 35 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 36 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "12-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "12-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "12-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-12-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "2-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "2-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-2-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-81-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "8-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "22-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-319-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "320-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "320-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "320-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "8-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "8-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "8-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "8-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "8-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "319-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "8-san-amb-11": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "8-san-amb-43": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "8-hosp-fh-11": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "8-hosp-fh-43": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 8,
    name: "8th Division",
    subtitle: "Pathfinder Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "15th Infantry Brigade", ["12-inf", "62-inf", "23-mg"]],
        ["brigade-2", "16th Infantry Brigade", ["8-inf", "13-inf", "24-mg"]],
        ["artillery", "8th Field Artillery Brigade", ["2-fa", "81-fa", "83-fa", "8-mortar"]],
        ["troop-title", "Division troops", ["22-mg", "319-eng", "320-sig"]],
        ["trains", "Division trains", ["8-mp", "8-ammo", "8-supply", "319-eng-train", "8-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "15th Brigade", "16th Brigade", "8th Artillery", "Division troops", "Trains"],
    notes: [
        "The Army organized the division at Camp Fremont. The Armistice interrupted its move to France. The cards show the assigned units, including those that remained in the United States.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Army War College · Mobilization and crossings"],
        [source[2], "Overseas service and demobilization"],
        [source[3], "Interwar headquarters"],
        [source[4], "Fort Carson · 8th Division in Germany"],
        [source[5], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/8th-infantry.svg",
    markers: {
      "hq": "../US%20Divisions/BLU%208ID%20short%20v1.png",
      "brigade-1": "../US%20Infantry%20Brigades/WWI%20Brigades/BLU%20USA%2015%20IN%20BDE%208ID%201918.png",
      "12-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2012%20IN%20RGT.png",
      "1-12-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2012%20IN%20RGT.png",
      "2-12-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2012%20IN%20RGT.png",
      "3-12-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2012%20IN%20RGT.png",
      "62-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2062%20IN%20RGT.png",
      "1-62-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2062%20IN%20RGT.png",
      "2-62-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2062%20IN%20RGT.png",
      "3-62-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2062%20IN%20RGT.png",
      "23-mg": "../US%20Machine%20Gun%20Battalions/BLU%20USA%2023%20MG%20BN%208ID%201918.png",
      "brigade-2": "../US%20Infantry%20Brigades/WWI%20Brigades/BLU%20USA%2016%20IN%20BDE%208ID%201918.png",
      "8-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%208%20IN%20RGT.png",
      "1-8-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%208%20IN%20RGT.png",
      "2-8-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%208%20IN%20RGT.png",
      "3-8-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%208%20IN%20RGT.png",
      "13-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2013%20IN%20RGT.png",
      "1-13-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2013%20IN%20RGT.png",
      "2-13-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2013%20IN%20RGT.png",
      "3-13-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2013%20IN%20RGT.png",
      "24-mg": "../US%20Machine%20Gun%20Battalions/BLU%20USA%2024%20MG%20BN%208ID%201918.png",
      "artillery": "../US%20Artillery%20Brigades/BLU%20USA%208%20FA%20BDE%208ID%201918.png",
      "2-fa": "../US%20Artillery%20Regiments/BLU%20USA%202%20FA%20RGT.png",
      "1-2-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%201%20BN%202%20FA%20RGT.png",
      "2-2-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%202%20BN%202%20FA%20RGT.png",
      "3-2-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%203%20BN%202%20FA%20RGT.png",
      "81-fa": "../US%20Artillery%20Regiments/BLU%20USA%2081%20FA%20RGT.png",
      "1-81-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%201%20BN%2081%20FA%20RGT.png",
      "2-81-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%202%20BN%2081%20FA%20RGT.png",
      "83-fa": "../US%20Artillery%20Regiments/BLU%20USA%2083%20FA%20RGT.png",
      "1-83-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%201%20BN%2083%20FA%20RGT.png",
      "2-83-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%202%20BN%2083%20FA%20RGT.png",
      "8-mortar": "../US%20Mortar%20Batteries/BLU%20USA%208%20MORT%20BTY%208ID%201918.png",
      "trains": "../US%20Sustainment%20Brigades/BLU%20SB-8ID%20short%20v1.png",
      "8-mp": "../US%20Sustainment%20Brigades/BLU%20USA%208%20TRAIN%20HQ%20and%20MP%20CO%201918.png",
      "8-ammo": "../US%20Sustainment%20Brigades/BLU%20USA%208%20AMMO%20TRAIN%201918.png",
      "8-supply": "../US%20Sustainment%20Brigades/BLU%20USA%208%20SPT%20TRAIN%201918.png",
      "319-eng-train": "../US%20Sustainment%20Brigades/BLU%20USA%208%20ENG%20TRAIN%201918.png",
      "8-san": "../US%20Sustainment%20Brigades/BLU-USA-8-SANITARY-BN-1918.png",
      "troop-title": "../US%20Special%20Troops/BLU%20USA%20HQ%20TROOPS%20BDE%208ID%201918.png",
      "22-mg": "../US%20Machine%20Gun%20Battalions/BLU%20USA%2022%20MG%20BN%208ID%201918.png",
      "319-eng": "../US%20Engineer%20Regiments/BLU%20319%20ENG%20RGT.png",
      "1-319-eng": "../US%20Divisions/1918/8ID/units/1-319-eng.png",
      "2-319-eng": "../US%20Divisions/1918/8ID/units/2-319-eng.png",
      "320-sig": "../US%20Signal%20Battalions/BLU%20USA%20320%20SIG%20BN%201918.png",
      "hq-troop": "../US%20C2%20Units/BLU%20USA%20HQ%20CO%208ID%201918.png"
    },
    entries: {
      "hq": {
        name: "8th Division",
        origin: "8th Division ordered",
        stages: [
          {symbol: "US.48.hq.div.8", year: "17 Dec 1917", title: "8th Division ordered", sub: "Camp Fremont · California", ref: source[1]},
          {symbol: "@hq", year: "1918", title: "8th Division", sub: "Headquarters · Brest, France", ref: source[0]},
          {symbol: "US.48.inf.div.8", year: "1 July 1940", title: "8th Division", sub: "Fort Jackson · South Carolina", ref: source[3]},
          {symbol: "US.50.mech.div.8", year: "17 Jan 1992", title: "8th Infantry Division", sub: "Bad Kreuznach · Inactivated", ref: source[4]}
        ],
        body: [
          ["5 January 1918", "Col. Elmore F. Taggart of the 12th Infantry took temporary command. The 8th and 13th Infantry at Camp Fremont joined the newly arrived 12th and 62nd as the four infantry regiments."],
          ["August 1918", "Orders sent about 100 officers and 5,000 men to the Siberian expedition. Replacements arrived in September. Only part of the division sailed for France before the Armistice."],
          ["Brest and Camp Lee", "Division headquarters reached Brest on 9 November. The next day the division commander and staff took charge of Base Section No. 5. The headquarters detachment demobilized in Virginia on 5 September 1919."],
          ["1923–1992", "The Army reconstituted the division on 24 March 1923 and activated it at Fort Jackson on 1 July 1940. In 1956 the division moved from Fort Carson to Germany. It inactivated at Bad Kreuznach on 17 January 1992."],
          ["1918 order of battle", "The Armistice interrupted the 8th Division’s move to France. Division headquarters reached Brest on 9 November 1918, while the 15th Infantry Brigade remained at Camp Mills, New York."]
        ],
        rows: [],
        links: [
          [source[2], "Return and demobilization"],
          [source[1], "8th Division ordered · 17 Dec 1917"],
          [source[3], "8th Division · 1 July 1940"],
          [source[4], "8th Infantry Division · 17 Jan 1992"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "8th Division ordered",
        stages: [
          {symbol: "US.48.hq.div.8", year: "17 Dec 1917", title: "8th Division ordered", sub: "Camp Fremont · California", ref: source[1]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "8th Division headquarters", ref: source[0]}
        ],
        body: [
          ["Headquarters service", "The division roster identifies a headquarters troop. The account of the division staff’s crossing does not give a separate sailing date for the troop."]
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
                {symbol: "US.48.hq.div.8", year: "17 Dec 1917", title: "8th Division ordered", sub: "Camp Fremont · California", ref: source[1]}
              ],
            ref: source[6]
          }
        ],
        links: [
          [source[1], "8th Division ordered · 17 Dec 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "15th Infantry Brigade",
        origin: "15th Brigade HQ",
        stages: [
          {symbol: "US.48.hq.bde.15", year: "5 Jan 1918", title: "15th Brigade HQ", sub: "Camp Fremont · California", ref: source[1]},
          {symbol: "@brigade-1", year: "1918", title: "15th Infantry Brigade", sub: "8th Division", ref: source[0]},
          {symbol: "US.48.hq.bde.15", year: "25 Feb 1919", title: "15th Brigade HQ", sub: "Demobilization", ref: source[2]}
        ],
        body: [
          ["From California to New York", "The 12th Infantry and the 62nd, which drew men from the 12th, formed the core of the brigade. The 23rd Machine Gun Battalion joined them. The brigade remained at Camp Mills when division headquarters sailed."],
          ["February 1919", "The Army detached the 62nd on 23 February. Two days later the brigade headquarters demobilized."],
          ["1918 organization", "12th Infantry, 62nd Infantry and the 23rd Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "15th Brigade HQ · 5 Jan 1918"],
          [source[2], "15th Brigade HQ · 25 Feb 1919"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "12-inf": {
        name: "12th Infantry",
        origin: "1st Battalion, 12th Infantry",
        stages: [
          {symbol: "US.34.inf.bn.1.12", year: "20 Oct 1861", title: "1st Battalion, 12th Infantry", sub: "Fort Hamilton · New York", ref: source[7]},
          {symbol: "US.36.inf.reg.12", year: "7 Dec 1866", title: "12th Infantry", sub: "Regular Army reorganization", ref: source[7]},
          {symbol: "@12-inf", year: "1918", title: "12th Infantry", sub: "15th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.12", year: "15 Aug 1927", title: "12th Infantry", sub: "Assigned to the 4th Division", ref: source[7]}
        ],
        body: [
          ["1861–1917", "The original 1st Battalion became the regiment in 1866. It supplied personnel to form the 62nd Infantry in 1917. Both served in the 15th Brigade."],
          ["New orders", "The 12th moved from Camp Mills to Camp Stuart on 25 November 1918. It changed divisions in 1927 and rejoined the 8th in 1933."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "12-inf-hq",
            label: "HQ Company",
            station: "12th Infantry",
            group: "Regimental companies",
            info: description["12-inf-hq"],
            stages: [
                {symbol: "US.36.inf.reg.12", year: "7 Dec 1866", title: "12th Infantry", sub: "Regular Army reorganization", ref: source[7]}
              ],
            ref: source[8]
          },
          {
            id: "12-inf-mg",
            label: "Machine Gun Company",
            station: "12th Infantry",
            group: "Regimental companies",
            info: description["12-inf-mg"],
            stages: [
                {symbol: "US.36.inf.reg.12", year: "7 Dec 1866", title: "12th Infantry", sub: "Regular Army reorganization", ref: source[7]}
              ],
            ref: source[8]
          },
          {
            id: "12-inf-supply",
            label: "Supply Company",
            station: "12th Infantry",
            group: "Regimental companies",
            info: description["12-inf-supply"],
            stages: [
                {symbol: "US.36.inf.reg.12", year: "7 Dec 1866", title: "12th Infantry", sub: "Regular Army reorganization", ref: source[7]}
              ],
            ref: source[8]
          },
          {
            id: "1-12-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-12-a"],
            history: "The company first belonged to the regiment’s 1st Battalion. The Army shortened its designation in 1866.",
            stages: [
                {symbol: "US.34.inf.co.A.12", year: "20 Oct 1861", title: "Company A", sub: "Fort Hamilton · New York", ref: source[9]},
                {symbol: "US.36.inf.co.A.12", year: "7 Dec 1866", title: "Company A", sub: "12th Infantry", ref: source[9]}
              ],
            ref: source[9]
          },
          {
            id: "1-12-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.36.inf.reg.12", year: "7 Dec 1866", title: "12th Infantry", sub: "Regular Army reorganization", ref: source[7]},
                {symbol: "@1-12-inf", year: "1918", title: "1st Battalion", sub: "12th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-12-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.36.inf.reg.12", year: "7 Dec 1866", title: "12th Infantry", sub: "Regular Army reorganization", ref: source[7]},
                {symbol: "@1-12-inf", year: "1918", title: "1st Battalion", sub: "12th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-12-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.36.inf.reg.12", year: "7 Dec 1866", title: "12th Infantry", sub: "Regular Army reorganization", ref: source[7]},
                {symbol: "@1-12-inf", year: "1918", title: "1st Battalion", sub: "12th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-12-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.36.inf.reg.12", year: "7 Dec 1866", title: "12th Infantry", sub: "Regular Army reorganization", ref: source[7]},
                {symbol: "@2-12-inf", year: "1918", title: "2nd Battalion", sub: "12th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-12-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.36.inf.reg.12", year: "7 Dec 1866", title: "12th Infantry", sub: "Regular Army reorganization", ref: source[7]},
                {symbol: "@2-12-inf", year: "1918", title: "2nd Battalion", sub: "12th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-12-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.36.inf.reg.12", year: "7 Dec 1866", title: "12th Infantry", sub: "Regular Army reorganization", ref: source[7]},
                {symbol: "@2-12-inf", year: "1918", title: "2nd Battalion", sub: "12th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-12-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.36.inf.reg.12", year: "7 Dec 1866", title: "12th Infantry", sub: "Regular Army reorganization", ref: source[7]},
                {symbol: "@2-12-inf", year: "1918", title: "2nd Battalion", sub: "12th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "3-12-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.36.inf.reg.12", year: "7 Dec 1866", title: "12th Infantry", sub: "Regular Army reorganization", ref: source[7]},
                {symbol: "@3-12-inf", year: "1918", title: "3rd Battalion", sub: "12th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "3-12-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.36.inf.reg.12", year: "7 Dec 1866", title: "12th Infantry", sub: "Regular Army reorganization", ref: source[7]},
                {symbol: "@3-12-inf", year: "1918", title: "3rd Battalion", sub: "12th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "3-12-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.36.inf.reg.12", year: "7 Dec 1866", title: "12th Infantry", sub: "Regular Army reorganization", ref: source[7]},
                {symbol: "@3-12-inf", year: "1918", title: "3rd Battalion", sub: "12th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "3-12-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.36.inf.reg.12", year: "7 Dec 1866", title: "12th Infantry", sub: "Regular Army reorganization", ref: source[7]},
                {symbol: "@3-12-inf", year: "1918", title: "3rd Battalion", sub: "12th Infantry", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["62-inf", "23-mg"],
        links: [
          [source[2], "Camp Stuart"],
          [source[9], "Company A · Army certificate"],
          [source[7], "1st Battalion, 12th Infantry · 20 Oct 1861"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "62-inf": {
        name: "62nd Infantry",
        origin: "12th Infantry",
        stages: [
          {symbol: "US.48.inf.reg.12", year: "1917", title: "12th Infantry", sub: "Provided personnel", ref: source[1]},
          {symbol: "US.48.inf.reg.62", year: "1 June 1917", title: "62nd Infantry", sub: "Presidio of San Francisco", ref: source[10]},
          {symbol: "@62-inf", year: "1918", title: "62nd Infantry", sub: "15th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.mech.reg.62", year: "15 Nov 1942", title: "62nd Armored Infantry", sub: "14th Armored Division · Camp Chaffee", ref: source[10]}
        ],
        body: [
          ["A new regiment", "The 62nd organized from the 12th. Both regiments went to Camp Fremont in January. The Army detached the 62nd from the division on 23 February 1919."],
          ["Armored infantry", "After disbanding in 1922 the regiment returned in 1942 as armored infantry. The 14th Armored Division reorganized the regiment into separate battalions in 1943."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "62-inf-hq",
            label: "HQ Company",
            station: "62nd Infantry",
            group: "Regimental companies",
            info: description["12-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.62", year: "1 June 1917", title: "62nd Infantry", sub: "Presidio of San Francisco", ref: source[10]}
              ],
            ref: source[8]
          },
          {
            id: "62-inf-mg",
            label: "Machine Gun Company",
            station: "62nd Infantry",
            group: "Regimental companies",
            info: description["12-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.62", year: "1 June 1917", title: "62nd Infantry", sub: "Presidio of San Francisco", ref: source[10]}
              ],
            ref: source[8]
          },
          {
            id: "62-inf-supply",
            label: "Supply Company",
            station: "62nd Infantry",
            group: "Regimental companies",
            info: description["12-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.62", year: "1 June 1917", title: "62nd Infantry", sub: "Presidio of San Francisco", ref: source[10]}
              ],
            ref: source[8]
          },
          {
            id: "1-62-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.48.inf.reg.62", year: "1 June 1917", title: "62nd Infantry", sub: "Presidio of San Francisco", ref: source[10]},
                {symbol: "@1-62-inf", year: "1918", title: "1st Battalion", sub: "62nd Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-62-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.48.inf.reg.62", year: "1 June 1917", title: "62nd Infantry", sub: "Presidio of San Francisco", ref: source[10]},
                {symbol: "@1-62-inf", year: "1918", title: "1st Battalion", sub: "62nd Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-62-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.48.inf.reg.62", year: "1 June 1917", title: "62nd Infantry", sub: "Presidio of San Francisco", ref: source[10]},
                {symbol: "@1-62-inf", year: "1918", title: "1st Battalion", sub: "62nd Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-62-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.48.inf.reg.62", year: "1 June 1917", title: "62nd Infantry", sub: "Presidio of San Francisco", ref: source[10]},
                {symbol: "@1-62-inf", year: "1918", title: "1st Battalion", sub: "62nd Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-62-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.48.inf.reg.62", year: "1 June 1917", title: "62nd Infantry", sub: "Presidio of San Francisco", ref: source[10]},
                {symbol: "@2-62-inf", year: "1918", title: "2nd Battalion", sub: "62nd Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-62-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.48.inf.reg.62", year: "1 June 1917", title: "62nd Infantry", sub: "Presidio of San Francisco", ref: source[10]},
                {symbol: "@2-62-inf", year: "1918", title: "2nd Battalion", sub: "62nd Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-62-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.48.inf.reg.62", year: "1 June 1917", title: "62nd Infantry", sub: "Presidio of San Francisco", ref: source[10]},
                {symbol: "@2-62-inf", year: "1918", title: "2nd Battalion", sub: "62nd Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-62-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.48.inf.reg.62", year: "1 June 1917", title: "62nd Infantry", sub: "Presidio of San Francisco", ref: source[10]},
                {symbol: "@2-62-inf", year: "1918", title: "2nd Battalion", sub: "62nd Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "3-62-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.48.inf.reg.62", year: "1 June 1917", title: "62nd Infantry", sub: "Presidio of San Francisco", ref: source[10]},
                {symbol: "@3-62-inf", year: "1918", title: "3rd Battalion", sub: "62nd Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "3-62-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.48.inf.reg.62", year: "1 June 1917", title: "62nd Infantry", sub: "Presidio of San Francisco", ref: source[10]},
                {symbol: "@3-62-inf", year: "1918", title: "3rd Battalion", sub: "62nd Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "3-62-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.48.inf.reg.62", year: "1 June 1917", title: "62nd Infantry", sub: "Presidio of San Francisco", ref: source[10]},
                {symbol: "@3-62-inf", year: "1918", title: "3rd Battalion", sub: "62nd Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "3-62-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.48.inf.reg.62", year: "1 June 1917", title: "62nd Infantry", sub: "Presidio of San Francisco", ref: source[10]},
                {symbol: "@3-62-inf", year: "1918", title: "3rd Battalion", sub: "62nd Infantry", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["12-inf", "23-mg"],
        links: [
          [source[2], "Separation from the 8th Division"],
          [source[1], "12th Infantry · 1917"],
          [source[10], "62nd Infantry · 1 June 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "23-mg": {
        name: "23rd Machine Gun Battalion",
        origin: "Infantry regiments",
        stages: [
          {symbol: "US.48.inf.reg", year: "Jan–Apr 1918", title: "Infantry regiments", sub: "Men for the machine gun battalions", ref: source[1]},
          {symbol: "@23-mg", year: "1918", title: "23rd Machine Gun Battalion", sub: "15th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Camp Fremont", "Infantrymen filled the three machine gun battalions between January and April. The 23rd served with 15th infantry brigade. It stayed at Camp Mills when the advance units sailed."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "23-mg-a",
            label: "Company A",
            station: "23rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["12-inf-mg"],
            stages: [
                {symbol: "@23-mg", year: "1918", title: "23rd Machine Gun Battalion", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "23-mg-b",
            label: "Company B",
            station: "23rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["12-inf-mg"],
            stages: [
                {symbol: "@23-mg", year: "1918", title: "23rd Machine Gun Battalion", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "23-mg-c",
            label: "Company C",
            station: "23rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["12-inf-mg"],
            stages: [
                {symbol: "@23-mg", year: "1918", title: "23rd Machine Gun Battalion", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "23-mg-d",
            label: "Company D",
            station: "23rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["12-inf-mg"],
            stages: [
                {symbol: "@23-mg", year: "1918", title: "23rd Machine Gun Battalion", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["12-inf", "62-inf"],
        links: [
          [source[0], "Assignment and detachments"],
          [source[1], "Infantry regiments · Jan–Apr 1918"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "16th Infantry Brigade",
        origin: "8th and 13th Infantry · Camp Fremont",
        stages: [
          {symbol: "US.48.inf.bde.16", year: "Dec 1917", title: "16th Infantry Brigade", sub: "8th and 13th Infantry · Camp Fremont", ref: source[1]},
          {symbol: "@brigade-2", year: "1918", title: "16th Infantry Brigade", sub: "8th Division", ref: source[0]}
        ],
        body: [
          ["A divided brigade", "The brigade headquarters and the 8th Infantry reached Brest on 9 November. The 13th Infantry and 24th Machine Gun Battalion stayed in New York."],
          ["November 1918", "The brigade staff and the 8th moved to the Pons–Saintes area on 12 November. Headquarters ceased operating there on 25 November."],
          ["1918 organization", "8th Infantry, 13th Infantry and the 24th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[2], "Brigade staff and garrison duty"],
          [source[1], "16th Infantry Brigade · Dec 1917"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "8-inf": {
        name: "8th Infantry",
        origin: "Detroit · Companies A and B",
        stages: [
          {symbol: "US.26.inf.reg.8", year: "July 1838", title: "8th Infantry", sub: "Detroit · Companies A and B", ref: source[11]},
          {symbol: "US.37.inf.reg.8", year: "May 1869", title: "8th Infantry", sub: "Consolidation with the 33rd", ref: source[12]},
          {symbol: "@8-inf", year: "1918", title: "8th Infantry", sub: "16th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.8", year: "24 March 1923", title: "8th Infantry", sub: "Assigned to the 4th Division", ref: source[11]}
        ],
        body: [
          ["Two Detroit companies", "The earliest cards follow Companies A and B. Each absorbed the corresponding company of the 33rd Infantry in May 1869."],
          ["From Brest to the Rhine", "The 8th sailed with the 16th Brigade staff. The regiment entered garrison duty at Brest in November and joined the Army of Occupation at Coblenz in July 1919."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "8-inf-hq",
            label: "HQ Company",
            station: "8th Infantry",
            group: "Regimental companies",
            info: description["12-inf-hq"],
            stages: [
                {symbol: "US.37.inf.reg.8", year: "May 1869", title: "8th Infantry", sub: "Consolidation with the 33rd", ref: source[12]}
              ],
            ref: source[8]
          },
          {
            id: "8-inf-mg",
            label: "Machine Gun Company",
            station: "8th Infantry",
            group: "Regimental companies",
            info: description["12-inf-mg"],
            stages: [
                {symbol: "US.37.inf.reg.8", year: "May 1869", title: "8th Infantry", sub: "Consolidation with the 33rd", ref: source[12]}
              ],
            ref: source[8]
          },
          {
            id: "8-inf-supply",
            label: "Supply Company",
            station: "8th Infantry",
            group: "Regimental companies",
            info: description["12-inf-supply"],
            stages: [
                {symbol: "US.37.inf.reg.8", year: "May 1869", title: "8th Infantry", sub: "Consolidation with the 33rd", ref: source[12]}
              ],
            ref: source[8]
          },
          {
            id: "1-8-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-12-a"],
            history: "In May 1869 the two companies combined under the 8th Infantry designation.",
            stages: [
                {symbol: "US.26.inf.co.A.8", year: "1 July 1838", title: "Detroit recruits", sub: "Detroit · Recruit detachment", ref: source[11]},
                {symbol: "US.37.inf.co.A.8", year: "May 1869", title: "Company A", sub: "Joined Company A of the 33rd", ref: source[11]}
              ],
            ref: source[11]
          },
          {
            id: "1-8-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-12-a"],
            history: "In May 1869 the two companies combined under the 8th Infantry designation.",
            stages: [
                {symbol: "US.26.inf.co.B.8", year: "5 July 1838", title: "Company B", sub: "Detroit · Michigan", ref: source[12]},
                {symbol: "US.37.inf.co.B.8", year: "May 1869", title: "Company B", sub: "Joined Company B of the 33rd", ref: source[12]}
              ],
            ref: source[12]
          },
          {
            id: "1-8-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.37.inf.reg.8", year: "May 1869", title: "8th Infantry", sub: "Consolidation with the 33rd", ref: source[12]},
                {symbol: "@1-8-inf", year: "1918", title: "1st Battalion", sub: "8th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-8-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.37.inf.reg.8", year: "May 1869", title: "8th Infantry", sub: "Consolidation with the 33rd", ref: source[12]},
                {symbol: "@1-8-inf", year: "1918", title: "1st Battalion", sub: "8th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-8-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.37.inf.reg.8", year: "May 1869", title: "8th Infantry", sub: "Consolidation with the 33rd", ref: source[12]},
                {symbol: "@2-8-inf", year: "1918", title: "2nd Battalion", sub: "8th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-8-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.37.inf.reg.8", year: "May 1869", title: "8th Infantry", sub: "Consolidation with the 33rd", ref: source[12]},
                {symbol: "@2-8-inf", year: "1918", title: "2nd Battalion", sub: "8th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-8-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.37.inf.reg.8", year: "May 1869", title: "8th Infantry", sub: "Consolidation with the 33rd", ref: source[12]},
                {symbol: "@2-8-inf", year: "1918", title: "2nd Battalion", sub: "8th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-8-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.37.inf.reg.8", year: "May 1869", title: "8th Infantry", sub: "Consolidation with the 33rd", ref: source[12]},
                {symbol: "@2-8-inf", year: "1918", title: "2nd Battalion", sub: "8th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "3-8-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.37.inf.reg.8", year: "May 1869", title: "8th Infantry", sub: "Consolidation with the 33rd", ref: source[12]},
                {symbol: "@3-8-inf", year: "1918", title: "3rd Battalion", sub: "8th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "3-8-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.37.inf.reg.8", year: "May 1869", title: "8th Infantry", sub: "Consolidation with the 33rd", ref: source[12]},
                {symbol: "@3-8-inf", year: "1918", title: "3rd Battalion", sub: "8th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "3-8-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.37.inf.reg.8", year: "May 1869", title: "8th Infantry", sub: "Consolidation with the 33rd", ref: source[12]},
                {symbol: "@3-8-inf", year: "1918", title: "3rd Battalion", sub: "8th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "3-8-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "US.37.inf.reg.8", year: "May 1869", title: "8th Infantry", sub: "Consolidation with the 33rd", ref: source[12]},
                {symbol: "@3-8-inf", year: "1918", title: "3rd Battalion", sub: "8th Infantry", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["13-inf", "24-mg"],
        links: [
          [source[2], "Occupation duty"],
          [source[11], "8th Infantry · July 1838"],
          [source[12], "8th Infantry · May 1869"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "13-inf": {
        name: "13th Infantry",
        origin: "1st Battalion, 13th Infantry",
        stages: [
          {symbol: "US.34.inf.bn.1.13", year: "8 Oct 1861", title: "1st Battalion, 13th Infantry", sub: "Company A · Jefferson Barracks", ref: source[13]},
          {symbol: "US.36.inf.reg.13", year: "21 Sept 1866", title: "13th Infantry", sub: "Company A redesignated", ref: source[13]},
          {symbol: "@13-inf", year: "1918", title: "13th Infantry", sub: "16th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.13", year: "24 March 1923", title: "13th Infantry", sub: "Assigned to the 9th Division", ref: source[13]}
        ],
        body: [
          ["First at Vicksburg", "Company A’s certificate traces the company to Jefferson Barracks, Missouri. The regiment joined the 8th Division on 17 December 1917."],
          ["Camp Mills", "The 13th stayed behind when the other regiment of the 16th Brigade sailed. It moved to Camp Merritt, New Jersey, on 1 December 1918."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "13-inf-hq",
            label: "HQ Company",
            station: "13th Infantry",
            group: "Regimental companies",
            info: description["12-inf-hq"],
            stages: [
                {symbol: "@13-inf", year: "1918", title: "13th Infantry", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "13-inf-mg",
            label: "Machine Gun Company",
            station: "13th Infantry",
            group: "Regimental companies",
            info: description["12-inf-mg"],
            stages: [
                {symbol: "@13-inf", year: "1918", title: "13th Infantry", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "13-inf-supply",
            label: "Supply Company",
            station: "13th Infantry",
            group: "Regimental companies",
            info: description["12-inf-supply"],
            stages: [
                {symbol: "@13-inf", year: "1918", title: "13th Infantry", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-13-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-12-a"],
            history: "The company first belonged to the regiment’s 1st Battalion. The Army shortened its designation in 1866.",
            stages: [
                {symbol: "US.34.inf.co.A.13", year: "8 Oct 1861", title: "Company A", sub: "Jefferson Barracks · Missouri", ref: source[13]},
                {symbol: "US.36.inf.co.A.13", year: "21 Sept 1866", title: "Company A", sub: "13th Infantry", ref: source[13]}
              ],
            ref: source[13]
          },
          {
            id: "1-13-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "@13-inf", year: "1918", title: "13th Infantry", sub: "Parent unit · 8th Division", ref: source[0]},
                {symbol: "@1-13-inf", year: "1918", title: "1st Battalion", sub: "13th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-13-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "@13-inf", year: "1918", title: "13th Infantry", sub: "Parent unit · 8th Division", ref: source[0]},
                {symbol: "@1-13-inf", year: "1918", title: "1st Battalion", sub: "13th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-13-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "@13-inf", year: "1918", title: "13th Infantry", sub: "Parent unit · 8th Division", ref: source[0]},
                {symbol: "@1-13-inf", year: "1918", title: "1st Battalion", sub: "13th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-13-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "@13-inf", year: "1918", title: "13th Infantry", sub: "Parent unit · 8th Division", ref: source[0]},
                {symbol: "@2-13-inf", year: "1918", title: "2nd Battalion", sub: "13th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-13-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "@13-inf", year: "1918", title: "13th Infantry", sub: "Parent unit · 8th Division", ref: source[0]},
                {symbol: "@2-13-inf", year: "1918", title: "2nd Battalion", sub: "13th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-13-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "@13-inf", year: "1918", title: "13th Infantry", sub: "Parent unit · 8th Division", ref: source[0]},
                {symbol: "@2-13-inf", year: "1918", title: "2nd Battalion", sub: "13th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-13-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "@13-inf", year: "1918", title: "13th Infantry", sub: "Parent unit · 8th Division", ref: source[0]},
                {symbol: "@2-13-inf", year: "1918", title: "2nd Battalion", sub: "13th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "3-13-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "@13-inf", year: "1918", title: "13th Infantry", sub: "Parent unit · 8th Division", ref: source[0]},
                {symbol: "@3-13-inf", year: "1918", title: "3rd Battalion", sub: "13th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "3-13-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "@13-inf", year: "1918", title: "13th Infantry", sub: "Parent unit · 8th Division", ref: source[0]},
                {symbol: "@3-13-inf", year: "1918", title: "3rd Battalion", sub: "13th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "3-13-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "@13-inf", year: "1918", title: "13th Infantry", sub: "Parent unit · 8th Division", ref: source[0]},
                {symbol: "@3-13-inf", year: "1918", title: "3rd Battalion", sub: "13th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "3-13-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-12-a"],
            stages: [
                {symbol: "@13-inf", year: "1918", title: "13th Infantry", sub: "Parent unit · 8th Division", ref: source[0]},
                {symbol: "@3-13-inf", year: "1918", title: "3rd Battalion", sub: "13th Infantry", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["8-inf", "24-mg"],
        links: [
          [source[2], "Movement to Camp Merritt"],
          [source[13], "1st Battalion, 13th Infantry · 8 Oct 1861"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "24-mg": {
        name: "24th Machine Gun Battalion",
        origin: "Infantry regiments",
        stages: [
          {symbol: "US.48.inf.reg", year: "Jan–Apr 1918", title: "Infantry regiments", sub: "Men for the machine gun battalions", ref: source[1]},
          {symbol: "@24-mg", year: "1918", title: "24th Machine Gun Battalion", sub: "16th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Camp Fremont", "Infantrymen filled the three machine gun battalions between January and April. The 24th served with 16th infantry brigade. It stayed at Camp Mills when the advance units sailed."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "24-mg-a",
            label: "Company A",
            station: "24th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["12-inf-mg"],
            stages: [
                {symbol: "@24-mg", year: "1918", title: "24th Machine Gun Battalion", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "24-mg-b",
            label: "Company B",
            station: "24th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["12-inf-mg"],
            stages: [
                {symbol: "@24-mg", year: "1918", title: "24th Machine Gun Battalion", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "24-mg-c",
            label: "Company C",
            station: "24th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["12-inf-mg"],
            stages: [
                {symbol: "@24-mg", year: "1918", title: "24th Machine Gun Battalion", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "24-mg-d",
            label: "Company D",
            station: "24th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["12-inf-mg"],
            stages: [
                {symbol: "@24-mg", year: "1918", title: "24th Machine Gun Battalion", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["8-inf", "13-inf"],
        links: [
          [source[0], "Assignment and detachments"],
          [source[1], "Infantry regiments · Jan–Apr 1918"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "8th Field Artillery Brigade",
        origin: "8th Field Artillery HQ",
        stages: [
          {symbol: "US.48.art.bde.8", year: "18 Feb 1918", title: "8th Field Artillery HQ", sub: "Camp Fremont · California", ref: source[14]},
          {symbol: "@artillery", year: "1918", title: "8th Field Artillery Brigade", sub: "8th Division", ref: source[0]},
          {symbol: "US.48.art.bde.8", year: "1 Oct 1940", title: "8th Division Artillery", sub: "Fort Jackson · South Carolina", ref: source[14]},
          {symbol: "US.50.art.bde.8", year: "15 Dec 1991", title: "8th Infantry Division Artillery", sub: "Germany · Inactivated", ref: source[14]}
        ],
        body: [
          ["Fort Sill to Brittany", "The brigade left for the firing center at Fort Sill on 30 June. It reached Brest on 9 November. The trench mortar battery went to Vitrey and the remainder to Ploërmel."],
          ["Later service", "Headquarters inactivated in 1922. The Army reconstituted the headquarters in 1940 as 8th Division Artillery. Its last activation ended in Germany on 15 December 1991."],
          ["1918 organization", "2nd Field Artillery, 81st Field Artillery, 83rd Field Artillery and the 8th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[2], "Field artillery in France"],
          [source[14], "8th Field Artillery HQ · 18 Feb 1918"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"]
        ]
      },
      "2-fa": {
        name: "2nd Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "US.45.art.reg.2", year: "6 June 1907", title: "2nd Field Artillery", sub: "Fort D. A. Russell · Wyoming", ref: source[15]},
          {symbol: "@2-fa", year: "1918", title: "2nd Field Artillery", sub: "155 mm howitzers · 8th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.2", year: "5 Sept 1919", title: "2nd Field Artillery", sub: "Released from the division", ref: source[15]}
        ],
        body: [
          ["A mix of old and new batteries", "The 17th and 18th Batteries became A and B. The Army also organized new batteries at Fort D. A. Russell. The regiment joined the 8th Division on 31 January 1918."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "2-fa-hq",
            label: "HQ Company",
            station: "2nd Field Artillery",
            group: "Regimental companies",
            info: description["2-fa-hq"],
            stages: [
                {symbol: "US.45.art.reg.2", year: "6 June 1907", title: "2nd Field Artillery", sub: "Fort D. A. Russell · Wyoming", ref: source[15]}
              ],
            ref: source[16]
          },
          {
            id: "2-fa-supply",
            label: "Supply Company",
            station: "2nd Field Artillery",
            group: "Regimental companies",
            info: description["2-fa-supply"],
            stages: [
                {symbol: "US.45.art.reg.2", year: "6 June 1907", title: "2nd Field Artillery", sub: "Fort D. A. Russell · Wyoming", ref: source[15]}
              ],
            ref: source[16]
          },
          {
            id: "1-2-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-2-fa-a"],
            history: "The 17th Battery became Battery A when the 2nd Field Artillery organized.",
            stages: [
                {symbol: "US.45.art.co.17", year: "14 June 1901", title: "17th Battery", sub: "Fort Sam Houston · Texas", ref: source[17]},
                {symbol: "US.45.art.co.A.2", year: "6 June 1907", title: "Battery A", sub: "2nd Field Artillery", ref: source[17]}
              ],
            ref: source[17]
          },
          {
            id: "1-2-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-2-fa-a"],
            history: "The 18th Battery became Battery B when the 2nd Field Artillery organized.",
            stages: [
                {symbol: "US.45.art.co.18", year: "20 June 1901", title: "18th Battery", sub: "Presidio of San Francisco", ref: source[18]},
                {symbol: "US.45.art.co.B.2", year: "6 June 1907", title: "Battery B", sub: "2nd Field Artillery", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "2-2-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-2-fa-a"],
            history: "The Army constituted this battery in January 1907 and organized it that June.",
            stages: [
                {symbol: "US.45.art.co.C.2", year: "6 June 1907", title: "Battery C", sub: "Fort D. A. Russell · Wyoming", ref: source[19]}
              ],
            ref: source[19]
          },
          {
            id: "2-2-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-2-fa-a"],
            history: "The Army constituted this battery in January 1907 and organized it that June.",
            stages: [
                {symbol: "US.45.art.co.D.2", year: "6 June 1907", title: "Battery D", sub: "Fort D. A. Russell · Wyoming", ref: source[20]}
              ],
            ref: source[20]
          },
          {
            id: "3-2-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-2-fa-a"],
            history: "The Army constituted this battery in January 1907 and organized it that June.",
            stages: [
                {symbol: "US.45.art.co.E.2", year: "6 June 1907", title: "Battery E", sub: "Fort D. A. Russell · Wyoming", ref: source[21]}
              ],
            ref: source[21]
          },
          {
            id: "3-2-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-2-fa-a"],
            stages: [
                {symbol: "US.45.art.reg.2", year: "6 June 1907", title: "2nd Field Artillery", sub: "Fort D. A. Russell · Wyoming", ref: source[15]},
                {symbol: "@3-2-fa", year: "1918", title: "3rd Battalion", sub: "2nd Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        related: ["81-fa", "83-fa", "8-mortar"],
        links: [
          [source[15], "2nd Field Artillery · 6 June 1907"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "81-fa": {
        name: "81st Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.cav.reg.23", year: "21 June 1917", title: "23rd Cavalry", sub: "Fort Oglethorpe · Georgia", ref: source[22]},
          {symbol: "US.48.art.reg.81", year: "3 Nov 1917", title: "81st Field Artillery", sub: "Converted from cavalry", ref: source[22]},
          {symbol: "@81-fa", year: "1918", title: "81st Field Artillery", sub: "75 mm guns · 8th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.81", year: "5 Sept 1919", title: "81st Field Artillery", sub: "Released from the division", ref: source[22]}
        ],
        body: [
          ["Cavalry to artillery", "The Army paired troops of the 23rd Cavalry to create six batteries of 75 mm guns. The regiment joined the 8th Field Artillery Brigade and sailed to France in the fall of 1918."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "81-fa-hq",
            label: "HQ Company",
            station: "81st Field Artillery",
            group: "Regimental companies",
            info: description["2-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.81", year: "3 Nov 1917", title: "81st Field Artillery", sub: "Converted from cavalry", ref: source[22]}
              ],
            ref: source[16]
          },
          {
            id: "81-fa-supply",
            label: "Supply Company",
            station: "81st Field Artillery",
            group: "Regimental companies",
            info: description["2-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.81", year: "3 Nov 1917", title: "81st Field Artillery", sub: "Converted from cavalry", ref: source[22]}
              ],
            ref: source[16]
          },
          {
            id: "1-81-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-81-fa-a"],
            history: "Troops A and B of the 23rd Cavalry combined to form Battery A on 3 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.AB.23", year: "21 June 1917", title: "Troops A and B", sub: "23rd Cavalry", ref: source[22]},
                {symbol: "US.48.art.co.A.81", year: "3 Nov 1917", title: "Battery A", sub: "81st Field Artillery", ref: source[22]}
              ],
            ref: source[22]
          },
          {
            id: "1-81-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-81-fa-a"],
            history: "Troops C and D of the 23rd Cavalry combined to form Battery B on 3 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.CD.23", year: "21 June 1917", title: "Troops C and D", sub: "23rd Cavalry", ref: source[23]},
                {symbol: "US.48.art.co.B.81", year: "3 Nov 1917", title: "Battery B", sub: "81st Field Artillery", ref: source[23]}
              ],
            ref: source[23]
          },
          {
            id: "1-81-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-81-fa-a"],
            history: "Troops E and F of the 23rd Cavalry combined to form Battery C on 3 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.EF.23", year: "21 June 1917", title: "Troops E and F", sub: "23rd Cavalry", ref: source[24]},
                {symbol: "US.48.art.co.C.81", year: "3 Nov 1917", title: "Battery C", sub: "81st Field Artillery", ref: source[24]}
              ],
            ref: source[24]
          },
          {
            id: "2-81-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-81-fa-a"],
            history: "Troops G and H of the 23rd Cavalry combined to form Battery D on 3 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.GH.23", year: "21 June 1917", title: "Troops G and H", sub: "23rd Cavalry", ref: source[25]},
                {symbol: "US.48.art.co.D.81", year: "3 Nov 1917", title: "Battery D", sub: "81st Field Artillery", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "2-81-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-81-fa-a"],
            history: "Troops I and K of the 23rd Cavalry combined to form Battery E on 3 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.IK.23", year: "21 June 1917", title: "Troops I and K", sub: "23rd Cavalry", ref: source[26]},
                {symbol: "US.48.art.co.E.81", year: "3 Nov 1917", title: "Battery E", sub: "81st Field Artillery", ref: source[26]}
              ],
            ref: source[26]
          },
          {
            id: "2-81-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-81-fa-a"],
            history: "Troops L and M of the 23rd Cavalry combined to form Battery F on 3 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.LM.23", year: "21 June 1917", title: "Troops L and M", sub: "23rd Cavalry", ref: source[27]},
                {symbol: "US.48.art.co.F.81", year: "3 Nov 1917", title: "Battery F", sub: "81st Field Artillery", ref: source[27]}
              ],
            ref: source[27]
          }
        ],
        related: ["2-fa", "83-fa", "8-mortar"],
        links: [
          [source[2], "Return from France"],
          [source[22], "23rd Cavalry · 21 June 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "83-fa": {
        name: "83rd Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.cav.reg.25", year: "5 June 1917", title: "25th Cavalry", sub: "Fort D. A. Russell · Wyoming", ref: source[28]},
          {symbol: "US.48.art.reg.83", year: "1 Nov 1917", title: "83rd Field Artillery", sub: "Converted from cavalry", ref: source[28]},
          {symbol: "@83-fa", year: "1918", title: "83rd Field Artillery", sub: "75 mm guns · 8th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.83", year: "5 Sept 1919", title: "83rd Field Artillery", sub: "Released from the division", ref: source[28]}
        ],
        body: [
          ["Cavalry to artillery", "The Army paired troops of the 25th Cavalry to create six batteries of 75 mm guns. The regiment joined the 8th Field Artillery Brigade and sailed to France in the fall of 1918."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "83-fa-hq",
            label: "HQ Company",
            station: "83rd Field Artillery",
            group: "Regimental companies",
            info: description["2-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.83", year: "1 Nov 1917", title: "83rd Field Artillery", sub: "Converted from cavalry", ref: source[28]}
              ],
            ref: source[16]
          },
          {
            id: "83-fa-supply",
            label: "Supply Company",
            station: "83rd Field Artillery",
            group: "Regimental companies",
            info: description["2-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.83", year: "1 Nov 1917", title: "83rd Field Artillery", sub: "Converted from cavalry", ref: source[28]}
              ],
            ref: source[16]
          },
          {
            id: "1-83-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-81-fa-a"],
            history: "Troops A and B of the 25th Cavalry combined to form Battery A on 1 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.AB.25", year: "5 June 1917", title: "Troops A and B", sub: "25th Cavalry", ref: source[28]},
                {symbol: "US.48.art.co.A.83", year: "1 Nov 1917", title: "Battery A", sub: "83rd Field Artillery", ref: source[28]}
              ],
            ref: source[28]
          },
          {
            id: "1-83-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-81-fa-a"],
            history: "Troops C and D of the 25th Cavalry combined to form Battery B on 1 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.CD.25", year: "5 June 1917", title: "Troops C and D", sub: "25th Cavalry", ref: source[29]},
                {symbol: "US.48.art.co.B.83", year: "1 Nov 1917", title: "Battery B", sub: "83rd Field Artillery", ref: source[29]}
              ],
            ref: source[29]
          },
          {
            id: "1-83-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-81-fa-a"],
            history: "Troops E and F of the 25th Cavalry combined to form Battery C on 1 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.EF.25", year: "5 June 1917", title: "Troops E and F", sub: "25th Cavalry", ref: source[30]},
                {symbol: "US.48.art.co.C.83", year: "1 Nov 1917", title: "Battery C", sub: "83rd Field Artillery", ref: source[30]}
              ],
            ref: source[30]
          },
          {
            id: "2-83-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-81-fa-a"],
            history: "Troops G and H of the 25th Cavalry combined to form Battery D on 1 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.GH.25", year: "5 June 1917", title: "Troops G and H", sub: "25th Cavalry", ref: source[31]},
                {symbol: "US.48.art.co.D.83", year: "1 Nov 1917", title: "Battery D", sub: "83rd Field Artillery", ref: source[31]}
              ],
            ref: source[31]
          },
          {
            id: "2-83-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-81-fa-a"],
            history: "Troops I and K of the 25th Cavalry combined to form Battery E on 1 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.IK.25", year: "5 June 1917", title: "Troops I and K", sub: "25th Cavalry", ref: source[32]},
                {symbol: "US.48.art.co.E.83", year: "1 Nov 1917", title: "Battery E", sub: "83rd Field Artillery", ref: source[32]}
              ],
            ref: source[32]
          },
          {
            id: "2-83-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-81-fa-a"],
            history: "Troops L and M of the 25th Cavalry combined to form Battery F on 1 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.LM.25", year: "5 June 1917", title: "Troops L and M", sub: "25th Cavalry", ref: source[33]},
                {symbol: "US.48.art.co.F.83", year: "1 Nov 1917", title: "Battery F", sub: "83rd Field Artillery", ref: source[33]}
              ],
            ref: source[33]
          }
        ],
        related: ["2-fa", "81-fa", "8-mortar"],
        links: [
          [source[2], "Return from France"],
          [source[28], "25th Cavalry · 5 June 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "8-mortar": {
        name: "8th Trench Mortar Battery",
        origin: "8th Field Artillery Brigade",
        stages: [
          {symbol: "US.48.art.bde.8", year: "June 1918", title: "8th Field Artillery Brigade", sub: "Fort Sill training movement", ref: source[1]},
          {symbol: "@8-mortar", year: "1918", title: "8th Trench Mortar Battery", sub: "8th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.co.8", year: "25 Dec 1918", title: "Trench mortar battery", sub: "Brest · Homeward sailing", ref: source[2]}
        ],
        body: [
          ["Separate orders", "The battery left the rest of the brigade for Vitrey on 14 November. It sailed from Brest for the United States on Christmas Day, ahead of the gun regiments."]
        ],
        caption: "",
        rows: [
          {
            id: "8-mortar-battery",
            label: "Mortar Battery",
            station: "8th Field Artillery Brigade",
            group: "Wartime organization",
            info: description["8-mortar-battery"],
            stages: [
                {symbol: "US.48.art.bde.8", year: "June 1918", title: "8th Field Artillery Brigade", sub: "Fort Sill training movement", ref: source[1]}
              ],
            ref: source[16]
          }
        ],
        related: ["2-fa", "81-fa", "83-fa"],
        links: [
          [source[1], "8th Field Artillery Brigade · June 1918"],
          [source[2], "Trench mortar battery · 25 Dec 1918"],
          [source[0], "Army War College · Assigned units"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "8th Division ordered",
        stages: [
          {symbol: "US.48.hq.div.8", year: "17 Dec 1917", title: "8th Division ordered", sub: "Camp Fremont · California", ref: source[1]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "8th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Different routes", "The engineers left for France in September. The signal and machine gun battalions stayed in New York. The headquarters troop appears with division headquarters."]
        ],
        rows: [],
        links: [
          [source[1], "8th Division ordered · 17 Dec 1917"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "22-mg": {
        name: "22nd Machine Gun Battalion",
        origin: "Infantry regiments",
        stages: [
          {symbol: "US.48.inf.reg", year: "Jan–Apr 1918", title: "Infantry regiments", sub: "Men for the machine gun battalions", ref: source[1]},
          {symbol: "@22-mg", year: "1918", title: "22nd Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Camp Fremont", "Infantrymen filled the three machine gun battalions between January and April. The 22nd served with division headquarters. It stayed at Camp Mills when the advance units sailed."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "22-mg-a",
            label: "Company A",
            station: "22nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["22-mg-a"],
            stages: [
                {symbol: "@22-mg", year: "1918", title: "22nd Machine Gun Battalion", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "22-mg-b",
            label: "Company B",
            station: "22nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["22-mg-a"],
            stages: [
                {symbol: "@22-mg", year: "1918", title: "22nd Machine Gun Battalion", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["319-eng", "320-sig"],
        links: [
          [source[0], "Assignment and detachments"],
          [source[1], "Infantry regiments · Jan–Apr 1918"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "319-eng": {
        name: "319th Engineers",
        origin: "3rd Engineers",
        stages: [
          {symbol: "US.48.eng.reg.3", year: "1917–18", title: "3rd Engineers", sub: "Hawaiian Department · Cadre", ref: source[1]},
          {symbol: "US.48.eng.reg.319", year: "4 Jan 1918", title: "319th Engineers", sub: "Cadre at Camp Fremont", ref: source[1]},
          {symbol: "@319-eng", year: "1918", title: "319th Engineers", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.eng.reg.319", year: "27 Aug 1919", title: "319th Engineers", sub: "Returned to Hoboken", ref: source[2]}
        ],
        body: [
          ["Ahead of the division", "The 319th drew its initial cadre from the 3rd Engineers in Hawaii. The regiment and train sailed from New York on 25 September and reached Le Havre by way of Liverpool. At Brest the engineers built Pontanezen Barracks."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-319-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-319-eng-a"],
            stages: [
                {symbol: "@319-eng", year: "1918", title: "319th Engineers", sub: "Parent unit · 8th Division", ref: source[0]},
                {symbol: "@1-319-eng", year: "1918", title: "1st Battalion", sub: "319th Engineers", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "1-319-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-319-eng-a"],
            stages: [
                {symbol: "@319-eng", year: "1918", title: "319th Engineers", sub: "Parent unit · 8th Division", ref: source[0]},
                {symbol: "@1-319-eng", year: "1918", title: "1st Battalion", sub: "319th Engineers", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "1-319-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-319-eng-a"],
            stages: [
                {symbol: "@319-eng", year: "1918", title: "319th Engineers", sub: "Parent unit · 8th Division", ref: source[0]},
                {symbol: "@1-319-eng", year: "1918", title: "1st Battalion", sub: "319th Engineers", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "2-319-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-319-eng-a"],
            stages: [
                {symbol: "@319-eng", year: "1918", title: "319th Engineers", sub: "Parent unit · 8th Division", ref: source[0]},
                {symbol: "@2-319-eng", year: "1918", title: "2nd Battalion", sub: "319th Engineers", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "2-319-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-319-eng-a"],
            stages: [
                {symbol: "@319-eng", year: "1918", title: "319th Engineers", sub: "Parent unit · 8th Division", ref: source[0]},
                {symbol: "@2-319-eng", year: "1918", title: "2nd Battalion", sub: "319th Engineers", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "2-319-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-319-eng-a"],
            stages: [
                {symbol: "@319-eng", year: "1918", title: "319th Engineers", sub: "Parent unit · 8th Division", ref: source[0]},
                {symbol: "@2-319-eng", year: "1918", title: "2nd Battalion", sub: "319th Engineers", ref: source[0]}
              ],
            ref: source[6]
          }
        ],
        related: ["319-eng-train"],
        links: [
          [source[1], "3rd Engineers · 1917–18"],
          [source[2], "319th Engineers · 27 Aug 1919"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "320-sig": {
        name: "320th Field Signal Battalion",
        origin: "10th Reserve Field Signal Battalion",
        stages: [
          {symbol: "US.48.sig.bn.10", year: "17 July 1917", title: "10th Reserve Field Signal Battalion", sub: "Monmouth Park · New Jersey", ref: source[34]},
          {symbol: "US.48.sig.bn.320", year: "30 Oct 1917", title: "320th Field Signal Battalion", sub: "Camp Dodge · Active duty", ref: source[34]},
          {symbol: "@320-sig", year: "1918", title: "320th Field Signal Battalion", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.sig.co.8", year: "24 March 1923", title: "8th Signal Company", sub: "Regular Army · 8th Division", ref: source[34]},
          {symbol: "US.48.sig.bn.8", year: "1 Aug 1957", title: "8th Signal Battalion", sub: "Germany · 8th Infantry Division", ref: source[34]}
        ],
        body: [
          ["Reserve origins", "The battalion arrived at Camp Fremont on 6 January 1918. It remained in the United States and demobilized at Camp Lee on 17 February 1919."],
          ["Regular Army", "The Army reconstituted the unit in 1923 as the 8th Signal Company. It became the 8th Signal Battalion in 1957 and inactivated in Germany on 16 November 1991."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "320-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["320-sig-a"],
            stages: [
                {symbol: "@320-sig", year: "1918", title: "320th Field Signal Battalion", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "320-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["320-sig-b"],
            stages: [
                {symbol: "@320-sig", year: "1918", title: "320th Field Signal Battalion", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "320-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["320-sig-c"],
            stages: [
                {symbol: "@320-sig", year: "1918", title: "320th Field Signal Battalion", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          }
        ],
        related: ["22-mg", "319-eng"],
        links: [
          [source[34], "10th Reserve Field Signal Battalion · 17 July 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "8th Division ordered",
        stages: [
          {symbol: "US.48.hq.div.8", year: "17 Dec 1917", title: "8th Division ordered", sub: "Camp Fremont · California", ref: source[1]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "8th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Division services", "The supply train came from Camp Johnston. The division organized the other trains during the first months of 1918. The engineer train has a separate movement record."]
        ],
        rows: [],
        links: [
          [source[1], "8th Division ordered · 17 Dec 1917"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "8-mp": {
        name: "8th Train Headquarters and Military Police",
        origin: "Train headquarters",
        stages: [
          {symbol: "US.48.mp.unit.8", year: "Early 1918", title: "Train headquarters", sub: "Camp Fremont · California", ref: source[1]},
          {symbol: "@8-mp", year: "1918", title: "8th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Organization and movement", "The military police companies and train headquarters served the division’s transport organization. The crossing account lists the trains among the elements that remained at Camp Mills."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "8-mp-1",
            label: "1st MP Company",
            station: "8th Train Headquarters and Military Police",
            group: "Military police",
            info: description["8-mp-1"],
            stages: [
                {symbol: "@8-mp", year: "1918", title: "8th Train Headquarters and Military Police", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "8-mp-2",
            label: "2nd MP Company",
            station: "8th Train Headquarters and Military Police",
            group: "Military police",
            info: description["8-mp-1"],
            stages: [
                {symbol: "@8-mp", year: "1918", title: "8th Train Headquarters and Military Police", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          }
        ],
        links: [
          [source[0], "Assigned units and detachments"],
          [source[1], "Train headquarters · Early 1918"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "8-ammo": {
        name: "8th Ammunition Train",
        origin: "Camp Fremont · California",
        stages: [
          {symbol: "US.48.ammo.unit.8", year: "Early 1918", title: "8th Ammunition Train", sub: "Camp Fremont · California", ref: source[1]},
          {symbol: "@8-ammo", year: "1918", title: "8th Ammunition Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Organization and movement", "The ammunition train stayed in New York when the artillery brigade sailed. Its truck, caisson and wagon companies appear together below."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "8-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["8-ammo-a"],
            stages: [
                {symbol: "@8-ammo", year: "1918", title: "8th Ammunition Train", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "8-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["8-ammo-a"],
            stages: [
                {symbol: "@8-ammo", year: "1918", title: "8th Ammunition Train", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "8-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["8-ammo-a"],
            stages: [
                {symbol: "@8-ammo", year: "1918", title: "8th Ammunition Train", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "8-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["8-ammo-a"],
            stages: [
                {symbol: "@8-ammo", year: "1918", title: "8th Ammunition Train", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "8-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["8-ammo-e"],
            stages: [
                {symbol: "@8-ammo", year: "1918", title: "8th Ammunition Train", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "8-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["8-ammo-e"],
            stages: [
                {symbol: "@8-ammo", year: "1918", title: "8th Ammunition Train", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "8-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["8-ammo-g"],
            stages: [
                {symbol: "@8-ammo", year: "1918", title: "8th Ammunition Train", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          }
        ],
        links: [
          [source[0], "Assigned units and detachments"],
          [source[1], "8th Ammunition Train · Early 1918"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "8-supply": {
        name: "8th Supply Train",
        origin: "Camp Johnston",
        stages: [
          {symbol: "US.48.sup.unit.8", year: "Early 1918", title: "8th Supply Train", sub: "Camp Johnston", ref: source[1]},
          {symbol: "@8-supply", year: "1918", title: "8th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Organization and movement", "The supply train came to the division from Camp Johnston. It remained at Camp Mills when the first elements sailed."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "8-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["8-supply-a"],
            stages: [
                {symbol: "@8-supply", year: "1918", title: "8th Supply Train", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "8-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["8-supply-a"],
            stages: [
                {symbol: "@8-supply", year: "1918", title: "8th Supply Train", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "8-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["8-supply-a"],
            stages: [
                {symbol: "@8-supply", year: "1918", title: "8th Supply Train", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "8-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["8-supply-a"],
            stages: [
                {symbol: "@8-supply", year: "1918", title: "8th Supply Train", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "8-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["8-supply-a"],
            stages: [
                {symbol: "@8-supply", year: "1918", title: "8th Supply Train", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "8-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["8-supply-a"],
            stages: [
                {symbol: "@8-supply", year: "1918", title: "8th Supply Train", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          }
        ],
        links: [
          [source[0], "Assigned units and detachments"],
          [source[1], "8th Supply Train · Early 1918"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "319-eng-train": {
        name: "319th Engineer Train",
        origin: "319th Engineers and train",
        stages: [
          {symbol: "US.48.eng.reg.319", year: "25 Sept 1918", title: "319th Engineers and train", sub: "Embarked in New York", ref: source[1]},
          {symbol: "@319-eng-train", year: "1918", title: "319th Engineer Train", sub: "Division trains", ref: source[0]},
          {symbol: "US.48.trn.co.319", year: "27 Aug 1919", title: "319th Engineer Train", sub: "Hoboken · New Jersey", ref: source[2]}
        ],
        body: [
          ["Two entries in the Army record", "The detachment table places the engineer train at Camp Mills. The dated narrative records the train sailing with the regiment in September 1918 and returning in August 1919. These cards follow the dated entries."]
        ],
        caption: "",
        rows: [
          {
            id: "319-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["319-eng-train-train"],
            stages: [
                {symbol: "US.48.eng.reg.319", year: "25 Sept 1918", title: "319th Engineers and train", sub: "Embarked in New York", ref: source[1]}
              ],
            ref: source[6]
          }
        ],
        related: ["319-eng"],
        links: [
          [source[0], "Detachment table"],
          [source[1], "319th Engineers and train · 25 Sept 1918"],
          [source[2], "319th Engineer Train · 27 Aug 1919"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "8-san": {
        name: "8th Sanitary Train",
        origin: "Camp Fremont · California",
        stages: [
          {symbol: "US.48.med.unit.8", year: "Early 1918", title: "8th Sanitary Train", sub: "Camp Fremont · California", ref: source[1]},
          {symbol: "@8-san", year: "1918", title: "8th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Organization and movement", "The Army paired ambulance companies and field hospitals numbered 11, 31, 32 and 43 in the train. It remained at Camp Mills."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 43 and Field Hospital 43 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "8-san-amb-11",
            label: "Ambulance Co. 11",
            station: "8th Sanitary Train",
            group: "Ambulance companies",
            info: description["8-san-amb-11"],
            stages: [
                {symbol: "@8-san", year: "1918", title: "8th Sanitary Train", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "8-san-amb-31",
            label: "Ambulance Co. 31",
            station: "8th Sanitary Train",
            group: "Ambulance companies",
            info: description["8-san-amb-11"],
            stages: [
                {symbol: "@8-san", year: "1918", title: "8th Sanitary Train", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "8-san-amb-32",
            label: "Ambulance Co. 32",
            station: "8th Sanitary Train",
            group: "Ambulance companies",
            info: description["8-san-amb-11"],
            stages: [
                {symbol: "@8-san", year: "1918", title: "8th Sanitary Train", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "8-san-amb-43",
            label: "Ambulance Co. 43",
            station: "8th Sanitary Train",
            group: "Ambulance companies",
            info: description["8-san-amb-43"],
            stages: [
                {symbol: "@8-san", year: "1918", title: "8th Sanitary Train", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "8-hosp-fh-11",
            label: "Field Hospital 11",
            station: "8th Sanitary Train",
            group: "Field hospitals",
            info: description["8-hosp-fh-11"],
            stages: [
                {symbol: "@8-san", year: "1918", title: "8th Sanitary Train", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "8-hosp-fh-31",
            label: "Field Hospital 31",
            station: "8th Sanitary Train",
            group: "Field hospitals",
            info: description["8-hosp-fh-11"],
            stages: [
                {symbol: "@8-san", year: "1918", title: "8th Sanitary Train", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "8-hosp-fh-32",
            label: "Field Hospital 32",
            station: "8th Sanitary Train",
            group: "Field hospitals",
            info: description["8-hosp-fh-11"],
            stages: [
                {symbol: "@8-san", year: "1918", title: "8th Sanitary Train", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "8-hosp-fh-43",
            label: "Field Hospital 43",
            station: "8th Sanitary Train",
            group: "Field hospitals",
            info: description["8-hosp-fh-43"],
            stages: [
                {symbol: "@8-san", year: "1918", title: "8th Sanitary Train", sub: "Parent unit · 8th Division", ref: source[0]}
              ],
            ref: source[6]
          }
        ],
        links: [
          [source[0], "Assigned units and detachments"],
          [source[1], "8th Sanitary Train · Early 1918"],
          [source[6], "AEF organization tables · 1918"],
          [source[35], "U.S. Army Medical Department · U.S. Army Medical Department, divisional medical service, chapter IV"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[36]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[36]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[36]}
              ],
            ref: source[36]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[36], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
