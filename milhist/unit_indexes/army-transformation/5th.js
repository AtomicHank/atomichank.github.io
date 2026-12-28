// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=88",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=91",
    /* 2 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/1st%20Battalion%206th%20Infantry%20Regiment.pdf?ver=E0snXyb-SjpTZ_r85UXtQg%3D%3D#page=1",
    /* 3 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/2d%20Battalion%206th%20Infantry%20Regiment.pdf?ver=IOvxvFsRZsYZJd8UAwR3rA%3D%3D#page=1",
    /* 4 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 5 */ "https://www.societyofthefifthdivision.com/RedDiamond/Red_Diamond_202302.pdf#page=12",
    /* 6 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 7 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=93",
    /* 8 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/60th%20Infantry%20Regiment.pdf?ver=KAkdo4cuQkXQ8HpIWGMdiA%3D%3D#page=1",
    /* 9 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 10 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=430",
    /* 11 */ "https://home.army.mil/jackson/2117/7547/9127/FJLeader_-_040226a1.pdf#page=3",
    /* 12 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=89",
    /* 13 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/1st%20Battalion%2011th%20Infantry%20Regiment.pdf?ver=lWf_u89dKxxQ3EEVZddxEw%3D%3D#page=1",
    /* 14 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/1st%20Battalion%2011th%20Infantry%20Regiment.pdf?ver=lWf_u89dKxxQ3EEVZddxEw%3D%3D#page=2",
    /* 15 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=171",
    /* 16 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=694",
    /* 17 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 18 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=695",
    /* 19 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=697",
    /* 20 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=698",
    /* 21 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=699",
    /* 22 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=704",
    /* 23 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=705",
    /* 24 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=707",
    /* 25 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=709",
    /* 26 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=710",
    /* 27 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=711",
    /* 28 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=715",
    /* 29 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=718",
    /* 30 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=719",
    /* 31 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=720",
    /* 32 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=721",
    /* 33 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=722",
    /* 34 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/Engineers/7th%20Engineer%20Battalion.pdf?ver=K0sKJOgG11cNuSuGXfGhgw%3D%3D#page=1",
    /* 35 */ "https://gsr.park.edu/service_members/walter-sevalier/",
    /* 36 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-15.pdf#page=235",
    /* 37 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle2.pdf#page=422",
    /* 38 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle4.pdf#page=39",
    /* 39 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle4.pdf#page=312",
    /* 40 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter32/",
    /* 41 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter38/",
    /* 42 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter15/",
    /* 43 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-combatdivs/",
    /* 44 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 45 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "60-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "60-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "60-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-60-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "19-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "19-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-19-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-21-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "5-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "13-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-7-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "9-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "9-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "9-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "5-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "5-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "5-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "5-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "5-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "7-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "5-san-amb-17": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "5-san-amb-30": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "5-hosp-fh-17": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "5-hosp-fh-30": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 5,
    name: "5th Division",
    subtitle: "Red Diamond · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "9th Infantry Brigade", ["60-inf", "61-inf", "14-mg"]],
        ["brigade-2", "10th Infantry Brigade", ["6-inf", "11-inf", "15-mg"]],
        ["artillery", "5th Field Artillery Brigade", ["19-fa", "20-fa", "21-fa", "5-mortar"]],
        ["troop-title", "Division troops", ["13-mg", "7-eng", "9-sig"]],
        ["trains", "Division trains", ["5-mp", "5-ammo", "5-supply", "7-eng-train", "5-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "9th Brigade", "10th Brigade", "5th Artillery", "Division troops", "Trains"],
    notes: [
        "The 9th Brigade paired two new regiments that drew men from the 7th Infantry. The 10th Brigade brought together two older Regular Army regiments. Companies A and B of the 6th trace to the War of 1812.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Army War College · Organization"],
        [source[2], "Army certificate · Company A, 6th Infantry"],
        [source[3], "Army certificate · Company B, 6th Infantry"],
        [source[4], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/5th-infantry.png",
    markers: {
      "hq": "../US%20Divisions/BLU%205ID%20short%20v1.png",
      "brigade-1": "../US%20Infantry%20Brigades/WWI%20Brigades/BLU%20USA%209%20IN%20BDE%205ID%201918.png",
      "60-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2060%20IN%20RGT.png",
      "1-60-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2060%20IN%20RGT.png",
      "2-60-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2060%20IN%20RGT.png",
      "3-60-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2060%20IN%20RGT.png",
      "61-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2061%20IN%20RGT.png",
      "1-61-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2061%20IN%20RGT.png",
      "2-61-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2061%20IN%20RGT.png",
      "3-61-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2061%20IN%20RGT.png",
      "14-mg": "../US%20Machine%20Gun%20Battalions/BLU%20USA%2014%20MG%20BN%205ID%201918.png",
      "brigade-2": "../US%20Infantry%20Brigades/WWI%20Brigades/BLU%20USA%2010%20IN%20BDE%205ID%201918.png",
      "6-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%206%20IN%20RGT.png",
      "1-6-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%206%20IN%20RGT.png",
      "2-6-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%206%20IN%20RGT.png",
      "3-6-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%206%20IN%20RGT.png",
      "11-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2011%20IN%20RGT.png",
      "1-11-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2011%20IN%20RGT.png",
      "2-11-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2011%20IN%20RGT.png",
      "3-11-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2011%20IN%20RGT.png",
      "15-mg": "../US%20Machine%20Gun%20Battalions/BLU%20USA%2015%20MG%20BN%205ID%201918.png",
      "artillery": "../US%20Artillery%20Brigades/BLU%20USA%205%20FA%20BDE%205ID%201918.png",
      "19-fa": "../US%20Artillery%20Regiments/BLU%20USA%2019%20FA%20RGT.png",
      "1-19-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%201%20BN%2019%20FA%20RGT.png",
      "2-19-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%202%20BN%2019%20FA%20RGT.png",
      "20-fa": "../US%20Artillery%20Regiments/BLU%20USA%2020%20FA%20RGT.png",
      "1-20-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%201%20BN%2020%20FA%20RGT.png",
      "2-20-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%202%20BN%2020%20FA%20RGT.png",
      "21-fa": "../US%20Artillery%20Regiments/BLU%20USA%2021%20FA%20RGT.png",
      "1-21-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%201%20BN%2021%20FA%20RGT.png",
      "2-21-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%202%20BN%2021%20FA%20RGT.png",
      "3-21-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%203%20BN%2021%20FA%20RGT.png",
      "5-mortar": "../US%20Mortar%20Batteries/BLU%20USA%205%20MORT%20BTY%205ID%201918.png",
      "trains": "../US%20Sustainment%20Brigades/BLU%20SB-5ID%20short%20v1.png",
      "5-mp": "../US%20Sustainment%20Brigades/BLU%20USA%205%20TRAIN%20HQ%20and%20MP%20CO%201918.png",
      "5-ammo": "../US%20Sustainment%20Brigades/BLU%20USA%205%20AMMO%20TRAIN%201918.png",
      "5-supply": "../US%20Sustainment%20Brigades/BLU%20USA%205%20SPT%20TRAIN%201918.png",
      "7-eng-train": "../US%20Sustainment%20Brigades/BLU%20USA%205%20ENG%20TRAIN%201918.png",
      "5-san": "../US%20Sustainment%20Brigades/BLU-USA-5-SANITARY-BN-1918.png",
      "troop-title": "../US%20Special%20Troops/BLU%20USA%20HQ%20TROOPS%20BDE%205ID%201918.png",
      "13-mg": "../US%20Machine%20Gun%20Battalions/BLU%20USA%2013%20MG%20BN%205ID%201918.png",
      "7-eng": "../US%20Engineer%20Regiments/BLU%207%20ENG%20RGT.png",
      "1-7-eng": "../US%20Divisions/1918/5ID/units/1-7-eng.png",
      "2-7-eng": "../US%20Divisions/1918/5ID/units/2-7-eng.png",
      "9-sig": "../US%20Signal%20Battalions/BLU%20USA%209%20SIG%20BN%201918.png",
      "hq-troop": "../US%20C2%20Units/BLU%20USA%20HQ%20CO%205ID%201918.png"
    },
    entries: {
      "hq": {
        name: "5th Division",
        origin: "War Department orders",
        stages: [
          {symbol: "US.48.inf.div.5", year: "17 Nov 1917", title: "5th Division", sub: "War Department orders", ref: source[1]},
          {symbol: "US.48.hq.div.5", year: "11 Dec 1917", title: "Division headquarters", sub: "Maj. Gen. Charles H. Muir", ref: source[1]},
          {symbol: "@hq", year: "1918", title: "5th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "US.50.mech.div.5", year: "24 Nov 1992", title: "5th Infantry Division", sub: "Inactivated · Fort Polk, Louisiana", ref: source[5]}
        ],
        body: [
          ["Camp Logan", "The Army began assembling the 5th on 1 December 1917. Maj. Gen. Charles H. Muir took command on 11 December. Headquarters opened at Camp Logan, Texas. The two infantry brigades formed in North Carolina and Georgia."],
          ["Transatlantic movement", "The engineers sailed in March. Division headquarters landed in Liverpool in April and the supply train reached Brest in June."],
          ["1918 order of battle", "On the night of 3–4 November 1918, a detachment of the 7th Engineers waded across the Meuse at Brieulles. The engineers began building a footbridge for the 5th Division’s advance."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Organization and movements"],
          [source[5], "Society of the Fifth Division · Inactivation"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "5th Division",
        stages: [
          {symbol: "US.48.inf.div.5", year: "1 Dec 1917", title: "5th Division", sub: "Assembly begins · Camp Logan, Texas", ref: source[1]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "5th Division headquarters", ref: source[0]}
        ],
        body: [
          ["Headquarters movement", "The troop traveled with the headquarters party to Liverpool in April 1918. The train headquarters and military police traveled separately to Bordeaux."]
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
                {symbol: "US.48.inf.div.5", year: "1 Dec 1917", title: "5th Division", sub: "Assembly begins · Camp Logan, Texas", ref: source[1]}
              ],
            ref: source[6]
          }
        ],
        links: [
          [source[1], "Army War College · Atlantic crossings"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "9th Infantry Brigade",
        origin: "Camp Greene · North Carolina",
        stages: [
          {symbol: "US.48.inf.bde.9", year: "Dec 1917", title: "9th Infantry Brigade", sub: "Camp Greene · North Carolina", ref: source[1]},
          {symbol: "@brigade-1", year: "1918", title: "9th Infantry Brigade", sub: "5th Division", ref: source[0]}
        ],
        body: [
          ["New infantry", "The 60th and 61st Infantry drew men from the 7th Infantry. The 14th Machine Gun Battalion joined them at Camp Greene."],
          ["Training in France", "In June the 60th trained with the French 62nd Division. Brigade headquarters and the rest of the brigade trained with the French 70th."],
          ["1918 organization", "60th Infantry, 61st Infantry and the 14th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Organization"],
          [source[7], "Army War College · Lorraine"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "60-inf": {
        name: "60th Infantry",
        origin: "7th Infantry",
        stages: [
          {symbol: "US.48.inf.reg.7", year: "1917", title: "7th Infantry", sub: "Personnel for the new regiment", ref: source[1]},
          {symbol: "US.48.inf.reg.60", year: "10 June 1917", title: "60th Infantry", sub: "Gettysburg National Park · Pennsylvania", ref: source[8]},
          {symbol: "@60-inf", year: "1918", title: "60th Infantry", sub: "9th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.60", year: "10 Aug 1940", title: "60th Infantry", sub: "9th Division · Fort Bragg", ref: source[8]}
        ],
        body: [
          ["Formation", "The Army constituted the 60th on 15 May 1917 and organized it at Gettysburg with men from the 7th. It joined the 5th Division on 17 November."],
          ["Separated landings", "The 2nd Battalion and half the 3rd landed in Liverpool. The rest of the regiment landed at Saint-Nazaire."],
          ["Interwar service", "When the regiment went inactive in September 1921 its men joined the 6th Infantry. Reserve personnel staffed the inactive regiment in Columbus, Ohio, from 1927. The Army activated it at Fort Bragg in 1940."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "60-inf-hq",
            label: "HQ Company",
            station: "60th Infantry",
            group: "Regimental companies",
            info: description["60-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.60", year: "10 June 1917", title: "60th Infantry", sub: "Gettysburg National Park · Pennsylvania", ref: source[8]}
              ],
            ref: source[9]
          },
          {
            id: "60-inf-mg",
            label: "Machine Gun Company",
            station: "60th Infantry",
            group: "Regimental companies",
            info: description["60-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.60", year: "10 June 1917", title: "60th Infantry", sub: "Gettysburg National Park · Pennsylvania", ref: source[8]}
              ],
            ref: source[9]
          },
          {
            id: "60-inf-supply",
            label: "Supply Company",
            station: "60th Infantry",
            group: "Regimental companies",
            info: description["60-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.60", year: "10 June 1917", title: "60th Infantry", sub: "Gettysburg National Park · Pennsylvania", ref: source[8]}
              ],
            ref: source[9]
          },
          {
            id: "1-60-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.48.inf.reg.60", year: "10 June 1917", title: "60th Infantry", sub: "Gettysburg National Park · Pennsylvania", ref: source[8]},
                {symbol: "@1-60-inf", year: "1918", title: "1st Battalion", sub: "60th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "1-60-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.48.inf.reg.60", year: "10 June 1917", title: "60th Infantry", sub: "Gettysburg National Park · Pennsylvania", ref: source[8]},
                {symbol: "@1-60-inf", year: "1918", title: "1st Battalion", sub: "60th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "1-60-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.48.inf.reg.60", year: "10 June 1917", title: "60th Infantry", sub: "Gettysburg National Park · Pennsylvania", ref: source[8]},
                {symbol: "@1-60-inf", year: "1918", title: "1st Battalion", sub: "60th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "1-60-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.48.inf.reg.60", year: "10 June 1917", title: "60th Infantry", sub: "Gettysburg National Park · Pennsylvania", ref: source[8]},
                {symbol: "@1-60-inf", year: "1918", title: "1st Battalion", sub: "60th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "2-60-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.48.inf.reg.60", year: "10 June 1917", title: "60th Infantry", sub: "Gettysburg National Park · Pennsylvania", ref: source[8]},
                {symbol: "@2-60-inf", year: "1918", title: "2nd Battalion", sub: "60th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "2-60-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.48.inf.reg.60", year: "10 June 1917", title: "60th Infantry", sub: "Gettysburg National Park · Pennsylvania", ref: source[8]},
                {symbol: "@2-60-inf", year: "1918", title: "2nd Battalion", sub: "60th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "2-60-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.48.inf.reg.60", year: "10 June 1917", title: "60th Infantry", sub: "Gettysburg National Park · Pennsylvania", ref: source[8]},
                {symbol: "@2-60-inf", year: "1918", title: "2nd Battalion", sub: "60th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "2-60-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.48.inf.reg.60", year: "10 June 1917", title: "60th Infantry", sub: "Gettysburg National Park · Pennsylvania", ref: source[8]},
                {symbol: "@2-60-inf", year: "1918", title: "2nd Battalion", sub: "60th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "3-60-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.48.inf.reg.60", year: "10 June 1917", title: "60th Infantry", sub: "Gettysburg National Park · Pennsylvania", ref: source[8]},
                {symbol: "@3-60-inf", year: "1918", title: "3rd Battalion", sub: "60th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "3-60-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.48.inf.reg.60", year: "10 June 1917", title: "60th Infantry", sub: "Gettysburg National Park · Pennsylvania", ref: source[8]},
                {symbol: "@3-60-inf", year: "1918", title: "3rd Battalion", sub: "60th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "3-60-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.48.inf.reg.60", year: "10 June 1917", title: "60th Infantry", sub: "Gettysburg National Park · Pennsylvania", ref: source[8]},
                {symbol: "@3-60-inf", year: "1918", title: "3rd Battalion", sub: "60th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "3-60-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.48.inf.reg.60", year: "10 June 1917", title: "60th Infantry", sub: "Gettysburg National Park · Pennsylvania", ref: source[8]},
                {symbol: "@3-60-inf", year: "1918", title: "3rd Battalion", sub: "60th Infantry", ref: source[0]}
              ],
            ref: source[9]
          }
        ],
        related: ["61-inf", "14-mg"],
        links: [
          [source[8], "Army certificate · 60th Infantry"],
          [source[1], "Army War College · Crossings"],
          [source[10], "Clay · 60th and 61st Infantry"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "AEF organization tables · 1918"]
        ]
      },
      "61-inf": {
        name: "61st Infantry",
        origin: "7th Infantry",
        stages: [
          {symbol: "US.48.inf.reg.7", year: "1917", title: "7th Infantry", sub: "Personnel for the new regiment", ref: source[1]},
          {symbol: "US.48.inf.bde.9", year: "Dec 1917", title: "9th Infantry Brigade", sub: "Camp Greene · North Carolina", ref: source[1]},
          {symbol: "@61-inf", year: "1918", title: "61st Infantry", sub: "9th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.61", year: "June 1927", title: "61st Infantry", sub: "Reserve personnel · Lexington", ref: source[10]},
          {symbol: "US.50.inf.bn.1.61", year: "2026", title: "1st Battalion", sub: "61st Infantry · Fort Jackson", ref: source[11]}
        ],
        body: [
          ["Formation", "Men from the 7th Infantry furnished the nucleus of the 61st. The regiment joined the 60th at Camp Greene and landed at Brest in April 1918."],
          ["After the war", "The regiment returned on the Aquitania in July 1919. The 11th Infantry took its men at Camp Jackson in September 1921."],
          ["Reserve personnel", "The University of Kentucky ROTC detachment and Reserve officers staffed the inactive regiment at Lexington from 1927. The 3rd Battalion organized separately in Louisville."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "61-inf-hq",
            label: "HQ Company",
            station: "61st Infantry",
            group: "Regimental companies",
            info: description["60-inf-hq"],
            stages: [
                {symbol: "@61-inf", year: "1918", title: "61st Infantry", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "61-inf-mg",
            label: "Machine Gun Company",
            station: "61st Infantry",
            group: "Regimental companies",
            info: description["60-inf-mg"],
            stages: [
                {symbol: "@61-inf", year: "1918", title: "61st Infantry", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "61-inf-supply",
            label: "Supply Company",
            station: "61st Infantry",
            group: "Regimental companies",
            info: description["60-inf-supply"],
            stages: [
                {symbol: "@61-inf", year: "1918", title: "61st Infantry", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "1-61-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "@61-inf", year: "1918", title: "61st Infantry", sub: "Parent unit · 5th Division", ref: source[0]},
                {symbol: "@1-61-inf", year: "1918", title: "1st Battalion", sub: "61st Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "1-61-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "@61-inf", year: "1918", title: "61st Infantry", sub: "Parent unit · 5th Division", ref: source[0]},
                {symbol: "@1-61-inf", year: "1918", title: "1st Battalion", sub: "61st Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "1-61-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "@61-inf", year: "1918", title: "61st Infantry", sub: "Parent unit · 5th Division", ref: source[0]},
                {symbol: "@1-61-inf", year: "1918", title: "1st Battalion", sub: "61st Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "1-61-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "@61-inf", year: "1918", title: "61st Infantry", sub: "Parent unit · 5th Division", ref: source[0]},
                {symbol: "@1-61-inf", year: "1918", title: "1st Battalion", sub: "61st Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "2-61-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "@61-inf", year: "1918", title: "61st Infantry", sub: "Parent unit · 5th Division", ref: source[0]},
                {symbol: "@2-61-inf", year: "1918", title: "2nd Battalion", sub: "61st Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "2-61-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "@61-inf", year: "1918", title: "61st Infantry", sub: "Parent unit · 5th Division", ref: source[0]},
                {symbol: "@2-61-inf", year: "1918", title: "2nd Battalion", sub: "61st Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "2-61-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "@61-inf", year: "1918", title: "61st Infantry", sub: "Parent unit · 5th Division", ref: source[0]},
                {symbol: "@2-61-inf", year: "1918", title: "2nd Battalion", sub: "61st Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "2-61-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "@61-inf", year: "1918", title: "61st Infantry", sub: "Parent unit · 5th Division", ref: source[0]},
                {symbol: "@2-61-inf", year: "1918", title: "2nd Battalion", sub: "61st Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "3-61-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "@61-inf", year: "1918", title: "61st Infantry", sub: "Parent unit · 5th Division", ref: source[0]},
                {symbol: "@3-61-inf", year: "1918", title: "3rd Battalion", sub: "61st Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "3-61-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "@61-inf", year: "1918", title: "61st Infantry", sub: "Parent unit · 5th Division", ref: source[0]},
                {symbol: "@3-61-inf", year: "1918", title: "3rd Battalion", sub: "61st Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "3-61-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "@61-inf", year: "1918", title: "61st Infantry", sub: "Parent unit · 5th Division", ref: source[0]},
                {symbol: "@3-61-inf", year: "1918", title: "3rd Battalion", sub: "61st Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "3-61-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "@61-inf", year: "1918", title: "61st Infantry", sub: "Parent unit · 5th Division", ref: source[0]},
                {symbol: "@3-61-inf", year: "1918", title: "3rd Battalion", sub: "61st Infantry", ref: source[0]}
              ],
            ref: source[9]
          }
        ],
        related: ["60-inf", "14-mg"],
        links: [
          [source[1], "Army War College · Origins"],
          [source[10], "Clay · Interwar regiment"],
          [source[11], "Fort Jackson · 1st Battalion in 2026"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "AEF organization tables · 1918"]
        ]
      },
      "14-mg": {
        name: "14th Machine Gun Battalion",
        origin: "9th Infantry Brigade",
        stages: [
          {symbol: "US.48.inf.bde.9", year: "Dec 1917", title: "9th Infantry Brigade", sub: "Camp Greene · North Carolina", ref: source[1]},
          {symbol: "@14-mg", year: "1918", title: "14th Machine Gun Battalion", sub: "9th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Company C", "Company C and elements of the 1st Battalion, 60th Infantry served with the French 69th Division in the Pont-à-Mousson sector from 25 to 29 September 1918."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "14-mg-a",
            label: "Company A",
            station: "14th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["60-inf-mg"],
            stages: [
                {symbol: "@14-mg", year: "1918", title: "14th Machine Gun Battalion", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "14-mg-b",
            label: "Company B",
            station: "14th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["60-inf-mg"],
            stages: [
                {symbol: "@14-mg", year: "1918", title: "14th Machine Gun Battalion", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "14-mg-c",
            label: "Company C",
            station: "French 69th Division · September",
            group: "Machine gun companies",
            info: description["60-inf-mg"],
            history: "Company C and elements of the 1st Battalion, 60th Infantry served with the French 69th Division in the Pont-à-Mousson sector from 25 to 29 September 1918.",
            stages: [
                {symbol: "US.48.inf.bde.9", year: "Dec 1917", title: "9th Infantry Brigade", sub: "Camp Greene · North Carolina", ref: source[1]}
              ],
            ref: source[12]
          },
          {
            id: "14-mg-d",
            label: "Company D",
            station: "14th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["60-inf-mg"],
            stages: [
                {symbol: "@14-mg", year: "1918", title: "14th Machine Gun Battalion", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[9]
          }
        ],
        related: ["60-inf", "61-inf"],
        links: [
          [source[1], "Army War College · Camp Greene"],
          [source[12], "Army War College · Pont-à-Mousson"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "10th Infantry Brigade",
        origin: "Camp Forrest · Georgia",
        stages: [
          {symbol: "US.48.inf.bde.10", year: "1 Jan 1918", title: "10th Infantry Brigade", sub: "Camp Forrest · Georgia", ref: source[1]},
          {symbol: "@brigade-2", year: "1918", title: "10th Infantry Brigade", sub: "5th Division", ref: source[0]}
        ],
        body: [
          ["Long-service regiments", "The 10th combined the 6th and 11th Infantry with the 15th Machine Gun Battalion. Its infantry carried company histories back to the War of 1812 and the Civil War."],
          ["French training", "The brigade worked with the French 77th Division in June while the 6th Infantry served with the U.S. 26th Division."],
          ["1918 organization", "6th Infantry, 11th Infantry and the 15th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Organization"],
          [source[7], "Army War College · French training"],
          [source[2], "6th Infantry · Company A"],
          [source[13], "11th Infantry · Company A"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "6-inf": {
        name: "6th Infantry",
        origin: "11th Infantry",
        stages: [
          {symbol: "US.15.inf.reg.11", year: "1812", title: "11th Infantry", sub: "War of 1812 · Company A and B roots", ref: source[2]},
          {symbol: "US.15.inf.reg.6", year: "1815", title: "6th Infantry", sub: "Five regiments combined", ref: source[2]},
          {symbol: "@6-inf", year: "1918", title: "6th Infantry", sub: "10th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.mech.reg.6", year: "1942", title: "6th Armored Infantry", sub: "1st Armored Division", ref: source[2]}
        ],
        body: [
          ["Companies A and B", "The two lines each combined companies from five different infantry regiments in 1815. They received letters A and B in May 1816 and absorbed the matching letters of the 42nd Infantry in 1869."],
          ["Assignment", "The 6th joined the 5th Division on 18 November 1917. With the 13th Machine Gun Battalion it served as reserve for the 26th Division near Pagny-sur-Meuse in June 1918."],
          ["Armored infantry", "The 1st Armored Division received the reorganized infantry in 1940. Company A became Company A of the 6th Armored Infantry on 1 January 1942."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "6-inf-hq",
            label: "HQ Company",
            station: "6th Infantry",
            group: "Regimental companies",
            info: description["60-inf-hq"],
            stages: [
                {symbol: "US.15.inf.reg.6", year: "1815", title: "6th Infantry", sub: "Five regiments combined", ref: source[2]}
              ],
            ref: source[9]
          },
          {
            id: "6-inf-mg",
            label: "Machine Gun Company",
            station: "6th Infantry",
            group: "Regimental companies",
            info: description["60-inf-mg"],
            stages: [
                {symbol: "US.15.inf.reg.6", year: "1815", title: "6th Infantry", sub: "Five regiments combined", ref: source[2]}
              ],
            ref: source[9]
          },
          {
            id: "6-inf-supply",
            label: "Supply Company",
            station: "6th Infantry",
            group: "Regimental companies",
            info: description["60-inf-supply"],
            stages: [
                {symbol: "US.15.inf.reg.6", year: "1815", title: "6th Infantry", sub: "Five regiments combined", ref: source[2]}
              ],
            ref: source[9]
          },
          {
            id: "1-6-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-60-a"],
            history: "Company A traces to an 11th Infantry company raised in New England in 1812. In 1815 that company combined with one each from the 25th, 27th, 29th and 37th Infantry. On 1 May 1869 it absorbed Company A of the 42nd Infantry, Veteran Reserve Corps.",
            stages: [
                {symbol: "US.15.inf.co..11", year: "1812", title: "11th Infantry company", sub: "New England", ref: source[2]},
                {symbol: "US.15.inf.co.A.6", year: "22 May 1816", title: "Company A", sub: "6th Infantry", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "1-6-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-60-a"],
            history: "Company B traces to an 11th Infantry company raised in New England in 1812. In 1815 that company combined with one each from the 25th, 27th, 29th and 37th Infantry. On 1 May 1869 it absorbed Company B of the 42nd Infantry, Veteran Reserve Corps.",
            stages: [
                {symbol: "US.15.inf.co..11", year: "1812", title: "11th Infantry company", sub: "New England", ref: source[3]},
                {symbol: "US.15.inf.co.B.6", year: "22 May 1816", title: "Company B", sub: "6th Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "1-6-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.15.inf.reg.6", year: "1815", title: "6th Infantry", sub: "Five regiments combined", ref: source[2]},
                {symbol: "@1-6-inf", year: "1918", title: "1st Battalion", sub: "6th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "1-6-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.15.inf.reg.6", year: "1815", title: "6th Infantry", sub: "Five regiments combined", ref: source[2]},
                {symbol: "@1-6-inf", year: "1918", title: "1st Battalion", sub: "6th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "2-6-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.15.inf.reg.6", year: "1815", title: "6th Infantry", sub: "Five regiments combined", ref: source[2]},
                {symbol: "@2-6-inf", year: "1918", title: "2nd Battalion", sub: "6th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "2-6-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.15.inf.reg.6", year: "1815", title: "6th Infantry", sub: "Five regiments combined", ref: source[2]},
                {symbol: "@2-6-inf", year: "1918", title: "2nd Battalion", sub: "6th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "2-6-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.15.inf.reg.6", year: "1815", title: "6th Infantry", sub: "Five regiments combined", ref: source[2]},
                {symbol: "@2-6-inf", year: "1918", title: "2nd Battalion", sub: "6th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "2-6-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.15.inf.reg.6", year: "1815", title: "6th Infantry", sub: "Five regiments combined", ref: source[2]},
                {symbol: "@2-6-inf", year: "1918", title: "2nd Battalion", sub: "6th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "3-6-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.15.inf.reg.6", year: "1815", title: "6th Infantry", sub: "Five regiments combined", ref: source[2]},
                {symbol: "@3-6-inf", year: "1918", title: "3rd Battalion", sub: "6th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "3-6-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.15.inf.reg.6", year: "1815", title: "6th Infantry", sub: "Five regiments combined", ref: source[2]},
                {symbol: "@3-6-inf", year: "1918", title: "3rd Battalion", sub: "6th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "3-6-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.15.inf.reg.6", year: "1815", title: "6th Infantry", sub: "Five regiments combined", ref: source[2]},
                {symbol: "@3-6-inf", year: "1918", title: "3rd Battalion", sub: "6th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "3-6-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.15.inf.reg.6", year: "1815", title: "6th Infantry", sub: "Five regiments combined", ref: source[2]},
                {symbol: "@3-6-inf", year: "1918", title: "3rd Battalion", sub: "6th Infantry", ref: source[0]}
              ],
            ref: source[9]
          }
        ],
        related: ["11-inf", "15-mg"],
        links: [
          [source[2], "Army certificate · Company A"],
          [source[3], "Army certificate · Company B"],
          [source[7], "Army War College · Pagny-sur-Meuse"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[9], "AEF organization tables · 1918"]
        ]
      },
      "11-inf": {
        name: "11th Infantry",
        origin: "2nd Battalion, 15th Infantry",
        stages: [
          {symbol: "US.33.inf.bn.2.15", year: "3 May 1861", title: "2nd Battalion, 15th Infantry", sub: "Company A branch", ref: source[13]},
          {symbol: "US.37.inf.reg.11", year: "25 Apr 1869", title: "11th Infantry", sub: "24th and 29th Infantry combined", ref: source[13]},
          {symbol: "@11-inf", year: "1918", title: "11th Infantry", sub: "10th Infantry Brigade", ref: source[0]},
          {symbol: "US.50.inf.bn.1.11", year: "19 Feb 1962", title: "1st Battalion", sub: "11th Infantry · Company A branch", ref: source[14]}
        ],
        body: [
          ["Company A", "The Army constituted Company A of the 2nd Battalion, 15th Infantry on 3 May 1861. It organized at Newport Barracks, Kentucky, on 6 May 1862. It became Company A of the 24th Infantry in 1866 and merged with Company A of the 29th in 1869."],
          ["The 5th Division", "The Army assigned the 11th to the division on 17 November 1917. The regiment served with the French 69th Division in late September 1918."],
          ["Headquarters line", "The Army redesignated Company A as the headquarters and headquarters company of the 1st Battle Group on 4 March 1958. That battle group became the 1st Battalion in 1962."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "11-inf-hq",
            label: "HQ Company",
            station: "11th Infantry",
            group: "Regimental companies",
            info: description["60-inf-hq"],
            stages: [
                {symbol: "US.37.inf.reg.11", year: "25 Apr 1869", title: "11th Infantry", sub: "24th and 29th Infantry combined", ref: source[13]}
              ],
            ref: source[9]
          },
          {
            id: "11-inf-mg",
            label: "Machine Gun Company",
            station: "11th Infantry",
            group: "Regimental companies",
            info: description["60-inf-mg"],
            stages: [
                {symbol: "US.37.inf.reg.11", year: "25 Apr 1869", title: "11th Infantry", sub: "24th and 29th Infantry combined", ref: source[13]}
              ],
            ref: source[9]
          },
          {
            id: "11-inf-supply",
            label: "Supply Company",
            station: "11th Infantry",
            group: "Regimental companies",
            info: description["60-inf-supply"],
            stages: [
                {symbol: "US.37.inf.reg.11", year: "25 Apr 1869", title: "11th Infantry", sub: "24th and 29th Infantry combined", ref: source[13]}
              ],
            ref: source[9]
          },
          {
            id: "1-11-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-60-a"],
            history: "The Army constituted Company A of the 2nd Battalion, 15th Infantry on 3 May 1861. It organized at Newport Barracks, Kentucky, on 6 May 1862. It became Company A of the 24th Infantry in 1866 and merged with Company A of the 29th in 1869.",
            stages: [
                {symbol: "US.34.inf.co.A.15", year: "6 May 1862", title: "Company A", sub: "2nd Battalion · 15th Infantry", ref: source[13]},
                {symbol: "US.36.inf.co.A.24", year: "1 Dec 1866", title: "Company A", sub: "24th Infantry", ref: source[13]}
              ],
            ref: source[13]
          },
          {
            id: "1-11-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.37.inf.reg.11", year: "25 Apr 1869", title: "11th Infantry", sub: "24th and 29th Infantry combined", ref: source[13]},
                {symbol: "@1-11-inf", year: "1918", title: "1st Battalion", sub: "11th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "1-11-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.37.inf.reg.11", year: "25 Apr 1869", title: "11th Infantry", sub: "24th and 29th Infantry combined", ref: source[13]},
                {symbol: "@1-11-inf", year: "1918", title: "1st Battalion", sub: "11th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "1-11-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.37.inf.reg.11", year: "25 Apr 1869", title: "11th Infantry", sub: "24th and 29th Infantry combined", ref: source[13]},
                {symbol: "@1-11-inf", year: "1918", title: "1st Battalion", sub: "11th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "2-11-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.37.inf.reg.11", year: "25 Apr 1869", title: "11th Infantry", sub: "24th and 29th Infantry combined", ref: source[13]},
                {symbol: "@2-11-inf", year: "1918", title: "2nd Battalion", sub: "11th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "2-11-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.37.inf.reg.11", year: "25 Apr 1869", title: "11th Infantry", sub: "24th and 29th Infantry combined", ref: source[13]},
                {symbol: "@2-11-inf", year: "1918", title: "2nd Battalion", sub: "11th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "2-11-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.37.inf.reg.11", year: "25 Apr 1869", title: "11th Infantry", sub: "24th and 29th Infantry combined", ref: source[13]},
                {symbol: "@2-11-inf", year: "1918", title: "2nd Battalion", sub: "11th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "2-11-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.37.inf.reg.11", year: "25 Apr 1869", title: "11th Infantry", sub: "24th and 29th Infantry combined", ref: source[13]},
                {symbol: "@2-11-inf", year: "1918", title: "2nd Battalion", sub: "11th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "3-11-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.37.inf.reg.11", year: "25 Apr 1869", title: "11th Infantry", sub: "24th and 29th Infantry combined", ref: source[13]},
                {symbol: "@3-11-inf", year: "1918", title: "3rd Battalion", sub: "11th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "3-11-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.37.inf.reg.11", year: "25 Apr 1869", title: "11th Infantry", sub: "24th and 29th Infantry combined", ref: source[13]},
                {symbol: "@3-11-inf", year: "1918", title: "3rd Battalion", sub: "11th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "3-11-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.37.inf.reg.11", year: "25 Apr 1869", title: "11th Infantry", sub: "24th and 29th Infantry combined", ref: source[13]},
                {symbol: "@3-11-inf", year: "1918", title: "3rd Battalion", sub: "11th Infantry", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "3-11-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-60-a"],
            stages: [
                {symbol: "US.37.inf.reg.11", year: "25 Apr 1869", title: "11th Infantry", sub: "24th and 29th Infantry combined", ref: source[13]},
                {symbol: "@3-11-inf", year: "1918", title: "3rd Battalion", sub: "11th Infantry", ref: source[0]}
              ],
            ref: source[9]
          }
        ],
        related: ["6-inf", "15-mg"],
        links: [
          [source[13], "Army certificate · Company A"],
          [source[14], "Army certificate · 1st Battalion"],
          [source[12], "Army War College · Detachments"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[9], "AEF organization tables · 1918"]
        ]
      },
      "15-mg": {
        name: "15th Machine Gun Battalion",
        origin: "10th Infantry Brigade",
        stages: [
          {symbol: "US.48.inf.bde.10", year: "1 Jan 1918", title: "10th Infantry Brigade", sub: "Camp Forrest · Georgia", ref: source[1]},
          {symbol: "@15-mg", year: "1918", title: "15th Machine Gun Battalion", sub: "10th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Overseas service", "The battalion landed at Brest. The Army detached it with the 11th Infantry to serve with the French 69th Division from 25 to 29 September 1918."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "15-mg-a",
            label: "Company A",
            station: "15th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["60-inf-mg"],
            stages: [
                {symbol: "@15-mg", year: "1918", title: "15th Machine Gun Battalion", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "15-mg-b",
            label: "Company B",
            station: "15th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["60-inf-mg"],
            stages: [
                {symbol: "@15-mg", year: "1918", title: "15th Machine Gun Battalion", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "15-mg-c",
            label: "Company C",
            station: "15th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["60-inf-mg"],
            stages: [
                {symbol: "@15-mg", year: "1918", title: "15th Machine Gun Battalion", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "15-mg-d",
            label: "Company D",
            station: "15th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["60-inf-mg"],
            stages: [
                {symbol: "@15-mg", year: "1918", title: "15th Machine Gun Battalion", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[9]
          }
        ],
        related: ["6-inf", "11-inf"],
        links: [
          [source[1], "Army War College · Embarkation"],
          [source[12], "Army War College · September attachment"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "5th Field Artillery Brigade",
        origin: "Organization begins",
        stages: [
          {symbol: "US.48.art.bde.5", year: "12 Dec 1917", title: "5th Field Artillery Brigade", sub: "Organization begins", ref: source[1]},
          {symbol: "@artillery", year: "1918", title: "5th Field Artillery Brigade", sub: "5th Division", ref: source[0]},
          {symbol: "US.48.art.bde.5", year: "1 Oct 1940", title: "5th Division Artillery", sub: "Fort Knox · Kentucky", ref: source[15]}
        ],
        body: [
          ["Artillery brigade", "The Army authorized the headquarters on 17 November 1917. The staff moved to Camp MacArthur on 14 February 1918. The brigade and ammunition train trained together at Le Valdahon and later supported the 78th, 90th and 7th Divisions."],
          ["Later headquarters", "In 1940 the reconstituted headquarters and headquarters battery became 5th Division Artillery at Fort Knox."],
          ["1918 organization", "19th Field Artillery, 20th Field Artillery, 21st Field Artillery and the 5th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[15], "Army lineage · Division Artillery"],
          [source[1], "Army War College · Assembly"],
          [source[12], "Army War College · Attachments"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "19-fa": {
        name: "19th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.reg.7", year: "1917", title: "7th Field Artillery", sub: "Personnel for the new regiment", ref: source[1]},
          {symbol: "US.48.art.reg.19", year: "1 June 1917", title: "19th Field Artillery", sub: "Camp Wilson, Texas", ref: source[16]},
          {symbol: "@19-fa", year: "1918", title: "19th Field Artillery", sub: "75 mm guns · 5th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.bn.19", year: "1 Oct 1940", title: "19th Field Artillery Battalion", sub: "Battery A branch", ref: source[16]}
        ],
        body: [
          ["Regular Army expansion", "The Army drew men from the 7th Field Artillery to form the 19th Field Artillery."],
          ["Battery A", "The 1916 authorization preceded the arrival of men and equipment. Battery A organized at Camp Wilson, Texas on 1 June 1917. The Army reorganized Battery A into the corresponding battery of the 19th Field Artillery Battalion in 1940."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "19-fa-hq",
            label: "HQ Company",
            station: "19th Field Artillery",
            group: "Regimental companies",
            info: description["19-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.19", year: "1 June 1917", title: "19th Field Artillery", sub: "Camp Wilson, Texas", ref: source[16]}
              ],
            ref: source[17]
          },
          {
            id: "19-fa-supply",
            label: "Supply Company",
            station: "19th Field Artillery",
            group: "Regimental companies",
            info: description["19-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.19", year: "1 June 1917", title: "19th Field Artillery", sub: "Camp Wilson, Texas", ref: source[16]}
              ],
            ref: source[17]
          },
          {
            id: "1-19-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-19-fa-a"],
            history: "The 1916 authorization preceded the arrival of men and equipment. Battery A organized at Camp Wilson, Texas on 1 June 1917. The Army reorganized Battery A into the corresponding battery of the 19th Field Artillery Battalion in 1940.",
            stages: [
                {symbol: "US.48.art.co.A.19", year: "1 July 1916", title: "Battery A", sub: "Constituted · 19th Field Artillery", ref: source[16]},
                {symbol: "US.48.art.co.A.19", year: "1 June 1917", title: "Battery A", sub: "Camp Wilson, Texas", ref: source[16]}
              ],
            ref: source[16]
          },
          {
            id: "1-19-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-19-fa-a"],
            history: "The Army constituted Battery B in 1916 and organized it at Camp Wilson, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.B.19", year: "1 July 1916", title: "Battery B", sub: "Constituted · 19th Field Artillery", ref: source[18]},
                {symbol: "US.48.art.co.B.19", year: "1 June 1917", title: "Battery B", sub: "Camp Wilson · Texas", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "1-19-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-19-fa-a"],
            history: "The Army constituted Battery C in 1916 and organized it at Camp Wilson, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.C.19", year: "1 July 1916", title: "Battery C", sub: "Constituted · 19th Field Artillery", ref: source[19]},
                {symbol: "US.48.art.co.C.19", year: "1 June 1917", title: "Battery C", sub: "Camp Wilson · Texas", ref: source[19]}
              ],
            ref: source[19]
          },
          {
            id: "2-19-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-19-fa-a"],
            history: "The Army constituted Battery D in 1916 and organized it at Camp Wilson, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.D.19", year: "1 July 1916", title: "Battery D", sub: "Constituted · 19th Field Artillery", ref: source[20]},
                {symbol: "US.48.art.co.D.19", year: "1 June 1917", title: "Battery D", sub: "Camp Wilson · Texas", ref: source[20]}
              ],
            ref: source[20]
          },
          {
            id: "2-19-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-19-fa-a"],
            history: "The Army constituted Battery E in 1916 and organized it at Camp Wilson, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.E.19", year: "1 July 1916", title: "Battery E", sub: "Constituted · 19th Field Artillery", ref: source[21]},
                {symbol: "US.48.art.co.E.19", year: "1 June 1917", title: "Battery E", sub: "Camp Wilson · Texas", ref: source[21]}
              ],
            ref: source[21]
          },
          {
            id: "2-19-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-19-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.19", year: "1 June 1917", title: "19th Field Artillery", sub: "Camp Wilson, Texas", ref: source[16]},
                {symbol: "@2-19-fa", year: "1918", title: "2nd Battalion", sub: "19th Field Artillery", ref: source[0]}
              ],
            ref: source[17]
          }
        ],
        related: ["20-fa", "21-fa", "5-mortar"],
        links: [
          [source[1], "Army War College · Regimental origins"],
          [source[16], "Army lineage · Battery A"],
          [source[0], "Army War College · Assigned units"],
          [source[17], "AEF organization tables · 1918"]
        ]
      },
      "20-fa": {
        name: "20th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.reg.7", year: "1917", title: "7th Field Artillery", sub: "Personnel for the new regiment", ref: source[1]},
          {symbol: "US.48.art.reg.20", year: "1 June 1917", title: "20th Field Artillery", sub: "Fort Sam Houston, Texas", ref: source[22]},
          {symbol: "@20-fa", year: "1918", title: "20th Field Artillery", sub: "75 mm guns · 5th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.20", year: "24 Mar 1923", title: "20th Field Artillery", sub: "8th Division", ref: source[22]}
        ],
        body: [
          ["Regular Army expansion", "The Army drew men from the 7th Field Artillery to form the 20th Field Artillery."],
          ["Battery A", "The 1916 authorization preceded the arrival of men and equipment. Battery A organized at Fort Sam Houston, Texas on 1 June 1917. Battery A went inactive at Camp Bragg in September 1921. In June 1940 the Army activated it at Fort Benning with the 4th Division."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "20-fa-hq",
            label: "HQ Company",
            station: "20th Field Artillery",
            group: "Regimental companies",
            info: description["19-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.20", year: "1 June 1917", title: "20th Field Artillery", sub: "Fort Sam Houston, Texas", ref: source[22]}
              ],
            ref: source[17]
          },
          {
            id: "20-fa-supply",
            label: "Supply Company",
            station: "20th Field Artillery",
            group: "Regimental companies",
            info: description["19-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.20", year: "1 June 1917", title: "20th Field Artillery", sub: "Fort Sam Houston, Texas", ref: source[22]}
              ],
            ref: source[17]
          },
          {
            id: "1-20-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-19-fa-a"],
            history: "The 1916 authorization preceded the arrival of men and equipment. Battery A organized at Fort Sam Houston, Texas on 1 June 1917. Battery A went inactive at Camp Bragg in September 1921. In June 1940 the Army activated it at Fort Benning with the 4th Division.",
            stages: [
                {symbol: "US.48.art.co.A.20", year: "1 July 1916", title: "Battery A", sub: "Constituted · 20th Field Artillery", ref: source[22]},
                {symbol: "US.48.art.co.A.20", year: "1 June 1917", title: "Battery A", sub: "Fort Sam Houston, Texas", ref: source[22]}
              ],
            ref: source[22]
          },
          {
            id: "1-20-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-19-fa-a"],
            history: "The Army constituted Battery B in 1916 and organized it at Fort Sam Houston, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.B.20", year: "1 July 1916", title: "Battery B", sub: "Constituted · 20th Field Artillery", ref: source[23]},
                {symbol: "US.48.art.co.B.20", year: "1 June 1917", title: "Battery B", sub: "Fort Sam Houston · Texas", ref: source[23]}
              ],
            ref: source[23]
          },
          {
            id: "1-20-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-19-fa-a"],
            history: "The Army constituted Battery C in 1916 and organized it at Fort Sam Houston, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.C.20", year: "1 July 1916", title: "Battery C", sub: "Constituted · 20th Field Artillery", ref: source[24]},
                {symbol: "US.48.art.co.C.20", year: "1 June 1917", title: "Battery C", sub: "Fort Sam Houston · Texas", ref: source[24]}
              ],
            ref: source[24]
          },
          {
            id: "2-20-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-19-fa-a"],
            history: "The Army constituted Battery D in 1916 and organized it at Fort Sam Houston, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.D.20", year: "1 July 1916", title: "Battery D", sub: "Constituted · 20th Field Artillery", ref: source[25]},
                {symbol: "US.48.art.co.D.20", year: "1 June 1917", title: "Battery D", sub: "Fort Sam Houston · Texas", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "2-20-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-19-fa-a"],
            history: "The Army constituted Battery E in 1916 and organized it at Fort Sam Houston, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.E.20", year: "1 July 1916", title: "Battery E", sub: "Constituted · 20th Field Artillery", ref: source[26]},
                {symbol: "US.48.art.co.E.20", year: "1 June 1917", title: "Battery E", sub: "Fort Sam Houston · Texas", ref: source[26]}
              ],
            ref: source[26]
          },
          {
            id: "2-20-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-19-fa-a"],
            history: "The Army constituted Battery F in 1916 and organized it at Fort Sam Houston, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.F.20", year: "1 July 1916", title: "Battery F", sub: "Constituted · 20th Field Artillery", ref: source[27]},
                {symbol: "US.48.art.co.F.20", year: "1 June 1917", title: "Battery F", sub: "Fort Sam Houston · Texas", ref: source[27]}
              ],
            ref: source[27]
          }
        ],
        related: ["19-fa", "21-fa", "5-mortar"],
        links: [
          [source[1], "Army War College · Regimental origins"],
          [source[22], "Army lineage · Battery A"],
          [source[0], "Army War College · Assigned units"],
          [source[17], "AEF organization tables · 1918"]
        ]
      },
      "21-fa": {
        name: "21st Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "US.48.art.reg.3", year: "1917", title: "3rd Field Artillery", sub: "Personnel for the new regiment", ref: source[1]},
          {symbol: "US.48.art.reg.21", year: "1 June 1917", title: "21st Field Artillery", sub: "Camp Wilson, Texas", ref: source[28]},
          {symbol: "@21-fa", year: "1918", title: "21st Field Artillery", sub: "155 mm howitzers · 5th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.21", year: "24 Mar 1923", title: "21st Field Artillery", sub: "9th Division", ref: source[28]}
        ],
        body: [
          ["Regular Army expansion", "The Army drew men from the 3rd Field Artillery to form the 21st Field Artillery."],
          ["Battery A", "The 1916 authorization preceded the arrival of men and equipment. Battery A organized at Camp Wilson, Texas on 1 June 1917. The regiment left the 5th Division in 1920 and returned in 1930."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "21-fa-hq",
            label: "HQ Company",
            station: "21st Field Artillery",
            group: "Regimental companies",
            info: description["19-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.21", year: "1 June 1917", title: "21st Field Artillery", sub: "Camp Wilson, Texas", ref: source[28]}
              ],
            ref: source[17]
          },
          {
            id: "21-fa-supply",
            label: "Supply Company",
            station: "21st Field Artillery",
            group: "Regimental companies",
            info: description["19-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.21", year: "1 June 1917", title: "21st Field Artillery", sub: "Camp Wilson, Texas", ref: source[28]}
              ],
            ref: source[17]
          },
          {
            id: "1-21-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-21-fa-a"],
            history: "The 1916 authorization preceded the arrival of men and equipment. Battery A organized at Camp Wilson, Texas on 1 June 1917. The regiment left the 5th Division in 1920 and returned in 1930.",
            stages: [
                {symbol: "US.48.art.co.A.21", year: "1 July 1916", title: "Battery A", sub: "Constituted · 21st Field Artillery", ref: source[28]},
                {symbol: "US.48.art.co.A.21", year: "1 June 1917", title: "Battery A", sub: "Camp Wilson, Texas", ref: source[28]}
              ],
            ref: source[28]
          },
          {
            id: "1-21-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-21-fa-a"],
            history: "The Army constituted Battery B in 1916 and organized it at Camp Wilson, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.B.21", year: "1 July 1916", title: "Battery B", sub: "Constituted · 21st Field Artillery", ref: source[29]},
                {symbol: "US.48.art.co.B.21", year: "1 June 1917", title: "Battery B", sub: "Camp Wilson · Texas", ref: source[29]}
              ],
            ref: source[29]
          },
          {
            id: "2-21-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-21-fa-a"],
            history: "The Army constituted Battery C in 1916 and organized it at Camp Wilson, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.C.21", year: "1 July 1916", title: "Battery C", sub: "Constituted · 21st Field Artillery", ref: source[30]},
                {symbol: "US.48.art.co.C.21", year: "1 June 1917", title: "Battery C", sub: "Camp Wilson · Texas", ref: source[30]}
              ],
            ref: source[30]
          },
          {
            id: "2-21-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-21-fa-a"],
            history: "The Army constituted Battery D in 1916 and organized it at Camp Wilson, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.D.21", year: "1 July 1916", title: "Battery D", sub: "Constituted · 21st Field Artillery", ref: source[31]},
                {symbol: "US.48.art.co.D.21", year: "1 June 1917", title: "Battery D", sub: "Camp Wilson · Texas", ref: source[31]}
              ],
            ref: source[31]
          },
          {
            id: "3-21-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-21-fa-a"],
            history: "The Army constituted Battery E in 1916 and organized it at Camp Wilson, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.E.21", year: "1 July 1916", title: "Battery E", sub: "Constituted · 21st Field Artillery", ref: source[32]},
                {symbol: "US.48.art.co.E.21", year: "1 June 1917", title: "Battery E", sub: "Camp Wilson · Texas", ref: source[32]}
              ],
            ref: source[32]
          },
          {
            id: "3-21-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-21-fa-a"],
            history: "The Army constituted Battery F in 1916 and organized it at Camp Wilson, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.F.21", year: "1 July 1916", title: "Battery F", sub: "Constituted · 21st Field Artillery", ref: source[33]},
                {symbol: "US.48.art.co.F.21", year: "1 June 1917", title: "Battery F", sub: "Camp Wilson · Texas", ref: source[33]}
              ],
            ref: source[33]
          }
        ],
        related: ["19-fa", "20-fa", "5-mortar"],
        links: [
          [source[1], "Army War College · Regimental origins"],
          [source[28], "Army lineage · Battery A"],
          [source[0], "Army War College · Assigned units"],
          [source[17], "AEF organization tables · 1918"]
        ]
      },
      "5-mortar": {
        name: "5th Trench Mortar Battery",
        origin: "5th Field Artillery Brigade",
        stages: [
          {symbol: "US.48.art.bde.5", year: "12 Dec 1917", title: "5th Field Artillery Brigade", sub: "Organization begins", ref: source[1]},
          {symbol: "@5-mortar", year: "1918", title: "5th Trench Mortar Battery", sub: "5th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Trench mortar battery", "The battery sailed with the artillery and trains and landed at Liverpool in June 1918."]
        ],
        caption: "",
        rows: [
          {
            id: "5-mortar-battery",
            label: "Mortar Battery",
            station: "5th Field Artillery Brigade",
            group: "Wartime organization",
            info: description["5-mortar-battery"],
            stages: [
                {symbol: "US.48.art.bde.5", year: "12 Dec 1917", title: "5th Field Artillery Brigade", sub: "Organization begins", ref: source[1]}
              ],
            ref: source[17]
          }
        ],
        related: ["19-fa", "20-fa", "21-fa"],
        links: [
          [source[1], "Army War College · Liverpool"],
          [source[0], "Army War College · Assigned units"],
          [source[17], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "5th Division",
        stages: [
          {symbol: "@hq", year: "11 December 1917", title: "5th Division", sub: "Camp Logan, Texas", ref: source[0]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "5th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Different routes", "The 13th Machine Gun Battalion landed at Liverpool. The 9th Field Signal Battalion came ashore at Saint-Nazaire. The 7th Engineers had already crossed the Atlantic and gone to work at Gièvres."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Atlantic crossings"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "13-mg": {
        name: "13th Machine Gun Battalion",
        origin: "5th Division",
        stages: [
          {symbol: "US.48.inf.div.5", year: "1 Dec 1917", title: "5th Division", sub: "Assembly begins · Camp Logan, Texas", ref: source[1]},
          {symbol: "@13-mg", year: "1918", title: "13th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Division machine guns", "The battalion served in reserve with the 6th Infantry near Pagny-sur-Meuse in June. It worked with the 90th Division from 25 to 29 September."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "13-mg-a",
            label: "Company A",
            station: "13th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["13-mg-a"],
            stages: [
                {symbol: "@13-mg", year: "1918", title: "13th Machine Gun Battalion", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "13-mg-b",
            label: "Company B",
            station: "13th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["13-mg-a"],
            stages: [
                {symbol: "@13-mg", year: "1918", title: "13th Machine Gun Battalion", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[9]
          }
        ],
        related: ["7-eng", "9-sig"],
        links: [
          [source[7], "Army War College · June reserve"],
          [source[12], "Army War College · September attachments"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[9], "AEF organization tables · 1918"]
        ]
      },
      "7-eng": {
        name: "7th Engineers",
        origin: "Provisional engineer battalion",
        stages: [
          {symbol: "US.34.eng.bn", year: "31 Dec 1861", title: "Provisional engineer battalion", sub: "Washington · D.C.", ref: source[34]},
          {symbol: "US.48.eng.reg.1", year: "1916", title: "1st Regiment of Engineers", sub: "Regular Army", ref: source[34]},
          {symbol: "@7-eng", year: "1918", title: "7th Engineers", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.eng.bn.7", year: "16 Oct 1939", title: "7th Engineer Battalion", sub: "Regiment redesignated", ref: source[34]}
        ],
        body: [
          ["Engineer lineage", "The Washington battalion split in 1901. Its 1st Battalion became a regiment in 1916. The next expansion produced the 7th Regiment of Engineers (15 May 1917). The Army shortened the name on 29 August 1917 and assigned it to the 5th Division on 17 November 1917."],
          ["Company A", "Company A remained on duty after the rest of the regiment went inactive in 1921. Its turn came at Fort Benning on 1 October 1933."],
          ["Operations", "From Fort Leavenworth the regiment traveled east and sailed on 6 March. The engineers worked for the Services of Supply at Gièvres before joining the division in June."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-7-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-7-eng-a"],
            history: "Company A remained on duty after the rest of the regiment went inactive in 1921. Its turn came at Fort Benning on 1 October 1933.",
            stages: [
                {symbol: "US.48.eng.reg.7", year: "15 May 1917", title: "7th Regiment of Engineers", sub: "Parent regiment", ref: source[34]}
              ],
            ref: source[34]
          },
          {
            id: "1-7-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-7-eng-a"],
            stages: [
                {symbol: "@7-eng", year: "1918", title: "7th Engineers", sub: "Parent unit · 5th Division", ref: source[0]},
                {symbol: "@1-7-eng", year: "1918", title: "1st Battalion", sub: "7th Engineers", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "1-7-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-7-eng-a"],
            stages: [
                {symbol: "@7-eng", year: "1918", title: "7th Engineers", sub: "Parent unit · 5th Division", ref: source[0]},
                {symbol: "@1-7-eng", year: "1918", title: "1st Battalion", sub: "7th Engineers", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "2-7-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-7-eng-a"],
            stages: [
                {symbol: "@7-eng", year: "1918", title: "7th Engineers", sub: "Parent unit · 5th Division", ref: source[0]},
                {symbol: "@2-7-eng", year: "1918", title: "2nd Battalion", sub: "7th Engineers", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "2-7-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-7-eng-a"],
            stages: [
                {symbol: "@7-eng", year: "1918", title: "7th Engineers", sub: "Parent unit · 5th Division", ref: source[0]},
                {symbol: "@2-7-eng", year: "1918", title: "2nd Battalion", sub: "7th Engineers", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "2-7-eng-f",
            label: "Company F",
            station: "Brieulles · 3 Nov 1918",
            group: "2nd Battalion",
            info: description["1-7-eng-a"],
            history: "Cpl. Walter Sevalia’s Distinguished Service Cross citation places Company F near Brieulles on 3 November 1918.",
            stages: [
                {symbol: "US.48.eng.reg.7", year: "15 May 1917", title: "7th Regiment of Engineers", sub: "Parent regiment", ref: source[34]}
              ],
            ref: source[35]
          }
        ],
        related: ["7-eng-train"],
        links: [
          [source[34], "Army certificate · Engineer lineage"],
          [source[1], "Army War College · Overseas movement"],
          [source[7], "Army War College · Operations in France"],
          [source[35], "Robb Centre · Company F at Brieulles"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "9-sig": {
        name: "9th Field Signal Battalion",
        origin: "Signal Corps battalion",
        stages: [
          {symbol: "US.48.sig.bn", year: "1 July 1916", title: "Signal Corps battalion", sub: "Constituted in the Regular Army", ref: source[36]},
          {symbol: "US.48.sig.bn.9", year: "10 July 1917", title: "9th Field Battalion", sub: "Leon Springs · Texas", ref: source[36]},
          {symbol: "@9-sig", year: "1918", title: "9th Field Signal Battalion", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.sig.co.5", year: "12 Feb 1921", title: "5th Signal Company", sub: "Battalion reorganized", ref: source[36]}
        ],
        body: [
          ["Field signals", "The Army changed the name to 9th Field Signal Battalion on 3 August 1917. It assigned the battalion to the 5th Division on 1 December 1917."],
          ["Signal company", "The battalion landed at Saint-Nazaire in May 1918. Its postwar company went inactive at Camp Alfred Vail in October 1921 and returned at Fort Sheridan in 1939."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "9-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["9-sig-a"],
            stages: [
                {symbol: "@9-sig", year: "1918", title: "9th Field Signal Battalion", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "9-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["9-sig-b"],
            stages: [
                {symbol: "@9-sig", year: "1918", title: "9th Field Signal Battalion", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "9-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["9-sig-c"],
            stages: [
                {symbol: "@9-sig", year: "1918", title: "9th Field Signal Battalion", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[6]
          }
        ],
        related: ["13-mg", "7-eng"],
        links: [
          [source[36], "Army lineage series · Signal Corps"],
          [source[1], "Army War College · France"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "5th Division",
        stages: [
          {symbol: "@hq", year: "11 December 1917", title: "5th Division", sub: "Camp Logan, Texas", ref: source[0]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "5th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Supply and transport", "Train headquarters landed in May. Ammunition went with the artillery. The supply train arrived at Brest on 19 June, while the engineers and their train rejoined the division on 30 June."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Embarkation"],
          [source[7], "Army War College · Engineer train"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "5-mp": {
        name: "5th Train Headquarters and Military Police",
        origin: "5th Division",
        stages: [
          {symbol: "US.48.inf.div.5", year: "1 Dec 1917", title: "5th Division", sub: "Assembly begins · Camp Logan, Texas", ref: source[1]},
          {symbol: "@5-mp", year: "1918", title: "5th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Train headquarters", "Train headquarters and military police landed at Bordeaux on 11 May 1918. The headquarters troop had landed separately at Liverpool."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "5-mp-1",
            label: "1st MP Company",
            station: "5th Train Headquarters and Military Police",
            group: "Military police",
            info: description["5-mp-1"],
            stages: [
                {symbol: "@5-mp", year: "1918", title: "5th Train Headquarters and Military Police", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "5-mp-2",
            label: "2nd MP Company",
            station: "5th Train Headquarters and Military Police",
            group: "Military police",
            info: description["5-mp-1"],
            stages: [
                {symbol: "@5-mp", year: "1918", title: "5th Train Headquarters and Military Police", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[6]
          }
        ],
        links: [
          [source[1], "Army War College · Bordeaux"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "5-ammo": {
        name: "5th Ammunition Train",
        origin: "5th Field Artillery Brigade",
        stages: [
          {symbol: "US.48.art.bde.5", year: "1918", title: "5th Field Artillery Brigade", sub: "Training partner · Le Valdahon", ref: source[12]},
          {symbol: "@5-ammo", year: "1918", title: "5th Ammunition Train", sub: "Division trains", ref: source[0]},
          {symbol: "US.48.ammo.unit.5", year: "13 Jan 1928", title: "5th Ammunition Train", sub: "Lima · Ohio", ref: source[37]}
        ],
        body: [
          ["Artillery support", "The train trained at Le Valdahon with the artillery from 12 June through 27 July. Both later served with the 78th, 90th and 7th Divisions."],
          ["After occupation duty", "The train sailed home from Luxembourg in July 1919. At Camp Bragg its personnel and equipment went to the 13th Ammunition Train in September 1921. The 5th reorganized with Reserve personnel in 1928."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "5-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["5-ammo-a"],
            stages: [
                {symbol: "@5-ammo", year: "1918", title: "5th Ammunition Train", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "5-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["5-ammo-a"],
            stages: [
                {symbol: "@5-ammo", year: "1918", title: "5th Ammunition Train", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "5-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["5-ammo-a"],
            stages: [
                {symbol: "@5-ammo", year: "1918", title: "5th Ammunition Train", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "5-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["5-ammo-a"],
            stages: [
                {symbol: "@5-ammo", year: "1918", title: "5th Ammunition Train", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "5-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["5-ammo-e"],
            stages: [
                {symbol: "@5-ammo", year: "1918", title: "5th Ammunition Train", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "5-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["5-ammo-e"],
            stages: [
                {symbol: "@5-ammo", year: "1918", title: "5th Ammunition Train", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "5-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["5-ammo-g"],
            stages: [
                {symbol: "@5-ammo", year: "1918", title: "5th Ammunition Train", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[6]
          }
        ],
        links: [
          [source[12], "Army War College · Detachments"],
          [source[37], "Clay · Ammunition train"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "5-supply": {
        name: "5th Supply Train",
        origin: "Camp Joseph E. Johnston · Florida",
        stages: [
          {symbol: "US.48.sup.unit.5", year: "Dec 1917", title: "5th Supply Train", sub: "Camp Joseph E. Johnston · Florida", ref: source[38]},
          {symbol: "@5-supply", year: "1918", title: "5th Supply Train", sub: "Division trains", ref: source[0]},
          {symbol: "US.48.sup.unit.5", year: "29 Jan 1926", title: "5th Division Quartermaster Train", sub: "Consolidation", ref: source[38]},
          {symbol: "US.48.sup.bn.1.5", year: "1 May 1936", title: "1st Battalion HQ", sub: "5th Quartermaster Regiment", ref: source[38]}
        ],
        body: [
          ["Transport", "The train landed at Brest on 19 June 1918, after most of the other units had reached Europe."],
          ["Quartermaster reorganization", "Men and equipment from the train helped organize its successor in 1921 at Camp Jackson. The Army demobilized the train, then reconstituted and consolidated it with the quartermaster train in January 1926. Organized Reserve personnel staffed its headquarters at Columbus, Ohio."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "5-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["5-supply-a"],
            stages: [
                {symbol: "@5-supply", year: "1918", title: "5th Supply Train", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "5-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["5-supply-a"],
            stages: [
                {symbol: "@5-supply", year: "1918", title: "5th Supply Train", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "5-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["5-supply-a"],
            stages: [
                {symbol: "@5-supply", year: "1918", title: "5th Supply Train", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "5-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["5-supply-a"],
            stages: [
                {symbol: "@5-supply", year: "1918", title: "5th Supply Train", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "5-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["5-supply-a"],
            stages: [
                {symbol: "@5-supply", year: "1918", title: "5th Supply Train", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "5-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["5-supply-a"],
            stages: [
                {symbol: "@5-supply", year: "1918", title: "5th Supply Train", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[6]
          }
        ],
        links: [
          [source[38], "Clay · Division Quartermaster Train"],
          [source[1], "Army War College · Overseas movement"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "7-eng-train": {
        name: "7th Engineer Train",
        origin: "7th Engineers",
        stages: [
          {symbol: "US.48.eng.reg.7", year: "1918", title: "7th Engineers", sub: "Parent regiment", ref: source[1]},
          {symbol: "@7-eng-train", year: "1918", title: "7th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Engineer transport", "The 7th Engineers and their train rejoined the division in the Anould sector on 30 June 1918."]
        ],
        caption: "",
        rows: [
          {
            id: "7-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["7-eng-train-train"],
            stages: [
                {symbol: "US.48.eng.reg.7", year: "1918", title: "7th Engineers", sub: "Parent regiment", ref: source[1]}
              ],
            ref: source[6]
          }
        ],
        related: ["7-eng"],
        links: [
          [source[7], "Army War College · Engineer train"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "5-san": {
        name: "5th Sanitary Train",
        origin: "Ambulance and hospital units",
        stages: [
          {symbol: "US.48.med.unit", year: "1918", title: "Ambulance and hospital units", sub: "5th Division · Medical service", ref: source[0]},
          {symbol: "@5-san", year: "1918", title: "5th Sanitary Train", sub: "Division trains", ref: source[0]},
          {symbol: "US.48.med.reg.5", year: "11 Feb 1921", title: "5th Medical Regiment", sub: "Camp Jackson", ref: source[39]}
        ],
        body: [
          ["Medical service", "Field Hospital 161 and Ambulance Company 161 of the 41st Division supplied interim care in May. The 5th Sanitary Train reached the division in June."],
          ["Return home", "After occupation duty in Luxembourg, the train came home on the Agamemnon in July 1919. The Army reorganized it at Camp Jackson as a medical regiment in 1921."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 30 used animal transport. Field Hospital 30 illustrates the matching wagon unit. Its transport assignment is an estimate."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "5-san-amb-17",
            label: "Ambulance Co. 17",
            station: "Field Hospital 17 · November 1918",
            group: "Ambulance companies",
            info: description["5-san-amb-17"],
            history: "Ambulance Company 17 worked with Field Hospital 17.",
            stages: [
                {symbol: "@5-san", year: "1918", title: "5th Sanitary Train", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[40]
          },
          {
            id: "5-san-amb-25",
            label: "Ambulance Co. 25",
            station: "Triage · November 1918",
            group: "Ambulance companies",
            info: description["5-san-amb-17"],
            history: "Ambulance Company 25 supported the division triage station.",
            stages: [
                {symbol: "@5-san", year: "1918", title: "5th Sanitary Train", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[40]
          },
          {
            id: "5-san-amb-29",
            label: "Ambulance Co. 29",
            station: "Dressing stations · November 1918",
            group: "Ambulance companies",
            info: description["5-san-amb-17"],
            history: "Companies 29 and 30 ran dressing stations.",
            stages: [
                {symbol: "@5-san", year: "1918", title: "5th Sanitary Train", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[40]
          },
          {
            id: "5-san-amb-30",
            label: "Ambulance Co. 30",
            station: "Dressing stations · November 1918",
            group: "Ambulance companies",
            info: description["5-san-amb-30"],
            history: "Companies 29 and 30 ran dressing stations.",
            stages: [
                {symbol: "@5-san", year: "1918", title: "5th Sanitary Train", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[40]
          },
          {
            id: "5-hosp-fh-17",
            label: "Field Hospital 17",
            station: "Longuyon · November 1918",
            group: "Field hospitals",
            info: description["5-hosp-fh-17"],
            history: "The hospital opened at Longuyon on 23 November to care for soldiers, returning Allied prisoners and local civilians.",
            stages: [
                {symbol: "@5-san", year: "1918", title: "5th Sanitary Train", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[41]
          },
          {
            id: "5-hosp-fh-25",
            label: "Field Hospital 25",
            station: "Dun-sur-Meuse · November 1918",
            group: "Field hospitals",
            info: description["5-hosp-fh-17"],
            history: "The triage hospital moved to Septsarges on 5 November, Bantheville on 8 November and Dun-sur-Meuse on 10 November.",
            stages: [
                {symbol: "@5-san", year: "1918", title: "5th Sanitary Train", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[40]
          },
          {
            id: "5-hosp-fh-29",
            label: "Field Hospital 29",
            station: "Domèvre-en-Haye · September",
            group: "Field hospitals",
            info: description["5-hosp-fh-17"],
            history: "Field Hospitals 17, 29 and 30 moved to Domèvre-en-Haye on the night of 11–12 September 1918. The medical plan assigned gas casualties to Field Hospital 29.",
            stages: [
                {symbol: "@5-san", year: "1918", title: "5th Sanitary Train", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[42]
          },
          {
            id: "5-hosp-fh-30",
            label: "Field Hospital 30",
            station: "Domèvre-en-Haye · September",
            group: "Field hospitals",
            info: description["5-hosp-fh-30"],
            history: "Field Hospitals 17, 29 and 30 moved to Domèvre-en-Haye on the night of 11–12 September 1918.",
            stages: [
                {symbol: "@5-san", year: "1918", title: "5th Sanitary Train", sub: "Parent unit · 5th Division", ref: source[0]}
              ],
            ref: source[42]
          }
        ],
        links: [
          [source[43], "Medical Department · Combat divisions"],
          [source[39], "Clay · Medical regiment"],
          [source[40], "Medical Department · November operations"],
          [source[41], "Medical Department · Longuyon"],
          [source[42], "Medical Department · Saint-Mihiel"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[6], "AEF organization tables · 1918"],
          [source[44], "U.S. Army Medical Department · U.S. Army Medical Department, divisional medical service, chapter IV"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[45]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[45]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[45]}
              ],
            ref: source[45]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[45], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
