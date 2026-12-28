// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=217",
    /* 1 */ "https://www.worldwar1centennial.org/images/official-bulletin/pdf/17-12/1-173-December-01-1917-ww1-official-bulletin.pdf#page=7",
    /* 2 */ "https://minnesotanationalguard.ng.mil/wp-content/uploads/2021/06/34th-infantry-division-history.pdf#page=1",
    /* 3 */ "https://www.legis.iowa.gov/docs/publications/REDBK/860886.pdf#page=9",
    /* 4 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=221",
    /* 5 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=259",
    /* 6 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/Transportation/1133d%20Transportation%20Company.pdf?ver=qY0glPobQI98JCwXjqSVFQ%3D%3D#page=2",
    /* 7 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/DivisionAndCombinedArmsBrigades/Headquarters%20and%20Headquarters%20Company%201st%20Brigade%20Combat%20Team%2034th%20Infantry%20Division.pdf?ver=iNVKNvRl5uJzzg1rUu7Fzg%3D%3D#page=2",
    /* 8 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=219",
    /* 9 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 10 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=453",
    /* 11 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 12 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=346",
    /* 13 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=452",
    /* 14 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 15 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/06/Iowa-1938-Part-2-of-4.pdf#page=2",
    /* 16 */ "https://campcodydeming.wordpress.com/2026/06/28/this-regiment-of-nebraskans-at-camp-cody-is-one-of-the-best-in-the-federal-service/",
    /* 17 */ "https://www.negenweb.net/NEOtoe/warbook/warbook_WWI_Otoe_county.pdf",
    /* 18 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=347",
    /* 19 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/06/Iowa-1938-Part-2-of-4.pdf#page=27",
    /* 20 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=434",
    /* 21 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=435",
    /* 22 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 23 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/06/Iowa-1938-Part-4-of-4.pdf#page=24",
    /* 24 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/06/Iowa-1938-Part-4-of-4.pdf#page=28",
    /* 25 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/06/Iowa-1938-Part-2-of-4.pdf#page=9",
    /* 26 */ "https://genealogytrails.com/neb/garden/military_countypartinworldwar.htm",
    /* 27 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 28 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "133-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "133-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "133-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-133-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "125-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "125-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-125-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-126-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "109-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "125-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-109-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "109-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "109-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "109-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "109-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "109-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "109-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "109-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "109-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "109-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "109-san-amb-133": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "109-san-amb-136": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "109-hosp-fh-133": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "109-hosp-fh-136": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 34,
    name: "34th Division",
    subtitle: "Sandstorm Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "67th Infantry Brigade", ["133-inf", "134-inf", "126-mg"]],
        ["brigade-2", "68th Infantry Brigade", ["135-inf", "136-inf", "127-mg"]],
        ["artillery", "59th Field Artillery Brigade", ["125-fa", "126-fa", "127-fa", "109-mortar"]],
        ["troop-title", "Division troops", ["125-mg", "109-eng", "109-sig"]],
        ["trains", "Division trains", ["109-mp", "109-ammo", "109-supply", "109-eng-train", "109-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "67th Brigade", "68th Brigade", "59th Artillery", "Division troops", "Trains"],
    notes: [
        "The 34th trained at Camp Cody and supplied replacements twice. The diagrams show the authorized division before its units dispersed in France. The New Mexico nickname was Sandstorm. Red Bull is the name familiar from later service.",
        "The December 1917 War Department table identifies the units assigned at reorganization. Later accounts also record personnel moving to other commands.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
        [source[2], "Minnesota Guard · History of the 34th"],
        [source[3], "Iowa in the World War · State units and federal designations"],
        [source[4], "Army War College · Assignments in France and return"],
        [source[5], "Army order of battle · Interwar reorganization"],
        [source[6], "Army lineage certificate · Mason City companies"],
        [source[7], "Army lineage certificate · Stillwater Guards"],
        [source[8], "Army War College · Formation and movements"],
        [source[9], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/d34-division.svg",
    markers: {
      "hq": "../US%20Divisions/1918/34ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/34ID/units/brigade-1.png",
      "133-inf": "../US%20Divisions/1918/34ID/units/133-inf.png",
      "1-133-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20133%20IN%20RGT.png",
      "2-133-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20133%20IN%20RGT.png",
      "3-133-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20133%20IN%20RGT.png",
      "134-inf": "../US%20Divisions/1918/34ID/units/134-inf.png",
      "1-134-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20134%20IN%20RGT.png",
      "2-134-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20134%20IN%20RGT.png",
      "3-134-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20134%20IN%20RGT.png",
      "126-mg": "../US%20Divisions/1918/34ID/units/126-mg.png",
      "brigade-2": "../US%20Divisions/1918/34ID/units/brigade-2.png",
      "135-inf": "../US%20Divisions/1918/34ID/units/135-inf.png",
      "1-135-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20135%20IN%20RGT.png",
      "2-135-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20135%20IN%20RGT.png",
      "3-135-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20135%20IN%20RGT.png",
      "136-inf": "../US%20Divisions/1918/34ID/units/136-inf.png",
      "1-136-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20136%20IN%20RGT.png",
      "2-136-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20136%20IN%20RGT.png",
      "3-136-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20136%20IN%20RGT.png",
      "127-mg": "../US%20Divisions/1918/34ID/units/127-mg.png",
      "artillery": "../US%20Divisions/1918/34ID/units/artillery.png",
      "125-fa": "../US%20Divisions/1918/34ID/units/125-fa.png",
      "1-125-fa": "../US%20Divisions/1918/34ID/units/1-125-fa.png",
      "2-125-fa": "../US%20Divisions/1918/34ID/units/2-125-fa.png",
      "3-125-fa": "../US%20Divisions/1918/34ID/units/3-125-fa.png",
      "126-fa": "../US%20Divisions/1918/34ID/units/126-fa.png",
      "1-126-fa": "../US%20Divisions/1918/34ID/units/1-126-fa.png",
      "2-126-fa": "../US%20Divisions/1918/34ID/units/2-126-fa.png",
      "127-fa": "../US%20Divisions/1918/34ID/units/127-fa.png",
      "1-127-fa": "../US%20Divisions/1918/34ID/units/1-127-fa.png",
      "2-127-fa": "../US%20Divisions/1918/34ID/units/2-127-fa.png",
      "3-127-fa": "../US%20Divisions/1918/34ID/units/3-127-fa.png",
      "109-mortar": "../US%20Divisions/1918/34ID/units/109-mortar.png",
      "trains": "../US%20Divisions/1918/34ID/units/trains.png",
      "109-mp": "../US%20Divisions/1918/34ID/units/109-mp.png",
      "109-ammo": "../US%20Divisions/1918/34ID/units/109-ammo.png",
      "109-supply": "../US%20Divisions/1918/34ID/units/109-supply.png",
      "109-eng-train": "../US%20Divisions/1918/34ID/units/109-eng-train.png",
      "109-san": "../US%20Divisions/1918/34ID/units/109-san.png",
      "troop-title": "../US%20Divisions/1918/34ID/units/troop-title.png",
      "125-mg": "../US%20Divisions/1918/34ID/units/125-mg.png",
      "109-eng": "../US%20Divisions/1918/34ID/units/109-eng.png",
      "1-109-eng": "../US%20Divisions/1918/34ID/units/1-109-eng.png",
      "2-109-eng": "../US%20Divisions/1918/34ID/units/2-109-eng.png",
      "109-sig": "../US%20Divisions/1918/34ID/units/109-sig.png",
      "hq-troop": "../US%20Divisions/1918/34ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "34th Division",
        origin: "Five state Guards",
        stages: [
          {symbol: "US.48.inf.unit", year: "18 July 1917", title: "Five state Guards", sub: "Iowa, Minnesota, Nebraska and the Dakotas", ref: source[8]},
          {symbol: "US.48.inf.div.34", year: "Aug 1917", title: "34th Division", sub: "Camp Cody · Deming, New Mexico", ref: source[8]},
          {symbol: "@hq", year: "1918", title: "34th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "IA.48.hq.div.34", year: "14 July 1924", title: "34th Division", sub: "Council Bluffs · Iowa", ref: source[5]}
        ],
        body: [
          ["Camp Cody", "Maj. Gen. Augustus Blocksom assumed command on 25 August 1917. The division reorganized between 28 September and 5 October. Dust storms around Deming gave it the nickname Sandstorm."],
          ["A replacement division", "In June 1918 the Army sent most trained men overseas as replacements. The rebuilt division crossed in September and October. On 29 October the Army ordered another reduction. At Le Mans, fourteen officers and ninety-five enlisted men kept the records of headquarters, infantry, machine gun units and military police."],
          ["Rebuilding at home", "The record cadre demobilized at Camp Grant on 18 February 1919. The interwar division drew on Iowa, Minnesota and both Dakotas. Nebraska’s 134th Infantry went to the 35th Division."],
          ["1918 order of battle", "The 34th Division’s support units spread across France in autumn 1918. Soldiers of the 109th Engineers served at stations from Saint-Nazaire to Lyon."]
        ],
        rows: [],
        links: [
          [source[2], "Minnesota National Guard · Sandstorm Division"],
          [source[4], "Army War College · Assignments in France and return"],
          [source[10], "Army order of battle · Nebraska reassignment"],
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[5], "34th Division · 14 July 1924"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "Troop A",
        stages: [
          {symbol: "IA.48.cav.co.A.1", year: "1917", title: "Troop A", sub: "1st Iowa Cavalry", ref: source[1]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "34th Division headquarters", ref: source[0]}
        ],
        body: [
          ["Iowa cavalry", "The 1st Iowa Cavalry arrived at Camp Cody on 29 September 1917. The War Department assigned Troop A to headquarters and listed Troop B among the sources of the 125th Machine Gun Battalion."]
        ],
        caption: "",
        rows: [
          {
            id: "hq-troop-troop",
            label: "HQ Troop",
            station: "Iowa National Guard",
            group: "Wartime organization",
            info: description["hq-troop-troop"],
            history: "The division headquarters troop came from Troop A of the 1st Iowa Cavalry.",
            stages: [
                {symbol: "IA.48.cav.co.A.1", year: "1917", title: "Troop A", sub: "1st Iowa Cavalry", ref: source[1]}
              ],
            ref: source[1]
          }
        ],
        links: [
          [source[3], "Iowa in the World War · State units and federal designations"],
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "67th Infantry Brigade",
        origin: "1st Iowa Brigade",
        stages: [
          {symbol: "IA.48.hq.bde.1", year: "1917", title: "1st Iowa Brigade", sub: "Iowa National Guard", ref: source[3]},
          {symbol: "@brigade-1", year: "1918", title: "67th Infantry Brigade", sub: "34th Division", ref: source[0]},
          {symbol: "IA.48.inf.bde.67", year: "1922", title: "67th Infantry Brigade", sub: "Council Bluffs · Iowa", ref: source[12]}
        ],
        body: [
          ["Iowa and Nebraska", "The 1st Iowa Brigade staff reached Camp Cody on 25 August and became the 67th Brigade headquarters. The Army combined Iowa and Nebraska units under its command. The staff later joined the record cadre at Le Mans."],
          ["1918 organization", "133rd Infantry, 134th Infantry and the 126th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[4], "Army War College · Assignments in France and return"],
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[3], "1st Iowa Brigade · 1917"],
          [source[12], "67th Infantry Brigade · 1922"]
        ]
      },
      "133-inf": {
        name: "133rd Infantry",
        origin: "1st Iowa Infantry",
        stages: [
          {symbol: "IA.48.inf.reg.1", year: "1917", title: "1st Iowa Infantry", sub: "Iowa National Guard", ref: source[1]},
          {symbol: "@133-inf", year: "1918", title: "133rd Infantry", sub: "67th Infantry Brigade", ref: source[0]},
          {symbol: "IA.48.inf.reg.133", year: "11 July 1921", title: "133rd Infantry", sub: "Iowa City · Iowa", ref: source[13]}
        ],
        body: [
          ["1–2 October 1917", "The regiment arrived at Camp Cody in two groups. In France it reached Saint-Selve on 8 October 1918. The Army reduced it to a cadre in November. Iowa restored the designation in July 1921 by renumbering a new state regiment."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "133-inf-hq",
            label: "HQ Company",
            station: "133rd Infantry",
            group: "Regimental companies",
            info: description["133-inf-hq"],
            stages: [
                {symbol: "@133-inf", year: "1918", title: "133rd Infantry", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "133-inf-mg",
            label: "Machine Gun Company",
            station: "133rd Infantry",
            group: "Regimental companies",
            info: description["133-inf-mg"],
            stages: [
                {symbol: "@133-inf", year: "1918", title: "133rd Infantry", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "133-inf-supply",
            label: "Supply Company",
            station: "133rd Infantry",
            group: "Regimental companies",
            info: description["133-inf-supply"],
            stages: [
                {symbol: "@133-inf", year: "1918", title: "133rd Infantry", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-133-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@133-inf", year: "1918", title: "133rd Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@1-133-inf", year: "1918", title: "1st Battalion", sub: "133rd Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-133-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@133-inf", year: "1918", title: "133rd Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@1-133-inf", year: "1918", title: "1st Battalion", sub: "133rd Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-133-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@133-inf", year: "1918", title: "133rd Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@1-133-inf", year: "1918", title: "1st Battalion", sub: "133rd Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-133-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@133-inf", year: "1918", title: "133rd Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@1-133-inf", year: "1918", title: "1st Battalion", sub: "133rd Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-133-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@133-inf", year: "1918", title: "133rd Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@2-133-inf", year: "1918", title: "2nd Battalion", sub: "133rd Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-133-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@133-inf", year: "1918", title: "133rd Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@2-133-inf", year: "1918", title: "2nd Battalion", sub: "133rd Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-133-g",
            label: "Company G",
            station: "Waterloo · Iowa",
            group: "2nd Battalion",
            info: description["1-133-a"],
            history: "Waterloo’s company served on the border as Company G. Sixty men left the company in August 1917 before the 1st Iowa took the number 133.",
            stages: [
                {symbol: "IA.46.inf.co.L.53", year: "May 1912", title: "Company L", sub: "53rd Iowa · Waterloo", ref: source[15]},
                {symbol: "IA.48.inf.co.G.1", year: "4 July 1915", title: "Company G", sub: "1st Iowa Infantry", ref: source[15]}
              ],
            ref: source[15]
          },
          {
            id: "2-133-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@133-inf", year: "1918", title: "133rd Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@2-133-inf", year: "1918", title: "2nd Battalion", sub: "133rd Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "3-133-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@133-inf", year: "1918", title: "133rd Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@3-133-inf", year: "1918", title: "3rd Battalion", sub: "133rd Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "3-133-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@133-inf", year: "1918", title: "133rd Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@3-133-inf", year: "1918", title: "3rd Battalion", sub: "133rd Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "3-133-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@133-inf", year: "1918", title: "133rd Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@3-133-inf", year: "1918", title: "3rd Battalion", sub: "133rd Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "3-133-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@133-inf", year: "1918", title: "133rd Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@3-133-inf", year: "1918", title: "3rd Battalion", sub: "133rd Infantry", ref: source[0]}
              ],
            ref: source[14]
          }
        ],
        related: ["134-inf", "126-mg"],
        links: [
          [source[3], "Iowa in the World War · State units and federal designations"],
          [source[15], "Iowa Guard · Waterloo companies"],
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[14], "AEF organization tables · 1918"],
          [source[13], "133rd Infantry · 11 July 1921"]
        ]
      },
      "134-inf": {
        name: "134th Infantry",
        origin: "5th Nebraska Infantry",
        stages: [
          {symbol: "NE.48.inf.reg.5", year: "1917", title: "5th Nebraska Infantry", sub: "Also Company C, 6th Nebraska", ref: source[1]},
          {symbol: "@134-inf", year: "1918", title: "134th Infantry", sub: "67th Infantry Brigade", ref: source[0]},
          {symbol: "NE.48.inf.reg.134", year: "1921", title: "134th Infantry", sub: "Omaha · 35th Division", ref: source[10]}
        ],
        body: [
          ["Colonel H. J. Paul", "The 5th Nebraska furnished the regiment, joined by Company C of the 6th. A December 1917 report identified Colonel Paul and his staff at Camp Cody. After demobilization at Camp Grant the Army reassigned the regiment to the 35th Division."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "134-inf-hq",
            label: "HQ Company",
            station: "134th Infantry",
            group: "Regimental companies",
            info: description["133-inf-hq"],
            stages: [
                {symbol: "@134-inf", year: "1918", title: "134th Infantry", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "134-inf-mg",
            label: "Machine Gun Company",
            station: "134th Infantry",
            group: "Regimental companies",
            info: description["133-inf-mg"],
            stages: [
                {symbol: "@134-inf", year: "1918", title: "134th Infantry", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "134-inf-supply",
            label: "Supply Company",
            station: "Capt. H. C. Stein",
            group: "Regimental companies",
            info: description["133-inf-supply"],
            history: "The El Paso Herald identifies H. C. Stein as the supply company captain. He had joined the 5th Nebraska as a private after resigning his earlier commission.",
            stages: [
                {symbol: "NE.48.sup.co..134", year: "6 Dec 1917", title: "Supply Company", sub: "134th Infantry · Camp Cody", ref: source[16]}
              ],
            ref: source[16]
          },
          {
            id: "1-134-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@134-inf", year: "1918", title: "134th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@1-134-inf", year: "1918", title: "1st Battalion", sub: "134th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-134-b",
            label: "Company B",
            station: "Nebraska volunteers",
            group: "1st Battalion",
            info: description["1-133-a"],
            history: "Otoe County records place Carl Berry in Company B before his personal transfer to Company B of the 102nd Infantry.",
            stages: [
                {symbol: "NE.48.inf.co.B.134", year: "1917", title: "Company B", sub: "134th Infantry · Camp Cody", ref: source[17]}
              ],
            ref: source[17]
          },
          {
            id: "1-134-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@134-inf", year: "1918", title: "134th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@1-134-inf", year: "1918", title: "1st Battalion", sub: "134th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-134-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@134-inf", year: "1918", title: "134th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@1-134-inf", year: "1918", title: "1st Battalion", sub: "134th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-134-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@134-inf", year: "1918", title: "134th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@2-134-inf", year: "1918", title: "2nd Battalion", sub: "134th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-134-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@134-inf", year: "1918", title: "134th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@2-134-inf", year: "1918", title: "2nd Battalion", sub: "134th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-134-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@134-inf", year: "1918", title: "134th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@2-134-inf", year: "1918", title: "2nd Battalion", sub: "134th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-134-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@134-inf", year: "1918", title: "134th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@2-134-inf", year: "1918", title: "2nd Battalion", sub: "134th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "3-134-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@134-inf", year: "1918", title: "134th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@3-134-inf", year: "1918", title: "3rd Battalion", sub: "134th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "3-134-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@134-inf", year: "1918", title: "134th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@3-134-inf", year: "1918", title: "3rd Battalion", sub: "134th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "3-134-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@134-inf", year: "1918", title: "134th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@3-134-inf", year: "1918", title: "3rd Battalion", sub: "134th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "3-134-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@134-inf", year: "1918", title: "134th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@3-134-inf", year: "1918", title: "3rd Battalion", sub: "134th Infantry", ref: source[0]}
              ],
            ref: source[14]
          }
        ],
        related: ["133-inf", "126-mg"],
        links: [
          [source[16], "El Paso Herald · Nebraska at Camp Cody, 6 December 1917"],
          [source[17], "Otoe County · Individual service records"],
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[14], "AEF organization tables · 1918"],
          [source[10], "134th Infantry · 1921"]
        ]
      },
      "126-mg": {
        name: "126th Machine Gun Battalion",
        origin: "2nd Battalion",
        stages: [
          {symbol: "IA+NE.48.inf.bn.2.2", year: "1917", title: "2nd Battalion", sub: "2nd Iowa Infantry · With Nebraska gunners", ref: source[1]},
          {symbol: "@126-mg", year: "1918", title: "126th Machine Gun Battalion", sub: "67th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Brigade machine guns", "The 2nd Battalion, 2nd Iowa Infantry and the 6th Nebraska’s machine gun company furnished the battalion. Its remaining men went into the divisional record cadre or to other assignments in France."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "126-mg-a",
            label: "Company A",
            station: "126th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["133-inf-mg"],
            stages: [
                {symbol: "@126-mg", year: "1918", title: "126th Machine Gun Battalion", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "126-mg-b",
            label: "Company B",
            station: "126th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["133-inf-mg"],
            stages: [
                {symbol: "@126-mg", year: "1918", title: "126th Machine Gun Battalion", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "126-mg-c",
            label: "Company C",
            station: "126th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["133-inf-mg"],
            stages: [
                {symbol: "@126-mg", year: "1918", title: "126th Machine Gun Battalion", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "126-mg-d",
            label: "Company D",
            station: "126th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["133-inf-mg"],
            stages: [
                {symbol: "@126-mg", year: "1918", title: "126th Machine Gun Battalion", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[14]
          }
        ],
        related: ["133-inf", "134-inf"],
        links: [
          [source[4], "Army War College · Assignments in France and return"],
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[14], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "68th Infantry Brigade",
        origin: "Minnesota Brigade",
        stages: [
          {symbol: "MN.48.hq.bde", year: "1917", title: "Minnesota Brigade", sub: "Headquarters · National Guard", ref: source[1]},
          {symbol: "@brigade-2", year: "1918", title: "68th Infantry Brigade", sub: "34th Division", ref: source[0]},
          {symbol: "ND.48.inf.bde.68", year: "1928", title: "68th Infantry Brigade", sub: "Valley City · North Dakota", ref: source[18]}
        ],
        body: [
          ["Two Minnesota regiments", "Minnesota’s brigade staff supplied headquarters on 25 August. The 1st and 2nd Minnesota formed its infantry. The Army War College also lists the 2nd Squadron of the 1st South Dakota Cavalry among the contributors."],
          ["1918 organization", "135th Infantry, 136th Infantry and the 127th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[18], "68th Infantry Brigade · 1928"]
        ]
      },
      "135-inf": {
        name: "135th Infantry",
        origin: "1st Minnesota Infantry",
        stages: [
          {symbol: "MN.48.inf.reg.1", year: "1917", title: "1st Minnesota Infantry", sub: "Minnesota National Guard", ref: source[1]},
          {symbol: "@135-inf", year: "1918", title: "135th Infantry", sub: "68th Infantry Brigade", ref: source[0]},
          {symbol: "MN.48.inf.reg.135", year: "21 Nov 1921", title: "135th Infantry", sub: "Minneapolis · Minnesota", ref: source[10]}
        ],
        body: [
          ["From Minnesota to France", "The 1st Minnesota entered the 68th Brigade as the 135th. The Army reduced its headquarters to a cadre at Le Mans. In 1921 the Minnesota Guard again gave its 1st Infantry the number 135."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "135-inf-hq",
            label: "HQ Company",
            station: "135th Infantry",
            group: "Regimental companies",
            info: description["133-inf-hq"],
            stages: [
                {symbol: "@135-inf", year: "1918", title: "135th Infantry", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "135-inf-mg",
            label: "Machine Gun Company",
            station: "135th Infantry",
            group: "Regimental companies",
            info: description["133-inf-mg"],
            stages: [
                {symbol: "@135-inf", year: "1918", title: "135th Infantry", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "135-inf-supply",
            label: "Supply Company",
            station: "135th Infantry",
            group: "Regimental companies",
            info: description["133-inf-supply"],
            stages: [
                {symbol: "@135-inf", year: "1918", title: "135th Infantry", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-135-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@135-inf", year: "1918", title: "135th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@1-135-inf", year: "1918", title: "1st Battalion", sub: "135th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-135-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@135-inf", year: "1918", title: "135th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@1-135-inf", year: "1918", title: "1st Battalion", sub: "135th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-135-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@135-inf", year: "1918", title: "135th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@1-135-inf", year: "1918", title: "1st Battalion", sub: "135th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-135-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@135-inf", year: "1918", title: "135th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@1-135-inf", year: "1918", title: "1st Battalion", sub: "135th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-135-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@135-inf", year: "1918", title: "135th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@2-135-inf", year: "1918", title: "2nd Battalion", sub: "135th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-135-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@135-inf", year: "1918", title: "135th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@2-135-inf", year: "1918", title: "2nd Battalion", sub: "135th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-135-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@135-inf", year: "1918", title: "135th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@2-135-inf", year: "1918", title: "2nd Battalion", sub: "135th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-135-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@135-inf", year: "1918", title: "135th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@2-135-inf", year: "1918", title: "2nd Battalion", sub: "135th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "3-135-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@135-inf", year: "1918", title: "135th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@3-135-inf", year: "1918", title: "3rd Battalion", sub: "135th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "3-135-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@135-inf", year: "1918", title: "135th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@3-135-inf", year: "1918", title: "3rd Battalion", sub: "135th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "3-135-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@135-inf", year: "1918", title: "135th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@3-135-inf", year: "1918", title: "3rd Battalion", sub: "135th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "3-135-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@135-inf", year: "1918", title: "135th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@3-135-inf", year: "1918", title: "3rd Battalion", sub: "135th Infantry", ref: source[0]}
              ],
            ref: source[14]
          }
        ],
        related: ["136-inf", "127-mg"],
        links: [
          [source[4], "Army War College · Assignments in France and return"],
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[14], "AEF organization tables · 1918"],
          [source[10], "135th Infantry · 21 Nov 1921"]
        ]
      },
      "136-inf": {
        name: "136th Infantry",
        origin: "2nd Minnesota Infantry",
        stages: [
          {symbol: "MN.48.inf.reg.2", year: "1917", title: "2nd Minnesota Infantry", sub: "Minnesota National Guard", ref: source[1]},
          {symbol: "@136-inf", year: "1918", title: "136th Infantry", sub: "68th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["The other Minnesota regiment", "The 2nd Minnesota became the 136th at Camp Cody. Like the 135th, it furnished replacements. In November 1918 its records joined those of the other infantry regiments in the division cadre at Le Mans."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "136-inf-hq",
            label: "HQ Company",
            station: "136th Infantry",
            group: "Regimental companies",
            info: description["133-inf-hq"],
            stages: [
                {symbol: "@136-inf", year: "1918", title: "136th Infantry", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "136-inf-mg",
            label: "Machine Gun Company",
            station: "136th Infantry",
            group: "Regimental companies",
            info: description["133-inf-mg"],
            stages: [
                {symbol: "@136-inf", year: "1918", title: "136th Infantry", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "136-inf-supply",
            label: "Supply Company",
            station: "136th Infantry",
            group: "Regimental companies",
            info: description["133-inf-supply"],
            stages: [
                {symbol: "@136-inf", year: "1918", title: "136th Infantry", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-136-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@136-inf", year: "1918", title: "136th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@1-136-inf", year: "1918", title: "1st Battalion", sub: "136th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-136-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@136-inf", year: "1918", title: "136th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@1-136-inf", year: "1918", title: "1st Battalion", sub: "136th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-136-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@136-inf", year: "1918", title: "136th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@1-136-inf", year: "1918", title: "1st Battalion", sub: "136th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-136-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@136-inf", year: "1918", title: "136th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@1-136-inf", year: "1918", title: "1st Battalion", sub: "136th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-136-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@136-inf", year: "1918", title: "136th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@2-136-inf", year: "1918", title: "2nd Battalion", sub: "136th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-136-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@136-inf", year: "1918", title: "136th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@2-136-inf", year: "1918", title: "2nd Battalion", sub: "136th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-136-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@136-inf", year: "1918", title: "136th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@2-136-inf", year: "1918", title: "2nd Battalion", sub: "136th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-136-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@136-inf", year: "1918", title: "136th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@2-136-inf", year: "1918", title: "2nd Battalion", sub: "136th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "3-136-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@136-inf", year: "1918", title: "136th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@3-136-inf", year: "1918", title: "3rd Battalion", sub: "136th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "3-136-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@136-inf", year: "1918", title: "136th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@3-136-inf", year: "1918", title: "3rd Battalion", sub: "136th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "3-136-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@136-inf", year: "1918", title: "136th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@3-136-inf", year: "1918", title: "3rd Battalion", sub: "136th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "3-136-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-133-a"],
            stages: [
                {symbol: "@136-inf", year: "1918", title: "136th Infantry", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@3-136-inf", year: "1918", title: "3rd Battalion", sub: "136th Infantry", ref: source[0]}
              ],
            ref: source[14]
          }
        ],
        related: ["135-inf", "127-mg"],
        links: [
          [source[4], "Army War College · Assignments in France and return"],
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[14], "AEF organization tables · 1918"]
        ]
      },
      "127-mg": {
        name: "127th Machine Gun Battalion",
        origin: "3rd Battalion",
        stages: [
          {symbol: "IA+NE.48.inf.bn.3.2", year: "1917", title: "3rd Battalion", sub: "2nd Iowa Infantry and attached gunners", ref: source[1]},
          {symbol: "@127-mg", year: "1918", title: "127th Machine Gun Battalion", sub: "68th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Three contributions", "The War Department listed Troop C, 1st Iowa Cavalry, the 4th Nebraska Infantry’s machine gun company and the 3rd Battalion, 2nd Iowa Infantry. Iowa’s review follows the Le Mars company into Company B."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "127-mg-a",
            label: "Company A",
            station: "127th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["133-inf-mg"],
            stages: [
                {symbol: "@127-mg", year: "1918", title: "127th Machine Gun Battalion", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "127-mg-b",
            label: "Company B",
            station: "Le Mars · Iowa",
            group: "Machine gun companies",
            info: description["133-inf-mg"],
            history: "The Le Mars company sent sixty-eight men to the 3rd Iowa before going to Camp Cody. The remaining organization became Company B of the 127th. Iowa later distributed its men among units of the 133rd Infantry.",
            stages: [
                {symbol: "IA.48.inf.co.K.56", year: "9 Dec 1913", title: "Company K", sub: "56th Iowa · Le Mars", ref: source[19]},
                {symbol: "IA.48.inf.co.K.2", year: "1916", title: "Company K", sub: "Mexican border · Brownsville", ref: source[19]}
              ],
            ref: source[19]
          },
          {
            id: "127-mg-c",
            label: "Company C",
            station: "127th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["133-inf-mg"],
            stages: [
                {symbol: "@127-mg", year: "1918", title: "127th Machine Gun Battalion", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "127-mg-d",
            label: "Company D",
            station: "127th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["133-inf-mg"],
            stages: [
                {symbol: "@127-mg", year: "1918", title: "127th Machine Gun Battalion", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[14]
          }
        ],
        related: ["135-inf", "136-inf"],
        links: [
          [source[19], "Iowa Guard · Le Mars company"],
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[14], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "59th Field Artillery Brigade",
        origin: "Camp Cody · New Mexico",
        stages: [
          {symbol: "IA+MN+NE.48.art.bde.59", year: "1 Oct 1917", title: "59th Field Artillery Brigade", sub: "Camp Cody · New Mexico", ref: source[8]},
          {symbol: "@artillery", year: "1918", title: "59th Field Artillery Brigade", sub: "34th Division", ref: source[0]}
        ],
        body: [
          ["Training apart from the infantry", "The brigade moved to Fort Sill on 2 July 1918. In France the main body trained at Saint-Laurent-de-Médoc while the mortars went to Vitrey. Brigade headquarters demobilized at Camp Dodge on 24 January 1919."],
          ["1918 organization", "125th Field Artillery, 126th Field Artillery, 127th Field Artillery and the 109th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[4], "Army War College · Assignments in France and return"],
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"]
        ]
      },
      "125-fa": {
        name: "125th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "MN.38.inf.reg.3", year: "15 Apr 1887", title: "3rd Minnesota Infantry", sub: "St. Paul · Reserve National Guard", ref: source[20]},
          {symbol: "MN.45.inf.reg.14", year: "May 1898", title: "14th Minnesota Volunteers", sub: "Federal service · St. Paul", ref: source[20]},
          {symbol: "MN.45.inf.reg.3", year: "1900", title: "3rd Minnesota Infantry", sub: "Duluth · Minnesota Guard", ref: source[20]},
          {symbol: "@125-fa", year: "1918", title: "125th Field Artillery", sub: "155 mm howitzers · 59th Field Artillery Brigade", ref: source[0]},
          {symbol: "MN.48.art.reg.125", year: "24 July 1924", title: "125th Field Artillery", sub: "Duluth · Minnesota", ref: source[21]}
        ],
        body: [
          ["Infantry to artillery", "The 3rd Minnesota served at the border in 1916. On 1 October 1917 it converted into the 125th Field Artillery. Its machine gun company went to the 125th Machine Gun Battalion. The Army’s 1918 table traces the artillery regiment from horse-drawn three-inch guns through motorized six-inch weapons to 155 mm howitzers."],
          ["Duluth", "After demobilization at Camp Dodge on 22 January 1919, Minnesota reorganized the regiment between 1921 and 1926."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "125-fa-hq",
            label: "HQ Company",
            station: "125th Field Artillery",
            group: "Regimental companies",
            info: description["125-fa-hq"],
            stages: [
                {symbol: "@125-fa", year: "1918", title: "125th Field Artillery", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "125-fa-supply",
            label: "Supply Company",
            station: "125th Field Artillery",
            group: "Regimental companies",
            info: description["125-fa-supply"],
            stages: [
                {symbol: "@125-fa", year: "1918", title: "125th Field Artillery", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "1-125-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-125-fa-a"],
            stages: [
                {symbol: "@125-fa", year: "1918", title: "125th Field Artillery", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@1-125-fa", year: "1918", title: "1st Battalion", sub: "125th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "1-125-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-125-fa-a"],
            stages: [
                {symbol: "@125-fa", year: "1918", title: "125th Field Artillery", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@1-125-fa", year: "1918", title: "1st Battalion", sub: "125th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "2-125-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-125-fa-a"],
            stages: [
                {symbol: "@125-fa", year: "1918", title: "125th Field Artillery", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@2-125-fa", year: "1918", title: "2nd Battalion", sub: "125th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "2-125-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-125-fa-a"],
            stages: [
                {symbol: "@125-fa", year: "1918", title: "125th Field Artillery", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@2-125-fa", year: "1918", title: "2nd Battalion", sub: "125th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "3-125-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-125-fa-a"],
            stages: [
                {symbol: "@125-fa", year: "1918", title: "125th Field Artillery", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@3-125-fa", year: "1918", title: "3rd Battalion", sub: "125th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "3-125-fa-f",
            label: "Battery F",
            station: "Stillwater · Minnesota",
            group: "3rd Battalion",
            info: description["1-125-fa-a"],
            history: "The Stillwater Guards returned as Company K, 1st Minnesota in 1883. After service in the 13th Volunteers and reassignment to the 3rd Minnesota, the company became Battery F on 1 October 1917.",
            stages: [
                {symbol: "MN.33.inf.co.B.1", year: "29 Apr 1861", title: "Stillwater Guards", sub: "Company B · 1st Minnesota Volunteers", ref: source[7]},
                {symbol: "MN.45.inf.co.K.13", year: "1898", title: "Company K", sub: "13th Minnesota Volunteers", ref: source[7]},
                {symbol: "MN.48.inf.co.K.3", year: "1916", title: "Company K", sub: "3rd Minnesota Infantry", ref: source[7]}
              ],
            ref: source[7]
          }
        ],
        related: ["126-fa", "127-fa", "109-mortar"],
        links: [
          [source[7], "Army lineage certificate · Stillwater Guards"],
          [source[21], "Army lineage series · Return to Duluth"],
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[22], "AEF organization tables · 1918"],
          [source[20], "3rd Minnesota Infantry · 15 Apr 1887"]
        ]
      },
      "126-fa": {
        name: "126th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "IA.48.art.reg.1", year: "1917", title: "1st Iowa Field Artillery", sub: "Iowa National Guard", ref: source[1]},
          {symbol: "@126-fa", year: "1918", title: "126th Field Artillery", sub: "75 mm guns · 59th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Iowa gunners", "The regiment came to Camp Cody on 2 October 1917. It trained in Oklahoma before embarkation and landed in Scotland. In France it trained separately at Camp de Souge before rejoining the brigade near Bordeaux."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "126-fa-hq",
            label: "HQ Company",
            station: "126th Field Artillery",
            group: "Regimental companies",
            info: description["125-fa-hq"],
            stages: [
                {symbol: "@126-fa", year: "1918", title: "126th Field Artillery", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "126-fa-supply",
            label: "Supply Company",
            station: "126th Field Artillery",
            group: "Regimental companies",
            info: description["125-fa-supply"],
            stages: [
                {symbol: "@126-fa", year: "1918", title: "126th Field Artillery", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "1-126-fa-a",
            label: "Battery A",
            station: "Iowa National Guard",
            group: "1st Battalion",
            info: description["1-126-fa-a"],
            history: "Iowa converted Company A into a field artillery battery in 1914. It served at Brownsville before assignment to the 126th.",
            stages: [
                {symbol: "IA.48.inf.co.A.54", year: "Before 1914", title: "Company A", sub: "54th Iowa Infantry", ref: source[23]},
                {symbol: "IA.48.art.co.A.1", year: "2 Feb 1914", title: "Battery A", sub: "1st Iowa Field Artillery", ref: source[23]}
              ],
            ref: source[23]
          },
          {
            id: "1-126-fa-b",
            label: "Battery B",
            station: "Iowa National Guard",
            group: "1st Battalion",
            info: description["1-126-fa-a"],
            history: "The company served at Jacksonville in 1898, resumed its earlier 54th Iowa designation in 1902 and converted to field artillery in 1915.",
            stages: [
                {symbol: "IA.38.inf.co.B.54", year: "1878", title: "Company B", sub: "54th Iowa", ref: source[24]},
                {symbol: "IA.38.inf.co.B.2", year: "1881", title: "Company B", sub: "2nd Iowa Infantry", ref: source[24]},
                {symbol: "IA.48.art.co.B.1", year: "1915", title: "Battery B", sub: "1st Iowa Field Artillery", ref: source[24]}
              ],
            ref: source[24]
          },
          {
            id: "1-126-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-126-fa-a"],
            stages: [
                {symbol: "@126-fa", year: "1918", title: "126th Field Artillery", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@1-126-fa", year: "1918", title: "1st Battalion", sub: "126th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "2-126-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-126-fa-a"],
            stages: [
                {symbol: "@126-fa", year: "1918", title: "126th Field Artillery", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@2-126-fa", year: "1918", title: "2nd Battalion", sub: "126th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "2-126-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-126-fa-a"],
            stages: [
                {symbol: "@126-fa", year: "1918", title: "126th Field Artillery", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@2-126-fa", year: "1918", title: "2nd Battalion", sub: "126th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "2-126-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-126-fa-a"],
            stages: [
                {symbol: "@126-fa", year: "1918", title: "126th Field Artillery", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@2-126-fa", year: "1918", title: "2nd Battalion", sub: "126th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          }
        ],
        related: ["125-fa", "127-fa", "109-mortar"],
        links: [
          [source[3], "Iowa in the World War · State units and federal designations"],
          [source[4], "Army War College · Assignments in France and return"],
          [source[23], "Iowa Guard · Batteries A and B"],
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[22], "AEF organization tables · 1918"]
        ]
      },
      "127-fa": {
        name: "127th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "NE.48.inf.reg.4", year: "1917", title: "4th Nebraska Infantry", sub: "Less the machine gun company", ref: source[1]},
          {symbol: "@127-fa", year: "1918", title: "127th Field Artillery", sub: "155 mm howitzers · 59th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Nebraska heavy artillery", "The 4th Nebraska converted into one of the brigade’s heavy regiments. Its machine gun company joined the 127th Machine Gun Battalion under the infantry brigade. The two organizations shared a number and served different commands."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "127-fa-hq",
            label: "HQ Company",
            station: "127th Field Artillery",
            group: "Regimental companies",
            info: description["125-fa-hq"],
            stages: [
                {symbol: "@127-fa", year: "1918", title: "127th Field Artillery", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "127-fa-supply",
            label: "Supply Company",
            station: "127th Field Artillery",
            group: "Regimental companies",
            info: description["125-fa-supply"],
            stages: [
                {symbol: "@127-fa", year: "1918", title: "127th Field Artillery", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "1-127-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-125-fa-a"],
            stages: [
                {symbol: "@127-fa", year: "1918", title: "127th Field Artillery", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@1-127-fa", year: "1918", title: "1st Battalion", sub: "127th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "1-127-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-125-fa-a"],
            stages: [
                {symbol: "@127-fa", year: "1918", title: "127th Field Artillery", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@1-127-fa", year: "1918", title: "1st Battalion", sub: "127th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "2-127-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-125-fa-a"],
            stages: [
                {symbol: "@127-fa", year: "1918", title: "127th Field Artillery", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@2-127-fa", year: "1918", title: "2nd Battalion", sub: "127th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "2-127-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-125-fa-a"],
            stages: [
                {symbol: "@127-fa", year: "1918", title: "127th Field Artillery", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@2-127-fa", year: "1918", title: "2nd Battalion", sub: "127th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "3-127-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-125-fa-a"],
            stages: [
                {symbol: "@127-fa", year: "1918", title: "127th Field Artillery", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@3-127-fa", year: "1918", title: "3rd Battalion", sub: "127th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "3-127-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-125-fa-a"],
            stages: [
                {symbol: "@127-fa", year: "1918", title: "127th Field Artillery", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@3-127-fa", year: "1918", title: "3rd Battalion", sub: "127th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          }
        ],
        related: ["125-fa", "126-fa", "109-mortar"],
        links: [
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[22], "AEF organization tables · 1918"]
        ]
      },
      "109-mortar": {
        name: "109th Trench Mortar Battery",
        origin: "Headquarters and Supply Companies",
        stages: [
          {symbol: "IA.48.inf.co..2", year: "1917", title: "Headquarters and Supply Companies", sub: "2nd Iowa Infantry", ref: source[1]},
          {symbol: "@109-mortar", year: "1918", title: "109th Trench Mortar Battery", sub: "59th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["From the 2nd Iowa", "The two regimental companies formed the trench mortar battery. In October 1918 it trained at Vitrey. It sailed from Brest on 30 December, six days after the other artillery left Bordeaux."]
        ],
        caption: "",
        rows: [
          {
            id: "109-mortar-battery",
            label: "Mortar Battery",
            station: "2nd Iowa Infantry",
            group: "Wartime organization",
            info: description["109-mortar-battery"],
            history: "Headquarters Company and Supply Company combined at Camp Cody to provide the battery.",
            stages: [
                {symbol: "IA.48.inf.co..2", year: "1917", title: "Headquarters and Supply Companies", sub: "2nd Iowa Infantry", ref: source[1]}
              ],
            ref: source[1]
          }
        ],
        related: ["125-fa", "126-fa", "127-fa"],
        links: [
          [source[4], "Army War College · Assignments in France and return"],
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[22], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "34th Division",
        stages: [
          {symbol: "US.48.inf.div.34", year: "Aug 1917", title: "34th Division", sub: "Camp Cody · Deming, New Mexico", ref: source[8]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "34th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Division assignments", "The divisional machine guns, engineers and signal battalion had different assignments after the division broke up. The engineers remained on construction work while the signal troops moved to their branch’s replacement depot."]
        ],
        rows: [],
        links: [
          [source[4], "Army War College · Assignments in France and return"],
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"]
        ]
      },
      "125-mg": {
        name: "125th Machine Gun Battalion",
        origin: "1st Battalion",
        stages: [
          {symbol: "IA+MN.48.inf.bn.1.2", year: "1917", title: "1st Battalion", sub: "2nd Iowa Infantry · With cavalry and gunners", ref: source[1]},
          {symbol: "@125-mg", year: "1918", title: "125th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Three state formations", "Troop B of the 1st Iowa Cavalry, the machine gun company of the 3rd Minnesota and the 1st Battalion of the 2nd Iowa furnished the divisional battalion."],
          ["Company letters", "The Army certificate follows Mason City’s Company D through a change of letter in January 1918. Iowa’s account also records men of Company C joining Company D."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "125-mg-a",
            label: "Company A",
            station: "Mason City · Iowa",
            group: "Machine gun companies",
            info: description["125-mg-a"],
            history: "The line passes through the Mason City Zouaves, the 6th and 4th Iowa and the 52nd Volunteers. Company A of the 56th became Company A of the 2nd in 1915 and Company A of the 125th on 1 October 1917.",
            stages: [
                {symbol: "IA.34.inf.co.B.32", year: "1862", title: "Company B", sub: "32nd Iowa Volunteers · Mason City", ref: source[6]},
                {symbol: "IA.45.inf.co.A.52", year: "1898", title: "Company A", sub: "52nd Iowa Volunteers", ref: source[6]},
                {symbol: "IA.48.inf.co.A.2", year: "4 July 1915", title: "Company A", sub: "2nd Iowa Infantry", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "125-mg-b",
            label: "Company B",
            station: "Mason City · Iowa",
            group: "Machine gun companies",
            info: description["125-mg-a"],
            history: "Annex 1 of the Army certificate dates the change from Company D to Company B to 1 January 1918.",
            stages: [
                {symbol: "IA.45.inf.co.D.56", year: "1903", title: "Company D", sub: "56th Iowa Infantry", ref: source[6]},
                {symbol: "IA.48.inf.co.D.2", year: "1915", title: "Company D", sub: "2nd Iowa Infantry", ref: source[6]},
                {symbol: "IA.48.mg.co.D.125", year: "1 Oct 1917", title: "Company D", sub: "125th Machine Gun Battalion", ref: source[6]}
              ],
            ref: source[6]
          }
        ],
        related: ["109-eng", "109-sig"],
        links: [
          [source[6], "Army lineage certificate · 1133rd Transportation Company and Annex 1"],
          [source[25], "Iowa Guard · Company C and Company D"],
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[14], "AEF organization tables · 1918"]
        ]
      },
      "109-eng": {
        name: "109th Engineers",
        origin: "Iowa and Nebraska battalions",
        stages: [
          {symbol: "IA+NE.48.eng.bn", year: "1917", title: "Iowa and Nebraska battalions", sub: "Iowa Engineers and 6th Nebraska Infantry", ref: source[1]},
          {symbol: "@109-eng", year: "1918", title: "109th Engineers", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Construction in France", "Iowa supplied its engineer battalion. Nebraska contributed the 2nd Battalion, headquarters and supply companies of its 6th Infantry. The regiment went to Mesves-Bulcy on 7 October 1918 and stayed in France into June 1919."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-109-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-109-eng-a"],
            stages: [
                {symbol: "@109-eng", year: "1918", title: "109th Engineers", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@1-109-eng", year: "1918", title: "1st Battalion", sub: "109th Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-109-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-109-eng-a"],
            stages: [
                {symbol: "@109-eng", year: "1918", title: "109th Engineers", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@1-109-eng", year: "1918", title: "1st Battalion", sub: "109th Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-109-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-109-eng-a"],
            stages: [
                {symbol: "@109-eng", year: "1918", title: "109th Engineers", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@1-109-eng", year: "1918", title: "1st Battalion", sub: "109th Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-109-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-109-eng-a"],
            stages: [
                {symbol: "@109-eng", year: "1918", title: "109th Engineers", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@2-109-eng", year: "1918", title: "2nd Battalion", sub: "109th Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-109-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-109-eng-a"],
            stages: [
                {symbol: "@109-eng", year: "1918", title: "109th Engineers", sub: "Parent unit · 34th Division", ref: source[0]},
                {symbol: "@2-109-eng", year: "1918", title: "2nd Battalion", sub: "109th Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-109-eng-f",
            label: "Company F",
            station: "Chadron and Lewellen",
            group: "2nd Battalion",
            info: description["1-109-eng-a"],
            history: "Company H reached Camp Cody on 17 September. Sixty-five men of Company I and forty of Company F joined it to form the new engineer company. Its men worked at the Mesves Hospital Center.",
            stages: [
                {symbol: "NE.48.inf.co.H.6", year: "June 1917", title: "Company H", sub: "6th Nebraska · Chadron and Lewellen", ref: source[26]}
              ],
            ref: source[26]
          }
        ],
        related: ["109-eng-train"],
        links: [
          [source[4], "Army War College · Assignments in France and return"],
          [source[26], "Garden County · Company H to Company F"],
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "109-sig": {
        name: "109th Field Signal Battalion",
        origin: "State signal companies",
        stages: [
          {symbol: "NE+IA.48.sig.unit", year: "1917", title: "State signal companies", sub: "Nebraska wire and Iowa outpost troops", ref: source[1]},
          {symbol: "@109-sig", year: "1918", title: "109th Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Wire, outpost and radio", "The War Department named state predecessors for the wire and outpost companies. It left the radio company’s origin open. The battalion moved to the Signal Corps replacement depot at Cour-Cheverny in November."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "109-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["109-sig-a"],
            stages: [
                {symbol: "@109-sig", year: "1918", title: "109th Field Signal Battalion", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "109-sig-b",
            label: "Company B",
            station: "Wire · Nebraska",
            group: "Signal companies",
            info: description["109-sig-b"],
            history: "Nebraska Signal Corps Company B supplied the wire company.",
            stages: [
                {symbol: "NE.48.sig.co.B", year: "1917", title: "Company B", sub: "Nebraska Signal Corps", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "109-sig-c",
            label: "Company C",
            station: "Outpost · Iowa",
            group: "Signal companies",
            info: description["109-sig-c"],
            history: "Iowa’s Company C reached Camp Cody on 2 October and provided the outpost company.",
            stages: [
                {symbol: "IA.48.sig.co.C", year: "1917", title: "Company C", sub: "Iowa Signal Corps", ref: source[1]}
              ],
            ref: source[3]
          }
        ],
        related: ["125-mg", "109-eng"],
        links: [
          [source[4], "Army War College · Assignments in France and return"],
          [source[3], "Iowa in the World War · State units and federal designations"],
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "34th Division",
        stages: [
          {symbol: "US.48.inf.div.34", year: "Aug 1917", title: "34th Division", sub: "Camp Cody · Deming, New Mexico", ref: source[8]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "34th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Separate assignments", "Ammunition companies went to Camp de Souge, the supply train to Nantes and the engineer train to Mesves-Bulcy. The sanitary train kept its own record cadre at Le Mans."]
        ],
        rows: [],
        links: [
          [source[4], "Army War College · Assignments in France and return"],
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"]
        ]
      },
      "109-mp": {
        name: "109th Train Headquarters and Military Police",
        origin: "1st Battalion",
        stages: [
          {symbol: "NE.48.inf.bn.1.6", year: "1917", title: "1st Battalion", sub: "6th Nebraska Infantry · Less C and D", ref: source[1]},
          {symbol: "@109-mp", year: "1918", title: "109th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["The 6th Nebraska split", "The remainder of the 1st Battalion furnished train headquarters and military police. Company C went to the 134th Infantry and Company D to the sanitary train. The police joined the record cadre at Le Mans."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "109-mp-1",
            label: "1st MP Company",
            station: "109th Train Headquarters and Military Police",
            group: "Military police",
            info: description["109-mp-1"],
            stages: [
                {symbol: "@109-mp", year: "1918", title: "109th Train Headquarters and Military Police", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "109-mp-2",
            label: "2nd MP Company",
            station: "109th Train Headquarters and Military Police",
            group: "Military police",
            info: description["109-mp-1"],
            stages: [
                {symbol: "@109-mp", year: "1918", title: "109th Train Headquarters and Military Police", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        links: [
          [source[4], "Army War College · Assignments in France and return"],
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "109-ammo": {
        name: "109th Ammunition Train",
        origin: "Iowa Ammunition Train",
        stages: [
          {symbol: "IA.48.ammo.unit", year: "1917", title: "Iowa Ammunition Train", sub: "With Troop D, 1st Iowa Cavalry", ref: source[1]},
          {symbol: "@109-ammo", year: "1918", title: "109th Ammunition Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Motor and horse sections", "Iowa’s ammunition train and Troop D furnished this organization. The two transport sections reached Camp de Souge in October 1918. The horse section returned in January 1919. The motor battalion sailed for home in June."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "109-ammo-a",
            label: "Company A",
            station: "Motor transport",
            group: "Ammunition companies",
            info: description["109-ammo-a"],
            history: "Iowa records the motor section at Camp Cody on 28 September 1917. The state return identifies the section as a whole and gives no earlier letter for this company.",
            stages: [
                {symbol: "IA.48.ammo.unit", year: "1917", title: "Motor section", sub: "Iowa Ammunition Train · Parent section", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "109-ammo-b",
            label: "Company B",
            station: "Motor transport",
            group: "Ammunition companies",
            info: description["109-ammo-a"],
            history: "Iowa records the motor section at Camp Cody on 28 September 1917. The state return identifies the section as a whole and gives no earlier letter for this company.",
            stages: [
                {symbol: "IA.48.ammo.unit", year: "1917", title: "Motor section", sub: "Iowa Ammunition Train · Parent section", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "109-ammo-c",
            label: "Company C",
            station: "Motor transport",
            group: "Ammunition companies",
            info: description["109-ammo-a"],
            history: "Iowa records the motor section at Camp Cody on 28 September 1917. The state return identifies the section as a whole and gives no earlier letter for this company.",
            stages: [
                {symbol: "IA.48.ammo.unit", year: "1917", title: "Motor section", sub: "Iowa Ammunition Train · Parent section", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "109-ammo-d",
            label: "Company D",
            station: "Motor transport",
            group: "Ammunition companies",
            info: description["109-ammo-a"],
            history: "Iowa records the motor section at Camp Cody on 28 September 1917. The state return identifies the section as a whole and gives no earlier letter for this company.",
            stages: [
                {symbol: "IA.48.ammo.unit", year: "1917", title: "Motor section", sub: "Iowa Ammunition Train · Parent section", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "109-ammo-e",
            label: "Company E",
            station: "Horse-drawn",
            group: "Ammunition companies",
            info: description["109-ammo-e"],
            history: "Iowa records the horse section at Camp Cody on 29 September 1917. The state return identifies the section as a whole and gives no earlier letter for this company.",
            stages: [
                {symbol: "IA.48.ammo.unit", year: "1917", title: "Horse section", sub: "Iowa Ammunition Train · Parent section", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "109-ammo-f",
            label: "Company F",
            station: "Horse-drawn",
            group: "Ammunition companies",
            info: description["109-ammo-e"],
            history: "Iowa records the horse section at Camp Cody on 29 September 1917. The state return identifies the section as a whole and gives no earlier letter for this company.",
            stages: [
                {symbol: "IA.48.ammo.unit", year: "1917", title: "Horse section", sub: "Iowa Ammunition Train · Parent section", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "109-ammo-g",
            label: "Company G",
            station: "Horse-drawn",
            group: "Ammunition companies",
            info: description["109-ammo-g"],
            history: "Iowa records the horse section at Camp Cody on 29 September 1917. The state return identifies the section as a whole and gives no earlier letter for this company.",
            stages: [
                {symbol: "IA.48.ammo.unit", year: "1917", title: "Horse section", sub: "Iowa Ammunition Train · Parent section", ref: source[3]}
              ],
            ref: source[3]
          }
        ],
        links: [
          [source[3], "Iowa in the World War · State units and federal designations"],
          [source[4], "Army War College · Assignments in France and return"],
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "109-supply": {
        name: "109th Supply Train",
        origin: "3rd Battalion",
        stages: [
          {symbol: "NE.48.inf.bn.3.6", year: "1917", title: "3rd Battalion", sub: "6th Nebraska Infantry · Less Company I", ref: source[1]},
          {symbol: "@109-supply", year: "1918", title: "109th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Convoy duty", "The battalion furnished the supply train after Company I went to the engineer train. On 26 November 1918 the supply train reached Nantes by way of Saint-Nazaire for convoy work."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "109-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["109-supply-a"],
            stages: [
                {symbol: "@109-supply", year: "1918", title: "109th Supply Train", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "109-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["109-supply-a"],
            stages: [
                {symbol: "@109-supply", year: "1918", title: "109th Supply Train", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "109-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["109-supply-a"],
            stages: [
                {symbol: "@109-supply", year: "1918", title: "109th Supply Train", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "109-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["109-supply-a"],
            stages: [
                {symbol: "@109-supply", year: "1918", title: "109th Supply Train", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "109-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["109-supply-a"],
            stages: [
                {symbol: "@109-supply", year: "1918", title: "109th Supply Train", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "109-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["109-supply-a"],
            stages: [
                {symbol: "@109-supply", year: "1918", title: "109th Supply Train", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        links: [
          [source[4], "Army War College · Assignments in France and return"],
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "109-eng-train": {
        name: "109th Engineer Train",
        origin: "Company I",
        stages: [
          {symbol: "NE.48.inf.co.I.6", year: "1917", title: "Company I", sub: "6th Nebraska Infantry", ref: source[1]},
          {symbol: "@109-eng-train", year: "1918", title: "109th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Engineer transport", "Company I provided the engineer train. The train accompanied the engineers on construction duty and returned with them aboard ship from Saint-Nazaire on 17 June 1919."]
        ],
        caption: "",
        rows: [
          {
            id: "109-eng-train-train",
            label: "Engineer Train",
            station: "Nebraska National Guard",
            group: "Wartime organization",
            info: description["109-eng-train-train"],
            history: "The War Department names Company I as the source of the engineer train. Individual soldiers also went to the engineer regiment.",
            stages: [
                {symbol: "NE.48.inf.co.I.6", year: "1917", title: "Company I", sub: "6th Nebraska Infantry", ref: source[1]}
              ],
            ref: source[1]
          }
        ],
        related: ["109-eng"],
        links: [
          [source[4], "Army War College · Assignments in France and return"],
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "109-san": {
        name: "109th Sanitary Train",
        origin: "State medical units",
        stages: [
          {symbol: "US.48.med.unit", year: "1917", title: "State medical units", sub: "Iowa, Minnesota, North Dakota and Nebraska", ref: source[1]},
          {symbol: "@109-san", year: "1918", title: "109th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Four state contributions", "Iowa sent its first two ambulance companies and field hospitals. Minnesota sent one of each. North Dakota supplied its 1st Field Hospital and the 6th Nebraska contributed Company D. The sanitary train retained a separate cadre after reaching Le Mans."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 136 and Field Hospital 136 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "109-san-amb-133",
            label: "Ambulance Co. 133",
            station: "109th Sanitary Train",
            group: "Ambulance companies",
            info: description["109-san-amb-133"],
            stages: [
                {symbol: "@109-san", year: "1918", title: "109th Sanitary Train", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "109-san-amb-134",
            label: "Ambulance Co. 134",
            station: "109th Sanitary Train",
            group: "Ambulance companies",
            info: description["109-san-amb-133"],
            stages: [
                {symbol: "@109-san", year: "1918", title: "109th Sanitary Train", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "109-san-amb-135",
            label: "Ambulance Co. 135",
            station: "109th Sanitary Train",
            group: "Ambulance companies",
            info: description["109-san-amb-133"],
            stages: [
                {symbol: "@109-san", year: "1918", title: "109th Sanitary Train", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "109-san-amb-136",
            label: "Ambulance Co. 136",
            station: "109th Sanitary Train",
            group: "Ambulance companies",
            info: description["109-san-amb-136"],
            stages: [
                {symbol: "@109-san", year: "1918", title: "109th Sanitary Train", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "109-hosp-fh-133",
            label: "Field Hospital 133",
            station: "109th Sanitary Train",
            group: "Field hospitals",
            info: description["109-hosp-fh-133"],
            stages: [
                {symbol: "@109-san", year: "1918", title: "109th Sanitary Train", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "109-hosp-fh-134",
            label: "Field Hospital 134",
            station: "109th Sanitary Train",
            group: "Field hospitals",
            info: description["109-hosp-fh-133"],
            stages: [
                {symbol: "@109-san", year: "1918", title: "109th Sanitary Train", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "109-hosp-fh-135",
            label: "Field Hospital 135",
            station: "109th Sanitary Train",
            group: "Field hospitals",
            info: description["109-hosp-fh-133"],
            stages: [
                {symbol: "@109-san", year: "1918", title: "109th Sanitary Train", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "109-hosp-fh-136",
            label: "Field Hospital 136",
            station: "109th Sanitary Train",
            group: "Field hospitals",
            info: description["109-hosp-fh-136"],
            stages: [
                {symbol: "@109-san", year: "1918", title: "109th Sanitary Train", sub: "Parent unit · 34th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        links: [
          [source[3], "Iowa in the World War · State units and federal designations"],
          [source[4], "Army War College · Assignments in France and return"],
          [source[1], "War Department · 34th Division reorganization, 1 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"],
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
          [source[8], "Army War College · Formation and movements"],
          [source[28], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
