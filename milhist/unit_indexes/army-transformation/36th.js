// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=235",
    /* 1 */ "https://www.worldwar1centennial.org/images/official-bulletin/pdf/17-12/1-191-December-22-1917-ww1-official-bulletin.pdf#page=9",
    /* 2 */ "https://www.texasmilitaryforcesmuseum.org/36division/archives/wwi/white/chap2a.htm",
    /* 3 */ "https://texasmilitaryforcesmuseum.org/gallery/ww1/cope.htm",
    /* 4 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=239",
    /* 5 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=241",
    /* 6 */ "https://texasmilitaryforcesmuseum.org/1940/111eng.htm",
    /* 7 */ "https://texasmilitaryforcesmuseum.org/1940/131.htm",
    /* 8 */ "https://texasmilitaryforcesmuseum.org/1940/141.htm",
    /* 9 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=262",
    /* 10 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=237",
    /* 11 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 12 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 13 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=348",
    /* 14 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=456",
    /* 15 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 16 */ "https://www.texasmilitaryforcesmuseum.org/36division/archives/141/141lin.htm",
    /* 17 */ "https://texasmilitaryforcesmuseum.org/36division/archives/142/ch001.htm",
    /* 18 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=349",
    /* 19 */ "https://www.texasmilitaryforcesmuseum.org/36division/archives/143/14301.htm",
    /* 20 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=457",
    /* 21 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/144th%20Infantry%20Regiment.pdf#page=2",
    /* 22 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=455",
    /* 23 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=452",
    /* 24 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 25 */ "https://texasmilitaryforcesmuseum.org/1940/133.htm",
    /* 26 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=457",
    /* 27 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 28 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "141-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "141-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "141-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-141-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "131-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "131-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-131-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-133-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "111-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "131-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-111-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "111-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "111-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "111-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "111-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "111-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "111-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "111-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "111-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "111-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "111-san-amb-141": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "111-san-amb-144": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "111-hosp-fh-141": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "111-hosp-fh-144": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 36,
    name: "36th Division",
    subtitle: "Texas and Oklahoma · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "71st Infantry Brigade", ["141-inf", "142-inf", "132-mg"]],
        ["brigade-2", "72nd Infantry Brigade", ["143-inf", "144-inf", "133-mg"]],
        ["artillery", "61st Field Artillery Brigade", ["131-fa", "132-fa", "133-fa", "111-mortar"]],
        ["troop-title", "Division troops", ["131-mg", "111-eng", "111-sig"]],
        ["trains", "Division trains", ["111-mp", "111-ammo", "111-supply", "111-eng-train", "111-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "71st Brigade", "72nd Brigade", "61st Artillery", "Division troops", "Trains"],
    notes: [
        "Two state Guards formed the 36th at Camp Bowie. The postwar 36th Division went to Texas alone. Some rows identify a recruiting area or a group of transferred men. Those rows describe where the soldiers came from.",
        "The December 1917 War Department table records the medical companies individually. For transport it often identifies only the parent section. Flags identify places of origin and the period. The 1836 card shows a Texas company tradition before U.S. annexation.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
        [source[2], "Lonnie J. White · Formation of the 36th Division"],
        [source[3], "W. D. Cope · Division memorandum of 23 September 1917"],
        [source[4], "Army War College · Champagne and the Aisne"],
        [source[5], "Army War College · Return to the United States"],
        [source[6], "Texas Guard · Home stations of the engineers"],
        [source[7], "Texas Guard · Battery recruiting stations"],
        [source[8], "Texas Guard · Infantry companies before 1917"],
        [source[9], "Army order of battle · Interwar Texas headquarters"],
        [source[10], "Army War College · Formation and movements"],
        [source[11], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Divisions/1918/36ID/patch.png",
    markers: {
      "hq": "../US%20Divisions/1918/36ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/36ID/units/brigade-1.png",
      "141-inf": "../US%20Divisions/1918/36ID/units/141-inf.png",
      "1-141-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20141%20IN%20RGT.png",
      "2-141-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20141%20IN%20RGT.png",
      "3-141-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20141%20IN%20RGT.png",
      "142-inf": "../US%20Divisions/1918/36ID/units/142-inf.png",
      "1-142-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20142%20IN%20RGT.png",
      "2-142-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20142%20IN%20RGT.png",
      "3-142-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20142%20IN%20RGT.png",
      "132-mg": "../US%20Divisions/1918/36ID/units/132-mg.png",
      "brigade-2": "../US%20Divisions/1918/36ID/units/brigade-2.png",
      "143-inf": "../US%20Divisions/1918/36ID/units/143-inf.png",
      "1-143-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20143%20IN%20RGT.png",
      "2-143-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20143%20IN%20RGT.png",
      "3-143-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20143%20IN%20RGT.png",
      "144-inf": "../US%20Divisions/1918/36ID/units/144-inf.png",
      "1-144-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20144%20IN%20RGT.png",
      "2-144-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20144%20IN%20RGT.png",
      "3-144-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20144%20IN%20RGT.png",
      "133-mg": "../US%20Divisions/1918/36ID/units/133-mg.png",
      "artillery": "../US%20Divisions/1918/36ID/units/artillery.png",
      "131-fa": "../US%20Divisions/1918/36ID/units/131-fa.png",
      "1-131-fa": "../US%20Divisions/1918/36ID/units/1-131-fa.png",
      "2-131-fa": "../US%20Divisions/1918/36ID/units/2-131-fa.png",
      "132-fa": "../US%20Divisions/1918/36ID/units/132-fa.png",
      "1-132-fa": "../US%20Divisions/1918/36ID/units/1-132-fa.png",
      "2-132-fa": "../US%20Divisions/1918/36ID/units/2-132-fa.png",
      "133-fa": "../US%20Divisions/1918/36ID/units/133-fa.png",
      "1-133-fa": "../US%20Divisions/1918/36ID/units/1-133-fa.png",
      "2-133-fa": "../US%20Divisions/1918/36ID/units/2-133-fa.png",
      "3-133-fa": "../US%20Divisions/1918/36ID/units/3-133-fa.png",
      "111-mortar": "../US%20Divisions/1918/36ID/units/111-mortar.png",
      "trains": "../US%20Divisions/1918/36ID/units/trains.png",
      "111-mp": "../US%20Divisions/1918/36ID/units/111-mp.png",
      "111-ammo": "../US%20Divisions/1918/36ID/units/111-ammo.png",
      "111-supply": "../US%20Divisions/1918/36ID/units/111-supply.png",
      "111-eng-train": "../US%20Divisions/1918/36ID/units/111-eng-train.png",
      "111-san": "../US%20Divisions/1918/36ID/units/111-san.png",
      "troop-title": "../US%20Divisions/1918/36ID/units/troop-title.png",
      "131-mg": "../US%20Divisions/1918/36ID/units/131-mg.png",
      "111-eng": "../US%20Divisions/1918/36ID/units/111-eng.png",
      "1-111-eng": "../US%20Divisions/1918/36ID/units/1-111-eng.png",
      "2-111-eng": "../US%20Divisions/1918/36ID/units/2-111-eng.png",
      "111-sig": "../US%20Divisions/1918/36ID/units/111-sig.png",
      "hq-troop": "../US%20Divisions/1918/36ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "36th Division",
        origin: "Texas and Oklahoma",
        stages: [
          {symbol: "TX+OK.48.inf.unit", year: "18 July 1917", title: "Texas and Oklahoma", sub: "National Guard", ref: source[10]},
          {symbol: "TX+OK.48.inf.div.36", year: "Aug 1917", title: "36th Division", sub: "Camp Bowie · Fort Worth, Texas", ref: source[10]},
          {symbol: "@hq", year: "1918", title: "36th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "TX.48.hq.div.36", year: "2 May 1923", title: "36th Division", sub: "Houston · Texas", ref: source[9]}
        ],
        body: [
          ["Camp Bowie", "Maj. Gen. Edwin St. J. Greble took command on 23 August 1917. The division announced the plan for combining units on 23 September. The reorganization took effect on 15 October."],
          ["One division from two Guards", "The state Guards supplied eight infantry regiments. The Army combined them into four larger regiments, generally joining two old companies to make a rifle company. Commanders tried to keep men from the same area together."],
          ["After the Armistice", "Headquarters sailed aboard the Patricia in May 1919. It demobilized at Camp Bowie on 18 June. The Army allotted the postwar division to Texas in 1921 and recognized headquarters at Houston two years later."],
          ["1918 order of battle", "Two French tank battalions reinforced the 36th Division’s 71st Infantry Brigade on 8 October 1918. The brigade was then serving with the 2nd Division."]
        ],
        rows: [],
        links: [
          [source[2], "Lonnie J. White · Formation of the 36th Division"],
          [source[3], "W. D. Cope · Division memorandum of 23 September 1917"],
          [source[5], "Army War College · Return to the United States"],
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[9], "36th Division · 2 May 1923"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "Texas Headquarters Troop",
        stages: [
          {symbol: "TX.48.hq.co", year: "1917", title: "Texas Headquarters Troop", sub: "Texas National Guard", ref: source[1]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "36th Division headquarters", ref: source[0]}
        ],
        body: [
          ["From the Texas Guard", "The Texas Headquarters Troop continued under division headquarters. The state’s train headquarters and military police formed a separate organization in the division trains."]
        ],
        caption: "",
        rows: [
          {
            id: "hq-troop-troop",
            label: "HQ Troop",
            station: "Texas National Guard",
            group: "Wartime organization",
            info: description["hq-troop-troop"],
            history: "The September memorandum and December War Department table both name the Texas Headquarters Troop.",
            stages: [
                {symbol: "TX.48.hq.co", year: "1917", title: "Texas Headquarters Troop", sub: "Texas National Guard", ref: source[1]}
              ],
            ref: source[1]
          }
        ],
        links: [
          [source[3], "W. D. Cope · Division memorandum of 23 September 1917"],
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "71st Infantry Brigade",
        origin: "Texas and Oklahoma infantry",
        stages: [
          {symbol: "TX+OK.48.inf.bde.71", year: "29 Aug 1917", title: "71st Infantry Brigade", sub: "Texas and Oklahoma infantry", ref: source[10]},
          {symbol: "@brigade-1", year: "1918", title: "71st Infantry Brigade", sub: "36th Division", ref: source[0]},
          {symbol: "TX.48.inf.bde.71", year: "1922", title: "71st Infantry Brigade", sub: "Fort Worth · Texas", ref: source[13]}
        ],
        body: [
          ["With the 2nd Division", "Brig. Gen. Henry Hutchings commanded the brigade at formation. In France it joined the 2nd Division on 6 October 1918. The brigade attacked toward Machault on 8 October and helped capture Saint-Étienne-à-Arnes."],
          ["1918 organization", "141st Infantry, 142nd Infantry and the 132nd Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[3], "W. D. Cope · Division memorandum of 23 September 1917"],
          [source[4], "Army War College · Champagne and the Aisne"],
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[13], "71st Infantry Brigade · 1922"]
        ]
      },
      "141-inf": {
        name: "141st Infantry",
        origin: "Washington Guards",
        stages: [
          {symbol: "TX.24.inf.co.A.1", year: "1836 · Tradition", title: "Washington Guards", sub: "Early company in the First Texas line", ref: source[8]},
          {symbol: "TX.45.inf.reg.1", year: "1898–99", title: "1st Texas Volunteers", sub: "Companies from both state regiments", ref: source[8]},
          {symbol: "TX.48.inf.reg.1+2", year: "1917", title: "1st and 2nd Texas", sub: "Texas National Guard", ref: source[1]},
          {symbol: "@141-inf", year: "1918", title: "141st Infantry", sub: "71st Infantry Brigade", ref: source[0]},
          {symbol: "TX.48.inf.reg.141", year: "24 June 1922", title: "141st Infantry", sub: "Hillsboro · Texas", ref: source[14]}
        ],
        body: [
          ["Company origins", "The Texas Guard history traces a First Texas company to the Washington Guards of 1836. The Second Texas brought the Austin Greys, Bryan Rifles and Brenham Greys into its own line. Companies of both regiments served in the occupation of Cuba."],
          ["Camp Bowie", "The 1st Texas ceased operating as a regimental headquarters in 1908. It reorganized in 1917 and joined the border veterans of the 2nd Texas to form the 141st. The 1st Texas machine gun company formed the core of the 132nd Machine Gun Battalion."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "141-inf-hq",
            label: "HQ Company",
            station: "141st Infantry",
            group: "Regimental companies",
            info: description["141-inf-hq"],
            stages: [
                {symbol: "@141-inf", year: "1918", title: "141st Infantry", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "141-inf-mg",
            label: "Machine Gun Company",
            station: "141st Infantry",
            group: "Regimental companies",
            info: description["141-inf-mg"],
            stages: [
                {symbol: "@141-inf", year: "1918", title: "141st Infantry", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "141-inf-supply",
            label: "Supply Company",
            station: "141st Infantry",
            group: "Regimental companies",
            info: description["141-inf-supply"],
            stages: [
                {symbol: "@141-inf", year: "1918", title: "141st Infantry", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-141-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@141-inf", year: "1918", title: "141st Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@1-141-inf", year: "1918", title: "1st Battalion", sub: "141st Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-141-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@141-inf", year: "1918", title: "141st Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@1-141-inf", year: "1918", title: "1st Battalion", sub: "141st Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-141-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@141-inf", year: "1918", title: "141st Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@1-141-inf", year: "1918", title: "1st Battalion", sub: "141st Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-141-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@141-inf", year: "1918", title: "141st Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@1-141-inf", year: "1918", title: "1st Battalion", sub: "141st Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-141-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@141-inf", year: "1918", title: "141st Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@2-141-inf", year: "1918", title: "2nd Battalion", sub: "141st Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-141-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@141-inf", year: "1918", title: "141st Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@2-141-inf", year: "1918", title: "2nd Battalion", sub: "141st Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-141-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@141-inf", year: "1918", title: "141st Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@2-141-inf", year: "1918", title: "2nd Battalion", sub: "141st Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-141-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@141-inf", year: "1918", title: "141st Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@2-141-inf", year: "1918", title: "2nd Battalion", sub: "141st Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-141-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@141-inf", year: "1918", title: "141st Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@3-141-inf", year: "1918", title: "3rd Battalion", sub: "141st Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-141-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@141-inf", year: "1918", title: "141st Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@3-141-inf", year: "1918", title: "3rd Battalion", sub: "141st Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-141-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@141-inf", year: "1918", title: "141st Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@3-141-inf", year: "1918", title: "3rd Battalion", sub: "141st Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-141-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@141-inf", year: "1918", title: "141st Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@3-141-inf", year: "1918", title: "3rd Battalion", sub: "141st Infantry", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["142-inf", "132-mg"],
        links: [
          [source[8], "Texas National Guard · Early companies of the 141st"],
          [source[16], "Texas Military Forces Museum · First Texas lineage"],
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"],
          [source[14], "141st Infantry · 24 June 1922"]
        ]
      },
      "142-inf": {
        name: "142nd Infantry",
        origin: "7th Texas Infantry",
        stages: [
          {symbol: "TX.48.inf.reg.7", year: "5 May 1917", title: "7th Texas Infantry", sub: "Texas National Guard", ref: source[17]},
          {symbol: "TX+OK.48.inf.reg.7+1", year: "15 Oct 1917", title: "7th Texas and 1st Oklahoma", sub: "Consolidation at Camp Bowie", ref: source[17]},
          {symbol: "@142-inf", year: "1918", title: "142nd Infantry", sub: "71st Infantry Brigade", ref: source[0]},
          {symbol: "TX.48.inf.reg.142", year: "16 May 1922", title: "142nd Infantry", sub: "Amarillo · Texas", ref: source[14]}
        ],
        body: [
          ["Texas and Oklahoma", "The new 7th Texas and the 1st Oklahoma formed the 142nd. Oklahoma’s machine gun company went to the divisional battalion. After the war the Army allotted the regiment to Texas without the Oklahoma elements."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "142-inf-hq",
            label: "HQ Company",
            station: "142nd Infantry",
            group: "Regimental companies",
            info: description["141-inf-hq"],
            stages: [
                {symbol: "@142-inf", year: "1918", title: "142nd Infantry", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "142-inf-mg",
            label: "Machine Gun Company",
            station: "142nd Infantry",
            group: "Regimental companies",
            info: description["141-inf-mg"],
            stages: [
                {symbol: "@142-inf", year: "1918", title: "142nd Infantry", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "142-inf-supply",
            label: "Supply Company",
            station: "142nd Infantry",
            group: "Regimental companies",
            info: description["141-inf-supply"],
            stages: [
                {symbol: "@142-inf", year: "1918", title: "142nd Infantry", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-142-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@142-inf", year: "1918", title: "142nd Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@1-142-inf", year: "1918", title: "1st Battalion", sub: "142nd Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-142-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@142-inf", year: "1918", title: "142nd Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@1-142-inf", year: "1918", title: "1st Battalion", sub: "142nd Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-142-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@142-inf", year: "1918", title: "142nd Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@1-142-inf", year: "1918", title: "1st Battalion", sub: "142nd Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-142-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@142-inf", year: "1918", title: "142nd Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@1-142-inf", year: "1918", title: "1st Battalion", sub: "142nd Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-142-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@142-inf", year: "1918", title: "142nd Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@2-142-inf", year: "1918", title: "2nd Battalion", sub: "142nd Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-142-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@142-inf", year: "1918", title: "142nd Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@2-142-inf", year: "1918", title: "2nd Battalion", sub: "142nd Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-142-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@142-inf", year: "1918", title: "142nd Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@2-142-inf", year: "1918", title: "2nd Battalion", sub: "142nd Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-142-h",
            label: "Company H",
            station: "Texas Panhandle",
            group: "2nd Battalion",
            info: description["1-141-a"],
            history: "The division history identifies Company H by its Texas Panhandle recruiting area. The place identifies the men’s origin, without implying a single predecessor company.",
            stages: [
                {symbol: "TX.48.inf.unit", year: "1917", title: "Panhandle recruits", sub: "Texas · Recruiting area", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "3-142-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@142-inf", year: "1918", title: "142nd Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@3-142-inf", year: "1918", title: "3rd Battalion", sub: "142nd Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-142-k",
            label: "Company K",
            station: "Wichita Falls area",
            group: "3rd Battalion",
            info: description["1-141-a"],
            history: "Company G of the 7th Texas furnished part of Company K. Its volunteers came from Wichita Falls and nearby communities.",
            stages: [
                {symbol: "TX.48.inf.co.G.7", year: "1917", title: "Company G", sub: "7th Texas · Wichita Falls", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "3-142-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@142-inf", year: "1918", title: "142nd Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@3-142-inf", year: "1918", title: "3rd Battalion", sub: "142nd Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-142-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@142-inf", year: "1918", title: "142nd Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@3-142-inf", year: "1918", title: "3rd Battalion", sub: "142nd Infantry", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["141-inf", "132-mg"],
        links: [
          [source[2], "Lonnie J. White · Formation of the 36th Division"],
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"],
          [source[17], "7th Texas Infantry · 5 May 1917"],
          [source[14], "142nd Infantry · 16 May 1922"]
        ]
      },
      "132-mg": {
        name: "132nd Machine Gun Battalion",
        origin: "Machine Gun Company",
        stages: [
          {symbol: "TX.48.mg.co..1", year: "1917", title: "Machine Gun Company", sub: "1st Texas Infantry", ref: source[1]},
          {symbol: "@132-mg", year: "1918", title: "132nd Machine Gun Battalion", sub: "71st Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["A company expands", "The 1st Texas machine gun company furnished the nucleus of the 71st Brigade’s battalion. The other elements of its parent regiment joined the 2nd Texas in the 141st Infantry."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "132-mg-a",
            label: "Company A",
            station: "132nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["141-inf-mg"],
            stages: [
                {symbol: "@132-mg", year: "1918", title: "132nd Machine Gun Battalion", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "132-mg-b",
            label: "Company B",
            station: "132nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["141-inf-mg"],
            stages: [
                {symbol: "@132-mg", year: "1918", title: "132nd Machine Gun Battalion", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "132-mg-c",
            label: "Company C",
            station: "132nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["141-inf-mg"],
            stages: [
                {symbol: "@132-mg", year: "1918", title: "132nd Machine Gun Battalion", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "132-mg-d",
            label: "Company D",
            station: "132nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["141-inf-mg"],
            stages: [
                {symbol: "@132-mg", year: "1918", title: "132nd Machine Gun Battalion", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["141-inf", "142-inf"],
        links: [
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "72nd Infantry Brigade",
        origin: "Four Texas infantry regiments",
        stages: [
          {symbol: "TX.48.inf.bde.72", year: "1 Sept 1917", title: "72nd Infantry Brigade", sub: "Four Texas infantry regiments", ref: source[10]},
          {symbol: "@brigade-2", year: "1918", title: "72nd Infantry Brigade", sub: "36th Division", ref: source[0]},
          {symbol: "TX.48.inf.bde.72", year: "1922", title: "72nd Infantry Brigade", sub: "Marshall · Texas", ref: source[18]}
        ],
        body: [
          ["John A. Hulen’s brigade", "The brigade drew on the 3rd through 6th Texas Infantry. Brig. Gen. John A. Hulen led it through training and service in France. On 11 October 1918 the 72nd passed through the 71st and advanced into Machault."],
          ["1918 organization", "143rd Infantry, 144th Infantry and the 133rd Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[3], "W. D. Cope · Division memorandum of 23 September 1917"],
          [source[4], "Army War College · Champagne and the Aisne"],
          [source[19], "143rd Infantry · Hulen and the Texas Guard"],
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[18], "72nd Infantry Brigade · 1922"]
        ]
      },
      "143-inf": {
        name: "143rd Infantry",
        origin: "3rd Texas Infantry",
        stages: [
          {symbol: "TX.38.inf.reg.3", year: "1879", title: "3rd Texas Infantry", sub: "Texas Volunteer Guard", ref: source[19]},
          {symbol: "TX.48.inf.reg.3", year: "May 1916", title: "3rd Texas Infantry", sub: "Camp Wilson · San Antonio", ref: source[19]},
          {symbol: "TX.48.inf.reg.3+5", year: "1917", title: "3rd and 5th Texas", sub: "Texas National Guard", ref: source[1]},
          {symbol: "@143-inf", year: "1918", title: "143rd Infantry", sub: "72nd Infantry Brigade", ref: source[0]},
          {symbol: "TX.48.inf.reg.143", year: "21 July 1922", title: "143rd Infantry", sub: "Taylor · Texas", ref: source[20]}
        ],
        body: [
          ["From the Rio Grande to France", "The 3rd Texas patrolled the border between Harlingen and Roma. The regiment returned to state control in March 1917 and later combined with the 5th. The 143rd sailed via Newport News and reached England on 8 August 1918."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "143-inf-hq",
            label: "HQ Company",
            station: "143rd Infantry",
            group: "Regimental companies",
            info: description["141-inf-hq"],
            stages: [
                {symbol: "@143-inf", year: "1918", title: "143rd Infantry", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "143-inf-mg",
            label: "Machine Gun Company",
            station: "143rd Infantry",
            group: "Regimental companies",
            info: description["141-inf-mg"],
            stages: [
                {symbol: "@143-inf", year: "1918", title: "143rd Infantry", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "143-inf-supply",
            label: "Supply Company",
            station: "143rd Infantry",
            group: "Regimental companies",
            info: description["141-inf-supply"],
            stages: [
                {symbol: "@143-inf", year: "1918", title: "143rd Infantry", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-143-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@143-inf", year: "1918", title: "143rd Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@1-143-inf", year: "1918", title: "1st Battalion", sub: "143rd Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-143-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@143-inf", year: "1918", title: "143rd Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@1-143-inf", year: "1918", title: "1st Battalion", sub: "143rd Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-143-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@143-inf", year: "1918", title: "143rd Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@1-143-inf", year: "1918", title: "1st Battalion", sub: "143rd Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-143-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@143-inf", year: "1918", title: "143rd Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@1-143-inf", year: "1918", title: "1st Battalion", sub: "143rd Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-143-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@143-inf", year: "1918", title: "143rd Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@2-143-inf", year: "1918", title: "2nd Battalion", sub: "143rd Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-143-f",
            label: "Company F",
            station: "Huntsville · Texas",
            group: "2nd Battalion",
            info: description["1-141-a"],
            history: "The Third Texas history traces Company F to the Tom Hamilton Guards of Huntsville, who volunteered during the Spanish-American War.",
            stages: [
                {symbol: "TX.45.inf.co", year: "1898", title: "Tom Hamilton Guards", sub: "Huntsville · Texas", ref: source[19]}
              ],
            ref: source[19]
          },
          {
            id: "2-143-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@143-inf", year: "1918", title: "143rd Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@2-143-inf", year: "1918", title: "2nd Battalion", sub: "143rd Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-143-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@143-inf", year: "1918", title: "143rd Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@2-143-inf", year: "1918", title: "2nd Battalion", sub: "143rd Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-143-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@143-inf", year: "1918", title: "143rd Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@3-143-inf", year: "1918", title: "3rd Battalion", sub: "143rd Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-143-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@143-inf", year: "1918", title: "143rd Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@3-143-inf", year: "1918", title: "3rd Battalion", sub: "143rd Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-143-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@143-inf", year: "1918", title: "143rd Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@3-143-inf", year: "1918", title: "3rd Battalion", sub: "143rd Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-143-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@143-inf", year: "1918", title: "143rd Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@3-143-inf", year: "1918", title: "3rd Battalion", sub: "143rd Infantry", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["144-inf", "133-mg"],
        links: [
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"],
          [source[19], "3rd Texas Infantry · 1879"],
          [source[20], "143rd Infantry · 21 July 1922"]
        ]
      },
      "144-inf": {
        name: "144th Infantry",
        origin: "4th Texas Infantry",
        stages: [
          {symbol: "TX.38.inf.reg.4", year: "1879–80", title: "4th Texas Infantry", sub: "Northeastern Texas · Volunteer Guard", ref: source[21]},
          {symbol: "TX.45.inf.reg.2", year: "May 1898", title: "2nd Texas Volunteers", sub: "Federal muster · Austin", ref: source[21]},
          {symbol: "TX.48.inf.reg.4+6", year: "15 Oct 1917", title: "4th and 6th Texas", sub: "Consolidation at Camp Bowie", ref: source[21]},
          {symbol: "@144-inf", year: "1918", title: "144th Infantry", sub: "72nd Infantry Brigade", ref: source[0]},
          {symbol: "TX.48.inf.reg.144", year: "19 May 1922", title: "144th Infantry", sub: "Fort Worth · Texas", ref: source[20]}
        ],
        body: [
          ["Fourth Texas", "The regiment resumed the 4th designation in October 1899. It served on the Mexican border in 1916 and joined the new 6th Texas at Camp Bowie. The 4th Texas machine gun company went to the 131st Machine Gun Battalion."],
          ["El Paso branch", "The Army follows the El Paso Border Rifles through Company G of the wartime 144th. This company later furnished the 2nd Battalion of the 141st in 1922."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "144-inf-hq",
            label: "HQ Company",
            station: "144th Infantry",
            group: "Regimental companies",
            info: description["141-inf-hq"],
            stages: [
                {symbol: "@144-inf", year: "1918", title: "144th Infantry", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "144-inf-mg",
            label: "Machine Gun Company",
            station: "144th Infantry",
            group: "Regimental companies",
            info: description["141-inf-mg"],
            stages: [
                {symbol: "@144-inf", year: "1918", title: "144th Infantry", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "144-inf-supply",
            label: "Supply Company",
            station: "144th Infantry",
            group: "Regimental companies",
            info: description["141-inf-supply"],
            stages: [
                {symbol: "@144-inf", year: "1918", title: "144th Infantry", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-144-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@144-inf", year: "1918", title: "144th Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@1-144-inf", year: "1918", title: "1st Battalion", sub: "144th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-144-b",
            label: "Company B",
            station: "Dallas · Texas",
            group: "1st Battalion",
            info: description["1-141-a"],
            history: "The division history uses Company B to illustrate how commanders kept recruits from one area together during the consolidation.",
            stages: [
                {symbol: "TX.48.inf.unit", year: "1917", title: "Dallas recruits", sub: "Texas · Recruiting area", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "1-144-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@144-inf", year: "1918", title: "144th Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@1-144-inf", year: "1918", title: "1st Battalion", sub: "144th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-144-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@144-inf", year: "1918", title: "144th Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@1-144-inf", year: "1918", title: "1st Battalion", sub: "144th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-144-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@144-inf", year: "1918", title: "144th Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@2-144-inf", year: "1918", title: "2nd Battalion", sub: "144th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-144-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@144-inf", year: "1918", title: "144th Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@2-144-inf", year: "1918", title: "2nd Battalion", sub: "144th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-144-g",
            label: "Company G",
            station: "El Paso · Texas",
            group: "2nd Battalion",
            info: description["1-141-a"],
            history: "The Border Rifles expanded into two companies in 1905. The Company K branch served on the border in 1916 and became Company G of the 144th on 15 October 1917.",
            stages: [
                {symbol: "TX.45.inf.co.B.4", year: "20 Sept 1899", title: "Border Rifles", sub: "Company B · 4th Texas, El Paso", ref: source[22]},
                {symbol: "TX.45.inf.co.K.4", year: "18 July 1905", title: "Company K", sub: "4th Texas Infantry", ref: source[22]}
              ],
            ref: source[22]
          },
          {
            id: "2-144-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@144-inf", year: "1918", title: "144th Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@2-144-inf", year: "1918", title: "2nd Battalion", sub: "144th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-144-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@144-inf", year: "1918", title: "144th Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@3-144-inf", year: "1918", title: "3rd Battalion", sub: "144th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-144-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@144-inf", year: "1918", title: "144th Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@3-144-inf", year: "1918", title: "3rd Battalion", sub: "144th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-144-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@144-inf", year: "1918", title: "144th Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@3-144-inf", year: "1918", title: "3rd Battalion", sub: "144th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-144-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-141-a"],
            stages: [
                {symbol: "@144-inf", year: "1918", title: "144th Infantry", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@3-144-inf", year: "1918", title: "3rd Battalion", sub: "144th Infantry", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["143-inf", "133-mg"],
        links: [
          [source[22], "Army lineage series · Border Rifles"],
          [source[2], "Lonnie J. White · Formation of the 36th Division"],
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"],
          [source[21], "4th Texas Infantry · 1879–80"],
          [source[20], "144th Infantry · 19 May 1922"]
        ]
      },
      "133-mg": {
        name: "133rd Machine Gun Battalion",
        origin: "Machine Gun Troop",
        stages: [
          {symbol: "TX.48.mg.co..1", year: "1917", title: "Machine Gun Troop", sub: "1st Texas Cavalry", ref: source[1]},
          {symbol: "@133-mg", year: "1918", title: "133rd Machine Gun Battalion", sub: "72nd Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["From cavalry to brigade machine guns", "The cavalry’s machine gun troop formed the core of the 72nd Brigade battalion. Other troops from its regiment formed artillery units, including the 132nd Field Artillery."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "133-mg-a",
            label: "Company A",
            station: "133rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["141-inf-mg"],
            stages: [
                {symbol: "@133-mg", year: "1918", title: "133rd Machine Gun Battalion", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "133-mg-b",
            label: "Company B",
            station: "133rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["141-inf-mg"],
            stages: [
                {symbol: "@133-mg", year: "1918", title: "133rd Machine Gun Battalion", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "133-mg-c",
            label: "Company C",
            station: "133rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["141-inf-mg"],
            stages: [
                {symbol: "@133-mg", year: "1918", title: "133rd Machine Gun Battalion", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "133-mg-d",
            label: "Company D",
            station: "133rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["141-inf-mg"],
            stages: [
                {symbol: "@133-mg", year: "1918", title: "133rd Machine Gun Battalion", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["143-inf", "144-inf"],
        links: [
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "61st Field Artillery Brigade",
        origin: "Troop E",
        stages: [
          {symbol: "TX.48.cav.co.E.1", year: "1917", title: "Troop E", sub: "1st Texas Cavalry", ref: source[1]},
          {symbol: "@artillery", year: "1918", title: "61st Field Artillery Brigade", sub: "36th Division", ref: source[0]}
        ],
        body: [
          ["A cavalry troop at headquarters", "The War Department assigned Troop E to brigade headquarters. Men beyond its requirements joined Troop K in the trench mortar battery. The brigade trained at Coëtquidan while the infantry fought in Champagne. It sailed home in February 1919."],
          ["1918 organization", "131st Field Artillery, 132nd Field Artillery, 133rd Field Artillery and the 111th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[5], "Army War College · Return to the United States"],
          [source[7], "Texas Guard · Artillery training"],
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"]
        ]
      },
      "131-fa": {
        name: "131st Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "TX.48.art.co.B", year: "1916", title: "Battery B", sub: "San Antonio · Texas Field Artillery", ref: source[7]},
          {symbol: "TX.48.art.reg.2", year: "5 May 1917", title: "2nd Texas Field Artillery", sub: "Texas National Guard", ref: source[23]},
          {symbol: "TX.48.art.reg.131", year: "15 Oct 1917", title: "131st Field Artillery", sub: "Camp Bowie · Fort Worth, Texas", ref: source[23]},
          {symbol: "@131-fa", year: "1918", title: "131st Field Artillery", sub: "75 mm guns · 61st Field Artillery Brigade", ref: source[0]},
          {symbol: "TX.48.art.reg.131", year: "10 Nov 1922", title: "131st Field Artillery", sub: "Amarillo · Texas", ref: source[23]}
        ],
        body: [
          ["Claude Birkhead’s regiment", "Texas used San Antonio’s Battery B as the core of a second artillery regiment. Claude V. Birkhead took command on 4 August 1917. The regiment reached Brest in August 1918 and trained on French guns until the Armistice."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "131-fa-hq",
            label: "HQ Company",
            station: "San Antonio · Texas",
            group: "Regimental companies",
            info: description["131-fa-hq"],
            history: "The regimental history identifies San Antonio as the station where Birkhead organized Headquarters Company for the 2nd Texas Field Artillery.",
            stages: [
                {symbol: "TX.48.hq.co..2", year: "1917", title: "Headquarters Company", sub: "2nd Texas · San Antonio", ref: source[7]}
              ],
            ref: source[7]
          },
          {
            id: "131-fa-supply",
            label: "Supply Company",
            station: "Waco · Texas",
            group: "Regimental companies",
            info: description["131-fa-supply"],
            history: "The regimental history identifies Waco as the station where Birkhead organized Supply Company for the 2nd Texas Field Artillery.",
            stages: [
                {symbol: "TX.48.sup.co..2", year: "1917", title: "Supply Company", sub: "2nd Texas · Waco", ref: source[7]}
              ],
            ref: source[7]
          },
          {
            id: "1-131-fa-a",
            label: "Battery A",
            station: "San Antonio · Texas",
            group: "1st Battalion",
            info: description["1-131-fa-a"],
            history: "The regimental history identifies San Antonio as the station where Birkhead organized Battery A for the 2nd Texas Field Artillery.",
            stages: [
                {symbol: "TX.48.art.co.A.2", year: "1917", title: "Battery A", sub: "2nd Texas · San Antonio", ref: source[7]}
              ],
            ref: source[7]
          },
          {
            id: "1-131-fa-b",
            label: "Battery B",
            station: "San Antonio · Texas",
            group: "1st Battalion",
            info: description["1-131-fa-a"],
            history: "The regimental history identifies San Antonio as the station where Birkhead organized Battery B for the 2nd Texas Field Artillery.",
            stages: [
                {symbol: "TX.48.art.co.B.2", year: "1917", title: "Battery B", sub: "2nd Texas · San Antonio", ref: source[7]}
              ],
            ref: source[7]
          },
          {
            id: "1-131-fa-c",
            label: "Battery C",
            station: "San Antonio · Texas",
            group: "1st Battalion",
            info: description["1-131-fa-a"],
            history: "The regimental history identifies San Antonio as the station where Birkhead organized Battery C for the 2nd Texas Field Artillery.",
            stages: [
                {symbol: "TX.48.art.co.C.2", year: "1917", title: "Battery C", sub: "2nd Texas · San Antonio", ref: source[7]}
              ],
            ref: source[7]
          },
          {
            id: "2-131-fa-d",
            label: "Battery D",
            station: "Floresville · Texas",
            group: "2nd Battalion",
            info: description["1-131-fa-a"],
            history: "The regimental history identifies Floresville as the station where Birkhead organized Battery D for the 2nd Texas Field Artillery.",
            stages: [
                {symbol: "TX.48.art.co.D.2", year: "1917", title: "Battery D", sub: "2nd Texas · Floresville", ref: source[7]}
              ],
            ref: source[7]
          },
          {
            id: "2-131-fa-e",
            label: "Battery E",
            station: "Waco · Texas",
            group: "2nd Battalion",
            info: description["1-131-fa-a"],
            history: "The regimental history identifies Waco as the station where Birkhead organized Battery E for the 2nd Texas Field Artillery.",
            stages: [
                {symbol: "TX.48.art.co.E.2", year: "1917", title: "Battery E", sub: "2nd Texas · Waco", ref: source[7]}
              ],
            ref: source[7]
          },
          {
            id: "2-131-fa-f",
            label: "Battery F",
            station: "Houston · Texas",
            group: "2nd Battalion",
            info: description["1-131-fa-a"],
            history: "The regimental history identifies Houston as the station where Birkhead organized Battery F for the 2nd Texas Field Artillery.",
            stages: [
                {symbol: "TX.48.art.co.F.2", year: "1917", title: "Battery F", sub: "2nd Texas · Houston", ref: source[7]}
              ],
            ref: source[7]
          }
        ],
        related: ["132-fa", "133-fa", "111-mortar"],
        links: [
          [source[7], "Texas National Guard · Recruiting stations for the 131st"],
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[24], "AEF organization tables · 1918"],
          [source[23], "2nd Texas Field Artillery · 5 May 1917"]
        ]
      },
      "132-fa": {
        name: "132nd Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "TX.48.cav.reg.1", year: "1917", title: "1st Texas Cavalry", sub: "Less Troops E and K and the machine gun troop", ref: source[1]},
          {symbol: "@132-fa", year: "1918", title: "132nd Field Artillery", sub: "75 mm guns · 61st Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Mounted troops become gunners", "Most of the cavalry regiment converted to light field artillery. Troop E went to brigade headquarters and Troop K to the mortars. The machine gun troop joined the infantry brigade. The division history identifies Fort Worth as the recruiting center of Battery C."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "132-fa-hq",
            label: "HQ Company",
            station: "132nd Field Artillery",
            group: "Regimental companies",
            info: description["131-fa-hq"],
            stages: [
                {symbol: "@132-fa", year: "1918", title: "132nd Field Artillery", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "132-fa-supply",
            label: "Supply Company",
            station: "132nd Field Artillery",
            group: "Regimental companies",
            info: description["131-fa-supply"],
            stages: [
                {symbol: "@132-fa", year: "1918", title: "132nd Field Artillery", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "1-132-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-131-fa-a"],
            stages: [
                {symbol: "@132-fa", year: "1918", title: "132nd Field Artillery", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@1-132-fa", year: "1918", title: "1st Battalion", sub: "132nd Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "1-132-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-131-fa-a"],
            stages: [
                {symbol: "@132-fa", year: "1918", title: "132nd Field Artillery", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@1-132-fa", year: "1918", title: "1st Battalion", sub: "132nd Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "1-132-fa-c",
            label: "Battery C",
            station: "Fort Worth · Texas",
            group: "1st Battalion",
            info: description["1-131-fa-a"],
            history: "The division history records Battery C’s Fort Worth connection without assigning a letter to the earlier cavalry troop.",
            stages: [
                {symbol: "TX.48.art.unit", year: "1917", title: "Fort Worth recruits", sub: "Recruiting area · Texas", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "2-132-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-131-fa-a"],
            stages: [
                {symbol: "@132-fa", year: "1918", title: "132nd Field Artillery", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@2-132-fa", year: "1918", title: "2nd Battalion", sub: "132nd Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "2-132-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-131-fa-a"],
            stages: [
                {symbol: "@132-fa", year: "1918", title: "132nd Field Artillery", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@2-132-fa", year: "1918", title: "2nd Battalion", sub: "132nd Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "2-132-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-131-fa-a"],
            stages: [
                {symbol: "@132-fa", year: "1918", title: "132nd Field Artillery", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@2-132-fa", year: "1918", title: "2nd Battalion", sub: "132nd Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          }
        ],
        related: ["131-fa", "133-fa", "111-mortar"],
        links: [
          [source[2], "Lonnie J. White · Formation of the 36th Division"],
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[24], "AEF organization tables · 1918"]
        ]
      },
      "133-fa": {
        name: "133rd Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "TX.38.inf.co", year: "1880", title: "Queen City Guards", sub: "Dallas · Texas", ref: source[25]},
          {symbol: "TX.48.art.co.A", year: "1917", title: "Battery A", sub: "Dallas Artillery Company", ref: source[25]},
          {symbol: "TX.48.art.reg.1", year: "4 June 1917", title: "1st Texas Field Artillery", sub: "Dallas · Texas", ref: source[26]},
          {symbol: "@133-fa", year: "1918", title: "133rd Field Artillery", sub: "155 mm howitzers · 61st Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["The Dallas battery", "F. A. Logan led Battery A from 1890 until he took command of the regiment in 1917. The Army redesignated the 1st Texas as the 133rd Field Artillery on 15 October. The Guard history records overseas service without combat, followed by demobilization on 2 April 1919."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "133-fa-hq",
            label: "HQ Company",
            station: "133rd Field Artillery",
            group: "Regimental companies",
            info: description["131-fa-hq"],
            stages: [
                {symbol: "@133-fa", year: "1918", title: "133rd Field Artillery", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "133-fa-supply",
            label: "Supply Company",
            station: "133rd Field Artillery",
            group: "Regimental companies",
            info: description["131-fa-supply"],
            stages: [
                {symbol: "@133-fa", year: "1918", title: "133rd Field Artillery", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "1-133-fa-a",
            label: "Battery A",
            station: "Dallas · Texas",
            group: "1st Battalion",
            info: description["1-133-fa-a"],
            history: "The Queen City Guards became the Dallas Artillery Company. The 1940 Texas review traces the regiment’s earliest history through this battery.",
            stages: [
                {symbol: "TX.38.inf.co", year: "1880", title: "Queen City Guards", sub: "Dallas · Texas", ref: source[25]},
                {symbol: "TX.48.art.co.A", year: "1917", title: "Battery A", sub: "Dallas Artillery Company", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "1-133-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-133-fa-a"],
            stages: [
                {symbol: "@133-fa", year: "1918", title: "133rd Field Artillery", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@1-133-fa", year: "1918", title: "1st Battalion", sub: "133rd Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "2-133-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-133-fa-a"],
            stages: [
                {symbol: "@133-fa", year: "1918", title: "133rd Field Artillery", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@2-133-fa", year: "1918", title: "2nd Battalion", sub: "133rd Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "2-133-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-133-fa-a"],
            stages: [
                {symbol: "@133-fa", year: "1918", title: "133rd Field Artillery", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@2-133-fa", year: "1918", title: "2nd Battalion", sub: "133rd Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "3-133-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-133-fa-a"],
            stages: [
                {symbol: "@133-fa", year: "1918", title: "133rd Field Artillery", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@3-133-fa", year: "1918", title: "3rd Battalion", sub: "133rd Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "3-133-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-133-fa-a"],
            stages: [
                {symbol: "@133-fa", year: "1918", title: "133rd Field Artillery", sub: "Parent unit · 36th Division", ref: source[0]},
                {symbol: "@3-133-fa", year: "1918", title: "3rd Battalion", sub: "133rd Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          }
        ],
        related: ["131-fa", "132-fa", "111-mortar"],
        links: [
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[24], "AEF organization tables · 1918"],
          [source[25], "Queen City Guards · 1880"],
          [source[26], "1st Texas Field Artillery · 4 June 1917"]
        ]
      },
      "111-mortar": {
        name: "111th Trench Mortar Battery",
        origin: "Troop K",
        stages: [
          {symbol: "TX.48.cav.co.K.1", year: "1917", title: "Troop K", sub: "1st Texas Cavalry", ref: source[1]},
          {symbol: "@111-mortar", year: "1918", title: "111th Trench Mortar Battery", sub: "61st Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["A dismounted troop", "Troop K and additional men from Troop E furnished the mortar battery. It sailed on 3 August 1918 and reached Liverpool on 11 August, separately from the rest of the brigade."]
        ],
        caption: "",
        rows: [
          {
            id: "111-mortar-battery",
            label: "Mortar Battery",
            station: "1st Texas Cavalry",
            group: "Wartime organization",
            info: description["111-mortar-battery"],
            history: "Troop K supplied the organization. Troop E contributed men after filling brigade headquarters.",
            stages: [
                {symbol: "TX.48.cav.co.K.1", year: "1917", title: "Troop K", sub: "1st Texas Cavalry", ref: source[1]}
              ],
            ref: source[1]
          }
        ],
        related: ["131-fa", "132-fa", "133-fa"],
        links: [
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[24], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "36th Division",
        stages: [
          {symbol: "TX+OK.48.inf.div.36", year: "Aug 1917", title: "36th Division", sub: "Camp Bowie · Fort Worth, Texas", ref: source[10]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "36th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Different assignments", "The engineers supported First Army at Saint-Mihiel and in the Meuse-Argonne. The field signal battalion went with the 71st Brigade when it joined the 2nd Division in October. The 131st supplied the division’s own machine gun organization."]
        ],
        rows: [],
        links: [
          [source[4], "Army War College · Champagne and the Aisne"],
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"]
        ]
      },
      "131-mg": {
        name: "131st Machine Gun Battalion",
        origin: "Three machine gun companies",
        stages: [
          {symbol: "TX+OK.48.mg.unit", year: "1917", title: "Three machine gun companies", sub: "3rd and 4th Texas and 1st Oklahoma Infantry", ref: source[1]},
          {symbol: "@131-mg", year: "1918", title: "131st Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Division machine guns", "The 3rd Texas, 4th Texas and 1st Oklahoma detached their machine gun companies before consolidation. The War Department identified them as contributors to the divisional battalion without specifying a one-to-one transfer of letters."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "131-mg-a",
            label: "Company A",
            station: "131st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["131-mg-a"],
            stages: [
                {symbol: "@131-mg", year: "1918", title: "131st Machine Gun Battalion", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "131-mg-b",
            label: "Company B",
            station: "131st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["131-mg-a"],
            stages: [
                {symbol: "@131-mg", year: "1918", title: "131st Machine Gun Battalion", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["111-eng", "111-sig"],
        links: [
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"]
        ]
      },
      "111-eng": {
        name: "111th Engineers",
        origin: "Texas Engineers",
        stages: [
          {symbol: "TX.48.eng.unit", year: "1916", title: "Texas Engineers", sub: "Port Arthur and Dallas companies", ref: source[6]},
          {symbol: "TX+OK.48.eng.bn.1", year: "1917", title: "Two engineer battalions", sub: "Texas and Oklahoma National Guard", ref: source[1]},
          {symbol: "@111-eng", year: "1918", title: "111th Engineers", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Three companies per state", "Colonel William J. Barden commanded the regiment. The first battalion grouped Texas companies and the second grouped Oklahoma companies. In France the engineers repaired roads and bridged trenches for the artillery. They reverted to the division on 16 November."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-111-eng-a",
            label: "Company A",
            station: "Port Arthur · Texas",
            group: "1st Battalion",
            info: description["1-111-eng-a"],
            history: "Capt. James G. L. Howard helped organize the company at Port Arthur. It went to San Antonio for border duty in June 1916.",
            stages: [
                {symbol: "TX.48.eng.co.A", year: "1916", title: "Company A", sub: "Port Arthur · Texas Engineers", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "1-111-eng-b",
            label: "Company B",
            station: "Dallas · Texas",
            group: "1st Battalion",
            info: description["1-111-eng-a"],
            history: "Dallas organizers converted Battery C to an engineer company in 1916. In June 1917 it went to San Antonio to supervise construction at Camp Travis.",
            stages: [
                {symbol: "TX.48.art.co.C.1", year: "Spring 1916", title: "Battery C", sub: "1st Texas Field Artillery · Dallas", ref: source[6]},
                {symbol: "TX.48.eng.co.B", year: "1916", title: "Company B", sub: "Dallas · Texas Engineers", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "1-111-eng-c",
            label: "Company C",
            station: "Sweetwater · Texas",
            group: "1st Battalion",
            info: description["1-111-eng-a"],
            history: "The regimental history lists Sweetwater as the home station of Company C in the Texas battalion.",
            stages: [
                {symbol: "TX.48.eng.co.C.111", year: "1917", title: "Company C", sub: "Sweetwater · 111th Engineers", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "2-111-eng-d",
            label: "Company D",
            station: "Tulsa · Oklahoma",
            group: "2nd Battalion",
            info: description["1-111-eng-a"],
            history: "The regimental history lists Tulsa as the home station of Company D in the Oklahoma battalion.",
            stages: [
                {symbol: "OK.48.eng.co.D.111", year: "1917", title: "Company D", sub: "Tulsa · 111th Engineers", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "2-111-eng-e",
            label: "Company E",
            station: "Ardmore · Oklahoma",
            group: "2nd Battalion",
            info: description["1-111-eng-a"],
            history: "The regimental history lists Ardmore as the home station of Company E in the Oklahoma battalion.",
            stages: [
                {symbol: "OK.48.eng.co.E.111", year: "1917", title: "Company E", sub: "Ardmore · 111th Engineers", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "2-111-eng-f",
            label: "Company F",
            station: "Oklahoma City · Oklahoma",
            group: "2nd Battalion",
            info: description["1-111-eng-a"],
            history: "The regimental history lists Oklahoma City as the home station of Company F in the Oklahoma battalion.",
            stages: [
                {symbol: "OK.48.eng.co.F.111", year: "1917", title: "Company F", sub: "Oklahoma City · 111th Engineers", ref: source[6]}
              ],
            ref: source[6]
          }
        ],
        related: ["111-eng-train"],
        links: [
          [source[6], "Texas National Guard · 111th Engineer company stations"],
          [source[4], "Army War College · Champagne and the Aisne"],
          [source[5], "Army War College · Return to the United States"],
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "111-sig": {
        name: "111th Field Signal Battalion",
        origin: "1st Texas Field Signal Battalion",
        stages: [
          {symbol: "TX.48.sig.bn.1", year: "1917", title: "1st Texas Field Signal Battalion", sub: "Texas National Guard", ref: source[1]},
          {symbol: "@111-sig", year: "1918", title: "111th Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Signal troops in Champagne", "Major G. A. Robinson commanded the battalion at formation. On 6 October 1918 it joined the 71st Infantry Brigade under the 2nd Division north of Sommepy."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "111-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["111-sig-a"],
            stages: [
                {symbol: "@111-sig", year: "1918", title: "111th Field Signal Battalion", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "111-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["111-sig-b"],
            stages: [
                {symbol: "@111-sig", year: "1918", title: "111th Field Signal Battalion", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "111-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["111-sig-c"],
            stages: [
                {symbol: "@111-sig", year: "1918", title: "111th Field Signal Battalion", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["131-mg", "111-eng"],
        links: [
          [source[3], "W. D. Cope · Division memorandum of 23 September 1917"],
          [source[4], "Army War College · Champagne and the Aisne"],
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "36th Division",
        stages: [
          {symbol: "TX+OK.48.inf.div.36", year: "Aug 1917", title: "36th Division", sub: "Camp Bowie · Fort Worth, Texas", ref: source[10]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "36th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Specialists from across the division", "Oklahoma cavalrymen furnished horse transport. Officers selected men familiar with trucks for the motor units. The engineers transferred men to their own train. Both states supplied medical units."]
        ],
        rows: [],
        links: [
          [source[3], "W. D. Cope · Division memorandum of 23 September 1917"],
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"]
        ]
      },
      "111-mp": {
        name: "111th Train Headquarters and Military Police",
        origin: "Texas Train Headquarters",
        stages: [
          {symbol: "TX.48.mp.unit", year: "1917", title: "Texas Train Headquarters", sub: "Train headquarters and military police", ref: source[1]},
          {symbol: "@111-mp", year: "1918", title: "111th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["A state organization continues", "The existing Texas headquarters and military police formed the 111th under Major John H. Zachary. The reorganization memorandum separately lists his attachment to the supply train."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "111-mp-1",
            label: "1st MP Company",
            station: "111th Train Headquarters and Military Police",
            group: "Military police",
            info: description["111-mp-1"],
            stages: [
                {symbol: "@111-mp", year: "1918", title: "111th Train Headquarters and Military Police", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "111-mp-2",
            label: "2nd MP Company",
            station: "111th Train Headquarters and Military Police",
            group: "Military police",
            info: description["111-mp-1"],
            stages: [
                {symbol: "@111-mp", year: "1918", title: "111th Train Headquarters and Military Police", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        links: [
          [source[3], "W. D. Cope · Division memorandum of 23 September 1917"],
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "111-ammo": {
        name: "111th Ammunition Train",
        origin: "1st Separate Squadron",
        stages: [
          {symbol: "OK.48.cav.bn.1", year: "1917", title: "1st Separate Squadron", sub: "Oklahoma Cavalry", ref: source[1]},
          {symbol: "@111-ammo", year: "1918", title: "111th Ammunition Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Two sources of transport", "Major Donald R. Bonfoey commanded the train. Oklahoma’s 1st Separate Squadron provided the core of the horse section. The motor section drew on men throughout the division. The train moved with the brigade to Saint-Nazaire in February 1919."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "111-ammo-a",
            label: "Company A",
            station: "Motor transport",
            group: "Ammunition companies",
            info: description["111-ammo-a"],
            history: "The Army selected personnel for motor transport from the whole division. The War Department identifies the section’s staffing method without naming a former company.",
            stages: [
                {symbol: "US.48.trk.unit", year: "1917", title: "Motor transport specialists", sub: "Personnel from across the division", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "111-ammo-b",
            label: "Company B",
            station: "Motor transport",
            group: "Ammunition companies",
            info: description["111-ammo-a"],
            history: "The Army selected personnel for motor transport from the whole division. The War Department identifies the section’s staffing method without naming a former company.",
            stages: [
                {symbol: "US.48.trk.unit", year: "1917", title: "Motor transport specialists", sub: "Personnel from across the division", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "111-ammo-c",
            label: "Company C",
            station: "Motor transport",
            group: "Ammunition companies",
            info: description["111-ammo-a"],
            history: "The Army selected personnel for motor transport from the whole division. The War Department identifies the section’s staffing method without naming a former company.",
            stages: [
                {symbol: "US.48.trk.unit", year: "1917", title: "Motor transport specialists", sub: "Personnel from across the division", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "111-ammo-d",
            label: "Company D",
            station: "Motor transport",
            group: "Ammunition companies",
            info: description["111-ammo-a"],
            history: "The Army selected personnel for motor transport from the whole division. The War Department identifies the section’s staffing method without naming a former company.",
            stages: [
                {symbol: "US.48.trk.unit", year: "1917", title: "Motor transport specialists", sub: "Personnel from across the division", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "111-ammo-e",
            label: "Company E",
            station: "Horse-drawn",
            group: "Ammunition companies",
            info: description["111-ammo-e"],
            history: "The Oklahoma cavalry squadron provided the core of the horse section. The order gives no separate troop letter for this company.",
            stages: [
                {symbol: "OK.48.cav.bn.1", year: "1917", title: "1st Separate Squadron", sub: "Oklahoma Cavalry", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "111-ammo-f",
            label: "Company F",
            station: "Horse-drawn",
            group: "Ammunition companies",
            info: description["111-ammo-e"],
            history: "The Oklahoma cavalry squadron provided the core of the horse section. The order gives no separate troop letter for this company.",
            stages: [
                {symbol: "OK.48.cav.bn.1", year: "1917", title: "1st Separate Squadron", sub: "Oklahoma Cavalry", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "111-ammo-g",
            label: "Company G",
            station: "Horse-drawn",
            group: "Ammunition companies",
            info: description["111-ammo-g"],
            history: "The Oklahoma cavalry squadron provided the core of the horse section. The order gives no separate troop letter for this company.",
            stages: [
                {symbol: "OK.48.cav.bn.1", year: "1917", title: "1st Separate Squadron", sub: "Oklahoma Cavalry", ref: source[1]}
              ],
            ref: source[1]
          }
        ],
        links: [
          [source[3], "W. D. Cope · Division memorandum of 23 September 1917"],
          [source[5], "Army War College · Return to the United States"],
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "111-supply": {
        name: "111th Supply Train",
        origin: "Motor transport specialists",
        stages: [
          {symbol: "US.48.trk.unit", year: "1917", title: "Motor transport specialists", sub: "Personnel from across the division", ref: source[1]},
          {symbol: "@111-supply", year: "1918", title: "111th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Truck crews from across the division", "The organization order directed the selection of men with motor transport experience throughout the division. The 1st Texas Supply Train itself went to the 42nd Division. The War Department gives no earlier state company letters for the six truck companies here."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "111-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["111-supply-a"],
            stages: [
                {symbol: "@111-supply", year: "1918", title: "111th Supply Train", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "111-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["111-supply-a"],
            stages: [
                {symbol: "@111-supply", year: "1918", title: "111th Supply Train", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "111-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["111-supply-a"],
            stages: [
                {symbol: "@111-supply", year: "1918", title: "111th Supply Train", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "111-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["111-supply-a"],
            stages: [
                {symbol: "@111-supply", year: "1918", title: "111th Supply Train", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "111-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["111-supply-a"],
            stages: [
                {symbol: "@111-supply", year: "1918", title: "111th Supply Train", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "111-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["111-supply-a"],
            stages: [
                {symbol: "@111-supply", year: "1918", title: "111th Supply Train", sub: "Parent unit · 36th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        links: [
          [source[3], "W. D. Cope · Division memorandum of 23 September 1917"],
          [source[2], "Lonnie J. White · Formation of the 36th Division"],
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "111-eng-train": {
        name: "111th Engineer Train",
        origin: "111th Engineers",
        stages: [
          {symbol: "TX+OK.48.eng.reg.111", year: "1917", title: "111th Engineers", sub: "Officers and men from lettered companies", ref: source[6]},
          {symbol: "@111-eng-train", year: "1918", title: "111th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Transport for the engineers", "First Lt. Richard A. Sherwood took charge of the men selected from the 111th Engineers. The train accompanied the regiment under First Army and returned to division control on 16 November 1918."]
        ],
        caption: "",
        rows: [
          {
            id: "111-eng-train-train",
            label: "Engineer Train",
            station: "Texas and Oklahoma",
            group: "Wartime organization",
            info: description["111-eng-train-train"],
            history: "The Army drew the engineer train’s officers and men from the regiment’s lettered companies.",
            stages: [
                {symbol: "TX+OK.48.eng.reg.111", year: "1917", title: "111th Engineers", sub: "Officers and men from lettered companies", ref: source[6]}
              ],
            ref: source[6]
          }
        ],
        related: ["111-eng"],
        links: [
          [source[4], "Army War College · Champagne and the Aisne"],
          [source[5], "Army War College · Return to the United States"],
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"],
          [source[6], "111th Engineers · 1917"]
        ]
      },
      "111-san": {
        name: "111th Sanitary Train",
        origin: "State medical detachments",
        stages: [
          {symbol: "TX+OK.48.med.unit", year: "1917", title: "State medical detachments", sub: "Texas and Oklahoma National Guard", ref: source[1]},
          {symbol: "@111-san", year: "1918", title: "111th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Five organizations became eight", "Texas divided its two ambulance companies among four wartime companies. The 2nd Texas Field Hospital supplied two hospitals. The 1st Texas and 1st Oklahoma each supplied one. The Army reported these transfers separately by number."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 144 and Field Hospital 144 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "111-san-amb-141",
            label: "Ambulance Co. 141",
            station: "Texas National Guard",
            group: "Ambulance companies",
            info: description["111-san-amb-141"],
            history: "The 2nd Texas Ambulance Company supplied part of its personnel to Ambulance Company 141. Its other contribution went to Ambulance Company 143.",
            stages: [
                {symbol: "TX.48.med.co.2", year: "1917", title: "2nd Texas Ambulance Company", sub: "Part of the state organization", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "111-san-amb-142",
            label: "Ambulance Co. 142",
            station: "Texas National Guard",
            group: "Ambulance companies",
            info: description["111-san-amb-141"],
            history: "The 1st Texas Ambulance Company supplied part of its personnel to Ambulance Company 142. Its other contribution went to Ambulance Company 144.",
            stages: [
                {symbol: "TX.48.med.co.1", year: "1917", title: "1st Texas Ambulance Company", sub: "Part of the state organization", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "111-san-amb-143",
            label: "Ambulance Co. 143",
            station: "Texas National Guard",
            group: "Ambulance companies",
            info: description["111-san-amb-141"],
            history: "The 2nd Texas Ambulance Company supplied part of its personnel to Ambulance Company 143. Its other contribution went to Ambulance Company 141.",
            stages: [
                {symbol: "TX.48.med.co.2", year: "1917", title: "2nd Texas Ambulance Company", sub: "Part of the state organization", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "111-san-amb-144",
            label: "Ambulance Co. 144",
            station: "Texas National Guard",
            group: "Ambulance companies",
            info: description["111-san-amb-144"],
            history: "The 1st Texas Ambulance Company supplied part of its personnel to Ambulance Company 144. Its other contribution went to Ambulance Company 142.",
            stages: [
                {symbol: "TX.48.med.co.1", year: "1917", title: "1st Texas Ambulance Company", sub: "Part of the state organization", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "111-hosp-fh-141",
            label: "Field Hospital 141",
            station: "Texas National Guard",
            group: "Field hospitals",
            info: description["111-hosp-fh-141"],
            history: "The 2nd Texas Field Hospital supplied part of its personnel to Field Hospital 141. Its other contribution went to Field Hospital 143.",
            stages: [
                {symbol: "TX.48.med.co.2", year: "1917", title: "2nd Texas Field Hospital", sub: "Part of the state organization", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "111-hosp-fh-142",
            label: "Field Hospital 142",
            station: "Texas National Guard",
            group: "Field hospitals",
            info: description["111-hosp-fh-141"],
            history: "The 1st Texas Field Hospital became Field Hospital 142.",
            stages: [
                {symbol: "TX.48.med.co.1", year: "1917", title: "1st Texas Field Hospital", sub: "National Guard", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "111-hosp-fh-143",
            label: "Field Hospital 143",
            station: "Texas National Guard",
            group: "Field hospitals",
            info: description["111-hosp-fh-141"],
            history: "The 2nd Texas Field Hospital supplied part of its personnel to Field Hospital 143. Its other contribution went to Field Hospital 141.",
            stages: [
                {symbol: "TX.48.med.co.2", year: "1917", title: "2nd Texas Field Hospital", sub: "Part of the state organization", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "111-hosp-fh-144",
            label: "Field Hospital 144",
            station: "Oklahoma National Guard",
            group: "Field hospitals",
            info: description["111-hosp-fh-144"],
            history: "The 1st Oklahoma Field Hospital became Field Hospital 144.",
            stages: [
                {symbol: "OK.48.med.co.1", year: "1917", title: "1st Oklahoma Field Hospital", sub: "National Guard", ref: source[1]}
              ],
            ref: source[1]
          }
        ],
        links: [
          [source[3], "W. D. Cope · Division memorandum of 23 September 1917"],
          [source[1], "War Department · 36th Division reorganization, 22 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"],
          [source[27], "Army Medical Department · Sanitary train organization, chapter IV"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[28]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[28]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[28]}
              ],
            ref: source[28]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[28], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
