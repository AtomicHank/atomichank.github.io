// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=72",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=75",
    /* 2 */ "https://home.army.mil/carson/8716/4822/6058/Fort_Carson_historybook.pdf#page=76",
    /* 3 */ "https://npsgnmp.wordpress.com/2018/05/25/gettysburg-and-the-great-war/",
    /* 4 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 5 */ "https://home.army.mil/carson/about/4th-infantry-division",
    /* 6 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/DivisionAndCombinedArmsBrigades/4th%20Infantry%20Division/Headquarters%20and%20Headquarters%20Company%201st%20Brigade%20Combat%20Team%204th%20Infantry%20Division.pdf?ver=wRoNafTU_gkSfnH62ypVrw%3D%3D#page=1",
    /* 7 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 8 */ "https://home.army.mil/carson/units-tenants/4th-infantry-division/2sbde/2sbde-history",
    /* 9 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=77",
    /* 10 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/3d%20Battalion%2039th%20Infantry%20Regiment.pdf?ver=VBpyA85gIzlz3agQoPoZAA%3D%3D#page=1",
    /* 11 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 12 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/3d%20Battalion%2047th%20Infantry%20Regiment.pdf?ver=mEiG1gfI6YyaJqcMgNTOXw%3D%3D#page=1",
    /* 13 */ "https://home.army.mil/carson/units-tenants/4th-infantry-division/3sbde/3sbde-history",
    /* 14 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/2d%20Battalion%2058th%20Infantry%20Regiment.pdf?ver=cvGRebgBUe7-baB06J-Zyw%3D%3D#page=1",
    /* 15 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-combatdivs/",
    /* 16 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=429",
    /* 17 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=79",
    /* 18 */ "https://home.army.mil/carson/units-tenants/4th-infantry-division/divarty/divarty-history",
    /* 19 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=579",
    /* 20 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 21 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=581",
    /* 22 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=583",
    /* 23 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=586",
    /* 24 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=588",
    /* 25 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=590",
    /* 26 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=633",
    /* 27 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=635",
    /* 28 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=637",
    /* 29 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=639",
    /* 30 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=641",
    /* 31 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=643",
    /* 32 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/FieldArtillery/1st%20Battalion%2077th%20Field%20Artillery%20Regiment.pdf?ver=VXk_I61OdjNtUx_4TA67jA%3D%3D#page=1",
    /* 33 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=217",
    /* 34 */ "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/F%20Pdf/CMH_Pub_60-11_pt2.pdf?ver=UFFPgB4JbbSA-PJcjbzqHQ%3D%3D#page=222",
    /* 35 */ "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/F%20Pdf/CMH_Pub_60-11_pt2.pdf?ver=UFFPgB4JbbSA-PJcjbzqHQ%3D%3D#page=220",
    /* 36 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=219",
    /* 37 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=223",
    /* 38 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=73",
    /* 39 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D101-PURL-gpo113929/pdf/GOVPUB-D101-PURL-gpo113929.pdf#page=719",
    /* 40 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/Engineers/4th%20Engineer%20Battalion.pdf?ver=leTRK2g7tS5kpsxqh8Wvwg%3D%3D#page=1",
    /* 41 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo50646/pdf/GOVPUB-D114-PURL-gpo50646.pdf#page=238",
    /* 42 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle2.pdf#page=421",
    /* 43 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle4.pdf#page=38",
    /* 44 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle4.pdf#page=311",
    /* 45 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter17/",
    /* 46 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 47 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "39-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "39-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "39-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-39-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "13-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "13-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-13-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-16-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "4-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "10-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-4-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "8-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "8-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "8-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "4-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "4-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "4-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "4-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "4-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "4-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "4-san-amb-19": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "4-san-amb-33": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "4-hosp-fh-19": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "4-hosp-fh-33": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 4,
    name: "4th Division",
    subtitle: "Ivy Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "7th Infantry Brigade", ["39-inf", "47-inf", "11-mg"]],
        ["brigade-2", "8th Infantry Brigade", ["58-inf", "59-inf", "12-mg"]],
        ["artillery", "4th Field Artillery Brigade", ["13-fa", "16-fa", "77-fa", "4-mortar"]],
        ["troop-title", "Division troops", ["10-mg", "4-eng", "8-sig"]],
        ["trains", "Division trains", ["4-mp", "4-ammo", "4-supply", "4-eng-train", "4-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "7th Brigade", "8th Brigade", "4th Artillery", "Division troops", "Trains"],
    notes: [
        "Two regiments of the 7th Brigade formed at Syracuse. Both regiments of the 8th Brigade drew their first men from the 4th Infantry at Gettysburg. The 77th Field Artillery combined twelve cavalry troops into six batteries.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Army War College · Formation and embarkation"],
        [source[2], "Fort Carson · Ivy Division"],
        [source[3], "Gettysburg National Military Park · Training camps"],
        [source[4], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/4th-infantry.svg",
    markers: {
      "hq": "../US%20Divisions/BLU%204ID%20short%20v1.png",
      "brigade-1": "../US%20Infantry%20Brigades/WWI%20Brigades/BLU%20USA%207%20IN%20BDE%204ID%201918.png",
      "39-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2039%20IN%20RGT.png",
      "1-39-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2039%20IN%20RGT.png",
      "2-39-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2039%20IN%20RGT.png",
      "3-39-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2039%20IN%20RGT.png",
      "47-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2047%20IN%20RGT.png",
      "1-47-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2047%20IN%20RGT.png",
      "2-47-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2047%20IN%20RGT.png",
      "3-47-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2047%20IN%20RGT.png",
      "11-mg": "../US%20Machine%20Gun%20Battalions/BLU%20USA%2011%20MG%20BN%204ID%201918.png",
      "brigade-2": "../US%20Infantry%20Brigades/WWI%20Brigades/BLU%20USA%208%20IN%20BDE%204ID%201918.png",
      "58-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2058%20IN%20RGT.png",
      "1-58-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2058%20IN%20RGT.png",
      "2-58-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2058%20IN%20RGT.png",
      "3-58-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2058%20IN%20RGT.png",
      "59-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2059%20IN%20RGT.png",
      "1-59-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2059%20IN%20RGT.png",
      "2-59-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2059%20IN%20RGT.png",
      "3-59-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2059%20IN%20RGT.png",
      "12-mg": "../US%20Machine%20Gun%20Battalions/BLU%20USA%2012%20MG%20BN%204ID%201918.png",
      "artillery": "../US%20Artillery%20Brigades/BLU%20USA%204%20FA%20BDE%204ID%201918.png",
      "13-fa": "../US%20Artillery%20Regiments/BLU%20USA%2013%20FA%20RGT.png",
      "1-13-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%201%20BN%2013%20FA%20RGT.png",
      "2-13-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%202%20BN%2013%20FA%20RGT.png",
      "3-13-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%203%20BN%2013%20FA%20RGT.png",
      "16-fa": "../US%20Artillery%20Regiments/BLU%20USA%2016%20FA%20RGT.png",
      "1-16-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%201%20BN%2016%20FA%20RGT.png",
      "2-16-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%202%20BN%2016%20FA%20RGT.png",
      "77-fa": "../US%20Artillery%20Regiments/BLU%20USA%2077%20FA%20RGT.png",
      "1-77-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%201%20BN%2077%20FA%20RGT.png",
      "2-77-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%202%20BN%2077%20FA%20RGT.png",
      "4-mortar": "../US%20Mortar%20Batteries/BLU%20USA%204%20MORT%20BTY%204ID%201918.png",
      "trains": "../US%20Sustainment%20Brigades/BLU%20SB-4ID%20short%20v1.png",
      "4-mp": "../US%20Sustainment%20Brigades/BLU%20USA%204%20TRAIN%20HQ%20and%20MP%20CO%201918.png",
      "4-ammo": "../US%20Sustainment%20Brigades/BLU%20USA%204%20AMMO%20TRAIN%201918.png",
      "4-supply": "../US%20Sustainment%20Brigades/BLU%20USA%204%20SPT%20TRAIN%201918.png",
      "4-eng-train": "../US%20Sustainment%20Brigades/BLU%20USA%204%20ENG%20TRAIN%201918.png",
      "4-san": "../US%20Sustainment%20Brigades/BLU-USA-4-SANITARY-BN-1918.png",
      "troop-title": "../US%20Special%20Troops/BLU%20USA%20HQ%20TROOPS%20BDE%204ID%201918.png",
      "10-mg": "../US%20Machine%20Gun%20Battalions/BLU%20USA%2010%20MG%20BN%204ID%201918.png",
      "4-eng": "../US%20Engineer%20Regiments/BLU%204%20ENG%20RGT.png",
      "1-4-eng": "../US%20Divisions/1918/4ID/units/1-4-eng.png",
      "2-4-eng": "../US%20Divisions/1918/4ID/units/2-4-eng.png",
      "8-sig": "../US%20Signal%20Battalions/BLU%20USA%208%20SIG%20BN%201918.png",
      "hq-troop": "../US%20C2%20Units/BLU%20USA%20HQ%20CO%204ID%201918.png"
    },
    entries: {
      "hq": {
        name: "4th Division",
        origin: "War Department orders",
        stages: [
          {symbol: "US.48.inf.div.4", year: "19 Nov 1917", title: "4th Division", sub: "War Department orders", ref: source[1]},
          {symbol: "US.48.hq.div.4", year: "10 Dec 1917", title: "Division headquarters", sub: "Camp Greene · North Carolina", ref: source[1]},
          {symbol: "@hq", year: "1918", title: "4th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "US.50.inf.div.4", year: "Today", title: "4th Infantry Division", sub: "Fort Carson · Colorado", ref: source[5]}
        ],
        body: [
          ["Camp Greene", "Maj. Gen. George H. Cameron took command on 10 December. The division counted 13,000 Regulars by the end of the month. Five camps sent 10,000 additional men in March 1918."],
          ["Ivy", "Soldiers pronounced the Roman numeral IV as the two letters I and V. Four ivy leaves became the division insignia."],
          ["1918 order of battle", "The 4th Division’s infantry brigades trained with separate French divisions in 1918. The 7th Brigade trained with the French 4th Infantry Division and the 8th Brigade with the French 164th."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Assembly"],
          [source[2], "Fort Carson · The Ivy Division"],
          [source[5], "Fort Carson · 4th Infantry Division"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "Fort Ethan Allen · Vermont",
        stages: [
          {symbol: "US.48.hq.co.HQ.4", year: "16 Dec 1917", title: "Headquarters Troop", sub: "Fort Ethan Allen · Vermont", ref: source[6]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "4th Division headquarters", ref: source[0]},
          {symbol: "US.48.hq.co.HQ.4", year: "1 Mar 1921", title: "HQ and MP Company", sub: "Less the military police platoon", ref: source[6]},
          {symbol: "US.50.hq.bde.1.4", year: "21 Aug 1963", title: "1st Brigade HQ", sub: "Reconstituted · 4th Infantry Division", ref: source[6]}
        ],
        body: [
          ["Headquarters personnel", "The Army organized the troop at Fort Ethan Allen, Vermont. It became part of the Headquarters and Military Police Company on 1 March 1921. Its line continued through the division headquarters company and later the 1st Brigade."]
        ],
        caption: "",
        rows: [
          {
            id: "hq-troop-troop",
            label: "HQ Troop",
            station: "Division headquarters",
            group: "Wartime organization",
            info: description["hq-troop-troop"],
            history: "The Army organized the troop at Fort Ethan Allen, Vermont. It became part of the Headquarters and Military Police Company on 1 March 1921. Its line continued through the division headquarters company and later the 1st Brigade.",
            stages: [
                {symbol: "US.48.hq.co.HQ.4", year: "16 Dec 1917", title: "Headquarters Troop", sub: "Fort Ethan Allen · Vermont", ref: source[6]}
              ],
            ref: source[6]
          }
        ],
        links: [
          [source[6], "Army certificate · 1st Brigade headquarters"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[7], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "7th Infantry Brigade",
        origin: "7th Brigade HQ",
        stages: [
          {symbol: "US.48.hq.bde.7.4", year: "Dec 1917", title: "7th Brigade HQ", sub: "Camp Greene · North Carolina", ref: source[8]},
          {symbol: "@brigade-1", year: "1918", title: "7th Infantry Brigade", sub: "4th Division", ref: source[0]},
          {symbol: "US.50.hq.bde.2.4", year: "Later headquarters", title: "2nd Brigade", sub: "4th Infantry Division", ref: source[8]}
        ],
        body: [
          ["Assembly", "The 39th and 47th Infantry and the 11th Machine Gun Battalion served under this headquarters."],
          ["Training in France", "The brigade began training with the French 4th Division near Rosoy-en-Multien on 13 June 1918. The 2nd Brigade traces its headquarters to this command."],
          ["1918 organization", "39th Infantry, 47th Infantry and the 11th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[8], "Fort Carson · Brigade history"],
          [source[9], "Army War College · French attachments"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"]
        ]
      },
      "39-inf": {
        name: "39th Infantry",
        origin: "30th Infantry",
        stages: [
          {symbol: "US.48.inf.reg.30", year: "1917", title: "30th Infantry", sub: "Personnel for the new regiment", ref: source[1]},
          {symbol: "US.48.inf.reg.39", year: "1 June 1917", title: "39th Infantry", sub: "Syracuse · New York", ref: source[10]},
          {symbol: "@39-inf", year: "1918", title: "39th Infantry", sub: "7th Infantry Brigade", ref: source[0]},
          {symbol: "US.50.hq.bn.3.39", year: "1 Feb 1966", title: "3rd Battalion HQ", sub: "Company C line · Fort Riley", ref: source[10]}
        ],
        body: [
          ["Organization", "Men from the 30th Infantry formed the nucleus of the 39th Infantry. The regiment joined the 7th Infantry Brigade at Camp Greene."],
          ["Company C", "Company C went inactive at Camp Lewis on 21 September 1921. It later furnished the headquarters of the 3rd Battle Group and, in 1966, the 3rd Battalion."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "39-inf-hq",
            label: "HQ Company",
            station: "39th Infantry",
            group: "Regimental companies",
            info: description["39-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.39", year: "1 June 1917", title: "39th Infantry", sub: "Syracuse · New York", ref: source[10]}
              ],
            ref: source[11]
          },
          {
            id: "39-inf-mg",
            label: "Machine Gun Company",
            station: "39th Infantry",
            group: "Regimental companies",
            info: description["39-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.39", year: "1 June 1917", title: "39th Infantry", sub: "Syracuse · New York", ref: source[10]}
              ],
            ref: source[11]
          },
          {
            id: "39-inf-supply",
            label: "Supply Company",
            station: "39th Infantry",
            group: "Regimental companies",
            info: description["39-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.39", year: "1 June 1917", title: "39th Infantry", sub: "Syracuse · New York", ref: source[10]}
              ],
            ref: source[11]
          },
          {
            id: "1-39-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.39", year: "1 June 1917", title: "39th Infantry", sub: "Syracuse · New York", ref: source[10]},
                {symbol: "@1-39-inf", year: "1918", title: "1st Battalion", sub: "39th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-39-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.39", year: "1 June 1917", title: "39th Infantry", sub: "Syracuse · New York", ref: source[10]},
                {symbol: "@1-39-inf", year: "1918", title: "1st Battalion", sub: "39th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-39-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-39-a"],
            history: "Company C went inactive at Camp Lewis on 21 September 1921. It later furnished the headquarters of the 3rd Battle Group and, in 1966, the 3rd Battalion.",
            stages: [
                {symbol: "US.48.inf.co.C.39", year: "15 May 1917", title: "Company C", sub: "Constituted · 39th Infantry", ref: source[10]},
                {symbol: "US.48.inf.co.C.39", year: "1 June 1917", title: "Company C", sub: "Syracuse · New York", ref: source[10]}
              ],
            ref: source[10]
          },
          {
            id: "1-39-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.39", year: "1 June 1917", title: "39th Infantry", sub: "Syracuse · New York", ref: source[10]},
                {symbol: "@1-39-inf", year: "1918", title: "1st Battalion", sub: "39th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-39-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.39", year: "1 June 1917", title: "39th Infantry", sub: "Syracuse · New York", ref: source[10]},
                {symbol: "@2-39-inf", year: "1918", title: "2nd Battalion", sub: "39th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-39-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.39", year: "1 June 1917", title: "39th Infantry", sub: "Syracuse · New York", ref: source[10]},
                {symbol: "@2-39-inf", year: "1918", title: "2nd Battalion", sub: "39th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-39-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.39", year: "1 June 1917", title: "39th Infantry", sub: "Syracuse · New York", ref: source[10]},
                {symbol: "@2-39-inf", year: "1918", title: "2nd Battalion", sub: "39th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-39-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.39", year: "1 June 1917", title: "39th Infantry", sub: "Syracuse · New York", ref: source[10]},
                {symbol: "@2-39-inf", year: "1918", title: "2nd Battalion", sub: "39th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-39-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.39", year: "1 June 1917", title: "39th Infantry", sub: "Syracuse · New York", ref: source[10]},
                {symbol: "@3-39-inf", year: "1918", title: "3rd Battalion", sub: "39th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-39-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.39", year: "1 June 1917", title: "39th Infantry", sub: "Syracuse · New York", ref: source[10]},
                {symbol: "@3-39-inf", year: "1918", title: "3rd Battalion", sub: "39th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-39-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.39", year: "1 June 1917", title: "39th Infantry", sub: "Syracuse · New York", ref: source[10]},
                {symbol: "@3-39-inf", year: "1918", title: "3rd Battalion", sub: "39th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-39-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.39", year: "1 June 1917", title: "39th Infantry", sub: "Syracuse · New York", ref: source[10]},
                {symbol: "@3-39-inf", year: "1918", title: "3rd Battalion", sub: "39th Infantry", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["47-inf", "11-mg"],
        links: [
          [source[1], "Army War College · Regimental origins"],
          [source[10], "Army certificate · Company C"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "47-inf": {
        name: "47th Infantry",
        origin: "9th Infantry",
        stages: [
          {symbol: "US.48.inf.reg.9", year: "1917", title: "9th Infantry", sub: "Personnel for the new regiment", ref: source[1]},
          {symbol: "US.48.inf.reg.47", year: "1 June 1917", title: "47th Infantry", sub: "Syracuse · New York", ref: source[12]},
          {symbol: "@47-inf", year: "1918", title: "47th Infantry", sub: "7th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.hq.bn.3.47", year: "1 Dec 1957", title: "3rd Battle Group HQ", sub: "Company C line · 47th Infantry", ref: source[12]}
        ],
        body: [
          ["Organization", "Men from the 9th Infantry formed the nucleus of the 47th Infantry. The regiment joined the 7th Infantry Brigade at Camp Greene."],
          ["Company C", "Company C went inactive at Camp Lewis on 22 September 1921. On 1 December 1957 it became the headquarters and headquarters company of the 3rd Battle Group."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "47-inf-hq",
            label: "HQ Company",
            station: "47th Infantry",
            group: "Regimental companies",
            info: description["39-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.47", year: "1 June 1917", title: "47th Infantry", sub: "Syracuse · New York", ref: source[12]}
              ],
            ref: source[11]
          },
          {
            id: "47-inf-mg",
            label: "Machine Gun Company",
            station: "47th Infantry",
            group: "Regimental companies",
            info: description["39-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.47", year: "1 June 1917", title: "47th Infantry", sub: "Syracuse · New York", ref: source[12]}
              ],
            ref: source[11]
          },
          {
            id: "47-inf-supply",
            label: "Supply Company",
            station: "47th Infantry",
            group: "Regimental companies",
            info: description["39-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.47", year: "1 June 1917", title: "47th Infantry", sub: "Syracuse · New York", ref: source[12]}
              ],
            ref: source[11]
          },
          {
            id: "1-47-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.47", year: "1 June 1917", title: "47th Infantry", sub: "Syracuse · New York", ref: source[12]},
                {symbol: "@1-47-inf", year: "1918", title: "1st Battalion", sub: "47th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-47-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.47", year: "1 June 1917", title: "47th Infantry", sub: "Syracuse · New York", ref: source[12]},
                {symbol: "@1-47-inf", year: "1918", title: "1st Battalion", sub: "47th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-47-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-39-a"],
            history: "Company C went inactive at Camp Lewis on 22 September 1921. On 1 December 1957 it became the headquarters and headquarters company of the 3rd Battle Group.",
            stages: [
                {symbol: "US.48.inf.co.C.47", year: "15 May 1917", title: "Company C", sub: "Constituted · 47th Infantry", ref: source[12]},
                {symbol: "US.48.inf.co.C.47", year: "1 June 1917", title: "Company C", sub: "Syracuse · New York", ref: source[12]}
              ],
            ref: source[12]
          },
          {
            id: "1-47-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.47", year: "1 June 1917", title: "47th Infantry", sub: "Syracuse · New York", ref: source[12]},
                {symbol: "@1-47-inf", year: "1918", title: "1st Battalion", sub: "47th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-47-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.47", year: "1 June 1917", title: "47th Infantry", sub: "Syracuse · New York", ref: source[12]},
                {symbol: "@2-47-inf", year: "1918", title: "2nd Battalion", sub: "47th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-47-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.47", year: "1 June 1917", title: "47th Infantry", sub: "Syracuse · New York", ref: source[12]},
                {symbol: "@2-47-inf", year: "1918", title: "2nd Battalion", sub: "47th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-47-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.47", year: "1 June 1917", title: "47th Infantry", sub: "Syracuse · New York", ref: source[12]},
                {symbol: "@2-47-inf", year: "1918", title: "2nd Battalion", sub: "47th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-47-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.47", year: "1 June 1917", title: "47th Infantry", sub: "Syracuse · New York", ref: source[12]},
                {symbol: "@2-47-inf", year: "1918", title: "2nd Battalion", sub: "47th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-47-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.47", year: "1 June 1917", title: "47th Infantry", sub: "Syracuse · New York", ref: source[12]},
                {symbol: "@3-47-inf", year: "1918", title: "3rd Battalion", sub: "47th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-47-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.47", year: "1 June 1917", title: "47th Infantry", sub: "Syracuse · New York", ref: source[12]},
                {symbol: "@3-47-inf", year: "1918", title: "3rd Battalion", sub: "47th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-47-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.47", year: "1 June 1917", title: "47th Infantry", sub: "Syracuse · New York", ref: source[12]},
                {symbol: "@3-47-inf", year: "1918", title: "3rd Battalion", sub: "47th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-47-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.47", year: "1 June 1917", title: "47th Infantry", sub: "Syracuse · New York", ref: source[12]},
                {symbol: "@3-47-inf", year: "1918", title: "3rd Battalion", sub: "47th Infantry", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["39-inf", "11-mg"],
        links: [
          [source[1], "Army War College · Regimental origins"],
          [source[12], "Army certificate · Company C"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "11-mg": {
        name: "11th Machine Gun Battalion",
        origin: "7th Infantry Brigade",
        stages: [
          {symbol: "US.48.inf.bde.7", year: "Dec 1917", title: "7th Infantry Brigade", sub: "Camp Greene · Parent command", ref: source[1]},
          {symbol: "@11-mg", year: "1918", title: "11th Machine Gun Battalion", sub: "7th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Companies A and C", "On the night of 17–18 July 1918, Companies A and C reinforced the 39th Infantry as it relieved French troops near Troësnes and Faverolles."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "11-mg-a",
            label: "Company A",
            station: "39th Infantry · 17–18 July",
            group: "Machine gun companies",
            info: description["39-inf-mg"],
            history: "On the night of 17–18 July 1918, Companies A and C reinforced the 39th Infantry as it relieved French troops near Troësnes and Faverolles.",
            stages: [
                {symbol: "@11-mg", year: "1918", title: "11th Machine Gun Battalion", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "11-mg-b",
            label: "Company B",
            station: "11th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["39-inf-mg"],
            stages: [
                {symbol: "@11-mg", year: "1918", title: "11th Machine Gun Battalion", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "11-mg-c",
            label: "Company C",
            station: "39th Infantry · 17–18 July",
            group: "Machine gun companies",
            info: description["39-inf-mg"],
            history: "On the night of 17–18 July 1918, Companies A and C reinforced the 39th Infantry as it relieved French troops near Troësnes and Faverolles.",
            stages: [
                {symbol: "@11-mg", year: "1918", title: "11th Machine Gun Battalion", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "11-mg-d",
            label: "Company D",
            station: "11th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["39-inf-mg"],
            stages: [
                {symbol: "@11-mg", year: "1918", title: "11th Machine Gun Battalion", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["39-inf", "47-inf"],
        links: [
          [source[9], "Army War College · July relief"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "8th Infantry Brigade",
        origin: "8th Brigade HQ",
        stages: [
          {symbol: "US.48.hq.bde.8.4", year: "Dec 1917", title: "8th Brigade HQ", sub: "Camp Greene · North Carolina", ref: source[13]},
          {symbol: "@brigade-2", year: "1918", title: "8th Infantry Brigade", sub: "4th Division", ref: source[0]},
          {symbol: "US.50.hq.bde.3.4", year: "Later headquarters", title: "3rd Brigade", sub: "4th Infantry Division", ref: source[13]}
        ],
        body: [
          ["Assembly", "The 58th and 59th Infantry and the 12th Machine Gun Battalion served under this headquarters."],
          ["Training in France", "The brigade began training with the French 164th Division near La Ferté-sous-Jouarre on 14 June 1918. The 3rd Brigade traces its headquarters to this command."],
          ["1918 organization", "58th Infantry, 59th Infantry and the 12th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[13], "Fort Carson · Brigade history"],
          [source[9], "Army War College · French attachments"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"]
        ]
      },
      "58-inf": {
        name: "58th Infantry",
        origin: "4th Infantry",
        stages: [
          {symbol: "US.48.inf.reg.4", year: "1917", title: "4th Infantry", sub: "Personnel for the new regiment", ref: source[1]},
          {symbol: "US.48.inf.reg.58", year: "5 June 1917", title: "58th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[14]},
          {symbol: "@58-inf", year: "1918", title: "58th Infantry", sub: "8th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.mech.bn.2.58", year: "1 July 1957", title: "2nd Armored Rifle Battalion HQ", sub: "Company B line · 58th Infantry", ref: source[14]}
        ],
        body: [
          ["Organization", "Men from the 4th Infantry formed the nucleus of the 58th Infantry. The 4th Infantry also supplied men to its sister regiment in the 8th Brigade."],
          ["Company B", "After demobilization in 1922, the Army restored Company B in 1942. It became Company B of the 203rd Infantry Battalion in 1944 and joined the armored infantry lineage in 1951."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "58-inf-hq",
            label: "HQ Company",
            station: "58th Infantry",
            group: "Regimental companies",
            info: description["39-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.58", year: "5 June 1917", title: "58th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[14]}
              ],
            ref: source[11]
          },
          {
            id: "58-inf-mg",
            label: "Machine Gun Company",
            station: "58th Infantry",
            group: "Regimental companies",
            info: description["39-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.58", year: "5 June 1917", title: "58th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[14]}
              ],
            ref: source[11]
          },
          {
            id: "58-inf-supply",
            label: "Supply Company",
            station: "58th Infantry",
            group: "Regimental companies",
            info: description["39-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.58", year: "5 June 1917", title: "58th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[14]}
              ],
            ref: source[11]
          },
          {
            id: "1-58-a",
            label: "Company A",
            station: "Moldavia · 23 May 1918",
            group: "1st Battalion",
            info: description["1-39-a"],
            history: "A submarine sank the transport Moldavia on 23 May 1918 while Companies A and B were aboard. The division lost 56 men.",
            stages: [
                {symbol: "US.48.inf.reg.58", year: "1917", title: "58th Infantry", sub: "Parent regiment · Gettysburg", ref: source[3]}
              ],
            ref: source[15]
          },
          {
            id: "1-58-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-39-a"],
            history: "Company B crossed the Atlantic aboard Moldavia with Company A. A submarine sank the ship on 23 May 1918. After demobilization in 1922, the Army restored Company B in 1942. It became Company B of the 203rd Infantry Battalion in 1944 and joined the armored infantry lineage in 1951.",
            stages: [
                {symbol: "US.48.inf.co.B.58", year: "15 May 1917", title: "Company B", sub: "Constituted · 58th Infantry", ref: source[14]},
                {symbol: "US.48.inf.co.B.58", year: "5 June 1917", title: "Company B", sub: "Gettysburg · Pennsylvania", ref: source[14]}
              ],
            ref: source[14]
          },
          {
            id: "1-58-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-39-a"],
            history: "A 1917 photograph in the Gettysburg park collection identifies Companies C and D at the training camp.",
            stages: [
                {symbol: "US.48.inf.co.C.58", year: "1917", title: "Company C", sub: "Gettysburg · Pennsylvania", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "1-58-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-39-a"],
            history: "A 1917 photograph in the Gettysburg park collection identifies Companies C and D at the training camp.",
            stages: [
                {symbol: "US.48.inf.co.D.58", year: "1917", title: "Company D", sub: "Gettysburg · Pennsylvania", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "2-58-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.58", year: "5 June 1917", title: "58th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[14]},
                {symbol: "@2-58-inf", year: "1918", title: "2nd Battalion", sub: "58th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-58-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.58", year: "5 June 1917", title: "58th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[14]},
                {symbol: "@2-58-inf", year: "1918", title: "2nd Battalion", sub: "58th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-58-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.58", year: "5 June 1917", title: "58th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[14]},
                {symbol: "@2-58-inf", year: "1918", title: "2nd Battalion", sub: "58th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-58-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.58", year: "5 June 1917", title: "58th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[14]},
                {symbol: "@2-58-inf", year: "1918", title: "2nd Battalion", sub: "58th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-58-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.58", year: "5 June 1917", title: "58th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[14]},
                {symbol: "@3-58-inf", year: "1918", title: "3rd Battalion", sub: "58th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-58-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.58", year: "5 June 1917", title: "58th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[14]},
                {symbol: "@3-58-inf", year: "1918", title: "3rd Battalion", sub: "58th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-58-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.58", year: "5 June 1917", title: "58th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[14]},
                {symbol: "@3-58-inf", year: "1918", title: "3rd Battalion", sub: "58th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-58-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.58", year: "5 June 1917", title: "58th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[14]},
                {symbol: "@3-58-inf", year: "1918", title: "3rd Battalion", sub: "58th Infantry", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["59-inf", "12-mg"],
        links: [
          [source[1], "Army War College · Regimental origins"],
          [source[14], "Army certificate · Company B"],
          [source[3], "Gettysburg · Companies C and D"],
          [source[15], "Medical Department · Companies A and B aboard Moldavia"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "59-inf": {
        name: "59th Infantry",
        origin: "4th Infantry",
        stages: [
          {symbol: "US.48.inf.reg.4", year: "1917", title: "4th Infantry", sub: "Personnel for the new regiment", ref: source[1]},
          {symbol: "US.48.inf.reg.59", year: "June 1917", title: "59th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[3]},
          {symbol: "@59-inf", year: "1918", title: "59th Infantry", sub: "8th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.59", year: "28 Sept 1922", title: "59th Infantry", sub: "Demobilized · Vancouver Barracks", ref: source[16]}
        ],
        body: [
          ["Organization", "Men from the 4th Infantry formed the nucleus of the 59th Infantry. The 4th Infantry also supplied men to its sister regiment in the 8th Brigade."],
          ["3rd Battalion", "The 3rd Battalion attacked alongside the 1st Battalion of the 58th Infantry on 20 July 1918. Their objectives lay near Bonnes and Sommelans."],
          ["Demobilization", "The Army transferred the regiment’s personnel and equipment to the 7th Infantry in September 1922."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "59-inf-hq",
            label: "HQ Company",
            station: "59th Infantry",
            group: "Regimental companies",
            info: description["39-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.59", year: "June 1917", title: "59th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[3]}
              ],
            ref: source[11]
          },
          {
            id: "59-inf-mg",
            label: "Machine Gun Company",
            station: "59th Infantry",
            group: "Regimental companies",
            info: description["39-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.59", year: "June 1917", title: "59th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[3]}
              ],
            ref: source[11]
          },
          {
            id: "59-inf-supply",
            label: "Supply Company",
            station: "59th Infantry",
            group: "Regimental companies",
            info: description["39-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.59", year: "June 1917", title: "59th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[3]}
              ],
            ref: source[11]
          },
          {
            id: "1-59-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.59", year: "June 1917", title: "59th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[3]},
                {symbol: "@1-59-inf", year: "1918", title: "1st Battalion", sub: "59th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-59-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.59", year: "June 1917", title: "59th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[3]},
                {symbol: "@1-59-inf", year: "1918", title: "1st Battalion", sub: "59th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-59-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.59", year: "June 1917", title: "59th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[3]},
                {symbol: "@1-59-inf", year: "1918", title: "1st Battalion", sub: "59th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-59-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.59", year: "June 1917", title: "59th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[3]},
                {symbol: "@1-59-inf", year: "1918", title: "1st Battalion", sub: "59th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-59-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.59", year: "June 1917", title: "59th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[3]},
                {symbol: "@2-59-inf", year: "1918", title: "2nd Battalion", sub: "59th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-59-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.59", year: "June 1917", title: "59th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[3]},
                {symbol: "@2-59-inf", year: "1918", title: "2nd Battalion", sub: "59th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-59-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.59", year: "June 1917", title: "59th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[3]},
                {symbol: "@2-59-inf", year: "1918", title: "2nd Battalion", sub: "59th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-59-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.59", year: "June 1917", title: "59th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[3]},
                {symbol: "@2-59-inf", year: "1918", title: "2nd Battalion", sub: "59th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-59-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.59", year: "June 1917", title: "59th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[3]},
                {symbol: "@3-59-inf", year: "1918", title: "3rd Battalion", sub: "59th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-59-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.59", year: "June 1917", title: "59th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[3]},
                {symbol: "@3-59-inf", year: "1918", title: "3rd Battalion", sub: "59th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-59-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.59", year: "June 1917", title: "59th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[3]},
                {symbol: "@3-59-inf", year: "1918", title: "3rd Battalion", sub: "59th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-59-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-39-a"],
            stages: [
                {symbol: "US.48.inf.reg.59", year: "June 1917", title: "59th Infantry", sub: "Gettysburg · Pennsylvania", ref: source[3]},
                {symbol: "@3-59-inf", year: "1918", title: "3rd Battalion", sub: "59th Infantry", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["58-inf", "12-mg"],
        links: [
          [source[1], "Army War College · Regimental origins"],
          [source[3], "Gettysburg National Military Park"],
          [source[17], "Army War College · July fighting"],
          [source[16], "Clay · 59th Infantry"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "12-mg": {
        name: "12th Machine Gun Battalion",
        origin: "8th Infantry Brigade",
        stages: [
          {symbol: "US.48.inf.bde.8", year: "Dec 1917", title: "8th Infantry Brigade", sub: "Camp Greene · Parent command", ref: source[1]},
          {symbol: "@12-mg", year: "1918", title: "12th Machine Gun Battalion", sub: "8th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Brigade support", "The 12th served alongside the 58th and 59th Infantry. On the night of 16–17 July the division sent infantry battalions reinforced by machine gun companies into the French 164th Division’s sector."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "12-mg-a",
            label: "Company A",
            station: "12th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["39-inf-mg"],
            stages: [
                {symbol: "@12-mg", year: "1918", title: "12th Machine Gun Battalion", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "12-mg-b",
            label: "Company B",
            station: "12th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["39-inf-mg"],
            stages: [
                {symbol: "@12-mg", year: "1918", title: "12th Machine Gun Battalion", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "12-mg-c",
            label: "Company C",
            station: "12th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["39-inf-mg"],
            stages: [
                {symbol: "@12-mg", year: "1918", title: "12th Machine Gun Battalion", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "12-mg-d",
            label: "Company D",
            station: "12th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["39-inf-mg"],
            stages: [
                {symbol: "@12-mg", year: "1918", title: "12th Machine Gun Battalion", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["58-inf", "59-inf"],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · July deployment"],
          [source[1], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "4th Field Artillery Brigade",
        origin: "4th Field Artillery Brigade HQ",
        stages: [
          {symbol: "US.48.art.bde.4", year: "19 Nov 1917", title: "4th Field Artillery Brigade HQ", sub: "Camp Greene · North Carolina", ref: source[18]},
          {symbol: "@artillery", year: "1918", title: "4th Field Artillery Brigade", sub: "4th Division", ref: source[0]},
          {symbol: "US.48.art.bde.4", year: "1 Oct 1940", title: "4th Division Artillery", sub: "Fort Benning · Georgia", ref: source[18]}
        ],
        body: [
          ["Three origins", "The 13th and 16th Field Artillery drew men from older artillery regiments. The Army converted the 19th Cavalry into the 77th Field Artillery."],
          ["Later command", "The Army activated the reconstituted 4th Division Artillery headquarters at Fort Benning in October 1940."],
          ["1918 organization", "13th Field Artillery, 16th Field Artillery, 77th Field Artillery and the 4th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "War College · Formation"],
          [source[18], "Fort Carson · Division Artillery"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "13-fa": {
        name: "13th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "US.48.art.reg.5", year: "1917", title: "5th Field Artillery", sub: "Personnel for the new regiment", ref: source[1]},
          {symbol: "US.48.art.reg.13", year: "1 June 1917", title: "13th Field Artillery", sub: "Camp Stewart, Texas", ref: source[19]},
          {symbol: "@13-fa", year: "1918", title: "13th Field Artillery", sub: "155 mm howitzers · 4th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.13", year: "1 Mar 1921", title: "13th Field Artillery", sub: "Hawaiian Division", ref: source[19]}
        ],
        body: [
          ["Regular Army expansion", "The Army drew men from the 5th Field Artillery to form the 13th Field Artillery."],
          ["Battery A", "The 1916 authorization preceded the arrival of men and equipment. Battery A organized at Camp Stewart, Texas on 1 June 1917. The regiment left the 4th Division in October 1920."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "13-fa-hq",
            label: "HQ Company",
            station: "13th Field Artillery",
            group: "Regimental companies",
            info: description["13-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.13", year: "1 June 1917", title: "13th Field Artillery", sub: "Camp Stewart, Texas", ref: source[19]}
              ],
            ref: source[20]
          },
          {
            id: "13-fa-supply",
            label: "Supply Company",
            station: "13th Field Artillery",
            group: "Regimental companies",
            info: description["13-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.13", year: "1 June 1917", title: "13th Field Artillery", sub: "Camp Stewart, Texas", ref: source[19]}
              ],
            ref: source[20]
          },
          {
            id: "1-13-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-13-fa-a"],
            history: "The 1916 authorization preceded the arrival of men and equipment. Battery A organized at Camp Stewart, Texas on 1 June 1917. The regiment left the 4th Division in October 1920.",
            stages: [
                {symbol: "US.48.art.co.A.13", year: "1 July 1916", title: "Battery A", sub: "Constituted · 13th Field Artillery", ref: source[19]},
                {symbol: "US.48.art.co.A.13", year: "1 June 1917", title: "Battery A", sub: "Camp Stewart, Texas", ref: source[19]}
              ],
            ref: source[19]
          },
          {
            id: "1-13-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-13-fa-a"],
            history: "The Army constituted Battery B in 1916 and organized it at Camp Stewart, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.B.13", year: "1 July 1916", title: "Battery B", sub: "Constituted · 13th Field Artillery", ref: source[21]},
                {symbol: "US.48.art.co.B.13", year: "1 June 1917", title: "Battery B", sub: "Camp Stewart · Texas", ref: source[21]}
              ],
            ref: source[21]
          },
          {
            id: "2-13-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-13-fa-a"],
            history: "The Army constituted Battery C in 1916 and organized it at Camp Stewart, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.C.13", year: "1 July 1916", title: "Battery C", sub: "Constituted · 13th Field Artillery", ref: source[22]},
                {symbol: "US.48.art.co.C.13", year: "1 June 1917", title: "Battery C", sub: "Camp Stewart · Texas", ref: source[22]}
              ],
            ref: source[22]
          },
          {
            id: "2-13-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-13-fa-a"],
            history: "The Army constituted Battery D in 1916 and organized it at Camp Stewart, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.D.13", year: "1 July 1916", title: "Battery D", sub: "Constituted · 13th Field Artillery", ref: source[23]},
                {symbol: "US.48.art.co.D.13", year: "1 June 1917", title: "Battery D", sub: "Camp Stewart · Texas", ref: source[23]}
              ],
            ref: source[23]
          },
          {
            id: "3-13-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-13-fa-a"],
            history: "The Army constituted Battery E in 1916 and organized it at Camp Stewart, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.E.13", year: "1 July 1916", title: "Battery E", sub: "Constituted · 13th Field Artillery", ref: source[24]},
                {symbol: "US.48.art.co.E.13", year: "1 June 1917", title: "Battery E", sub: "Camp Stewart · Texas", ref: source[24]}
              ],
            ref: source[24]
          },
          {
            id: "3-13-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-13-fa-a"],
            history: "The Army constituted Battery F in 1916 and organized it at Camp Stewart, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.F.13", year: "1 July 1916", title: "Battery F", sub: "Constituted · 13th Field Artillery", ref: source[25]},
                {symbol: "US.48.art.co.F.13", year: "1 June 1917", title: "Battery F", sub: "Camp Stewart · Texas", ref: source[25]}
              ],
            ref: source[25]
          }
        ],
        related: ["16-fa", "77-fa", "4-mortar"],
        links: [
          [source[1], "Army War College · Regimental origins"],
          [source[19], "Army lineage · Battery A"],
          [source[0], "Army War College · Assigned units"],
          [source[20], "AEF organization tables · 1918"]
        ]
      },
      "16-fa": {
        name: "16th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.reg.8", year: "1917", title: "8th Field Artillery", sub: "Personnel for the new regiment", ref: source[1]},
          {symbol: "US.48.art.reg.16", year: "21 May 1917", title: "16th Field Artillery", sub: "Camp Robinson, Wisconsin", ref: source[26]},
          {symbol: "@16-fa", year: "1918", title: "16th Field Artillery", sub: "75 mm guns · 4th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.16", year: "24 Mar 1923", title: "16th Field Artillery", sub: "8th Division", ref: source[26]}
        ],
        body: [
          ["Regular Army expansion", "The Army drew men from the 8th Field Artillery to form the 16th Field Artillery."],
          ["Battery A", "The 1916 authorization preceded the arrival of men and equipment. Battery A organized at Camp Robinson, Wisconsin on 21 May 1917. The Army inactivated the battery at Camp Lewis in 1921 and activated it at Fort Myer in 1922."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "16-fa-hq",
            label: "HQ Company",
            station: "16th Field Artillery",
            group: "Regimental companies",
            info: description["13-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.16", year: "21 May 1917", title: "16th Field Artillery", sub: "Camp Robinson, Wisconsin", ref: source[26]}
              ],
            ref: source[20]
          },
          {
            id: "16-fa-supply",
            label: "Supply Company",
            station: "16th Field Artillery",
            group: "Regimental companies",
            info: description["13-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.16", year: "21 May 1917", title: "16th Field Artillery", sub: "Camp Robinson, Wisconsin", ref: source[26]}
              ],
            ref: source[20]
          },
          {
            id: "1-16-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-16-fa-a"],
            history: "The 1916 authorization preceded the arrival of men and equipment. Battery A organized at Camp Robinson, Wisconsin on 21 May 1917. The Army inactivated the battery at Camp Lewis in 1921 and activated it at Fort Myer in 1922.",
            stages: [
                {symbol: "US.48.art.co.A.16", year: "1 July 1916", title: "Battery A", sub: "Constituted · 16th Field Artillery", ref: source[26]},
                {symbol: "US.48.art.co.A.16", year: "21 May 1917", title: "Battery A", sub: "Camp Robinson, Wisconsin", ref: source[26]}
              ],
            ref: source[26]
          },
          {
            id: "1-16-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-16-fa-a"],
            history: "The Army constituted Battery B in 1916 and organized it at Camp Robinson, Wisconsin on 21 May 1917.",
            stages: [
                {symbol: "US.48.art.co.B.16", year: "1 July 1916", title: "Battery B", sub: "Constituted · 16th Field Artillery", ref: source[27]},
                {symbol: "US.48.art.co.B.16", year: "21 May 1917", title: "Battery B", sub: "Camp Robinson · Wisconsin", ref: source[27]}
              ],
            ref: source[27]
          },
          {
            id: "1-16-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-16-fa-a"],
            history: "The Army constituted Battery C in 1916 and organized it at Camp Robinson, Wisconsin on 21 May 1917.",
            stages: [
                {symbol: "US.48.art.co.C.16", year: "1 July 1916", title: "Battery C", sub: "Constituted · 16th Field Artillery", ref: source[28]},
                {symbol: "US.48.art.co.C.16", year: "21 May 1917", title: "Battery C", sub: "Camp Robinson · Wisconsin", ref: source[28]}
              ],
            ref: source[28]
          },
          {
            id: "2-16-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-16-fa-a"],
            history: "The Army constituted Battery D in 1916 and organized it at Camp Robinson, Wisconsin on 21 May 1917.",
            stages: [
                {symbol: "US.48.art.co.D.16", year: "1 July 1916", title: "Battery D", sub: "Constituted · 16th Field Artillery", ref: source[29]},
                {symbol: "US.48.art.co.D.16", year: "21 May 1917", title: "Battery D", sub: "Camp Robinson · Wisconsin", ref: source[29]}
              ],
            ref: source[29]
          },
          {
            id: "2-16-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-16-fa-a"],
            history: "The Army constituted Battery E in 1916 and organized it at Camp Robinson, Wisconsin on 21 May 1917.",
            stages: [
                {symbol: "US.48.art.co.E.16", year: "1 July 1916", title: "Battery E", sub: "Constituted · 16th Field Artillery", ref: source[30]},
                {symbol: "US.48.art.co.E.16", year: "21 May 1917", title: "Battery E", sub: "Camp Robinson · Wisconsin", ref: source[30]}
              ],
            ref: source[30]
          },
          {
            id: "2-16-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-16-fa-a"],
            history: "The Army constituted Battery F in 1916 and organized it at Camp Robinson, Wisconsin on 21 May 1917.",
            stages: [
                {symbol: "US.48.art.co.F.16", year: "1 July 1916", title: "Battery F", sub: "Constituted · 16th Field Artillery", ref: source[31]},
                {symbol: "US.48.art.co.F.16", year: "21 May 1917", title: "Battery F", sub: "Camp Robinson · Wisconsin", ref: source[31]}
              ],
            ref: source[31]
          }
        ],
        related: ["13-fa", "77-fa", "4-mortar"],
        links: [
          [source[1], "Army War College · Regimental origins"],
          [source[26], "Army lineage · Battery A"],
          [source[0], "Army War College · Assigned units"],
          [source[20], "AEF organization tables · 1918"]
        ]
      },
      "77-fa": {
        name: "77th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.cav.reg.19", year: "June 1917", title: "19th Cavalry", sub: "Fort Ethan Allen · Vermont", ref: source[32]},
          {symbol: "US.48.art.reg.77", year: "1 Nov 1917", title: "77th Field Artillery", sub: "Cavalry conversion", ref: source[32]},
          {symbol: "@77-fa", year: "1918", title: "77th Field Artillery", sub: "75 mm guns · 4th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.77", year: "24 Mar 1923", title: "77th Field Artillery", sub: "7th Division", ref: source[32]}
        ],
        body: [
          ["From horses to guns", "Each pair of cavalry troops formed one firing battery. The Army assigned the regiment to the 4th Division on 19 November 1917."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "77-fa-hq",
            label: "HQ Company",
            station: "77th Field Artillery",
            group: "Regimental companies",
            info: description["13-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.77", year: "1 Nov 1917", title: "77th Field Artillery", sub: "Cavalry conversion", ref: source[32]}
              ],
            ref: source[20]
          },
          {
            id: "77-fa-supply",
            label: "Supply Company",
            station: "77th Field Artillery",
            group: "Regimental companies",
            info: description["13-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.77", year: "1 Nov 1917", title: "77th Field Artillery", sub: "Cavalry conversion", ref: source[32]}
              ],
            ref: source[20]
          },
          {
            id: "1-77-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-16-fa-a"],
            history: "The Army combined Troops A and B of the 19th Cavalry on 1 November 1917 to form Battery A of the 77th Field Artillery.",
            stages: [
                {symbol: "US.48.cav.co.AB.19", year: "1917", title: "Troops A and B", sub: "19th Cavalry", ref: source[32]},
                {symbol: "US.48.art.co.A.77", year: "1 Nov 1917", title: "Battery A", sub: "77th Field Artillery", ref: source[32]}
              ],
            ref: source[32]
          },
          {
            id: "1-77-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-16-fa-a"],
            history: "The Army combined Troops C and D of the 19th Cavalry on 1 November 1917 to form Battery B of the 77th Field Artillery.",
            stages: [
                {symbol: "US.48.cav.co.CD.19", year: "1917", title: "Troops C and D", sub: "19th Cavalry", ref: source[33]},
                {symbol: "US.48.art.co.B.77", year: "1 Nov 1917", title: "Battery B", sub: "77th Field Artillery", ref: source[33]}
              ],
            ref: source[33]
          },
          {
            id: "1-77-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-16-fa-a"],
            history: "The Army combined Troops E and F of the 19th Cavalry on 1 November 1917 to form Battery C of the 77th Field Artillery.",
            stages: [
                {symbol: "US.48.cav.co.EF.19", year: "1917", title: "Troops E and F", sub: "19th Cavalry", ref: source[34]},
                {symbol: "US.48.art.co.C.77", year: "1 Nov 1917", title: "Battery C", sub: "77th Field Artillery", ref: source[34]}
              ],
            ref: source[34]
          },
          {
            id: "2-77-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-16-fa-a"],
            history: "The Army combined Troops G and H of the 19th Cavalry on 1 November 1917 to form Battery D of the 77th Field Artillery.",
            stages: [
                {symbol: "US.48.cav.co.GH.19", year: "1917", title: "Troops G and H", sub: "19th Cavalry", ref: source[35]},
                {symbol: "US.48.art.co.D.77", year: "1 Nov 1917", title: "Battery D", sub: "77th Field Artillery", ref: source[35]}
              ],
            ref: source[35]
          },
          {
            id: "2-77-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-16-fa-a"],
            history: "The Army combined Troops I and K of the 19th Cavalry on 1 November 1917 to form Battery E of the 77th Field Artillery.",
            stages: [
                {symbol: "US.48.cav.co.IK.19", year: "1917", title: "Troops I and K", sub: "19th Cavalry", ref: source[36]},
                {symbol: "US.48.art.co.E.77", year: "1 Nov 1917", title: "Battery E", sub: "77th Field Artillery", ref: source[36]}
              ],
            ref: source[36]
          },
          {
            id: "2-77-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-16-fa-a"],
            history: "The Army combined Troops L and M of the 19th Cavalry on 1 November 1917 to form Battery F of the 77th Field Artillery.",
            stages: [
                {symbol: "US.48.cav.co.LM.19", year: "1917", title: "Troops L and M", sub: "19th Cavalry", ref: source[37]},
                {symbol: "US.48.art.co.F.77", year: "1 Nov 1917", title: "Battery F", sub: "77th Field Artillery", ref: source[37]}
              ],
            ref: source[37]
          }
        ],
        related: ["13-fa", "16-fa", "4-mortar"],
        links: [
          [source[32], "Battery A · Army certificate"],
          [source[33], "Battery B · Army lineage"],
          [source[34], "Battery C · Army lineage"],
          [source[35], "Battery D · Army lineage"],
          [source[36], "Battery E · Army lineage"],
          [source[37], "Battery F · Army lineage"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[20], "AEF organization tables · 1918"]
        ]
      },
      "4-mortar": {
        name: "4th Trench Mortar Battery",
        origin: "4th Field Artillery Brigade",
        stages: [
          {symbol: "US.48.art.bde.4", year: "Dec 1917", title: "4th Field Artillery Brigade", sub: "Parent command · Camp Greene", ref: source[1]},
          {symbol: "@4-mortar", year: "1918", title: "4th Trench Mortar Battery", sub: "4th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Brigade battery", "The 4th Trench Mortar Battery served directly under brigade headquarters alongside two light field artillery regiments, the 16th and 77th, and one heavy regiment, the 13th."],
          ["Detached service", "The brigade trained at Camp de Souge before going to the Vesle sector with the 77th Division in August. These dates describe the brigade as a whole."]
        ],
        caption: "",
        rows: [
          {
            id: "4-mortar-battery",
            label: "Mortar Battery",
            station: "4th Field Artillery Brigade",
            group: "Wartime organization",
            info: description["4-mortar-battery"],
            stages: [
                {symbol: "US.48.art.bde.4", year: "Dec 1917", title: "4th Field Artillery Brigade", sub: "Parent command · Camp Greene", ref: source[1]}
              ],
            ref: source[20]
          }
        ],
        related: ["13-fa", "16-fa", "77-fa"],
        links: [
          [source[15], "Medical Department · Assigned artillery"],
          [source[38], "Army War College · Brigade service"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[20], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "4th Division",
        stages: [
          {symbol: "@hq", year: "10 December 1917", title: "4th Division", sub: "Camp Greene, North Carolina", ref: source[0]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "4th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Direct support", "The 10th Machine Gun Battalion, 4th Engineers and 8th Field Signal Battalion answered to division headquarters. The engineers arrived in France ahead of the infantry. The signal battalion rejoined the division in June."]
        ],
        rows: [],
        links: [
          [source[0], "Army War College · Division troops"],
          [source[9], "Army War College · Training in France"],
          [source[1], "Army War College · Formation and movements"]
        ]
      },
      "10-mg": {
        name: "10th Machine Gun Battalion",
        origin: "4th Division",
        stages: [
          {symbol: "US.48.inf.div.4", year: "Dec 1917", title: "4th Division", sub: "Parent command · Camp Greene", ref: source[1]},
          {symbol: "@10-mg", year: "1918", title: "10th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Division machine guns", "The 10th reported directly to division headquarters. The 11th and 12th served the two infantry brigades."],
          ["Company evidence", "The Army’s veterans survey catalogs Sgt. John P. Hardesty under Company D and lists his diary and the battalion’s account of the Meuse-Argonne offensive. The two motorized company diagrams illustrate the table of organization. The survey entry alone cannot establish a transfer to either of those companies."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "10-mg-a",
            label: "Company A",
            station: "10th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["10-mg-a"],
            stages: [
                {symbol: "@10-mg", year: "1918", title: "10th Machine Gun Battalion", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "10-mg-b",
            label: "Company B",
            station: "10th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["10-mg-a"],
            stages: [
                {symbol: "@10-mg", year: "1918", title: "10th Machine Gun Battalion", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["4-eng", "8-sig"],
        links: [
          [source[0], "Army War College · Divisional troops"],
          [source[39], "Army veterans survey · John P. Hardesty"],
          [source[1], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "4-eng": {
        name: "4th Engineers",
        origin: "Provisional engineer battalion",
        stages: [
          {symbol: "US.34.eng.bn", year: "31 Dec 1861", title: "Provisional engineer battalion", sub: "Washington · D.C.", ref: source[40]},
          {symbol: "US.48.eng.reg.2", year: "1916", title: "2nd Regiment of Engineers", sub: "Regular Army", ref: source[40]},
          {symbol: "@4-eng", year: "1918", title: "4th Engineers", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.eng.bn.4", year: "19 Oct 1939", title: "4th Engineer Battalion", sub: "Regiment redesignated", ref: source[40]}
        ],
        body: [
          ["Engineer lineage", "The Washington battalion split in 1901. Its 2nd Battalion became a regiment in 1916. The next expansion produced the 4th Regiment of Engineers (21 May – 20 June 1917). The Army shortened the name on 29 August 1917 and assigned it to the 4th Division on 1 January 1918."],
          ["Company A", "The Army inactivated the regiment at Camp Lewis in 1921. It brought back Company A at Fort Bragg in 1922 and again at Fort Benning in 1933."],
          ["Operations", "The engineers and their train reached Bordeaux on 13 May. The regiment helped prepare defenses near Crouttes in June."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-4-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-4-eng-a"],
            history: "The Army inactivated the regiment at Camp Lewis in 1921. It brought back Company A at Fort Bragg in 1922 and again at Fort Benning in 1933.",
            stages: [
                {symbol: "US.48.eng.reg.4", year: "21 May – 20 June 1917", title: "4th Regiment of Engineers", sub: "Parent regiment", ref: source[40]}
              ],
            ref: source[40]
          },
          {
            id: "1-4-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-4-eng-a"],
            stages: [
                {symbol: "@4-eng", year: "1918", title: "4th Engineers", sub: "Parent unit · 4th Division", ref: source[0]},
                {symbol: "@1-4-eng", year: "1918", title: "1st Battalion", sub: "4th Engineers", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "1-4-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-4-eng-a"],
            stages: [
                {symbol: "@4-eng", year: "1918", title: "4th Engineers", sub: "Parent unit · 4th Division", ref: source[0]},
                {symbol: "@1-4-eng", year: "1918", title: "1st Battalion", sub: "4th Engineers", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "2-4-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-4-eng-a"],
            stages: [
                {symbol: "@4-eng", year: "1918", title: "4th Engineers", sub: "Parent unit · 4th Division", ref: source[0]},
                {symbol: "@2-4-eng", year: "1918", title: "2nd Battalion", sub: "4th Engineers", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "2-4-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-4-eng-a"],
            stages: [
                {symbol: "@4-eng", year: "1918", title: "4th Engineers", sub: "Parent unit · 4th Division", ref: source[0]},
                {symbol: "@2-4-eng", year: "1918", title: "2nd Battalion", sub: "4th Engineers", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "2-4-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-4-eng-a"],
            stages: [
                {symbol: "@4-eng", year: "1918", title: "4th Engineers", sub: "Parent unit · 4th Division", ref: source[0]},
                {symbol: "@2-4-eng", year: "1918", title: "2nd Battalion", sub: "4th Engineers", ref: source[0]}
              ],
            ref: source[7]
          }
        ],
        related: ["4-eng-train"],
        links: [
          [source[40], "Army certificate · Engineer lineage"],
          [source[1], "Army War College · Overseas movement"],
          [source[9], "Army War College · Operations in France"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "AEF organization tables · 1918"]
        ]
      },
      "8-sig": {
        name: "8th Field Signal Battalion",
        origin: "Signal Corps battalion",
        stages: [
          {symbol: "US.48.sig.bn", year: "1 July 1916", title: "Signal Corps battalion", sub: "Constituted in the Regular Army", ref: source[41]},
          {symbol: "US.48.sig.bn.8", year: "25 July 1917", title: "8th Field Battalion", sub: "Presidio of Monterey · California", ref: source[41]},
          {symbol: "@8-sig", year: "1918", title: "8th Field Signal Battalion", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.sig.co.4", year: "17 Feb 1921", title: "4th Signal Company", sub: "Battalion reorganized", ref: source[41]}
        ],
        body: [
          ["Field signals", "The Army changed the name to 8th Field Signal Battalion on 3 August 1917. It assigned the battalion to the 4th Division on 19 November 1917."],
          ["Signal company", "The battalion rejoined the division on 17 June 1918. The postwar company later transferred to the 6th Division and became the 6th Signal Company in 1940."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "8-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["8-sig-a"],
            history: "The Army veterans survey lists Lyle Barthel with Company A. His papers include letters and postcards from July 1917 to March 1919.",
            stages: [
                {symbol: "US.48.sig.bn.8", year: "25 July 1917", title: "8th Field Battalion", sub: "Parent battalion · Monterey", ref: source[41]}
              ],
            ref: source[39]
          },
          {
            id: "8-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["8-sig-b"],
            stages: [
                {symbol: "@8-sig", year: "1918", title: "8th Field Signal Battalion", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "8-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["8-sig-c"],
            stages: [
                {symbol: "@8-sig", year: "1918", title: "8th Field Signal Battalion", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[7]
          }
        ],
        related: ["10-mg", "4-eng"],
        links: [
          [source[41], "Army lineage series · Signal Corps"],
          [source[9], "Army War College · France"],
          [source[39], "Army veterans survey · Lyle Barthel"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[7], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "4th Division",
        stages: [
          {symbol: "@hq", year: "10 December 1917", title: "4th Division", sub: "Camp Greene, North Carolina", ref: source[0]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "4th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Separate crossings", "The engineer train sailed with its regiment on 30 April. Other trains crossed in May. The ammunition train joined the artillery for training while the medical units assembled near Meaux."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Overseas movement"],
          [source[38], "Army War College · Artillery detachments"],
          [source[15], "Medical Department · 4th Division"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "4-mp": {
        name: "4th Train Headquarters and Military Police",
        origin: "4th Division",
        stages: [
          {symbol: "US.48.inf.div.4", year: "Dec 1917", title: "4th Division", sub: "Parent command · Camp Greene", ref: source[1]},
          {symbol: "@4-mp", year: "1918", title: "4th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Train headquarters", "The 1918 order of battle grouped military police with train headquarters. The division’s separate headquarters troop appears under division headquarters."],
          ["A later headquarters", "In 1921 the former headquarters troop became part of the combined headquarters and military police company. Its certificate explicitly excludes the military police platoon, so the troop’s later brigade lineage does not establish either police company’s succession."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "4-mp-1",
            label: "1st MP Company",
            station: "4th Train Headquarters and Military Police",
            group: "Military police",
            info: description["4-mp-1"],
            stages: [
                {symbol: "@4-mp", year: "1918", title: "4th Train Headquarters and Military Police", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "4-mp-2",
            label: "2nd MP Company",
            station: "4th Train Headquarters and Military Police",
            group: "Military police",
            info: description["4-mp-1"],
            stages: [
                {symbol: "@4-mp", year: "1918", title: "4th Train Headquarters and Military Police", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[7]
          }
        ],
        links: [
          [source[0], "Army War College · Train headquarters"],
          [source[6], "Army certificate · Headquarters troop"],
          [source[1], "Army War College · Formation and movements"],
          [source[7], "AEF organization tables · 1918"]
        ]
      },
      "4-ammo": {
        name: "4th Ammunition Train",
        origin: "4th Field Artillery Brigade",
        stages: [
          {symbol: "US.48.art.bde.4", year: "1918", title: "4th Field Artillery Brigade", sub: "Training partner · Camp de Souge", ref: source[38]},
          {symbol: "@4-ammo", year: "1918", title: "4th Ammunition Train", sub: "Division trains", ref: source[0]},
          {symbol: "US.48.ammo.unit.4", year: "26 Aug 1927", title: "4th Ammunition Train", sub: "Fourth Corps Area", ref: source[42]}
        ],
        body: [
          ["Artillery support", "The train trained with the artillery at Camp de Souge and supported the 77th Division in August. In October elements served with the 3rd and 5th Divisions."],
          ["After occupation duty", "The train returned from Germany aboard the Antigone in July 1919. It went inactive at Camp Lewis in September 1921. Organized Reserve personnel staffed it in 1927."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "4-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["4-ammo-a"],
            stages: [
                {symbol: "@4-ammo", year: "1918", title: "4th Ammunition Train", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "4-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["4-ammo-a"],
            stages: [
                {symbol: "@4-ammo", year: "1918", title: "4th Ammunition Train", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "4-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["4-ammo-a"],
            stages: [
                {symbol: "@4-ammo", year: "1918", title: "4th Ammunition Train", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "4-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["4-ammo-a"],
            stages: [
                {symbol: "@4-ammo", year: "1918", title: "4th Ammunition Train", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "4-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["4-ammo-e"],
            stages: [
                {symbol: "@4-ammo", year: "1918", title: "4th Ammunition Train", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "4-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["4-ammo-e"],
            stages: [
                {symbol: "@4-ammo", year: "1918", title: "4th Ammunition Train", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "4-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["4-ammo-g"],
            stages: [
                {symbol: "@4-ammo", year: "1918", title: "4th Ammunition Train", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[7]
          }
        ],
        links: [
          [source[38], "Army War College · Detachments"],
          [source[42], "Clay · Ammunition train"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[7], "AEF organization tables · 1918"]
        ]
      },
      "4-supply": {
        name: "4th Supply Train",
        origin: "Camp Greene · North Carolina",
        stages: [
          {symbol: "US.48.sup.unit.4", year: "Dec 1917", title: "4th Supply Train", sub: "Camp Greene · North Carolina", ref: source[43]},
          {symbol: "@4-supply", year: "1918", title: "4th Supply Train", sub: "Division trains", ref: source[0]},
          {symbol: "US.48.sup.unit.4", year: "29 Jan 1926", title: "4th Division Quartermaster Train", sub: "Consolidation", ref: source[43]},
          {symbol: "US.48.sup.bn.1.4", year: "1 May 1936", title: "1st Battalion HQ", sub: "4th Quartermaster Regiment", ref: source[43]}
        ],
        body: [
          ["Transport", "The train rejoined the division near Meaux on 17 June 1918."],
          ["Quartermaster reorganization", "Men and equipment from the train helped organize its successor in 1921 at Camp Lewis. The Army demobilized the train, then reconstituted and consolidated it with the quartermaster train in January 1926. Organized Reserve personnel staffed its headquarters at New Orleans."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "4-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["4-supply-a"],
            stages: [
                {symbol: "@4-supply", year: "1918", title: "4th Supply Train", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "4-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["4-supply-a"],
            stages: [
                {symbol: "@4-supply", year: "1918", title: "4th Supply Train", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "4-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["4-supply-a"],
            stages: [
                {symbol: "@4-supply", year: "1918", title: "4th Supply Train", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "4-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["4-supply-a"],
            stages: [
                {symbol: "@4-supply", year: "1918", title: "4th Supply Train", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "4-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["4-supply-a"],
            stages: [
                {symbol: "@4-supply", year: "1918", title: "4th Supply Train", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "4-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["4-supply-a"],
            stages: [
                {symbol: "@4-supply", year: "1918", title: "4th Supply Train", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[7]
          }
        ],
        links: [
          [source[43], "Clay · Division Quartermaster Train"],
          [source[9], "Army War College · Overseas movement"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[7], "AEF organization tables · 1918"]
        ]
      },
      "4-eng-train": {
        name: "4th Engineer Train",
        origin: "4th Engineers",
        stages: [
          {symbol: "US.48.eng.reg.4", year: "1918", title: "4th Engineers", sub: "Parent regiment", ref: source[1]},
          {symbol: "@4-eng-train", year: "1918", title: "4th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Engineer transport", "The train sailed from New York with the 4th Engineers on 30 April 1918 and reached Bordeaux on 13 May, ahead of most of the infantry."]
        ],
        caption: "",
        rows: [
          {
            id: "4-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["4-eng-train-train"],
            stages: [
                {symbol: "US.48.eng.reg.4", year: "1918", title: "4th Engineers", sub: "Parent regiment", ref: source[1]}
              ],
            ref: source[7]
          }
        ],
        related: ["4-eng"],
        links: [
          [source[1], "Army War College · Engineer train"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "AEF organization tables · 1918"]
        ]
      },
      "4-san": {
        name: "4th Sanitary Train",
        origin: "Ambulance and hospital units",
        stages: [
          {symbol: "US.48.med.unit", year: "1918", title: "Ambulance and hospital units", sub: "4th Division · Medical service", ref: source[0]},
          {symbol: "@4-san", year: "1918", title: "4th Sanitary Train", sub: "Division trains", ref: source[0]},
          {symbol: "US.48.med.reg.4", year: "12 Feb 1921", title: "4th Medical Regiment", sub: "Camp Lewis", ref: source[44]}
        ],
        body: [
          ["Medical service", "The train joined the division at Meaux in June. Field Hospital 33 treated sick patients at Château Montebise from 22 June until 6 July."],
          ["Return home", "After occupation duty in Germany, the train came home on the Mount Vernon in August 1919. The Army reorganized it at Camp Lewis as a medical regiment in 1921."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 33 and Field Hospital 33 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "4-san-amb-19",
            label: "Ambulance Co. 19",
            station: "4th Sanitary Train",
            group: "Ambulance companies",
            info: description["4-san-amb-19"],
            stages: [
                {symbol: "@4-san", year: "1918", title: "4th Sanitary Train", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "4-san-amb-21",
            label: "Ambulance Co. 21",
            station: "4th Sanitary Train",
            group: "Ambulance companies",
            info: description["4-san-amb-19"],
            stages: [
                {symbol: "@4-san", year: "1918", title: "4th Sanitary Train", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "4-san-amb-28",
            label: "Ambulance Co. 28",
            station: "4th Sanitary Train",
            group: "Ambulance companies",
            info: description["4-san-amb-19"],
            stages: [
                {symbol: "@4-san", year: "1918", title: "4th Sanitary Train", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "4-san-amb-33",
            label: "Ambulance Co. 33",
            station: "Sommedieue · September 1918",
            group: "Ambulance companies",
            info: description["4-san-amb-33"],
            history: "Ambulance Company 33 moved to Sommedieue separately from the remainder of the train.",
            stages: [
                {symbol: "@4-san", year: "1918", title: "4th Sanitary Train", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[45]
          },
          {
            id: "4-hosp-fh-19",
            label: "Field Hospital 19",
            station: "4th Sanitary Train",
            group: "Field hospitals",
            info: description["4-hosp-fh-19"],
            stages: [
                {symbol: "@4-san", year: "1918", title: "4th Sanitary Train", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "4-hosp-fh-21",
            label: "Field Hospital 21",
            station: "Lemmes · September 1918",
            group: "Field hospitals",
            info: description["4-hosp-fh-19"],
            history: "Field Hospital 21 opened near Lemmes for the division’s sick.",
            stages: [
                {symbol: "@4-san", year: "1918", title: "4th Sanitary Train", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[45]
          },
          {
            id: "4-hosp-fh-28",
            label: "Field Hospital 28",
            station: "Haudainville · September 1918",
            group: "Field hospitals",
            info: description["4-hosp-fh-19"],
            history: "Field Hospital 28 admitted all types of patients and operated division triage at Haudainville.",
            stages: [
                {symbol: "@4-san", year: "1918", title: "4th Sanitary Train", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[45]
          },
          {
            id: "4-hosp-fh-33",
            label: "Field Hospital 33",
            station: "Rambluzin · September 1918",
            group: "Field hospitals",
            info: description["4-hosp-fh-33"],
            history: "Field Hospital 33 reinforced the Fifth Corps gas hospital at Rambluzin during the Saint-Mihiel operation.",
            stages: [
                {symbol: "@4-san", year: "1918", title: "4th Sanitary Train", sub: "Parent unit · 4th Division", ref: source[0]}
              ],
            ref: source[45]
          }
        ],
        links: [
          [source[15], "Medical Department · Combat divisions"],
          [source[44], "Clay · Medical regiment"],
          [source[45], "Medical Department · Saint-Mihiel"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[7], "AEF organization tables · 1918"],
          [source[46], "U.S. Army Medical Department · U.S. Army Medical Department, divisional medical service, chapter IV"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[47]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[47]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[47]}
              ],
            ref: source[47]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[47], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
