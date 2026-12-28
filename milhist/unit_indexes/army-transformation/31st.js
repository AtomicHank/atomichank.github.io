// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=183",
    /* 1 */ "https://www.worldwar1centennial.org/images/official-bulletin/pdf/17-11/1-169-Nov-26-1917-ww1-official-bulletin.pdf#page=3",
    /* 2 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=185",
    /* 3 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=187",
    /* 4 */ "https://dlg.usg.edu/record/dlg_ggpd_i-ga-bd400-pm5-bp1-bg82-b2014-s7-belec-p-btext",
    /* 5 */ "https://worldwartwoveterans.org/wp-content/uploads/2022/03/National-Guard-of-the-State-of-Alabama-1938.pdf#page=43",
    /* 6 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Florida-1939-PDF-Book.pdf#page=107",
    /* 7 */ "https://media-cdn.dvidshub.net/pubs/pdf_37466.pdf#page=15",
    /* 8 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 9 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=255",
    /* 10 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 11 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=343",
    /* 12 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=445",
    /* 13 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 14 */ "https://www.flickr.com/photos/georgiaguardhistory/39341117151/",
    /* 15 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=446",
    /* 16 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=344",
    /* 17 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Florida-1939-PDF-Book.pdf#page=178",
    /* 18 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=447",
    /* 19 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Florida-1939-PDF-Book.pdf#page=21",
    /* 20 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Florida-1939-PDF-Book.pdf#page=82",
    /* 21 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Florida-1939-PDF-Book.pdf#page=105",
    /* 22 */ "https://worldwartwoveterans.org/wp-content/uploads/2022/03/National-Guard-of-the-State-of-Alabama-1938.pdf#page=13",
    /* 23 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=402",
    /* 24 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 25 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=405",
    /* 26 */ "https://worldwartwoveterans.org/wp-content/uploads/2022/03/National-Guard-of-the-State-of-Alabama-1938.pdf#page=134",
    /* 27 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=409",
    /* 28 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=410",
    /* 29 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=411",
    /* 30 */ "https://worldwartwoveterans.org/wp-content/uploads/2022/03/National-Guard-of-the-State-of-Alabama-1938.pdf#page=47",
    /* 31 */ "https://worldwartwoveterans.org/wp-content/uploads/2022/03/National-Guard-of-the-State-of-Alabama-1938.pdf#page=135",
    /* 32 */ "https://worldwartwoveterans.org/wp-content/uploads/2022/03/National-Guard-of-the-State-of-Alabama-1938.pdf#page=149",
    /* 33 */ "https://worldwartwoveterans.org/wp-content/uploads/2022/03/National-Guard-of-the-State-of-Alabama-1938.pdf#page=133",
    /* 34 */ "https://worldwartwoveterans.org/wp-content/uploads/2022/03/National-Guard-of-the-State-of-Alabama-1938.pdf#page=67",
    /* 35 */ "https://worldwartwoveterans.org/wp-content/uploads/2022/03/National-Guard-of-the-State-of-Alabama-1938.pdf#page=191",
    /* 36 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 37 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "121-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "121-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "121-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-121-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "116-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "116-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-116-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-118-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "106-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "116-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-106-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "106-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "106-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "106-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "106-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "106-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "106-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "106-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "106-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "106-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "106-san-amb-121": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "106-san-amb-124": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "106-hosp-fh-121": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "106-hosp-fh-124": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 31,
    name: "31st Division",
    subtitle: "Dixie Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "61st Infantry Brigade", ["121-inf", "122-inf", "117-mg"]],
        ["brigade-2", "62nd Infantry Brigade", ["123-inf", "124-inf", "118-mg"]],
        ["artillery", "56th Field Artillery Brigade", ["116-fa", "117-fa", "118-fa", "106-mortar"]],
        ["troop-title", "Division troops", ["116-mg", "106-eng", "106-sig"]],
        ["trains", "Division trains", ["106-mp", "106-ammo", "106-supply", "106-eng-train", "106-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "61st Brigade", "62nd Brigade", "56th Artillery", "Division troops", "Trains"],
    notes: [
        "The 31st Division trained at Camp Wheeler with National Guard troops from Alabama, Florida and Georgia. The Army used it chiefly to furnish replacements in France. The 1918 diagrams show its assigned organization before the reduction.",
        "The November 1917 table identifies contributing units. The state histories establish individual company transfers. The thirteen-star flag marks the early Savannah militia tradition.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
        [source[2], "Army War College · Organization and departures"],
        [source[3], "Army War College · Replacement drafts and return"],
        [source[4], "Georgia Guard · Georgians in the 31st Division"],
        [source[5], "Alabama Guard · 1938 company histories"],
        [source[6], "Florida Guard · 1939 histories and 62nd Brigade"],
        [source[7], "Georgia Guard · Regimental origins"],
        [source[8], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/d31-division.svg",
    markers: {
      "hq": "../US%20Divisions/1918/31ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/31ID/units/brigade-1.png",
      "121-inf": "../US%20Divisions/1918/31ID/units/121-inf.png",
      "1-121-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20121%20IN%20RGT.png",
      "2-121-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20121%20IN%20RGT.png",
      "3-121-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20121%20IN%20RGT.png",
      "122-inf": "../US%20Divisions/1918/31ID/units/122-inf.png",
      "1-122-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20122%20IN%20RGT.png",
      "2-122-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20122%20IN%20RGT.png",
      "3-122-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20122%20IN%20RGT.png",
      "117-mg": "../US%20Divisions/1918/31ID/units/117-mg.png",
      "brigade-2": "../US%20Divisions/1918/31ID/units/brigade-2.png",
      "123-inf": "../US%20Divisions/1918/31ID/units/123-inf.png",
      "1-123-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20123%20IN%20RGT.png",
      "2-123-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20123%20IN%20RGT.png",
      "3-123-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20123%20IN%20RGT.png",
      "124-inf": "../US%20Divisions/1918/31ID/units/124-inf.png",
      "1-124-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20124%20IN%20RGT.png",
      "2-124-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20124%20IN%20RGT.png",
      "3-124-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20124%20IN%20RGT.png",
      "118-mg": "../US%20Divisions/1918/31ID/units/118-mg.png",
      "artillery": "../US%20Divisions/1918/31ID/units/artillery.png",
      "116-fa": "../US%20Divisions/1918/31ID/units/116-fa.png",
      "1-116-fa": "../US%20Divisions/1918/31ID/units/1-116-fa.png",
      "2-116-fa": "../US%20Divisions/1918/31ID/units/2-116-fa.png",
      "117-fa": "../US%20Divisions/1918/31ID/units/117-fa.png",
      "1-117-fa": "../US%20Divisions/1918/31ID/units/1-117-fa.png",
      "2-117-fa": "../US%20Divisions/1918/31ID/units/2-117-fa.png",
      "118-fa": "../US%20Divisions/1918/31ID/units/118-fa.png",
      "1-118-fa": "../US%20Divisions/1918/31ID/units/1-118-fa.png",
      "2-118-fa": "../US%20Divisions/1918/31ID/units/2-118-fa.png",
      "3-118-fa": "../US%20Divisions/1918/31ID/units/3-118-fa.png",
      "106-mortar": "../US%20Divisions/1918/31ID/units/106-mortar.png",
      "trains": "../US%20Divisions/1918/31ID/units/trains.png",
      "106-mp": "../US%20Divisions/1918/31ID/units/106-mp.png",
      "106-ammo": "../US%20Divisions/1918/31ID/units/106-ammo.png",
      "106-supply": "../US%20Divisions/1918/31ID/units/106-supply.png",
      "106-eng-train": "../US%20Divisions/1918/31ID/units/106-eng-train.png",
      "106-san": "../US%20Divisions/1918/31ID/units/106-san.png",
      "troop-title": "../US%20Divisions/1918/31ID/units/troop-title.png",
      "116-mg": "../US%20Divisions/1918/31ID/units/116-mg.png",
      "106-eng": "../US%20Divisions/1918/31ID/units/106-eng.png",
      "1-106-eng": "../US%20Divisions/1918/31ID/units/1-106-eng.png",
      "2-106-eng": "../US%20Divisions/1918/31ID/units/2-106-eng.png",
      "106-sig": "../US%20Divisions/1918/31ID/units/106-sig.png",
      "hq-troop": "../US%20Divisions/1918/31ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "31st Division",
        origin: "National Guard",
        stages: [
          {symbol: "AL+FL+GA.48.inf.unit", year: "18 July 1917", title: "National Guard", sub: "Alabama, Florida and Georgia", ref: source[2]},
          {symbol: "AL+FL+GA.48.inf.div.31", year: "25 Aug 1917", title: "31st Division", sub: "Camp Wheeler · Macon, Georgia", ref: source[2]},
          {symbol: "@hq", year: "1918", title: "31st Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "FL.48.hq.div.31", year: "15 Oct 1924", title: "31st Division", sub: "St. Augustine · Florida", ref: source[9]}
        ],
        body: [
          ["Camp Wheeler", "Maj. Gen. Francis Kernan assumed command as concentration began on 25 August. The division reorganized on 1 September. Repeated transfers took nearly all its infantry privates before the summer of 1918. Thousands of replacements arrived from Illinois and Michigan."],
          ["Le Mans", "The Army ordered the division reduced on 17 October 1918. Headquarters, both infantry brigades and supporting troops furnished a records staff of ten officers and 102 enlisted men. Other personnel went to the 2nd Depot Division as replacements."],
          ["A different state allocation", "Headquarters demobilized at Camp Gordon on 14 January 1919. The postwar division drew on Alabama, Florida, Louisiana and Mississippi. Georgia’s units went to other commands."],
          ["1918 order of battle", "In October 1918, the 31st Division’s engineers and medical units were at Brest while its supply train operated at Le Mans."]
        ],
        rows: [],
        links: [
          [source[3], "Army War College · Replacement drafts and return"],
          [source[9], "Interwar Army · Dixie Division"],
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "Troop A",
        stages: [
          {symbol: "GA.48.cav.co.A", year: "1917", title: "Troop A", sub: "Georgia Cavalry", ref: source[1]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "31st Division headquarters", ref: source[0]}
        ],
        body: [
          ["Georgia cavalry", "The Georgia squadron furnished the headquarters troop. Other troops from the same squadron took up signal and military police duties."]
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
                {symbol: "GA.48.cav.co.A", year: "1917", title: "Troop A", sub: "Georgia Cavalry", ref: source[1]}
              ],
            ref: source[10]
          }
        ],
        links: [
          [source[4], "Georgia Guard · Georgians in the 31st Division"],
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "61st Infantry Brigade",
        origin: "Georgia Brigade",
        stages: [
          {symbol: "GA.48.inf.bde", year: "1917", title: "Georgia Brigade", sub: "Brigade headquarters", ref: source[1]},
          {symbol: "@brigade-1", year: "1918", title: "61st Infantry Brigade", sub: "31st Division", ref: source[0]},
          {symbol: "LA.48.inf.bde.61", year: "1923", title: "61st Infantry Brigade", sub: "New Orleans · Louisiana", ref: source[11]}
        ],
        body: [
          ["Georgia headquarters", "The Georgia brigade staff became headquarters of the 61st. Its infantry came principally from the 2nd and 5th Georgia. The brigade moved to Le Mans in October 1918 and contributed to the division’s records staff in November."],
          ["1918 organization", "121st Infantry, 122nd Infantry and the 117th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[3], "Army War College · Replacement drafts and return"],
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "61st Infantry Brigade · 1923"]
        ]
      },
      "121-inf": {
        name: "121st Infantry",
        origin: "2nd Georgia Battalion",
        stages: [
          {symbol: "GA.37.inf.bn.2", year: "1874", title: "2nd Georgia Battalion", sub: "Reorganized after the Civil War", ref: source[7]},
          {symbol: "GA.44.inf.reg.2", year: "1891", title: "2nd Georgia Infantry", sub: "Expanded from the battalion", ref: source[7]},
          {symbol: "GA.48.inf.reg.2", year: "1916", title: "2nd Georgia Infantry", sub: "Mexican border service", ref: source[7]},
          {symbol: "@121-inf", year: "1918", title: "121st Infantry", sub: "61st Infantry Brigade", ref: source[0]},
          {symbol: "GA.48.inf.reg.122", year: "1922", title: "122nd Infantry", sub: "Postwar designation · Macon", ref: source[12]},
          {symbol: "GA.48.inf.reg.121", year: "9 June 1924", title: "121st Infantry", sub: "Macon · 30th Division", ref: source[12]}
        ],
        body: [
          ["A change of companies", "The 2nd Georgia formed the core of the 121st. The original Companies B, C and F furnished the 151st Machine Gun Battalion in the 42nd Division. The War Department also lists Georgia’s separate Companies F, H and I as contributors to the 121st. A repeated letter alone cannot identify the new company."],
          ["Two uses of the number 122", "Georgia reorganized this line as the 122nd in 1922. The wartime 122nd came from the 5th Georgia. The Macon regiment regained the number 121 in 1924."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "121-inf-hq",
            label: "HQ Company",
            station: "121st Infantry",
            group: "Regimental companies",
            info: description["121-inf-hq"],
            stages: [
                {symbol: "@121-inf", year: "1918", title: "121st Infantry", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "121-inf-mg",
            label: "Machine Gun Company",
            station: "121st Infantry",
            group: "Regimental companies",
            info: description["121-inf-mg"],
            stages: [
                {symbol: "@121-inf", year: "1918", title: "121st Infantry", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "121-inf-supply",
            label: "Supply Company",
            station: "121st Infantry",
            group: "Regimental companies",
            info: description["121-inf-supply"],
            stages: [
                {symbol: "@121-inf", year: "1918", title: "121st Infantry", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-121-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@121-inf", year: "1918", title: "121st Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@1-121-inf", year: "1918", title: "1st Battalion", sub: "121st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-121-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@121-inf", year: "1918", title: "121st Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@1-121-inf", year: "1918", title: "1st Battalion", sub: "121st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-121-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@121-inf", year: "1918", title: "121st Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@1-121-inf", year: "1918", title: "1st Battalion", sub: "121st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-121-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@121-inf", year: "1918", title: "121st Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@1-121-inf", year: "1918", title: "1st Battalion", sub: "121st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-121-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@121-inf", year: "1918", title: "121st Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@2-121-inf", year: "1918", title: "2nd Battalion", sub: "121st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-121-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-121-a"],
            history: "Private Ivar Peterson sent his mother a postcard of the regimental street at Camp Wheeler while serving in this company. The earlier Company F of the 2nd Georgia had gone to the Rainbow Division.",
            stages: [
                {symbol: "GA.48.inf.co.F.121", year: "1917", title: "Company F", sub: "121st Infantry · Camp Wheeler", ref: source[14]}
              ],
            ref: source[14]
          },
          {
            id: "2-121-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@121-inf", year: "1918", title: "121st Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@2-121-inf", year: "1918", title: "2nd Battalion", sub: "121st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-121-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@121-inf", year: "1918", title: "121st Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@2-121-inf", year: "1918", title: "2nd Battalion", sub: "121st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-121-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@121-inf", year: "1918", title: "121st Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@3-121-inf", year: "1918", title: "3rd Battalion", sub: "121st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-121-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@121-inf", year: "1918", title: "121st Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@3-121-inf", year: "1918", title: "3rd Battalion", sub: "121st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-121-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@121-inf", year: "1918", title: "121st Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@3-121-inf", year: "1918", title: "3rd Battalion", sub: "121st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-121-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@121-inf", year: "1918", title: "121st Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@3-121-inf", year: "1918", title: "3rd Battalion", sub: "121st Infantry", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["122-inf", "117-mg"],
        links: [
          [source[4], "Georgia Guard · Georgians in the 31st Division"],
          [source[7], "Georgia Guard · Regimental origins"],
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"],
          [source[12], "122nd Infantry · 1922"]
        ]
      },
      "122-inf": {
        name: "122nd Infantry",
        origin: "5th Georgia Infantry",
        stages: [
          {symbol: "GA.48.inf.reg.5", year: "1916–17", title: "5th Georgia Infantry", sub: "Mexican border and return", ref: source[7]},
          {symbol: "@122-inf", year: "1918", title: "122nd Infantry", sub: "61st Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["The wartime 122nd", "The War Department assigned the 5th Georgia to the 61st Brigade as the 122nd. On 20 August 1918 its 2nd Battalion moved to Camp Greene, North Carolina, before the division sailed."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "122-inf-hq",
            label: "HQ Company",
            station: "122nd Infantry",
            group: "Regimental companies",
            info: description["121-inf-hq"],
            stages: [
                {symbol: "@122-inf", year: "1918", title: "122nd Infantry", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "122-inf-mg",
            label: "Machine Gun Company",
            station: "122nd Infantry",
            group: "Regimental companies",
            info: description["121-inf-mg"],
            stages: [
                {symbol: "@122-inf", year: "1918", title: "122nd Infantry", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "122-inf-supply",
            label: "Supply Company",
            station: "122nd Infantry",
            group: "Regimental companies",
            info: description["121-inf-supply"],
            stages: [
                {symbol: "@122-inf", year: "1918", title: "122nd Infantry", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-122-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@122-inf", year: "1918", title: "122nd Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@1-122-inf", year: "1918", title: "1st Battalion", sub: "122nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-122-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@122-inf", year: "1918", title: "122nd Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@1-122-inf", year: "1918", title: "1st Battalion", sub: "122nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-122-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@122-inf", year: "1918", title: "122nd Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@1-122-inf", year: "1918", title: "1st Battalion", sub: "122nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-122-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@122-inf", year: "1918", title: "122nd Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@1-122-inf", year: "1918", title: "1st Battalion", sub: "122nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-122-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-121-a"],
            history: "The company belonged to the 2nd Battalion. The Army records the battalion’s transfer to Camp Greene before embarkation.",
            stages: [
                {symbol: "GA.48.inf.bn.2.122", year: "20 Aug 1918", title: "2nd Battalion", sub: "122nd Infantry · Camp Greene", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "2-122-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-121-a"],
            history: "The company belonged to the 2nd Battalion. The Army records the battalion’s transfer to Camp Greene before embarkation.",
            stages: [
                {symbol: "GA.48.inf.bn.2.122", year: "20 Aug 1918", title: "2nd Battalion", sub: "122nd Infantry · Camp Greene", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "2-122-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-121-a"],
            history: "The company belonged to the 2nd Battalion. The Army records the battalion’s transfer to Camp Greene before embarkation.",
            stages: [
                {symbol: "GA.48.inf.bn.2.122", year: "20 Aug 1918", title: "2nd Battalion", sub: "122nd Infantry · Camp Greene", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "2-122-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-121-a"],
            history: "The company belonged to the 2nd Battalion. The Army records the battalion’s transfer to Camp Greene before embarkation.",
            stages: [
                {symbol: "GA.48.inf.bn.2.122", year: "20 Aug 1918", title: "2nd Battalion", sub: "122nd Infantry · Camp Greene", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "3-122-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@122-inf", year: "1918", title: "122nd Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@3-122-inf", year: "1918", title: "3rd Battalion", sub: "122nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-122-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@122-inf", year: "1918", title: "122nd Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@3-122-inf", year: "1918", title: "3rd Battalion", sub: "122nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-122-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@122-inf", year: "1918", title: "122nd Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@3-122-inf", year: "1918", title: "3rd Battalion", sub: "122nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-122-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@122-inf", year: "1918", title: "122nd Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@3-122-inf", year: "1918", title: "3rd Battalion", sub: "122nd Infantry", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["121-inf", "117-mg"],
        links: [
          [source[4], "Georgia Guard · Georgians in the 31st Division"],
          [source[15], "Interwar Army · Separate uses of the number 122"],
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"],
          [source[7], "5th Georgia Infantry · 1916–17"]
        ]
      },
      "117-mg": {
        name: "117th Machine Gun Battalion",
        origin: "1st Georgia Infantry",
        stages: [
          {symbol: "GA.48.inf.reg.1", year: "1917", title: "1st Georgia Infantry", sub: "Machine Gun Company and B and F", ref: source[1]},
          {symbol: "@117-mg", year: "1918", title: "117th Machine Gun Battalion", sub: "61st Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["The Georgia companies", "The Machine Gun Company and Companies B and F supplied the brigade battalion. It reached England on 17 October 1918 with the 118th Machine Gun Battalion."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "117-mg-a",
            label: "Company A",
            station: "117th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["121-inf-mg"],
            stages: [
                {symbol: "@117-mg", year: "1918", title: "117th Machine Gun Battalion", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "117-mg-b",
            label: "Company B",
            station: "117th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["121-inf-mg"],
            stages: [
                {symbol: "@117-mg", year: "1918", title: "117th Machine Gun Battalion", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "117-mg-c",
            label: "Company C",
            station: "117th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["121-inf-mg"],
            stages: [
                {symbol: "@117-mg", year: "1918", title: "117th Machine Gun Battalion", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "117-mg-d",
            label: "Company D",
            station: "117th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["121-inf-mg"],
            stages: [
                {symbol: "@117-mg", year: "1918", title: "117th Machine Gun Battalion", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["121-inf", "122-inf"],
        links: [
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "62nd Infantry Brigade",
        origin: "Alabama Brigade",
        stages: [
          {symbol: "AL.48.inf.bde", year: "1917", title: "Alabama Brigade", sub: "Brigade headquarters", ref: source[1]},
          {symbol: "@brigade-2", year: "1918", title: "62nd Infantry Brigade", sub: "31st Division", ref: source[0]},
          {symbol: "AL.48.inf.bde.62", year: "1922", title: "62nd Infantry Brigade", sub: "Montgomery · Alabama", ref: source[16]}
        ],
        body: [
          ["Alabama headquarters", "The 62nd united the 1st Alabama and 2nd Florida under the Alabama brigade staff. The Army sent its men to replacement units shortly after the brigade reached France."],
          ["1918 organization", "123rd Infantry, 124th Infantry and the 118th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[6], "Florida Guard · 1939 histories and 62nd Brigade"],
          [source[3], "Army War College · Replacement drafts and return"],
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"],
          [source[16], "62nd Infantry Brigade · 1922"]
        ]
      },
      "123-inf": {
        name: "123rd Infantry",
        origin: "1st Alabama Infantry",
        stages: [
          {symbol: "AL.48.inf.reg.1", year: "1917", title: "1st Alabama Infantry", sub: "Alabama National Guard", ref: source[1]},
          {symbol: "@123-inf", year: "1918", title: "123rd Infantry", sub: "62nd Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Alabama infantry", "Alabama’s 1st became the 123rd in the 62nd Brigade. Alabama also transferred personnel to the 167th Infantry of the 42nd Division. The Mobile Rifles show how one state company could furnish both divisions."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "123-inf-hq",
            label: "HQ Company",
            station: "123rd Infantry",
            group: "Regimental companies",
            info: description["121-inf-hq"],
            stages: [
                {symbol: "@123-inf", year: "1918", title: "123rd Infantry", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "123-inf-mg",
            label: "Machine Gun Company",
            station: "123rd Infantry",
            group: "Regimental companies",
            info: description["121-inf-mg"],
            stages: [
                {symbol: "@123-inf", year: "1918", title: "123rd Infantry", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "123-inf-supply",
            label: "Supply Company",
            station: "123rd Infantry",
            group: "Regimental companies",
            info: description["121-inf-supply"],
            stages: [
                {symbol: "@123-inf", year: "1918", title: "123rd Infantry", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-123-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@123-inf", year: "1918", title: "123rd Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@1-123-inf", year: "1918", title: "1st Battalion", sub: "123rd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-123-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@123-inf", year: "1918", title: "123rd Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@1-123-inf", year: "1918", title: "1st Battalion", sub: "123rd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-123-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@123-inf", year: "1918", title: "123rd Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@1-123-inf", year: "1918", title: "1st Battalion", sub: "123rd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-123-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@123-inf", year: "1918", title: "123rd Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@1-123-inf", year: "1918", title: "1st Battalion", sub: "123rd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-123-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@123-inf", year: "1918", title: "123rd Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@2-123-inf", year: "1918", title: "2nd Battalion", sub: "123rd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-123-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@123-inf", year: "1918", title: "123rd Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@2-123-inf", year: "1918", title: "2nd Battalion", sub: "123rd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-123-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@123-inf", year: "1918", title: "123rd Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@2-123-inf", year: "1918", title: "2nd Battalion", sub: "123rd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-123-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@123-inf", year: "1918", title: "123rd Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@2-123-inf", year: "1918", title: "2nd Battalion", sub: "123rd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-123-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@123-inf", year: "1918", title: "123rd Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@3-123-inf", year: "1918", title: "3rd Battalion", sub: "123rd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-123-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@123-inf", year: "1918", title: "123rd Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@3-123-inf", year: "1918", title: "3rd Battalion", sub: "123rd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-123-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@123-inf", year: "1918", title: "123rd Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@3-123-inf", year: "1918", title: "3rd Battalion", sub: "123rd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-123-m",
            label: "Company M",
            station: "Mobile · Alabama",
            group: "3rd Battalion",
            info: description["1-121-a"],
            history: "Most of the Mobile Rifles joined the 167th Infantry in August 1917. The remainder went to Company M of the 123rd.",
            stages: [
                {symbol: "AL.48.inf.co.M.1", year: "1916", title: "Mobile Rifles", sub: "Company M · 1st Alabama Infantry", ref: source[5]}
              ],
            ref: source[5]
          }
        ],
        related: ["124-inf", "118-mg"],
        links: [
          [source[6], "Florida Guard · 1939 histories and 62nd Brigade"],
          [source[5], "Alabama Guard · 1938 company histories"],
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "124-inf": {
        name: "124th Infantry",
        origin: "2nd Florida Infantry",
        stages: [
          {symbol: "FL.48.inf.reg.2", year: "1916–17", title: "2nd Florida Infantry", sub: "Mexican border service", ref: source[17]},
          {symbol: "@124-inf", year: "1918", title: "124th Infantry", sub: "62nd Infantry Brigade", ref: source[0]},
          {symbol: "FL.48.inf.reg.154", year: "1921", title: "154th Infantry", sub: "Jacksonville · 39th Division", ref: source[18]},
          {symbol: "FL.48.inf.reg.124", year: "1924", title: "124th Infantry", sub: "Florida · 31st Division", ref: source[18]}
        ],
        body: [
          ["Florida’s two regiments", "The 2nd Florida became the 124th. The 1st Florida broke up to furnish men for several organizations. The Army records the 124th landing in England on 24 October 1918."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "124-inf-hq",
            label: "HQ Company",
            station: "124th Infantry",
            group: "Regimental companies",
            info: description["121-inf-hq"],
            stages: [
                {symbol: "@124-inf", year: "1918", title: "124th Infantry", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "124-inf-mg",
            label: "Machine Gun Company",
            station: "124th Infantry",
            group: "Regimental companies",
            info: description["121-inf-mg"],
            stages: [
                {symbol: "@124-inf", year: "1918", title: "124th Infantry", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "124-inf-supply",
            label: "Supply Company",
            station: "124th Infantry",
            group: "Regimental companies",
            info: description["121-inf-supply"],
            stages: [
                {symbol: "@124-inf", year: "1918", title: "124th Infantry", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-124-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@124-inf", year: "1918", title: "124th Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@1-124-inf", year: "1918", title: "1st Battalion", sub: "124th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-124-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@124-inf", year: "1918", title: "124th Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@1-124-inf", year: "1918", title: "1st Battalion", sub: "124th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-124-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@124-inf", year: "1918", title: "124th Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@1-124-inf", year: "1918", title: "1st Battalion", sub: "124th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-124-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@124-inf", year: "1918", title: "124th Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@1-124-inf", year: "1918", title: "1st Battalion", sub: "124th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-124-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@124-inf", year: "1918", title: "124th Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@2-124-inf", year: "1918", title: "2nd Battalion", sub: "124th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-124-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@124-inf", year: "1918", title: "124th Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@2-124-inf", year: "1918", title: "2nd Battalion", sub: "124th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-124-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@124-inf", year: "1918", title: "124th Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@2-124-inf", year: "1918", title: "2nd Battalion", sub: "124th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-124-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@124-inf", year: "1918", title: "124th Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@2-124-inf", year: "1918", title: "2nd Battalion", sub: "124th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-124-i",
            label: "Company I",
            station: "Key West · Florida",
            group: "3rd Battalion",
            info: description["1-121-a"],
            history: "The Island City Guards served on the border at Laredo under Capt. Arthur H. Sheppard. The Florida history follows them into Company I of the 124th.",
            stages: [
                {symbol: "FL.44.inf.co.A.5", year: "1893", title: "Company A", sub: "5th Battalion · Florida State Troops", ref: source[19]},
                {symbol: "FL.48.inf.co.I.2", year: "1916", title: "Company I", sub: "Key West · 2nd Florida Infantry", ref: source[19]}
              ],
            ref: source[19]
          },
          {
            id: "3-124-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@124-inf", year: "1918", title: "124th Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@3-124-inf", year: "1918", title: "3rd Battalion", sub: "124th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-124-l",
            label: "Company L",
            station: "West Palm Beach · Florida",
            group: "3rd Battalion",
            info: description["1-121-a"],
            history: "Capt. William Saas commanded the original company. It served on the Mexican border from June 1916 to March 1917 and reentered federal service on 5 August.",
            stages: [
                {symbol: "FL.48.inf.co.L.2", year: "11 May 1914", title: "Company L", sub: "West Palm Beach · 2nd Florida", ref: source[20]},
                {symbol: "FL.48.inf.co.L.2", year: "1916–17", title: "Company L", sub: "Mexican border service", ref: source[20]}
              ],
            ref: source[20]
          },
          {
            id: "3-124-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-121-a"],
            stages: [
                {symbol: "@124-inf", year: "1918", title: "124th Infantry", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@3-124-inf", year: "1918", title: "3rd Battalion", sub: "124th Infantry", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["123-inf", "118-mg"],
        links: [
          [source[6], "Florida Guard · 1939 histories and 62nd Brigade"],
          [source[21], "Florida Guard · Regimental history"],
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"],
          [source[17], "2nd Florida Infantry · 1916–17"],
          [source[18], "154th Infantry · 1921"]
        ]
      },
      "118-mg": {
        name: "118th Machine Gun Battalion",
        origin: "Cavalry and infantry",
        stages: [
          {symbol: "AL+GA.48.mg.unit", year: "1917", title: "Cavalry and infantry", sub: "Alabama machine gunners and Georgia infantry", ref: source[1]},
          {symbol: "@118-mg", year: "1918", title: "118th Machine Gun Battalion", sub: "62nd Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Two states", "The machine gun troop of the 1st Alabama Cavalry joined Companies A and D of the 1st Georgia Infantry in forming the 118th. The battalion landed in England on 17 October 1918."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "118-mg-a",
            label: "Company A",
            station: "118th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["121-inf-mg"],
            history: "Alabama’s review lists John C. Coleman’s service in Company A after his return to federal duty as a cavalry captain. His service record does not establish a complete troop transfer.",
            stages: [
                {symbol: "AL.48.mg.co.A.118", year: "1917", title: "Company A", sub: "118th Machine Gun Battalion", ref: source[22]}
              ],
            ref: source[22]
          },
          {
            id: "118-mg-b",
            label: "Company B",
            station: "118th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["121-inf-mg"],
            stages: [
                {symbol: "@118-mg", year: "1918", title: "118th Machine Gun Battalion", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "118-mg-c",
            label: "Company C",
            station: "118th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["121-inf-mg"],
            stages: [
                {symbol: "@118-mg", year: "1918", title: "118th Machine Gun Battalion", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "118-mg-d",
            label: "Company D",
            station: "118th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["121-inf-mg"],
            stages: [
                {symbol: "@118-mg", year: "1918", title: "118th Machine Gun Battalion", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["123-inf", "124-inf"],
        links: [
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "56th Field Artillery Brigade",
        origin: "Camp Wheeler · Macon, Georgia",
        stages: [
          {symbol: "AL+FL+GA.48.art.bde.56", year: "25 Aug 1917", title: "56th Field Artillery Brigade", sub: "Camp Wheeler · Macon, Georgia", ref: source[2]},
          {symbol: "@artillery", year: "1918", title: "56th Field Artillery Brigade", sub: "31st Division", ref: source[0]}
        ],
        body: [
          ["Three paths to artillery", "Georgia field artillerymen, Alabama cavalrymen and infantrymen from several states made up the brigade. It left for Camp Jackson on 24 July 1918. Most of the brigade trained at Coëtquidan in France and returned in December."],
          ["1918 organization", "116th Field Artillery, 117th Field Artillery, 118th Field Artillery and the 106th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[3], "Army War College · Replacement drafts and return"],
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "116-fa": {
        name: "116th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "AL+FL+GA.48.art.reg.116", year: "18 Sept 1917", title: "116th Field Artillery", sub: "Alabama, Florida and Georgia", ref: source[23]},
          {symbol: "@116-fa", year: "1918", title: "116th Field Artillery", sub: "75 mm guns · 56th Field Artillery Brigade", ref: source[0]},
          {symbol: "FL.48.art.reg.116", year: "20 Jan 1924", title: "116th Field Artillery", sub: "Headquarters · Tampa, Florida", ref: source[23]}
        ],
        body: [
          ["A new regiment", "The Army organized the regiment at Camp Wheeler between 1 October and 1 November. The War Department lists Georgia artillery except Battery A, Troops A, D, G, H and I and the separate troop of the 1st Alabama Cavalry, and the band section of the 2nd Alabama Infantry."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "116-fa-hq",
            label: "HQ Company",
            station: "116th Field Artillery",
            group: "Regimental companies",
            info: description["116-fa-hq"],
            stages: [
                {symbol: "AL+FL+GA.48.art.reg.116", year: "18 Sept 1917", title: "116th Field Artillery", sub: "Alabama, Florida and Georgia", ref: source[23]}
              ],
            ref: source[24]
          },
          {
            id: "116-fa-supply",
            label: "Supply Company",
            station: "116th Field Artillery",
            group: "Regimental companies",
            info: description["116-fa-supply"],
            stages: [
                {symbol: "AL+FL+GA.48.art.reg.116", year: "18 Sept 1917", title: "116th Field Artillery", sub: "Alabama, Florida and Georgia", ref: source[23]}
              ],
            ref: source[24]
          },
          {
            id: "1-116-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-116-fa-a"],
            stages: [
                {symbol: "AL+FL+GA.48.art.reg.116", year: "18 Sept 1917", title: "116th Field Artillery", sub: "Alabama, Florida and Georgia", ref: source[23]},
                {symbol: "@1-116-fa", year: "1918", title: "1st Battalion", sub: "116th Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "1-116-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-116-fa-a"],
            stages: [
                {symbol: "AL+FL+GA.48.art.reg.116", year: "18 Sept 1917", title: "116th Field Artillery", sub: "Alabama, Florida and Georgia", ref: source[23]},
                {symbol: "@1-116-fa", year: "1918", title: "1st Battalion", sub: "116th Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "1-116-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-116-fa-a"],
            stages: [
                {symbol: "AL+FL+GA.48.art.reg.116", year: "18 Sept 1917", title: "116th Field Artillery", sub: "Alabama, Florida and Georgia", ref: source[23]},
                {symbol: "@1-116-fa", year: "1918", title: "1st Battalion", sub: "116th Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "2-116-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-116-fa-a"],
            stages: [
                {symbol: "AL+FL+GA.48.art.reg.116", year: "18 Sept 1917", title: "116th Field Artillery", sub: "Alabama, Florida and Georgia", ref: source[23]},
                {symbol: "@2-116-fa", year: "1918", title: "2nd Battalion", sub: "116th Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "2-116-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-116-fa-a"],
            stages: [
                {symbol: "AL+FL+GA.48.art.reg.116", year: "18 Sept 1917", title: "116th Field Artillery", sub: "Alabama, Florida and Georgia", ref: source[23]},
                {symbol: "@2-116-fa", year: "1918", title: "2nd Battalion", sub: "116th Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "2-116-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-116-fa-a"],
            stages: [
                {symbol: "AL+FL+GA.48.art.reg.116", year: "18 Sept 1917", title: "116th Field Artillery", sub: "Alabama, Florida and Georgia", ref: source[23]},
                {symbol: "@2-116-fa", year: "1918", title: "2nd Battalion", sub: "116th Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          }
        ],
        related: ["117-fa", "118-fa", "106-mortar"],
        links: [
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"],
          [source[24], "AEF organization tables · 1918"],
          [source[23], "116th Field Artillery · 18 Sept 1917"]
        ]
      },
      "117-fa": {
        name: "117th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "AL.48.cav.reg.1", year: "Aug–Sept 1916", title: "1st Alabama Cavalry", sub: "Alabama National Guard", ref: source[25]},
          {symbol: "@117-fa", year: "1918", title: "117th Field Artillery", sub: "75 mm guns · 56th Field Artillery Brigade", ref: source[0]},
          {symbol: "AL.48.art.bn.2.141", year: "1921–22", title: "2nd Battalion", sub: "141st Field Artillery · Alabama", ref: source[25]},
          {symbol: "AL.48.art.reg.117", year: "1929", title: "117th Field Artillery", sub: "Consolidation with 55th Machine Gun Squadron", ref: source[25]}
        ],
        body: [
          ["4 October 1917", "The Army converted the 1st Alabama Cavalry to field artillery. Several troops had separate assignments. Georgia’s Battery A also contributed. Col. Bibb Graves commanded overseas."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "117-fa-hq",
            label: "HQ Company",
            station: "117th Field Artillery",
            group: "Regimental companies",
            info: description["116-fa-hq"],
            stages: [
                {symbol: "@117-fa", year: "1918", title: "117th Field Artillery", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "117-fa-supply",
            label: "Supply Company",
            station: "117th Field Artillery",
            group: "Regimental companies",
            info: description["116-fa-supply"],
            stages: [
                {symbol: "@117-fa", year: "1918", title: "117th Field Artillery", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "1-117-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-116-fa-a"],
            stages: [
                {symbol: "@117-fa", year: "1918", title: "117th Field Artillery", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@1-117-fa", year: "1918", title: "1st Battalion", sub: "117th Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "1-117-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-116-fa-a"],
            stages: [
                {symbol: "@117-fa", year: "1918", title: "117th Field Artillery", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@1-117-fa", year: "1918", title: "1st Battalion", sub: "117th Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "1-117-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-116-fa-a"],
            stages: [
                {symbol: "@117-fa", year: "1918", title: "117th Field Artillery", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@1-117-fa", year: "1918", title: "1st Battalion", sub: "117th Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "2-117-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-116-fa-a"],
            stages: [
                {symbol: "@117-fa", year: "1918", title: "117th Field Artillery", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@2-117-fa", year: "1918", title: "2nd Battalion", sub: "117th Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "2-117-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-116-fa-a"],
            stages: [
                {symbol: "@117-fa", year: "1918", title: "117th Field Artillery", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@2-117-fa", year: "1918", title: "2nd Battalion", sub: "117th Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "2-117-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-116-fa-a"],
            stages: [
                {symbol: "@117-fa", year: "1918", title: "117th Field Artillery", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@2-117-fa", year: "1918", title: "2nd Battalion", sub: "117th Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          }
        ],
        related: ["116-fa", "118-fa", "106-mortar"],
        links: [
          [source[26], "Alabama Guard · 117th Field Artillery"],
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"],
          [source[24], "AEF organization tables · 1918"],
          [source[25], "1st Alabama Cavalry · Aug–Sept 1916"]
        ]
      },
      "118-fa": {
        name: "118th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "GA.13.inf.unit", year: "1751", title: "Savannah volunteers", sub: "Three foot companies and one of horse", ref: source[27]},
          {symbol: "GA.13.inf.reg.1", year: "1784", title: "Chatham Regiment", sub: "Georgia militia", ref: source[27]},
          {symbol: "GA.48.inf.reg.1", year: "1916", title: "1st Georgia Infantry", sub: "Savannah · Border service", ref: source[28]},
          {symbol: "@118-fa", year: "1918", title: "118th Field Artillery", sub: "155 mm howitzers · 56th Field Artillery Brigade", ref: source[0]},
          {symbol: "GA.48.art.reg.118", year: "1922", title: "118th Field Artillery", sub: "Savannah · 30th Division", ref: source[29]}
        ],
        body: [
          ["23 September 1917", "The Army traces the regiment to four Savannah companies. The 1st Georgia converted to artillery after Companies A, B, C, D, F and G and the machine gun company went to the three machine gun battalions."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "118-fa-hq",
            label: "HQ Company",
            station: "118th Field Artillery",
            group: "Regimental companies",
            info: description["116-fa-hq"],
            stages: [
                {symbol: "@118-fa", year: "1918", title: "118th Field Artillery", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "118-fa-supply",
            label: "Supply Company",
            station: "118th Field Artillery",
            group: "Regimental companies",
            info: description["116-fa-supply"],
            stages: [
                {symbol: "@118-fa", year: "1918", title: "118th Field Artillery", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "1-118-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-118-fa-a"],
            stages: [
                {symbol: "@118-fa", year: "1918", title: "118th Field Artillery", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@1-118-fa", year: "1918", title: "1st Battalion", sub: "118th Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "1-118-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-118-fa-a"],
            stages: [
                {symbol: "@118-fa", year: "1918", title: "118th Field Artillery", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@1-118-fa", year: "1918", title: "1st Battalion", sub: "118th Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "2-118-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-118-fa-a"],
            stages: [
                {symbol: "@118-fa", year: "1918", title: "118th Field Artillery", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@2-118-fa", year: "1918", title: "2nd Battalion", sub: "118th Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "2-118-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-118-fa-a"],
            stages: [
                {symbol: "@118-fa", year: "1918", title: "118th Field Artillery", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@2-118-fa", year: "1918", title: "2nd Battalion", sub: "118th Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "3-118-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-118-fa-a"],
            stages: [
                {symbol: "@118-fa", year: "1918", title: "118th Field Artillery", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@3-118-fa", year: "1918", title: "3rd Battalion", sub: "118th Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "3-118-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-118-fa-a"],
            stages: [
                {symbol: "@118-fa", year: "1918", title: "118th Field Artillery", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@3-118-fa", year: "1918", title: "3rd Battalion", sub: "118th Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          }
        ],
        related: ["116-fa", "117-fa", "106-mortar"],
        links: [
          [source[7], "Georgia Guard · Regimental origins"],
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"],
          [source[24], "AEF organization tables · 1918"],
          [source[27], "Savannah volunteers · 1751"],
          [source[28], "1st Georgia Infantry · 1916"],
          [source[29], "118th Field Artillery · 1922"]
        ]
      },
      "106-mortar": {
        name: "106th Trench Mortar Battery",
        origin: "Troop M",
        stages: [
          {symbol: "AL.48.cav.co.M.1", year: "1917", title: "Troop M", sub: "1st Alabama Cavalry", ref: source[1]},
          {symbol: "@106-mortar", year: "1918", title: "106th Trench Mortar Battery", sub: "56th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Detached from the brigade", "Troop M converted to the trench mortar battery. In France it left for Vitrey on 4 November while the rest of the brigade went to Coëtquidan. It sailed home on 2 January 1919."]
        ],
        caption: "",
        rows: [
          {
            id: "106-mortar-battery",
            label: "Mortar Battery",
            station: "56th Field Artillery Brigade",
            group: "Wartime organization",
            info: description["106-mortar-battery"],
            history: "The War Department specifically assigns Troop M to the mortar battery.",
            stages: [
                {symbol: "AL.48.cav.co.M.1", year: "1917", title: "Troop M", sub: "1st Alabama Cavalry", ref: source[1]}
              ],
            ref: source[1]
          }
        ],
        related: ["116-fa", "117-fa", "118-fa"],
        links: [
          [source[3], "Army War College · Replacement drafts and return"],
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"],
          [source[24], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "31st Division",
        stages: [
          {symbol: "AL+FL+GA.48.inf.div.31", year: "25 Aug 1917", title: "31st Division", sub: "Camp Wheeler · Macon, Georgia", ref: source[2]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "31st Division · Support units", ref: source[0]}
        ],
        body: [
          ["Different destinations", "The division retained its machine gun battalion at Le Mans. The engineers went to the Services of Supply at Brest and the signal battalion to a replacement depot."]
        ],
        rows: [],
        links: [
          [source[3], "Army War College · Replacement drafts and return"],
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "116-mg": {
        name: "116th Machine Gun Battalion",
        origin: "Three state contingents",
        stages: [
          {symbol: "AL+FL+GA.48.mg.unit", year: "1917", title: "Three state contingents", sub: "Alabama, Florida and Georgia", ref: source[1]},
          {symbol: "@116-mg", year: "1918", title: "116th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["From four companies", "The machine gun companies of the 2nd Alabama and 1st Florida joined Companies C and G of the 1st Georgia. The divisional battalion moved to Le Mans in October and furnished men for the records staff and replacement drafts."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "116-mg-a",
            label: "Company A",
            station: "116th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["116-mg-a"],
            stages: [
                {symbol: "@116-mg", year: "1918", title: "116th Machine Gun Battalion", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "116-mg-b",
            label: "Company B",
            station: "116th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["116-mg-a"],
            stages: [
                {symbol: "@116-mg", year: "1918", title: "116th Machine Gun Battalion", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["106-eng", "106-sig"],
        links: [
          [source[3], "Army War College · Replacement drafts and return"],
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "106-eng": {
        name: "106th Engineers",
        origin: "Company A",
        stages: [
          {symbol: "GA.48.eng.co.A", year: "1917", title: "Company A", sub: "Georgia Battalion of Engineers", ref: source[1]},
          {symbol: "@106-eng", year: "1918", title: "106th Engineers", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Engineers at Brest", "The War Department names Georgia’s Company A and reserve officers as the starting organization. The regiment and train sailed on 16 September 1918 and reached Scotland on 29 September. On 4 October the regiment moved to Brest for Services of Supply duty."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-106-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-106-eng-a"],
            stages: [
                {symbol: "@106-eng", year: "1918", title: "106th Engineers", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@1-106-eng", year: "1918", title: "1st Battalion", sub: "106th Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-106-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-106-eng-a"],
            stages: [
                {symbol: "@106-eng", year: "1918", title: "106th Engineers", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@1-106-eng", year: "1918", title: "1st Battalion", sub: "106th Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-106-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-106-eng-a"],
            stages: [
                {symbol: "@106-eng", year: "1918", title: "106th Engineers", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@1-106-eng", year: "1918", title: "1st Battalion", sub: "106th Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-106-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-106-eng-a"],
            stages: [
                {symbol: "@106-eng", year: "1918", title: "106th Engineers", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@2-106-eng", year: "1918", title: "2nd Battalion", sub: "106th Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-106-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-106-eng-a"],
            stages: [
                {symbol: "@106-eng", year: "1918", title: "106th Engineers", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@2-106-eng", year: "1918", title: "2nd Battalion", sub: "106th Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-106-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-106-eng-a"],
            stages: [
                {symbol: "@106-eng", year: "1918", title: "106th Engineers", sub: "Parent unit · 31st Division", ref: source[0]},
                {symbol: "@2-106-eng", year: "1918", title: "2nd Battalion", sub: "106th Engineers", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["106-eng-train"],
        links: [
          [source[3], "Army War College · Replacement drafts and return"],
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "106-sig": {
        name: "106th Field Signal Battalion",
        origin: "Mobile Cadets",
        stages: [
          {symbol: "AL.48.sig.co.1", year: "1914", title: "Mobile Cadets", sub: "1st Field Company · Alabama", ref: source[30]},
          {symbol: "AL+GA.48.sig.unit", year: "1917", title: "Signal and cavalry units", sub: "Alabama Company A and Georgia Troops B and K", ref: source[1]},
          {symbol: "@106-sig", year: "1918", title: "106th Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Signal Corps replacement depot", "The Mobile Cadets traced their organization to 1845. Alabama’s signal company and two Georgia cavalry troops supplied the battalion. On 30 October 1918 the battalion left Brest for Cour-Cheverny."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "106-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["106-sig-a"],
            stages: [
                {symbol: "@106-sig", year: "1918", title: "106th Field Signal Battalion", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "106-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["106-sig-b"],
            history: "The Georgia Guard identifies Company B in a Camp Wheeler review photograph and traces it to Troop B of the 108th Cavalry.",
            stages: [
                {symbol: "GA.48.sig.co.B.106", year: "1918", title: "Company B", sub: "Camp Wheeler · Georgia", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "106-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["106-sig-c"],
            stages: [
                {symbol: "@106-sig", year: "1918", title: "106th Field Signal Battalion", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["116-mg", "106-eng"],
        links: [
          [source[4], "Georgia Guard · Georgians in the 31st Division"],
          [source[3], "Army War College · Replacement drafts and return"],
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"],
          [source[30], "Mobile Cadets · 1914"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "31st Division",
        stages: [
          {symbol: "AL+FL+GA.48.inf.div.31", year: "25 Aug 1917", title: "31st Division", sub: "Camp Wheeler · Macon, Georgia", ref: source[2]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "31st Division · Support units", ref: source[0]}
        ],
        body: [
          ["Transport and medical services", "Alabama supplied many of the train companies. Georgia cavalrymen joined the military police and all three states supplied medical units. The support organizations followed different routes through France."]
        ],
        rows: [],
        links: [
          [source[3], "Army War College · Replacement drafts and return"],
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "106-mp": {
        name: "106th Train Headquarters and Military Police",
        origin: "Infantry and cavalry",
        stages: [
          {symbol: "AL+GA.48.mp.unit", year: "1917", title: "Infantry and cavalry", sub: "2nd Alabama and Georgia Cavalry", ref: source[1]},
          {symbol: "@106-mp", year: "1918", title: "106th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Headquarters and police", "The 2nd Alabama Headquarters Company joined Georgia’s cavalry squadron headquarters, detachments and Troops F and L. The unit reached England on 17 October and later went to Le Mans."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "106-mp-1",
            label: "1st MP Company",
            station: "106th Train Headquarters and Military Police",
            group: "Military police",
            info: description["106-mp-1"],
            stages: [
                {symbol: "@106-mp", year: "1918", title: "106th Train Headquarters and Military Police", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "106-mp-2",
            label: "2nd MP Company",
            station: "106th Train Headquarters and Military Police",
            group: "Military police",
            info: description["106-mp-1"],
            stages: [
                {symbol: "@106-mp", year: "1918", title: "106th Train Headquarters and Military Police", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        links: [
          [source[3], "Army War College · Replacement drafts and return"],
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "106-ammo": {
        name: "106th Ammunition Train",
        origin: "2nd Alabama Infantry",
        stages: [
          {symbol: "AL.48.inf.reg.2", year: "1917", title: "2nd Alabama Infantry", sub: "Companies and detachments", ref: source[31]},
          {symbol: "@106-ammo", year: "1918", title: "106th Ammunition Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Infantry to ammunition transport", "The Alabama review identifies Major McClung as train commander. It explicitly follows Companies H and I to ammunition Companies D and E. The November bulletin calls the corresponding organization an ambulance train. The Army’s division roster and Alabama company histories identify it as the ammunition train."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "106-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["106-ammo-a"],
            stages: [
                {symbol: "@106-ammo", year: "1918", title: "106th Ammunition Train", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "106-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["106-ammo-a"],
            stages: [
                {symbol: "@106-ammo", year: "1918", title: "106th Ammunition Train", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "106-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["106-ammo-a"],
            stages: [
                {symbol: "@106-ammo", year: "1918", title: "106th Ammunition Train", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "106-ammo-d",
            label: "Company D",
            station: "Andalusia · Alabama",
            group: "Ammunition companies",
            info: description["106-ammo-a"],
            history: "The Andalusia company served at Nogales in 1916 before becoming Company D of the ammunition train.",
            stages: [
                {symbol: "AL.48.inf.co.H.2", year: "1905", title: "Company H", sub: "2nd Alabama Infantry", ref: source[32]}
              ],
            ref: source[32]
          },
          {
            id: "106-ammo-e",
            label: "Company E",
            station: "Luverne · Alabama",
            group: "Ammunition companies",
            info: description["106-ammo-e"],
            history: "The Brandon Rifles served on the border in 1916–17, then moved through Camp McClellan to Camp Wheeler and became Company E.",
            stages: [
                {symbol: "AL.45.inf.co.I.2", year: "1898", title: "Brandon Rifles", sub: "Company I · 2nd Alabama Infantry", ref: source[33]}
              ],
            ref: source[33]
          },
          {
            id: "106-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["106-ammo-e"],
            stages: [
                {symbol: "@106-ammo", year: "1918", title: "106th Ammunition Train", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "106-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["106-ammo-g"],
            stages: [
                {symbol: "@106-ammo", year: "1918", title: "106th Ammunition Train", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        links: [
          [source[33], "Alabama Guard · Brandon Rifles"],
          [source[32], "Alabama Guard · Andalusia"],
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"],
          [source[31], "2nd Alabama Infantry · 1917"]
        ]
      },
      "106-supply": {
        name: "106th Supply Train",
        origin: "2nd Alabama Infantry",
        stages: [
          {symbol: "AL.48.inf.reg.2", year: "1917", title: "2nd Alabama Infantry", sub: "Companies A, B, C, D, L and M", ref: source[1]},
          {symbol: "@106-supply", year: "1918", title: "106th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Six infantry companies", "The Montgomery Greys served as Company A of the 2nd Alabama on the border and then supplied men for the train. The train went from Le Mans to Camp de Souge on 29 November and its last elements returned in July 1919."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "106-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["106-supply-a"],
            stages: [
                {symbol: "@106-supply", year: "1918", title: "106th Supply Train", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "106-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["106-supply-a"],
            stages: [
                {symbol: "@106-supply", year: "1918", title: "106th Supply Train", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "106-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["106-supply-a"],
            stages: [
                {symbol: "@106-supply", year: "1918", title: "106th Supply Train", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "106-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["106-supply-a"],
            stages: [
                {symbol: "@106-supply", year: "1918", title: "106th Supply Train", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "106-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["106-supply-a"],
            stages: [
                {symbol: "@106-supply", year: "1918", title: "106th Supply Train", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "106-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["106-supply-a"],
            stages: [
                {symbol: "@106-supply", year: "1918", title: "106th Supply Train", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        links: [
          [source[34], "Alabama Guard · Montgomery Greys"],
          [source[3], "Army War College · Replacement drafts and return"],
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "106-eng-train": {
        name: "106th Engineer Train",
        origin: "106th Engineers",
        stages: [
          {symbol: "US.48.eng.reg.106", year: "Sept 1918", title: "106th Engineers", sub: "Embarked with engineer train", ref: source[2]},
          {symbol: "@106-eng-train", year: "1918", title: "106th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["A separate transport unit", "The November 1917 table lists the train as still unorganized. It sailed with the engineers in September 1918 and remained at Le Havre when the regiment moved to Brest."]
        ],
        caption: "",
        rows: [
          {
            id: "106-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["106-eng-train-train"],
            stages: [
                {symbol: "US.48.eng.reg.106", year: "Sept 1918", title: "106th Engineers", sub: "Embarked with engineer train", ref: source[2]}
              ],
            ref: source[10]
          }
        ],
        related: ["106-eng"],
        links: [
          [source[3], "Army War College · Replacement drafts and return"],
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "106-san": {
        name: "106th Sanitary Train",
        origin: "1st Ambulance Company",
        stages: [
          {symbol: "AL.48.med.co.1", year: "June 1916", title: "1st Ambulance Company", sub: "Alabama National Guard", ref: source[35]},
          {symbol: "AL+FL+GA.48.med.unit", year: "1917", title: "Medical companies", sub: "Alabama, Florida and Georgia", ref: source[1]},
          {symbol: "@106-san", year: "1918", title: "106th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Hospitals and ambulances", "Alabama’s 1st Ambulance Company expanded into four companies. Each state also supplied its first field hospital. The train moved from Brest to Camp de Souge on 25 November and to Le Mans in December."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 124 and Field Hospital 124 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "106-san-amb-121",
            label: "Ambulance Co. 121",
            station: "106th Sanitary Train",
            group: "Ambulance companies",
            info: description["106-san-amb-121"],
            history: "Alabama’s 1st Ambulance Company served on the Mexican border. The Alabama Guard records its expansion into Companies 121 through 124 in September 1917.",
            stages: [
                {symbol: "AL.48.med.co.1", year: "June 1916", title: "1st Ambulance Company", sub: "Alabama National Guard", ref: source[35]}
              ],
            ref: source[35]
          },
          {
            id: "106-san-amb-122",
            label: "Ambulance Co. 122",
            station: "106th Sanitary Train",
            group: "Ambulance companies",
            info: description["106-san-amb-121"],
            history: "Alabama’s 1st Ambulance Company served on the Mexican border. The Alabama Guard records its expansion into Companies 121 through 124 in September 1917.",
            stages: [
                {symbol: "AL.48.med.co.1", year: "June 1916", title: "1st Ambulance Company", sub: "Alabama National Guard", ref: source[35]}
              ],
            ref: source[35]
          },
          {
            id: "106-san-amb-123",
            label: "Ambulance Co. 123",
            station: "106th Sanitary Train",
            group: "Ambulance companies",
            info: description["106-san-amb-121"],
            history: "Alabama’s 1st Ambulance Company served on the Mexican border. The Alabama Guard records its expansion into Companies 121 through 124 in September 1917.",
            stages: [
                {symbol: "AL.48.med.co.1", year: "June 1916", title: "1st Ambulance Company", sub: "Alabama National Guard", ref: source[35]}
              ],
            ref: source[35]
          },
          {
            id: "106-san-amb-124",
            label: "Ambulance Co. 124",
            station: "106th Sanitary Train",
            group: "Ambulance companies",
            info: description["106-san-amb-124"],
            history: "Alabama’s 1st Ambulance Company served on the Mexican border. The Alabama Guard records its expansion into Companies 121 through 124 in September 1917.",
            stages: [
                {symbol: "AL.48.med.co.1", year: "June 1916", title: "1st Ambulance Company", sub: "Alabama National Guard", ref: source[35]}
              ],
            ref: source[35]
          },
          {
            id: "106-hosp-fh-121",
            label: "Field Hospital 121",
            station: "106th Sanitary Train",
            group: "Field hospitals",
            info: description["106-hosp-fh-121"],
            stages: [
                {symbol: "@106-san", year: "1918", title: "106th Sanitary Train", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "106-hosp-fh-122",
            label: "Field Hospital 122",
            station: "106th Sanitary Train",
            group: "Field hospitals",
            info: description["106-hosp-fh-121"],
            stages: [
                {symbol: "@106-san", year: "1918", title: "106th Sanitary Train", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "106-hosp-fh-123",
            label: "Field Hospital 123",
            station: "106th Sanitary Train",
            group: "Field hospitals",
            info: description["106-hosp-fh-121"],
            stages: [
                {symbol: "@106-san", year: "1918", title: "106th Sanitary Train", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "106-hosp-fh-124",
            label: "Field Hospital 124",
            station: "106th Sanitary Train",
            group: "Field hospitals",
            info: description["106-hosp-fh-124"],
            stages: [
                {symbol: "@106-san", year: "1918", title: "106th Sanitary Train", sub: "Parent unit · 31st Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        links: [
          [source[3], "Army War College · Replacement drafts and return"],
          [source[1], "War Department · 31st Division conversion table, 26 November 1917"],
          [source[2], "Army War College · Organization and departures"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"],
          [source[35], "1st Ambulance Company · June 1916"],
          [source[36], "Army Medical Department · Sanitary train organization, chapter IV"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[37]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[37]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[37]}
              ],
            ref: source[37]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[2], "Army War College · Formation and movements"],
          [source[37], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
