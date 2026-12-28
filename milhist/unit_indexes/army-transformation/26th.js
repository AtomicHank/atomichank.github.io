// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=126",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=129",
    /* 2 */ "http://www.worldwar1.com/pdf/26YankeeDiv.pdf#page=7",
    /* 3 */ "https://www.army.mil/article/193511/yankee_division_celebrates_100_years",
    /* 4 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-gpo145833/pdf/GOVPUB-D110-PURL-gpo145833.pdf#page=46",
    /* 5 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-1-PDF-Book.pdf#page=52",
    /* 6 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Connecticut-1939-Part-1-PDF-Book.pdf#page=82",
    /* 7 */ "https://smallstatebighistory.com/103rd-field-artillery-western-front/",
    /* 8 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=347",
    /* 9 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 10 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-3-PDF-Book.pdf#page=131",
    /* 11 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 12 */ "http://www.worldwar1.com/pdf/26YankeeDiv.pdf#page=6",
    /* 13 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 14 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-1-PDF-Book.pdf#page=97",
    /* 15 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-1-PDF-Book.pdf#page=81",
    /* 16 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-1-PDF-Book.pdf#page=99",
    /* 17 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-2-PDF-Book.pdf#page=95",
    /* 18 */ "https://ct.ng.mil/Units/Major-Separate-Commands/85th-Troop-Command/1-102nd-Infantry-Battalion-Mountain/",
    /* 19 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Connecticut-1939-Part-1-PDF-Book.pdf#page=112",
    /* 20 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Connecticut-1939-Part-1-PDF-Book.pdf#page=105",
    /* 21 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-3-PDF-Book.pdf#page=147",
    /* 22 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-3-PDF-Book.pdf#page=143",
    /* 23 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-gpo145833/pdf/GOVPUB-D110-PURL-gpo145833.pdf#page=47",
    /* 24 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/OrdnanceMaintenance/152d%20Maintenance%20Company.pdf?ver=IE7sew-3-xjZEOMwnHbQCg%3D%3D#page=1",
    /* 25 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/181st%20Infantry%20Regiment.pdf#page=8",
    /* 26 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/181st%20Infantry%20Regiment.pdf#page=3",
    /* 27 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-2-PDF-Book.pdf#page=25",
    /* 28 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-2-PDF-Book.pdf#page=71",
    /* 29 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-2-PDF-Book.pdf#page=31",
    /* 30 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-2-PDF-Book.pdf#page=73",
    /* 31 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-2-PDF-Book.pdf#page=35",
    /* 32 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-2-PDF-Book.pdf#page=19",
    /* 33 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-2-PDF-Book.pdf#page=47",
    /* 34 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-2-PDF-Book.pdf#page=1",
    /* 35 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=361",
    /* 36 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=212",
    /* 37 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=349",
    /* 38 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=356",
    /* 39 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-2-PDF-Book.pdf#page=109",
    /* 40 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-2-PDF-Book.pdf#page=111",
    /* 41 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-2-PDF-Book.pdf#page=119",
    /* 42 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-2-PDF-Book.pdf#page=121",
    /* 43 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-2-PDF-Book.pdf#page=123",
    /* 44 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 45 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-2-PDF-Book.pdf#page=143",
    /* 46 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-2-PDF-Book.pdf#page=129",
    /* 47 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=360",
    /* 48 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/MilitaryPolice/Headquarters%20and%20Headquarters%20Detachment%20211th%20Military%20Police%20Battalion.pdf?ver=_FtLXLTjA5OHmc7n2_7TEQ%3D%3D#page=2",
    /* 49 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-3-PDF-Book.pdf#page=25",
    /* 50 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Massachusetts-1939-Part-3-PDF-Book.pdf#page=38",
    /* 51 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Connecticut-1939-Part-1-PDF-Book.pdf#page=59",
    /* 52 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Connecticut-1939-Part-1-PDF-Book.pdf#page=49",
    /* 53 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Connecticut-1939-Part-1-PDF-Book.pdf#page=61",
    /* 54 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/FieldArtillery/Headquarters%20and%20Headquarters%20Battery%20197th%20Fires%20Brigade.pdf?ver=VISSv59JizcghCZ4v71pZg%3D%3D#page=6",
    /* 55 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter12/",
    /* 56 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 57 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "101-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "101-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "101-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-101-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "101-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "101-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-101-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-103-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "101-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "101-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-101-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "101-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "101-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "101-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "101-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "101-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "101-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "101-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "101-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "101-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "101-san-amb-101": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "101-san-amb-102": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "101-hosp-fh-101": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "101-hosp-fh-102": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 26,
    name: "26th Division",
    subtitle: "Yankee Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "51st Infantry Brigade", ["101-inf", "102-inf", "102-mg"]],
        ["brigade-2", "52nd Infantry Brigade", ["103-inf", "104-inf", "103-mg"]],
        ["artillery", "51st Field Artillery Brigade", ["101-fa", "102-fa", "103-fa", "101-mortar"]],
        ["troop-title", "Division troops", ["101-mg", "101-eng", "101-sig"]],
        ["trains", "Division trains", ["101-mp", "101-ammo", "101-supply", "101-eng-train", "101-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "51st Brigade", "52nd Brigade", "51st Artillery", "Division troops", "Trains"],
    notes: [
        "Six New England states furnished the Guard units. A personnel transfer shows where the soldiers came from. Only a documented redesignation or consolidation carries a unit’s lineage forward.",
        "Company letters follow the wartime organization. Several state histories list the same companies under different letters after the war. Maine towns and captains come from the embarkation roster.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Army War College · 26th Division organization and movement"],
        [source[2], "26th Division staff · State units and personnel at formation"],
        [source[3], "U.S. Army · Yankee Division centennial"],
        [source[4], "Maine National Guard · To the Last Man"],
        [source[5], "Massachusetts National Guard · 1939 historical review"],
        [source[6], "Connecticut National Guard · 1939 historical review"],
        [source[7], "Rhode Island · 103rd Field Artillery"],
        [source[8], "Army Lineage Series · Field Artillery, Part 2"],
        [source[9], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/d26-division.svg",
    markers: {
      "hq": "../US%20Divisions/1918/26ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/26ID/units/brigade-1.png",
      "101-inf": "../US%20Divisions/1918/26ID/units/101-inf.png",
      "1-101-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20101%20IN%20RGT.png",
      "2-101-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20101%20IN%20RGT.png",
      "3-101-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20101%20IN%20RGT.png",
      "102-inf": "../US%20Divisions/1918/26ID/units/102-inf.png",
      "1-102-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20102%20IN%20RGT.png",
      "2-102-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20102%20IN%20RGT.png",
      "3-102-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20102%20IN%20RGT.png",
      "102-mg": "../US%20Divisions/1918/26ID/units/102-mg.png",
      "brigade-2": "../US%20Divisions/1918/26ID/units/brigade-2.png",
      "103-inf": "../US%20Divisions/1918/26ID/units/103-inf.png",
      "1-103-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20103%20IN%20RGT.png",
      "2-103-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20103%20IN%20RGT.png",
      "3-103-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20103%20IN%20RGT.png",
      "104-inf": "../US%20Divisions/1918/26ID/units/104-inf.png",
      "1-104-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20104%20IN%20RGT.png",
      "2-104-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20104%20IN%20RGT.png",
      "3-104-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20104%20IN%20RGT.png",
      "103-mg": "../US%20Divisions/1918/26ID/units/103-mg.png",
      "artillery": "../US%20Divisions/1918/26ID/units/artillery.png",
      "101-fa": "../US%20Divisions/1918/26ID/units/101-fa.png",
      "1-101-fa": "../US%20Divisions/1918/26ID/units/1-101-fa.png",
      "2-101-fa": "../US%20Divisions/1918/26ID/units/2-101-fa.png",
      "102-fa": "../US%20Divisions/1918/26ID/units/102-fa.png",
      "1-102-fa": "../US%20Divisions/1918/26ID/units/1-102-fa.png",
      "2-102-fa": "../US%20Divisions/1918/26ID/units/2-102-fa.png",
      "103-fa": "../US%20Divisions/1918/26ID/units/103-fa.png",
      "1-103-fa": "../US%20Divisions/1918/26ID/units/1-103-fa.png",
      "2-103-fa": "../US%20Divisions/1918/26ID/units/2-103-fa.png",
      "3-103-fa": "../US%20Divisions/1918/26ID/units/3-103-fa.png",
      "101-mortar": "../US%20Divisions/1918/26ID/units/101-mortar.png",
      "trains": "../US%20Divisions/1918/26ID/units/trains.png",
      "101-mp": "../US%20Divisions/1918/26ID/units/101-mp.png",
      "101-ammo": "../US%20Divisions/1918/26ID/units/101-ammo.png",
      "101-supply": "../US%20Divisions/1918/26ID/units/101-supply.png",
      "101-eng-train": "../US%20Divisions/1918/26ID/units/101-eng-train.png",
      "101-san": "../US%20Divisions/1918/26ID/units/101-san.png",
      "troop-title": "../US%20Divisions/1918/26ID/units/troop-title.png",
      "101-mg": "../US%20Divisions/1918/26ID/units/101-mg.png",
      "101-eng": "../US%20Divisions/1918/26ID/units/101-eng.png",
      "1-101-eng": "../US%20Divisions/1918/26ID/units/1-101-eng.png",
      "2-101-eng": "../US%20Divisions/1918/26ID/units/2-101-eng.png",
      "101-sig": "../US%20Divisions/1918/26ID/units/101-sig.png",
      "hq-troop": "../US%20Divisions/1918/26ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "26th Division",
        origin: "New England National Guard",
        stages: [
          {symbol: "US.48.hq.div.26", year: "18 Jul 1917", title: "New England National Guard", sub: "Six states selected for the division", ref: source[1]},
          {symbol: "@hq", year: "1918", title: "26th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "MA.50.inf.bde.26", year: "1993", title: "26th Infantry Brigade", sub: "Inherits the division lineage", ref: source[3]},
          {symbol: "MA.50.hq.bde.26", year: "2008", title: "26th Maneuver Enhancement Brigade", sub: "Converted from the 26th Brigade Combat Team", ref: source[3]}
        ],
        body: [
          ["Boston · 22 August 1917", "Maj. Gen. Clarence Edwards took command in Boston. The War Department canceled the move to Camp Greene, so the six states organized their units at camps across New England. A draft of 900 men from the 76th Division brought the division to strength in September."],
          ["1918 order of battle", "The 26th Division fought at Saint-Mihiel in September 1918. The 13th and 77th Field Artillery of the 4th Division reinforced its guns during the operation."]
        ],
        rows: [],
        links: [
          [source[3], "U.S. Army · A century of Yankee Division service"],
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "Troop B",
        stages: [
          {symbol: "MA.48.cav.co.B", year: "1917", title: "Troop B", sub: "Massachusetts Cavalry", ref: source[10]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "26th Division headquarters", ref: source[0]}
        ],
        body: [
          ["Headquarters escort", "Capt. Oliver Wolcott brought Troop B to division headquarters. The rest of the Massachusetts cavalry squadron went to the 102nd Machine Gun Battalion."]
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
                {symbol: "MA.48.cav.co.B", year: "1917", title: "Troop B", sub: "Massachusetts Cavalry", ref: source[10]}
              ],
            ref: source[11]
          }
        ],
        links: [
          [source[10], "Massachusetts National Guard · Troop B"],
          [source[12], "Division staff · Headquarters troop"],
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "51st Infantry Brigade",
        origin: "Massachusetts & Connecticut",
        stages: [
          {symbol: "MA+CT.48.inf.bde.51", year: "1917", title: "Massachusetts & Connecticut", sub: "State infantry and supporting troops", ref: source[1]},
          {symbol: "@brigade-1", year: "1918", title: "51st Infantry Brigade", sub: "26th Division", ref: source[0]}
        ],
        body: [
          ["19 August 1917", "The 51st paired the Massachusetts 101st Infantry with the Connecticut 102nd. Massachusetts cavalrymen and Vermont infantrymen helped form the brigade machine gun battalion. Brigade headquarters sailed with the 101st Infantry from Hoboken on 7 September."],
          ["1918 organization", "101st Infantry, 102nd Infantry and the 102nd Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "101-inf": {
        name: "101st Infantry",
        origin: "9th Massachusetts Volunteers",
        stages: [
          {symbol: "MA.33.inf.reg.9", year: "1861", title: "9th Massachusetts Volunteers", sub: "Mustered into federal service on 20 June", ref: source[5]},
          {symbol: "MA.48.inf.reg.9", year: "1916", title: "9th Massachusetts Infantry", sub: "Mexican border service", ref: source[5]},
          {symbol: "@101-inf", year: "1918", title: "101st Infantry", sub: "51st Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["From the 9th Massachusetts", "On 22 August 1917 the 9th became Col. Edward Logan’s 101st Infantry. The 5th Massachusetts provided 1,400 men and the 6th another 175. The regiment sailed with the first contingent from Hoboken on 7 September and reached Saint-Nazaire on 20 September."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "101-inf-hq",
            label: "HQ Company",
            station: "101st Infantry",
            group: "Regimental companies",
            info: description["101-inf-hq"],
            stages: [
                {symbol: "@101-inf", year: "1918", title: "101st Infantry", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "101-inf-mg",
            label: "Machine Gun Company",
            station: "101st Infantry",
            group: "Regimental companies",
            info: description["101-inf-mg"],
            stages: [
                {symbol: "@101-inf", year: "1918", title: "101st Infantry", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "101-inf-supply",
            label: "Supply Company",
            station: "101st Infantry",
            group: "Regimental companies",
            info: description["101-inf-supply"],
            stages: [
                {symbol: "@101-inf", year: "1918", title: "101st Infantry", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-101-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-101-a"],
            stages: [
                {symbol: "@101-inf", year: "1918", title: "101st Infantry", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@1-101-inf", year: "1918", title: "1st Battalion", sub: "101st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-101-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-101-a"],
            stages: [
                {symbol: "@101-inf", year: "1918", title: "101st Infantry", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@1-101-inf", year: "1918", title: "1st Battalion", sub: "101st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-101-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-101-a"],
            stages: [
                {symbol: "@101-inf", year: "1918", title: "101st Infantry", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@1-101-inf", year: "1918", title: "1st Battalion", sub: "101st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-101-d",
            label: "Company D",
            station: "Plymouth, MA",
            group: "1st Battalion",
            info: description["1-101-a"],
            history: "The Standish Guards first appeared publicly as an escort in December 1818. They served at El Paso in 1916. When Massachusetts combined elements of the 5th and 9th Infantry, the Guards became Company D.",
            stages: [
                {symbol: "MA.48.inf.co", year: "1916", title: "Standish Guards", sub: "El Paso, Texas", ref: source[14]}
              ],
            ref: source[14]
          },
          {
            id: "2-101-e",
            label: "Company E",
            station: "Massachusetts",
            group: "2nd Battalion",
            info: description["1-101-a"],
            history: "Company E of the 9th served on the Mexican border. It guarded Watertown Arsenal in the spring of 1917 before going overseas as Company E of the 101st.",
            stages: [
                {symbol: "MA.48.inf.co.E.9", year: "1917", title: "Company E, 9th Massachusetts", sub: "Watertown Arsenal", ref: source[15]}
              ],
            ref: source[16]
          },
          {
            id: "2-101-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-101-a"],
            stages: [
                {symbol: "@101-inf", year: "1918", title: "101st Infantry", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@2-101-inf", year: "1918", title: "2nd Battalion", sub: "101st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-101-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-101-a"],
            stages: [
                {symbol: "@101-inf", year: "1918", title: "101st Infantry", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@2-101-inf", year: "1918", title: "2nd Battalion", sub: "101st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-101-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-101-a"],
            stages: [
                {symbol: "@101-inf", year: "1918", title: "101st Infantry", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@2-101-inf", year: "1918", title: "2nd Battalion", sub: "101st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-101-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-101-a"],
            stages: [
                {symbol: "@101-inf", year: "1918", title: "101st Infantry", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@3-101-inf", year: "1918", title: "3rd Battalion", sub: "101st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-101-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-101-a"],
            stages: [
                {symbol: "@101-inf", year: "1918", title: "101st Infantry", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@3-101-inf", year: "1918", title: "3rd Battalion", sub: "101st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-101-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-101-a"],
            stages: [
                {symbol: "@101-inf", year: "1918", title: "101st Infantry", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@3-101-inf", year: "1918", title: "3rd Battalion", sub: "101st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-101-m",
            label: "Company M",
            station: "Hudson, MA",
            group: "3rd Battalion",
            info: description["1-101-a"],
            history: "Hudson’s light guards traced their roots to Company I of the 5th Massachusetts, organized in April 1864. They became Company M in 1888. Some men transferred to the 3rd Pioneer Infantry in August 1917. The remainder served in Company M of the 101st.",
            stages: [
                {symbol: "MA.44.inf.co.M.5", year: "1894", title: "Hudson Light Guards", sub: "Company M, 5th Massachusetts", ref: source[17]}
              ],
            ref: source[17]
          }
        ],
        related: ["102-inf", "102-mg"],
        links: [
          [source[5], "Massachusetts National Guard · 101st Infantry"],
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "102-inf": {
        name: "102nd Infantry",
        origin: "2nd Connecticut Infantry",
        stages: [
          {symbol: "CT.48.inf.reg.2", year: "1917", title: "2nd Connecticut Infantry", sub: "New Haven · Yale Field", ref: source[6]},
          {symbol: "@102-inf", year: "1918", title: "102nd Infantry", sub: "51st Infantry Brigade", ref: source[0]},
          {symbol: "CT.50.inf.bn.1.102", year: "Today", title: "1st Battalion, 102nd Infantry", sub: "Connecticut National Guard · Mountain", ref: source[18]}
        ],
        body: [
          ["New Haven militia", "Connecticut’s regimental history traces one New Haven company to 1639. On 11 October 1739 the colony grouped the companies of New Haven, Milford, Branford and Derby into its Second Regiment. In 1917 the 2nd Connecticut absorbed 35 officers and 1,582 men of the 1st Connecticut, 100 Massachusetts men and 50 Vermonters."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "102-inf-hq",
            label: "HQ Company",
            station: "102nd Infantry",
            group: "Regimental companies",
            info: description["101-inf-hq"],
            stages: [
                {symbol: "@102-inf", year: "1918", title: "102nd Infantry", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "102-inf-mg",
            label: "Machine Gun Company",
            station: "102nd Infantry",
            group: "Regimental companies",
            info: description["101-inf-mg"],
            stages: [
                {symbol: "@102-inf", year: "1918", title: "102nd Infantry", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "102-inf-supply",
            label: "Supply Company",
            station: "102nd Infantry",
            group: "Regimental companies",
            info: description["101-inf-supply"],
            stages: [
                {symbol: "@102-inf", year: "1918", title: "102nd Infantry", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-102-a",
            label: "Company A",
            station: "Connecticut",
            group: "1st Battalion",
            info: description["1-101-a"],
            history: "The Chatfield Guard traced its organization to 1854. Company A of the 2nd Connecticut served on the border in 1916 and combined with Company A of the 1st Connecticut at Yale Field in 1917.",
            stages: [
                {symbol: "CT.48.inf.co.A.2", year: "1916", title: "Company A, 2nd Connecticut", sub: "Chatfield Guard · Border service", ref: source[19]},
                {symbol: "CT.48.inf.co.A", year: "1917", title: "Two A companies", sub: "1st and 2nd Connecticut · New Haven", ref: source[19]}
              ],
            ref: source[19]
          },
          {
            id: "1-102-b",
            label: "Company B",
            station: "New Haven, CT",
            group: "1st Battalion",
            info: description["1-101-a"],
            history: "New Haven residents of German descent organized the City Guard on 8 March 1854. It became Company B of the 2nd Connecticut around 1863. On 20 August 1917 it combined with Company B of the 1st Connecticut to form the wartime company.",
            stages: [
                {symbol: "CT.31.inf.co.F.2", year: "1854", title: "New Haven City Guard", sub: "Company F, 2nd Connecticut", ref: source[20]},
                {symbol: "CT.48.inf.co.B.2", year: "1916", title: "Company B, 2nd Connecticut", sub: "Nogales, Arizona", ref: source[20]}
              ],
            ref: source[20]
          },
          {
            id: "1-102-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-101-a"],
            stages: [
                {symbol: "@102-inf", year: "1918", title: "102nd Infantry", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@1-102-inf", year: "1918", title: "1st Battalion", sub: "102nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-102-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-101-a"],
            stages: [
                {symbol: "@102-inf", year: "1918", title: "102nd Infantry", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@1-102-inf", year: "1918", title: "1st Battalion", sub: "102nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-102-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-101-a"],
            stages: [
                {symbol: "@102-inf", year: "1918", title: "102nd Infantry", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@2-102-inf", year: "1918", title: "2nd Battalion", sub: "102nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-102-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-101-a"],
            stages: [
                {symbol: "@102-inf", year: "1918", title: "102nd Infantry", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@2-102-inf", year: "1918", title: "2nd Battalion", sub: "102nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-102-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-101-a"],
            stages: [
                {symbol: "@102-inf", year: "1918", title: "102nd Infantry", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@2-102-inf", year: "1918", title: "2nd Battalion", sub: "102nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-102-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-101-a"],
            stages: [
                {symbol: "@102-inf", year: "1918", title: "102nd Infantry", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@2-102-inf", year: "1918", title: "2nd Battalion", sub: "102nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-102-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-101-a"],
            stages: [
                {symbol: "@102-inf", year: "1918", title: "102nd Infantry", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@3-102-inf", year: "1918", title: "3rd Battalion", sub: "102nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-102-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-101-a"],
            stages: [
                {symbol: "@102-inf", year: "1918", title: "102nd Infantry", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@3-102-inf", year: "1918", title: "3rd Battalion", sub: "102nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-102-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-101-a"],
            stages: [
                {symbol: "@102-inf", year: "1918", title: "102nd Infantry", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@3-102-inf", year: "1918", title: "3rd Battalion", sub: "102nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-102-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-101-a"],
            stages: [
                {symbol: "@102-inf", year: "1918", title: "102nd Infantry", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@3-102-inf", year: "1918", title: "3rd Battalion", sub: "102nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["101-inf", "102-mg"],
        links: [
          [source[6], "Connecticut National Guard · Regimental history"],
          [source[18], "Connecticut National Guard · 1st Battalion, 102nd Infantry"],
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "102-mg": {
        name: "102nd Machine Gun Battalion",
        origin: "1st Squadron of Cavalry",
        stages: [
          {symbol: "MA.45.cav.bn.1", year: "1906", title: "1st Squadron of Cavalry", sub: "Massachusetts Volunteer Militia", ref: source[8]},
          {symbol: "MA.48.cav.bn.1", year: "1917", title: "Massachusetts Cavalry", sub: "Framingham · Squadron less Troop B", ref: source[8]},
          {symbol: "@102-mg", year: "1918", title: "102nd Machine Gun Battalion", sub: "51st Infantry Brigade", ref: source[0]},
          {symbol: "MA.48.cav.bn.1", year: "24 Jun 1920", title: "1st Separate Squadron of Cavalry", sub: "Boston · Reunited with Headquarters Troop", ref: source[8]}
        ],
        body: [
          ["18 August 1917", "The Massachusetts cavalry squadron furnished the 51st Brigade’s machine gunners. Troop B went to division headquarters. Three officers and 213 men from the 1st Vermont Infantry joined Maj. John Perrins Jr. in the battalion."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "102-mg-a",
            label: "Company A",
            station: "Boston, MA",
            group: "Machine gun companies",
            info: description["101-inf-mg"],
            history: "Boston’s National Lancers date to 31 October 1836. Troop A served at El Paso in 1916 and took the same letter in the brigade machine gun battalion.",
            stages: [
                {symbol: "MA.48.cav.co.A.1", year: "1916", title: "Troop A, Massachusetts Cavalry", sub: "National Lancers · El Paso", ref: source[21]}
              ],
            ref: source[21]
          },
          {
            id: "102-mg-b",
            label: "Company B",
            station: "102nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["101-inf-mg"],
            stages: [
                {symbol: "@102-mg", year: "1918", title: "102nd Machine Gun Battalion", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "102-mg-c",
            label: "Company C",
            station: "Cambridge, MA",
            group: "Machine gun companies",
            info: description["101-inf-mg"],
            history: "Harvard Law School students helped organize Troop C in 1909. It entered state service in March 1910. They served at El Paso in 1916. The troop became Company C of the 102nd Machine Gun Battalion.",
            stages: [
                {symbol: "MA.46.cav.co.C.1", year: "1910", title: "Troop C, Massachusetts Cavalry", sub: "Cambridge · 1st Squadron", ref: source[22]}
              ],
            ref: source[22]
          },
          {
            id: "102-mg-d",
            label: "Company D",
            station: "102nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["101-inf-mg"],
            stages: [
                {symbol: "@102-mg", year: "1918", title: "102nd Machine Gun Battalion", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["101-inf", "102-inf"],
        links: [
          [source[8], "Army Lineage Series · Massachusetts cavalry squadron"],
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "52nd Infantry Brigade",
        origin: "Maine & Massachusetts",
        stages: [
          {symbol: "ME+MA.48.inf.bde.52", year: "1917", title: "Maine & Massachusetts", sub: "2nd Maine and 2nd Massachusetts Infantry", ref: source[1]},
          {symbol: "@brigade-2", year: "1918", title: "52nd Infantry Brigade", sub: "26th Division", ref: source[0]}
        ],
        body: [
          ["20 August 1917", "The two Second regiments became the 103rd and 104th Infantry. The 1st New Hampshire furnished much of the 103rd. Rhode Island cavalry, a New Hampshire machine gun troop and Vermont infantrymen joined the brigade machine gun battalion."],
          ["1918 organization", "103rd Infantry, 104th Infantry and the 103rd Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "103-inf": {
        name: "103rd Infantry",
        origin: "2nd Maine Infantry",
        stages: [
          {symbol: "ME.48.inf.reg.2", year: "1916", title: "2nd Maine Infantry", sub: "Maine National Guard · Border service", ref: source[4]},
          {symbol: "ME+NH.48.inf.reg.2", year: "1917", title: "2nd Maine & 1st New Hampshire", sub: "New Hampshire furnished 1,630 men", ref: source[2]},
          {symbol: "@103-inf", year: "1918", title: "103rd Infantry", sub: "52nd Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["The Maine and New Hampshire regiment", "Col. Frank Hume’s 2nd Maine formed the core of the 103rd Infantry. The 1st New Hampshire nearly doubled its strength. Detachments from Companies F, H, K and M of the 8th Massachusetts joined them. The towns below identify the Maine companies at embarkation."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "103-inf-hq",
            label: "HQ Company",
            station: "Augusta, ME",
            group: "Regimental companies",
            info: description["101-inf-hq"],
            history: "The Maine State Archives roster identifies Capt. Frank Drake as commander of the Augusta Headquarters Company at embarkation.",
            stages: [
                {symbol: "ME.48.inf.co.HQ.2", year: "1917", title: "Headquarters Company", sub: "2nd Maine Infantry · Augusta", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "103-inf-mg",
            label: "Machine Gun Company",
            station: "Bangor, ME",
            group: "Regimental companies",
            info: description["101-inf-mg"],
            history: "The Maine State Archives roster identifies Capt. Arthur Ashworth as commander of the Bangor Machine Gun Company at embarkation.",
            stages: [
                {symbol: "ME.48.mg.co.MG.2", year: "1917", title: "Machine Gun Company", sub: "2nd Maine Infantry · Bangor", ref: source[23]}
              ],
            ref: source[23]
          },
          {
            id: "103-inf-supply",
            label: "Supply Company",
            station: "Augusta, ME",
            group: "Regimental companies",
            info: description["101-inf-supply"],
            history: "The Maine State Archives roster identifies Capt. Albert Greenlaw as commander of the Augusta Support Company at embarkation.",
            stages: [
                {symbol: "ME.48.sup.co.SUP.2", year: "1917", title: "Support Company", sub: "2nd Maine Infantry · Augusta", ref: source[23]}
              ],
            ref: source[23]
          },
          {
            id: "1-103-a",
            label: "Company A",
            station: "Dexter, ME",
            group: "1st Battalion",
            info: description["1-101-a"],
            history: "Capt. Percy A. Hasty commanded the Dexter company when the regiment sailed for France.",
            stages: [
                {symbol: "ME.48.inf.co.A.2", year: "1917", title: "Company A, 2nd Maine", sub: "Dexter, ME", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "1-103-b",
            label: "Company B",
            station: "Rumford, ME",
            group: "1st Battalion",
            info: description["1-101-a"],
            history: "Capt. Spaulding Bisbee commanded the Rumford company when the regiment sailed for France.",
            stages: [
                {symbol: "ME.48.inf.co.B.2", year: "1917", title: "Company B, 2nd Maine", sub: "Rumford, ME", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "1-103-c",
            label: "Company C",
            station: "Livermore Falls, ME",
            group: "1st Battalion",
            info: description["1-101-a"],
            history: "Capt. Roland G. Findlay commanded the Livermore Falls company when the regiment sailed for France.",
            stages: [
                {symbol: "ME.48.inf.co.C.2", year: "1917", title: "Company C, 2nd Maine", sub: "Livermore Falls, ME", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "1-103-d",
            label: "Company D",
            station: "Norway, ME",
            group: "1st Battalion",
            info: description["1-101-a"],
            history: "Capt. James W. Hanson commanded the Norway company when the regiment sailed for France.",
            stages: [
                {symbol: "ME.48.inf.co.D.2", year: "1917", title: "Company D, 2nd Maine", sub: "Norway, ME", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "2-103-e",
            label: "Company E",
            station: "Skowhegan, ME",
            group: "2nd Battalion",
            info: description["1-101-a"],
            history: "Capt. Roy L. Marston commanded the Skowhegan company when the regiment sailed for France.",
            stages: [
                {symbol: "ME.48.inf.co.E.2", year: "1917", title: "Company E, 2nd Maine", sub: "Skowhegan, ME", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "2-103-f",
            label: "Company F",
            station: "Dover, ME",
            group: "2nd Battalion",
            info: description["1-101-a"],
            history: "Capt. Charles H. Norton commanded the Dover company when the regiment sailed for France.",
            stages: [
                {symbol: "ME.48.inf.co.F.2", year: "1917", title: "Company F, 2nd Maine", sub: "Dover, ME", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "2-103-g",
            label: "Company G",
            station: "Bangor, ME",
            group: "2nd Battalion",
            info: description["1-101-a"],
            history: "Capt. Daniel I. Gould commanded the Bangor company when the regiment sailed for France.",
            stages: [
                {symbol: "ME.48.inf.co.G.2", year: "1917", title: "Company G, 2nd Maine", sub: "Bangor, ME", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "2-103-h",
            label: "Company H",
            station: "Waterville, ME",
            group: "2nd Battalion",
            info: description["1-101-a"],
            history: "Capt. William H. Murray commanded the Waterville company when the regiment sailed for France.",
            stages: [
                {symbol: "ME.48.inf.co.H.2", year: "1917", title: "Company H, 2nd Maine", sub: "Waterville, ME", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "3-103-i",
            label: "Company I",
            station: "Eastport, ME",
            group: "3rd Battalion",
            info: description["1-101-a"],
            history: "Capt. Wilford S. Alexander commanded the Eastport company when the regiment sailed for France.",
            stages: [
                {symbol: "ME.48.inf.co.I.2", year: "1917", title: "Company I, 2nd Maine", sub: "Eastport, ME", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "3-103-k",
            label: "Company K",
            station: "Farmington, ME",
            group: "3rd Battalion",
            info: description["1-101-a"],
            history: "Capt. Albert E. Andrews commanded the Farmington company when the regiment sailed for France.",
            stages: [
                {symbol: "ME.48.inf.co.K.2", year: "1917", title: "Company K, 2nd Maine", sub: "Farmington, ME", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "3-103-l",
            label: "Company L",
            station: "Houlton, ME",
            group: "3rd Battalion",
            info: description["1-101-a"],
            history: "Capt. Elson A. Hosford commanded the Houlton company when the regiment sailed for France.",
            stages: [
                {symbol: "ME.48.inf.co.L.2", year: "1917", title: "Company L, 2nd Maine", sub: "Houlton, ME", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "3-103-m",
            label: "Company M",
            station: "Augusta, ME",
            group: "3rd Battalion",
            info: description["1-101-a"],
            history: "The Maine Guard organized Company M at Augusta on 1 May 1903. It became Company M of the 103rd on 21 August 1917. Capt. Thomas Enright commanded the Augusta company when the regiment sailed for France.",
            stages: [
                {symbol: "ME.45.inf.co.M.2", year: "1903", title: "Company M, 2nd Maine", sub: "Augusta", ref: source[24]}
              ],
            ref: source[23]
          }
        ],
        related: ["104-inf", "103-mg"],
        links: [
          [source[4], "Jonathan Bratten · To the Last Man, figure 1.2"],
          [source[24], "U.S. Army · Augusta’s Company M and 152nd Maintenance Company"],
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "104-inf": {
        name: "104th Infantry",
        origin: "1st Battalion of Infantry",
        stages: [
          {symbol: "MA.37.inf.bn.1", year: "1867", title: "1st Battalion of Infantry", sub: "Massachusetts Volunteer Militia", ref: source[25]},
          {symbol: "MA.38.inf.reg.2", year: "1878", title: "2nd Massachusetts Infantry", sub: "Expanded from the battalion on 3 December", ref: source[25]},
          {symbol: "@104-inf", year: "1918", title: "104th Infantry", sub: "52nd Infantry Brigade", ref: source[0]},
          {symbol: "MA.48.inf.reg.104", year: "1920", title: "104th Infantry", sub: "Reorganized at Springfield on 31 March", ref: source[25]},
          {symbol: "MA.50.inf.reg.181", year: "2006", title: "181st Infantry Regiment", sub: "Consolidated with the 104th on 1 September", ref: source[26]}
        ],
        body: [
          ["Western Massachusetts", "The Army redesignated the 2nd Massachusetts on 22 August 1917. Each of the 6th and 8th Massachusetts contributed 12 officers and 800 men to Col. William Hayes’s regiment. Additional detachments came from four companies of the 8th."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "104-inf-hq",
            label: "HQ Company",
            station: "104th Infantry",
            group: "Regimental companies",
            info: description["101-inf-hq"],
            stages: [
                {symbol: "@104-inf", year: "1918", title: "104th Infantry", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "104-inf-mg",
            label: "Machine Gun Company",
            station: "104th Infantry",
            group: "Regimental companies",
            info: description["101-inf-mg"],
            stages: [
                {symbol: "@104-inf", year: "1918", title: "104th Infantry", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "104-inf-supply",
            label: "Supply Company",
            station: "104th Infantry",
            group: "Regimental companies",
            info: description["101-inf-supply"],
            stages: [
                {symbol: "@104-inf", year: "1918", title: "104th Infantry", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-104-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-101-a"],
            stages: [
                {symbol: "@104-inf", year: "1918", title: "104th Infantry", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@1-104-inf", year: "1918", title: "1st Battalion", sub: "104th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-104-b",
            label: "Company B",
            station: "Springfield, MA",
            group: "1st Battalion",
            info: description["1-101-a"],
            history: "The company’s history reaches back to December 1639. It took the letter B in 1868, fought at Santiago in 1898 and served on the Mexican border in 1916. It guarded public utilities in March 1917.",
            stages: [
                {symbol: "MA.45.inf.co.B.2", year: "1898", title: "Company B, 2nd Massachusetts", sub: "Springfield, MA", ref: source[27]}
              ],
            ref: source[27]
          },
          {
            id: "1-104-c",
            label: "Company C",
            station: "Worcester, MA",
            group: "1st Battalion",
            info: description["1-101-a"],
            history: "Levi Lincoln and his neighbors organized the Worcester Light Infantry on 6 June 1803. The company later served on the Mexican border before entering the 104th as Company C.",
            stages: [
                {symbol: "MA.48.inf.co.C", year: "1916", title: "Worcester Light Infantry", sub: "Massachusetts National Guard", ref: source[28]}
              ],
            ref: source[28]
          },
          {
            id: "1-104-d",
            label: "Company D",
            station: "Springfield, MA",
            group: "1st Battalion",
            info: description["1-101-a"],
            history: "The West Company of Springfield dates to 1722. After a break in service it reorganized as Company D in December 1878. It fought in Cuba in 1898 and served at Columbus, New Mexico, in 1916.",
            stages: [
                {symbol: "MA.38.inf.co.D.2", year: "1878", title: "Company D, 2nd Massachusetts", sub: "Springfield, MA", ref: source[29]}
              ],
            ref: source[29]
          },
          {
            id: "2-104-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-101-a"],
            stages: [
                {symbol: "@104-inf", year: "1918", title: "104th Infantry", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@2-104-inf", year: "1918", title: "2nd Battalion", sub: "104th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-104-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-101-a"],
            stages: [
                {symbol: "@104-inf", year: "1918", title: "104th Infantry", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@2-104-inf", year: "1918", title: "2nd Battalion", sub: "104th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-104-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-101-a"],
            stages: [
                {symbol: "@104-inf", year: "1918", title: "104th Infantry", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@2-104-inf", year: "1918", title: "2nd Battalion", sub: "104th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-104-h",
            label: "Company H",
            station: "Worcester, MA",
            group: "2nd Battalion",
            info: description["1-101-a"],
            history: "Worcester’s Wellington Rifles formed on 2 May 1894. The company served at Columbus, New Mexico, in 1916. It reassembled in Worcester in March 1917 and reached France that October.",
            stages: [
                {symbol: "MA.44.inf.co.H.2", year: "1894", title: "Wellington Rifles", sub: "Company H, 2nd Massachusetts", ref: source[30]}
              ],
            ref: source[30]
          },
          {
            id: "3-104-i",
            label: "Company I",
            station: "Northampton, MA",
            group: "3rd Battalion",
            info: description["1-101-a"],
            history: "The Northampton Artillery Company elected officers in August 1801. After disbanding in 1876 the unit reorganized as Company I in November 1887. It served at Santiago and at Columbus, New Mexico.",
            stages: [
                {symbol: "MA.38.inf.co.I.2", year: "1887", title: "Company I, 2nd Massachusetts", sub: "Northampton, MA", ref: source[31]}
              ],
            ref: source[31]
          },
          {
            id: "3-104-k",
            label: "Company K",
            station: "Massachusetts",
            group: "3rd Battalion",
            info: description["1-101-a"],
            history: "Capt. Roger Morgan and two lieutenants organized Company K on 1 May 1894. The company kept its letter when the regiment became the 104th. After the war it took the letter A.",
            stages: [
                {symbol: "MA.44.inf.co.K.2", year: "1894", title: "Company K, 2nd Massachusetts", sub: "Massachusetts", ref: source[32]}
              ],
            ref: source[32]
          },
          {
            id: "3-104-l",
            label: "Company L",
            station: "Greenfield, MA",
            group: "3rd Battalion",
            info: description["1-101-a"],
            history: "Greenfield artillery veterans reorganized in 1853. They joined the 10th Massachusetts Infantry before the Civil War. After another break in service, former members reorganized in 1887. The company served at Santiago in 1898 and became Company L at Camp Bartlett in 1917.",
            stages: [
                {symbol: "MA.33.inf.co.G.10", year: "1861", title: "Company G, 10th Massachusetts", sub: "Greenfield", ref: source[33]},
                {symbol: "MA.45.inf.co", year: "1898", title: "2nd Massachusetts Infantry", sub: "Greenfield company · Santiago", ref: source[33]}
              ],
            ref: source[33]
          },
          {
            id: "3-104-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-101-a"],
            stages: [
                {symbol: "@104-inf", year: "1918", title: "104th Infantry", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@3-104-inf", year: "1918", title: "3rd Battalion", sub: "104th Infantry", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["103-inf", "103-mg"],
        links: [
          [source[25], "U.S. Army · 181st Infantry, Annex 2"],
          [source[34], "Massachusetts National Guard · 104th Infantry"],
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"],
          [source[26], "181st Infantry Regiment · 2006"]
        ]
      },
      "103-mg": {
        name: "103rd Machine Gun Battalion",
        origin: "1st Squadron of Cavalry",
        stages: [
          {symbol: "RI.48.cav.bn.1", year: "1916", title: "1st Squadron of Cavalry", sub: "Quonset Point · Rhode Island", ref: source[35]},
          {symbol: "RI.48.cav.bn.1", year: "1917", title: "1st Separate Squadron", sub: "Rhode Island Cavalry less Troops B and M", ref: source[35]},
          {symbol: "@103-mg", year: "1918", title: "103rd Machine Gun Battalion", sub: "52nd Infantry Brigade", ref: source[0]},
          {symbol: "RI.48.cav.bn.1", year: "1922", title: "1st Squadron, Cavalry", sub: "Headquarters recognized at Providence", ref: source[35]},
          {symbol: "RI.48.cav.bn.2.110", year: "1927", title: "2nd Squadron, 110th Cavalry", sub: "Rhode Island National Guard", ref: source[35]}
        ],
        body: [
          ["20 August 1917", "Maj. W. G. Gatchell’s battalion included a New Hampshire machine gun troop and men of the 1st Vermont Infantry. Rhode Island sent Troop B to the supply train and Troop M to the artillery."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "103-mg-a",
            label: "Company A",
            station: "103rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["101-inf-mg"],
            stages: [
                {symbol: "@103-mg", year: "1918", title: "103rd Machine Gun Battalion", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "103-mg-b",
            label: "Company B",
            station: "103rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["101-inf-mg"],
            stages: [
                {symbol: "@103-mg", year: "1918", title: "103rd Machine Gun Battalion", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "103-mg-c",
            label: "Company C",
            station: "103rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["101-inf-mg"],
            stages: [
                {symbol: "@103-mg", year: "1918", title: "103rd Machine Gun Battalion", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "103-mg-d",
            label: "Company D",
            station: "103rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["101-inf-mg"],
            stages: [
                {symbol: "@103-mg", year: "1918", title: "103rd Machine Gun Battalion", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["103-inf", "104-inf"],
        links: [
          [source[35], "Army Lineage Series · Rhode Island cavalry squadron"],
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "51st Field Artillery Brigade",
        origin: "Headquarters organized at Boxford",
        stages: [
          {symbol: "MA.48.art.bde.51", year: "18 Aug 1917", title: "51st Field Artillery Brigade", sub: "Headquarters organized at Boxford", ref: source[36]},
          {symbol: "@artillery", year: "1918", title: "51st Field Artillery Brigade", sub: "26th Division", ref: source[0]},
          {symbol: "MA.48.art.bde.51", year: "15 Mar 1920", title: "51st Field Artillery Brigade", sub: "Headquarters and battery reorganized at Allston", ref: source[36]}
        ],
        body: [
          ["Boxford, Massachusetts", "Massachusetts furnished two artillery regiments. Rhode Island, Connecticut and New Hampshire batteries formed the third. A Maine detachment manned the trench mortars. The brigade trained at Coëtquidan in France."],
          ["1918 organization", "101st Field Artillery, 102nd Field Artillery, 103rd Field Artillery and the 101st Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[36], "Army Lineage Series · 51st Field Artillery Brigade headquarters"],
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "101-fa": {
        name: "101st Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "MA.48.art.reg.1", year: "1916", title: "1st Massachusetts Field Artillery", sub: "Two battalions · Framingham", ref: source[37]},
          {symbol: "@101-fa", year: "1918", title: "101st Field Artillery", sub: "75 mm guns · 51st Field Artillery Brigade", ref: source[0]},
          {symbol: "MA.48.art.bn.2.102", year: "1920", title: "2nd Battalion, 102nd Field Artillery", sub: "Former 2nd Battalion, 101st only", ref: source[38]}
        ],
        body: [
          ["Two Massachusetts battalions", "The 1st Battalion traced its field artillery designation to 1907. The Second Corps of Cadets converted to artillery in 1915 and became the regiment’s 2nd Battalion in February 1916. Both battalions took the 101st designation on 22 August 1917. Col. John Sherburne also received 180 coast artillerymen."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "101-fa-hq",
            label: "HQ Company",
            station: "Massachusetts",
            group: "Regimental companies",
            info: description["101-fa-hq"],
            history: "Capt. Arthur Green commanded the headquarters company when the 1st Massachusetts Field Artillery organized it on 26 February 1916.",
            stages: [
                {symbol: "MA.48.art.co.HQ.1", year: "1916", title: "Headquarters Company", sub: "1st Massachusetts Field Artillery", ref: source[39]}
              ],
            ref: source[39]
          },
          {
            id: "101-fa-supply",
            label: "Supply Company",
            station: "Boxford, MA",
            group: "Regimental companies",
            info: description["101-fa-supply"],
            history: "The 1st Massachusetts Field Artillery drew men from its batteries to form a supply company on 2 February 1916. The company served on the border later that year and assembled at Boxford in July 1917.",
            stages: [
                {symbol: "MA.48.sup.co.1", year: "1916", title: "Supply Company", sub: "1st Massachusetts Field Artillery", ref: source[40]}
              ],
            ref: source[40]
          },
          {
            id: "1-101-fa-a",
            label: "Battery A",
            station: "Boston, MA",
            group: "1st Battalion",
            info: description["1-101-fa-a"],
            history: "Boston’s Light Artillery Company formed in 1853. It entered federal service in 1862 as the 11th Battery and served from the Wilderness to Appomattox. Battery A later served on the Mexican border.",
            stages: [
                {symbol: "MA.31.art.co", year: "1853", title: "Boston Light Artillery", sub: "Jones Battery", ref: source[41]},
                {symbol: "MA.34.art.co.11", year: "1862", title: "11th Massachusetts Battery", sub: "Civil War service", ref: source[41]}
              ],
            ref: source[41]
          },
          {
            id: "1-101-fa-b",
            label: "Battery B",
            station: "Massachusetts",
            group: "1st Battalion",
            info: description["1-101-fa-a"],
            history: "Organized as Battery E of the 2nd Massachusetts Field Artillery on 3 May 1917, the battery moved to the 1st Massachusetts as Battery B on 12 July. It kept that letter on 22 August.",
            stages: [
                {symbol: "MA.48.art.co.E.2", year: "May 1917", title: "Battery E", sub: "2nd Massachusetts Field Artillery", ref: source[42]},
                {symbol: "MA.48.art.co.B.1", year: "Jul 1917", title: "Battery B", sub: "1st Massachusetts Field Artillery", ref: source[42]}
              ],
            ref: source[42]
          },
          {
            id: "1-101-fa-c",
            label: "Battery C",
            station: "Massachusetts",
            group: "1st Battalion",
            info: description["1-101-fa-a"],
            history: "Capt. George Parker recruited Battery C of the 1st Massachusetts Field Artillery. The battery entered state service on 9 April 1917 and federal service in July.",
            stages: [
                {symbol: "MA.48.art.co.C.1", year: "Apr 1917", title: "Battery C", sub: "1st Massachusetts Field Artillery", ref: source[43]}
              ],
            ref: source[43]
          },
          {
            id: "2-101-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-101-fa-a"],
            stages: [
                {symbol: "@101-fa", year: "1918", title: "101st Field Artillery", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@2-101-fa", year: "1918", title: "2nd Battalion", sub: "101st Field Artillery", ref: source[0]}
              ],
            ref: source[44]
          },
          {
            id: "2-101-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-101-fa-a"],
            stages: [
                {symbol: "@101-fa", year: "1918", title: "101st Field Artillery", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@2-101-fa", year: "1918", title: "2nd Battalion", sub: "101st Field Artillery", ref: source[0]}
              ],
            ref: source[44]
          },
          {
            id: "2-101-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-101-fa-a"],
            stages: [
                {symbol: "@101-fa", year: "1918", title: "101st Field Artillery", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@2-101-fa", year: "1918", title: "2nd Battalion", sub: "101st Field Artillery", ref: source[0]}
              ],
            ref: source[44]
          }
        ],
        related: ["102-fa", "103-fa", "101-mortar"],
        links: [
          [source[37], "Army Lineage Series · 1st Battalion, 101st Field Artillery"],
          [source[38], "Army Lineage Series · Second Corps of Cadets"],
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"],
          [source[44], "AEF organization tables · 1918"]
        ]
      },
      "102-fa": {
        name: "102nd Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "MA.48.art.reg.2", year: "1917", title: "2nd Massachusetts Field Artillery", sub: "Massachusetts National Guard", ref: source[2]},
          {symbol: "@102-fa", year: "1918", title: "102nd Field Artillery", sub: "75 mm guns · 51st Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["The second light regiment", "Col. Morris Locke took the 2nd Massachusetts Field Artillery into the division as the 102nd. New England coast defenses furnished another 150 men. After the war, Massachusetts reused the 102nd designation for a formation that included the wartime 101st’s 2nd Battalion."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "102-fa-hq",
            label: "HQ Company",
            station: "102nd Field Artillery",
            group: "Regimental companies",
            info: description["101-fa-hq"],
            stages: [
                {symbol: "@102-fa", year: "1918", title: "102nd Field Artillery", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[44]
          },
          {
            id: "102-fa-supply",
            label: "Supply Company",
            station: "Boxford, MA",
            group: "Regimental companies",
            info: description["101-fa-supply"],
            history: "Capt. Roland Choate commanded the supply company. It entered federal service on 27 June 1917 and trained at the Second Corps of Cadets camp at Boxford.",
            stages: [
                {symbol: "MA.48.sup.co.2", year: "Jun 1917", title: "Supply Company", sub: "Massachusetts Field Artillery", ref: source[45]}
              ],
            ref: source[45]
          },
          {
            id: "1-102-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-101-fa-a"],
            stages: [
                {symbol: "@102-fa", year: "1918", title: "102nd Field Artillery", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@1-102-fa", year: "1918", title: "1st Battalion", sub: "102nd Field Artillery", ref: source[0]}
              ],
            ref: source[44]
          },
          {
            id: "1-102-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-101-fa-a"],
            stages: [
                {symbol: "@102-fa", year: "1918", title: "102nd Field Artillery", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@1-102-fa", year: "1918", title: "1st Battalion", sub: "102nd Field Artillery", ref: source[0]}
              ],
            ref: source[44]
          },
          {
            id: "1-102-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-101-fa-a"],
            stages: [
                {symbol: "@102-fa", year: "1918", title: "102nd Field Artillery", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@1-102-fa", year: "1918", title: "1st Battalion", sub: "102nd Field Artillery", ref: source[0]}
              ],
            ref: source[44]
          },
          {
            id: "2-102-fa-d",
            label: "Battery D",
            station: "New Bedford, MA",
            group: "2nd Battalion",
            info: description["1-101-fa-a"],
            history: "New Bedford’s Battery D joined the 2nd Massachusetts Field Artillery on 25 May 1917. It served in France with the 102nd and later carried the same battery letter in the 101st.",
            stages: [
                {symbol: "MA.48.art.co.D.2", year: "May 1917", title: "Battery D", sub: "2nd Massachusetts Field Artillery", ref: source[46]}
              ],
            ref: source[46]
          },
          {
            id: "2-102-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-101-fa-a"],
            stages: [
                {symbol: "@102-fa", year: "1918", title: "102nd Field Artillery", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@2-102-fa", year: "1918", title: "2nd Battalion", sub: "102nd Field Artillery", ref: source[0]}
              ],
            ref: source[44]
          },
          {
            id: "2-102-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-101-fa-a"],
            stages: [
                {symbol: "@102-fa", year: "1918", title: "102nd Field Artillery", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@2-102-fa", year: "1918", title: "2nd Battalion", sub: "102nd Field Artillery", ref: source[0]}
              ],
            ref: source[44]
          }
        ],
        related: ["101-fa", "103-fa", "101-mortar"],
        links: [
          [source[38], "Army Lineage Series · Postwar 102nd Field Artillery"],
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"],
          [source[44], "AEF organization tables · 1918"]
        ]
      },
      "103-fa": {
        name: "103rd Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "RI.48.art.co.A", year: "1916", title: "Light Battery A", sub: "Rhode Island · Quonset Point", ref: source[47]},
          {symbol: "RI.48.art.bn.1", year: "15 Jun 1917", title: "1st Separate Battalion", sub: "Rhode Island Field Artillery", ref: source[47]},
          {symbol: "@103-fa", year: "1918", title: "103rd Field Artillery", sub: "155 mm howitzers · 51st Field Artillery Brigade", ref: source[0]},
          {symbol: "RI.48.art.bn.1.103", year: "Nov 1921", title: "1st Battalion, 103rd Field Artillery", sub: "Rhode Island element · 43rd Division", ref: source[47]}
        ],
        body: [
          ["Six batteries from three states", "Col. Emery Smith combined three Rhode Island batteries, one from New Hampshire and two from Connecticut. Rhode Island cavalrymen and coast artillerymen joined the regiment. The Providence Marine Corps of Artillery supplied the Rhode Island battery tradition."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "103-fa-hq",
            label: "HQ Company",
            station: "Rhode Island",
            group: "Regimental companies",
            info: description["101-fa-hq"],
            history: "Troop M of the Rhode Island Cavalry became the headquarters company of the 103rd Field Artillery.",
            stages: [
                {symbol: "RI.48.cav.co.M", year: "1917", title: "Troop M", sub: "Rhode Island Cavalry", ref: source[7]}
              ],
            ref: source[7]
          },
          {
            id: "103-fa-supply",
            label: "Supply Company",
            station: "103rd Field Artillery",
            group: "Regimental companies",
            info: description["101-fa-supply"],
            stages: [
                {symbol: "@103-fa", year: "1918", title: "103rd Field Artillery", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[44]
          },
          {
            id: "1-103-fa-a",
            label: "Battery A",
            station: "Rhode Island",
            group: "1st Battalion",
            info: description["1-103-fa-a"],
            history: "Rhode Island expanded Battery A into a battalion on 15 June 1917. It supplied men for Batteries A, B and C of the 103rd.",
            stages: [
                {symbol: "RI.48.art.co.A", year: "1917", title: "Battery A", sub: "Rhode Island · Expanded into three batteries", ref: source[7]}
              ],
            ref: source[7]
          },
          {
            id: "1-103-fa-b",
            label: "Battery B",
            station: "Rhode Island",
            group: "1st Battalion",
            info: description["1-103-fa-a"],
            history: "Rhode Island expanded Battery A into a battalion on 15 June 1917. It supplied men for Batteries A, B and C of the 103rd.",
            stages: [
                {symbol: "RI.48.art.co.A", year: "1917", title: "Battery A", sub: "Rhode Island · Expanded into three batteries", ref: source[7]}
              ],
            ref: source[7]
          },
          {
            id: "2-103-fa-c",
            label: "Battery C",
            station: "Rhode Island",
            group: "2nd Battalion",
            info: description["1-103-fa-a"],
            history: "Rhode Island expanded Battery A into a battalion on 15 June 1917. It supplied men for Batteries A, B and C of the 103rd.",
            stages: [
                {symbol: "RI.48.art.co.A", year: "1917", title: "Battery A", sub: "Rhode Island · Expanded into three batteries", ref: source[7]}
              ],
            ref: source[7]
          },
          {
            id: "2-103-fa-d",
            label: "Battery D",
            station: "New Hampshire",
            group: "2nd Battalion",
            info: description["1-103-fa-a"],
            history: "New Hampshire’s Battery A became Battery D when the three states combined their field artillery.",
            stages: [
                {symbol: "NH.48.art.co.A", year: "1917", title: "Battery A", sub: "New Hampshire · Field artillery", ref: source[7]}
              ],
            ref: source[7]
          },
          {
            id: "3-103-fa-e",
            label: "Battery E",
            station: "Connecticut",
            group: "3rd Battalion",
            info: description["1-103-fa-a"],
            history: "Connecticut furnished the two batteries that became E and F in the heavy artillery regiment.",
            stages: [
                {symbol: "CT.48.art.co", year: "1917", title: "Connecticut Field Artillery", sub: "Connecticut · Two batteries", ref: source[7]}
              ],
            ref: source[7]
          },
          {
            id: "3-103-fa-f",
            label: "Battery F",
            station: "Connecticut",
            group: "3rd Battalion",
            info: description["1-103-fa-a"],
            history: "Connecticut furnished the two batteries that became E and F in the heavy artillery regiment.",
            stages: [
                {symbol: "CT.48.art.co", year: "1917", title: "Connecticut Field Artillery", sub: "Connecticut · Two batteries", ref: source[7]}
              ],
            ref: source[7]
          }
        ],
        related: ["101-fa", "102-fa", "101-mortar"],
        links: [
          [source[7], "Rhode Island history · 103rd Field Artillery on the Western Front"],
          [source[47], "Army Lineage Series · Rhode Island artillery"],
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"],
          [source[44], "AEF organization tables · 1918"]
        ]
      },
      "101-mortar": {
        name: "101st Trench Mortar Battery",
        origin: "1st Maine Heavy Field Artillery",
        stages: [
          {symbol: "ME.48.art.reg.1", year: "1917", title: "1st Maine Heavy Field Artillery", sub: "Detachment for trench mortar duty", ref: source[2]},
          {symbol: "@101-mortar", year: "1918", title: "101st Trench Mortar Battery", sub: "51st Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["One battery", "Capt. Roger Greene commanded a detachment drawn from Maine’s heavy field artillery. It served as a separate battery under the artillery brigade. Another group of Maine artillerymen joined the engineers."]
        ],
        caption: "",
        rows: [
          {
            id: "101-mortar-battery",
            label: "Mortar Battery",
            station: "51st Field Artillery Brigade",
            group: "Wartime organization",
            info: description["101-mortar-battery"],
            stages: [
                {symbol: "ME.48.art.reg.1", year: "1917", title: "1st Maine Heavy Field Artillery", sub: "Detachment for trench mortar duty", ref: source[2]}
              ],
            ref: source[44]
          }
        ],
        related: ["101-fa", "102-fa", "103-fa"],
        links: [
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"],
          [source[44], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "Connecticut cavalry and Massachusetts specialists",
        stages: [
          {symbol: "CT+MA.48.hq.unit", year: "1917", title: "Division troops", sub: "Connecticut cavalry and Massachusetts specialists", ref: source[1]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "26th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Direct support", "The division retained a two-company machine gun battalion in addition to the four-company battalions in the infantry brigades. The engineers and field signal battalion also worked directly for division headquarters."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "101-mg": {
        name: "101st Machine Gun Battalion",
        origin: "Connecticut Cavalry",
        stages: [
          {symbol: "CT.48.cav.bn.1", year: "1917", title: "Connecticut Cavalry", sub: "Squadron joined by Vermont infantrymen", ref: source[2]},
          {symbol: "@101-mg", year: "1918", title: "101st Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Division machine guns", "Maj. James Howard took a Connecticut cavalry squadron and 196 men of the 1st Vermont Infantry into the division’s machine gun battalion. Its two companies served under division control."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "101-mg-a",
            label: "Company A",
            station: "101st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["101-mg-a"],
            stages: [
                {symbol: "@101-mg", year: "1918", title: "101st Machine Gun Battalion", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "101-mg-b",
            label: "Company B",
            station: "101st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["101-mg-a"],
            stages: [
                {symbol: "@101-mg", year: "1918", title: "101st Machine Gun Battalion", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["101-eng", "101-sig"],
        links: [
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "101-eng": {
        name: "101st Engineers",
        origin: "First Corps of Cadets",
        stages: [
          {symbol: "MA.37.inf.bn.1", year: "1874", title: "First Corps of Cadets", sub: "Massachusetts militia · Battalion", ref: source[48]},
          {symbol: "MA.48.eng.reg.1", year: "22 May 1917", title: "1st Massachusetts Engineers", sub: "Massachusetts National Guard", ref: source[48]},
          {symbol: "@101-eng", year: "1918", title: "101st Engineers", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Cadets to engineers", "The Massachusetts cadets had served in Boston during the Civil War and expanded to a battalion in 1874. The Army redesignated the engineers on 18 August 1917. Col. George Bunnell received 100 Maine heavy artillerymen and 479 men from New England coast defenses."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-101-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-101-eng-a"],
            stages: [
                {symbol: "@101-eng", year: "1918", title: "101st Engineers", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@1-101-eng", year: "1918", title: "1st Battalion", sub: "101st Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-101-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-101-eng-a"],
            stages: [
                {symbol: "@101-eng", year: "1918", title: "101st Engineers", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@1-101-eng", year: "1918", title: "1st Battalion", sub: "101st Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-101-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-101-eng-a"],
            stages: [
                {symbol: "@101-eng", year: "1918", title: "101st Engineers", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@1-101-eng", year: "1918", title: "1st Battalion", sub: "101st Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-101-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-101-eng-a"],
            stages: [
                {symbol: "@101-eng", year: "1918", title: "101st Engineers", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@2-101-eng", year: "1918", title: "2nd Battalion", sub: "101st Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-101-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-101-eng-a"],
            stages: [
                {symbol: "@101-eng", year: "1918", title: "101st Engineers", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@2-101-eng", year: "1918", title: "2nd Battalion", sub: "101st Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-101-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-101-eng-a"],
            stages: [
                {symbol: "@101-eng", year: "1918", title: "101st Engineers", sub: "Parent unit · 26th Division", ref: source[0]},
                {symbol: "@2-101-eng", year: "1918", title: "2nd Battalion", sub: "101st Engineers", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["101-eng-train"],
        links: [
          [source[48], "U.S. Army · First Corps of Cadets lineage"],
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "101-sig": {
        name: "101st Field Signal Battalion",
        origin: "1st Field Signal Battalion",
        stages: [
          {symbol: "MA.48.sig.bn.1", year: "1917", title: "1st Field Signal Battalion", sub: "Massachusetts National Guard", ref: source[2]},
          {symbol: "@101-sig", year: "1918", title: "101st Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Division communications", "Maj. Harry Chase brought the Massachusetts field signal battalion into the division. In France, the division’s signal personnel trained near Neufchâteau while troops built telephone lines in the training area."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "101-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["101-sig-a"],
            stages: [
                {symbol: "@101-sig", year: "1918", title: "101st Field Signal Battalion", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "101-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["101-sig-b"],
            stages: [
                {symbol: "@101-sig", year: "1918", title: "101st Field Signal Battalion", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "101-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["101-sig-c"],
            stages: [
                {symbol: "@101-sig", year: "1918", title: "101st Field Signal Battalion", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["101-mg", "101-eng"],
        links: [
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "New England Guard",
        stages: [
          {symbol: "US.48.trn.unit", year: "1917", title: "New England Guard", sub: "Cavalry, infantry, coast artillery and medical units", ref: source[1]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "26th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Separate routes into the trains", "Vermont infantrymen moved ammunition. Rhode Island cavalrymen and Massachusetts infantrymen carried supplies. The medical units brought their own state organizations into the sanitary train."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "101-mp": {
        name: "101st Train Headquarters and Military Police",
        origin: "6th Massachusetts Infantry",
        stages: [
          {symbol: "MA.48.inf.reg.6", year: "1917", title: "6th Massachusetts Infantry", sub: "326 men for train headquarters and police", ref: source[2]},
          {symbol: "@101-mp", year: "1918", title: "101st Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Train headquarters and military police", "Col. Warren Sweetser’s command drew 326 men from the 6th Massachusetts. The regiment furnished separate groups to the supply and engineer trains."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "101-mp-1",
            label: "1st MP Company",
            station: "101st Train Headquarters and Military Police",
            group: "Military police",
            info: description["101-mp-1"],
            stages: [
                {symbol: "@101-mp", year: "1918", title: "101st Train Headquarters and Military Police", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "101-mp-2",
            label: "2nd MP Company",
            station: "101st Train Headquarters and Military Police",
            group: "Military police",
            info: description["101-mp-1"],
            stages: [
                {symbol: "@101-mp", year: "1918", title: "101st Train Headquarters and Military Police", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        links: [
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "101-ammo": {
        name: "101st Ammunition Train",
        origin: "Infantry & coast artillery",
        stages: [
          {symbol: "VT+MA.48.ammo.unit", year: "1917", title: "Infantry & coast artillery", sub: "Vermont and Massachusetts detachments", ref: source[2]},
          {symbol: "@101-ammo", year: "1918", title: "101st Ammunition Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["A new ammunition train", "The 1st Vermont Infantry furnished 13 officers and 700 men. Six officers and 234 men from the Massachusetts Coast Artillery joined them under Lt. Col. William Keville."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "101-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["101-ammo-a"],
            stages: [
                {symbol: "@101-ammo", year: "1918", title: "101st Ammunition Train", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "101-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["101-ammo-a"],
            stages: [
                {symbol: "@101-ammo", year: "1918", title: "101st Ammunition Train", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "101-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["101-ammo-a"],
            stages: [
                {symbol: "@101-ammo", year: "1918", title: "101st Ammunition Train", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "101-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["101-ammo-a"],
            stages: [
                {symbol: "@101-ammo", year: "1918", title: "101st Ammunition Train", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "101-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["101-ammo-e"],
            stages: [
                {symbol: "@101-ammo", year: "1918", title: "101st Ammunition Train", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "101-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["101-ammo-e"],
            stages: [
                {symbol: "@101-ammo", year: "1918", title: "101st Ammunition Train", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "101-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["101-ammo-g"],
            stages: [
                {symbol: "@101-ammo", year: "1918", title: "101st Ammunition Train", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        links: [
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "101-supply": {
        name: "101st Supply Train",
        origin: "Troop B, Rhode Island Cavalry",
        stages: [
          {symbol: "RI.48.cav.co.B", year: "1917", title: "Troop B, Rhode Island Cavalry", sub: "Joined by Massachusetts infantrymen", ref: source[2]},
          {symbol: "@101-supply", year: "1918", title: "101st Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Cavalry to transport", "Capt. Davis Arnold’s train combined the Rhode Island troop with five officers and 359 men from the 8th Massachusetts Infantry. Company M of the 6th Massachusetts added 62 men."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "101-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["101-supply-a"],
            stages: [
                {symbol: "@101-supply", year: "1918", title: "101st Supply Train", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "101-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["101-supply-a"],
            stages: [
                {symbol: "@101-supply", year: "1918", title: "101st Supply Train", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "101-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["101-supply-a"],
            stages: [
                {symbol: "@101-supply", year: "1918", title: "101st Supply Train", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "101-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["101-supply-a"],
            stages: [
                {symbol: "@101-supply", year: "1918", title: "101st Supply Train", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "101-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["101-supply-a"],
            stages: [
                {symbol: "@101-supply", year: "1918", title: "101st Supply Train", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "101-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["101-supply-a"],
            stages: [
                {symbol: "@101-supply", year: "1918", title: "101st Supply Train", sub: "Parent unit · 26th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        links: [
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "101-eng-train": {
        name: "101st Engineer Train",
        origin: "6th Massachusetts Infantry",
        stages: [
          {symbol: "MA.48.inf.reg.6", year: "1917", title: "6th Massachusetts Infantry", sub: "82 men detailed for engineer transport", ref: source[2]},
          {symbol: "@101-eng-train", year: "1918", title: "101st Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Engineer transport", "First Lt. S. R. Waller commanded the 82 infantrymen assigned to move engineer stores. Their personnel came from the 6th Massachusetts, while the engineer regiment grew from the 1st Massachusetts Engineers."]
        ],
        caption: "",
        rows: [
          {
            id: "101-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["101-eng-train-train"],
            stages: [
                {symbol: "MA.48.inf.reg.6", year: "1917", title: "6th Massachusetts Infantry", sub: "82 men detailed for engineer transport", ref: source[2]}
              ],
            ref: source[11]
          }
        ],
        related: ["101-eng"],
        links: [
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "101-san": {
        name: "101st Sanitary Train",
        origin: "Ambulance companies & hospitals",
        stages: [
          {symbol: "US.48.med.unit", year: "1917", title: "Ambulance companies & hospitals", sub: "Massachusetts, Connecticut, Rhode Island and New Hampshire", ref: source[2]},
          {symbol: "@101-san", year: "1918", title: "101st Sanitary Train", sub: "Division trains", ref: source[0]},
          {symbol: "MA.48.med.reg.101", year: "3 Jun 1924", title: "101st Medical Regiment", sub: "Massachusetts elements of the train", ref: source[49]}
        ],
        body: [
          ["Eight medical units", "Massachusetts supplied two ambulance companies and two field hospitals. Connecticut supplied one of each. Rhode Island provided the fourth ambulance company and New Hampshire the fourth field hospital."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 101 used animal transport. Field Hospital 101 illustrates the matching wagon unit. Its transport assignment is an estimate."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "101-san-amb-101",
            label: "Ambulance Co. 101",
            station: "Massachusetts",
            group: "Ambulance companies",
            info: description["101-san-amb-101"],
            history: "The Massachusetts ambulance corps dates to May 1885. The company served at El Paso in 1916 and mobilized again in July 1917.",
            stages: [
                {symbol: "MA.48.med.co.1", year: "1916", title: "Massachusetts ambulance company", sub: "El Paso, Texas", ref: source[50]}
              ],
            ref: source[50]
          },
          {
            id: "101-san-amb-102",
            label: "Ambulance Co. 102",
            station: "Connecticut",
            group: "Ambulance companies",
            info: description["101-san-amb-102"],
            history: "Connecticut organized its first ambulance company on 25 March 1911. It served at Nogales in 1916 and became the 102nd Ambulance Company in 1917.",
            stages: [
                {symbol: "CT.46.med.co.1", year: "1911", title: "1st Ambulance Company", sub: "Connecticut National Guard", ref: source[51]}
              ],
            ref: source[51]
          },
          {
            id: "101-san-amb-103",
            label: "Ambulance Co. 103",
            station: "Massachusetts",
            group: "Ambulance companies",
            info: description["101-san-amb-102"],
            history: "The Massachusetts Guard supplied two ambulance companies. The state medical history records decorations for eleven men of the 103rd.",
            stages: [
                {symbol: "MA.48.med.co", year: "1917", title: "Massachusetts ambulance companies", sub: "Massachusetts National Guard", ref: source[2]}
              ],
            ref: source[49]
          },
          {
            id: "101-san-amb-104",
            label: "Ambulance Co. 104",
            station: "Rhode Island",
            group: "Ambulance companies",
            info: description["101-san-amb-102"],
            history: "Rhode Island’s ambulance company joined the sanitary train as Ambulance Company No. 104.",
            stages: [
                {symbol: "RI.48.med.co.1", year: "1917", title: "1st Ambulance Company", sub: "Rhode Island National Guard", ref: source[2]}
              ],
            ref: source[52]
          },
          {
            id: "101-hosp-fh-101",
            label: "Field Hospital 101",
            station: "Massachusetts",
            group: "Field hospitals",
            info: description["101-hosp-fh-101"],
            history: "Massachusetts organized Field Hospital No. 1 in 1909. It provided the foundation for the 101st Hospital Company.",
            stages: [
                {symbol: "MA.46.med.co.1", year: "1909", title: "Field Hospital No. 1", sub: "Massachusetts National Guard", ref: source[49]}
              ],
            ref: source[49]
          },
          {
            id: "101-hosp-fh-102",
            label: "Field Hospital 102",
            station: "Connecticut",
            group: "Field hospitals",
            info: description["101-hosp-fh-102"],
            history: "The state organized its first field hospital on 25 March 1911. It mobilized for World War I on 25 July 1917 and became Field Hospital No. 102.",
            stages: [
                {symbol: "CT.46.med.co.1", year: "1911", title: "1st Field Hospital", sub: "Connecticut National Guard", ref: source[53]}
              ],
            ref: source[53]
          },
          {
            id: "101-hosp-fh-103",
            label: "Field Hospital 103",
            station: "Massachusetts",
            group: "Field hospitals",
            info: description["101-hosp-fh-102"],
            history: "The division received two Massachusetts field hospitals, one from Connecticut and one from New Hampshire. Massachusetts furnished the 101st and 103rd.",
            stages: [
                {symbol: "MA.48.med.co", year: "1917", title: "Massachusetts field hospitals", sub: "Massachusetts National Guard", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "101-hosp-fh-104",
            label: "Field Hospital 104",
            station: "Manchester, NH",
            group: "Field hospitals",
            info: description["101-hosp-fh-102"],
            history: "Manchester organized the state’s first field hospital on 24 June 1916. The division numbered it 4 on 25 August 1917 and 104 on 12 December.",
            stages: [
                {symbol: "NH.48.med.co.1", year: "1916", title: "Field Hospital No. 1", sub: "New Hampshire National Guard", ref: source[54]},
                {symbol: "NH.48.med.co.4", year: "1917", title: "Field Hospital No. 4", sub: "26th Division", ref: source[54]}
              ],
            ref: source[54]
          }
        ],
        links: [
          [source[49], "Massachusetts National Guard · 101st Medical Regiment"],
          [source[55], "Army Medical Department · Field operations of the 26th Division"],
          [source[1], "Army War College · 26th Division organization and movement"],
          [source[2], "26th Division staff · State units and personnel at formation"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"],
          [source[56], "Army Medical Department · Sanitary train organization, chapter IV"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[57]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[57]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[57]}
              ],
            ref: source[57]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[57], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
