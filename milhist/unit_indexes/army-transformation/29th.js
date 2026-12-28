// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=165",
    /* 1 */ "https://archive.org/download/historyoftwentyn00cutc/historyoftwentyn00cutc.pdf#page=66",
    /* 2 */ "https://www.nj.gov/military/museum/NJ%20National%20Guard%201940.pdf#page=67",
    /* 3 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/06/1940-Maryland-National-Guard-part-2-SM.pdf#page=10",
    /* 4 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/06/1940-Virginia-National-Guard-part-2-WM.pdf#page=2",
    /* 5 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=167",
    /* 6 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 7 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=166",
    /* 8 */ "https://va.ng.mil/Army-Guard/29th-ID/lang/en/",
    /* 9 */ "https://archive.org/download/historyoftwentyn00cutc/historyoftwentyn00cutc.pdf#page=70",
    /* 10 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 11 */ "https://archive.org/download/historyoftwentyn00cutc/historyoftwentyn00cutc.pdf#page=67",
    /* 12 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=169",
    /* 13 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 14 */ "https://www.nj.gov/military/museum/NJ%20National%20Guard%201940.pdf#page=74",
    /* 15 */ "https://www.nj.gov/military/museum/NJ%20National%20Guard%201940.pdf#page=144",
    /* 16 */ "https://www.nj.gov/military/museum/NJ%20National%20Guard%201940.pdf#page=130",
    /* 17 */ "https://www.nj.gov/military/museum/NJ%20National%20Guard%201940.pdf#page=108",
    /* 18 */ "https://www.nj.gov/military/museum/NJ%20National%20Guard%201940.pdf#page=110",
    /* 19 */ "https://www.nj.gov/military/museum/NJ%20National%20Guard%201940.pdf#page=112",
    /* 20 */ "https://njmilitiamuseum.gov/unit-lineages/114-infantry",
    /* 21 */ "https://www.nj.gov/military/museum/NJ%20National%20Guard%201940.pdf#page=82",
    /* 22 */ "https://www.nj.gov/military/museum/NJ%20National%20Guard%201940.pdf#page=134",
    /* 23 */ "https://www.nj.gov/military/museum/NJ%20National%20Guard%201940.pdf#page=158",
    /* 24 */ "https://www.nj.gov/military/museum/NJ%20National%20Guard%201940.pdf#page=160",
    /* 25 */ "https://www.nj.gov/military/museum/NJ%20National%20Guard%201940.pdf#page=114",
    /* 26 */ "https://www.nj.gov/military/museum/NJ%20National%20Guard%201940.pdf#page=98",
    /* 27 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/175th%20Infantry%20Regiment.pdf?ver=Ee4cTyW_ZICqjweuI1WM7w%3D%3D#page=5",
    /* 28 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/06/1940-Maryland-National-Guard-part-2-SM.pdf#page=22",
    /* 29 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/06/1940-Maryland-National-Guard-part-2-SM.pdf#page=20",
    /* 30 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/06/1940-Maryland-National-Guard-part-2-SM.pdf#page=24",
    /* 31 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/116th%20Infantry%20Regiment.pdf?ver=onpUkmIViWwoK0D7hv9AHg%3D%3D#page=3",
    /* 32 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/06/1940-Virginia-National-Guard-part-1-WM.pdf#page=82",
    /* 33 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/06/1940-Virginia-National-Guard-part-2-WM.pdf#page=58",
    /* 34 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/06/1940-Virginia-National-Guard-part-1-WM.pdf#page=106",
    /* 35 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/06/1940-Virginia-National-Guard-part-1-WM.pdf#page=108",
    /* 36 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/06/1940-Virginia-National-Guard-part-2-WM.pdf#page=8",
    /* 37 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/06/1940-Virginia-National-Guard-part-2-WM.pdf#page=12",
    /* 38 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/SupportSustainment/Headquarters%20and%20Headquarters%20Company%20329th%20Support%20Group.pdf?ver=DJ_dsC2wPchK8Te8iDb9TQ%3D%3D#page=1",
    /* 39 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=375",
    /* 40 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 41 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/06/1940-Maryland-National-Guard-part-2-SM.pdf#page=48",
    /* 42 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=378",
    /* 43 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/06/1940-Virginia-National-Guard-part-2-WM.pdf#page=30",
    /* 44 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/06/1940-Virginia-National-Guard-part-2-WM.pdf#page=32",
    /* 45 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=384",
    /* 46 */ "https://www.nj.gov/military/museum/NJ%20National%20Guard%201940.pdf#page=163",
    /* 47 */ "https://njmilitiamuseum.gov/unit-lineages/102cav",
    /* 48 */ "https://www.nj.gov/military/museum/NJ%20National%20Guard%201940.pdf#page=164",
    /* 49 */ "https://archive.org/download/historyoftwentyn00cutc/historyoftwentyn00cutc.pdf#page=68",
    /* 50 */ "https://archive.org/download/historyoftwentyn00cutc/historyoftwentyn00cutc.pdf#page=69",
    /* 51 */ "https://www.officialmilitaryribbons.com/pdf/army_transportation_lineage_honors_pdf/1710th%20Transportation%20Company.pdf#page=1",
    /* 52 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 53 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter28/",
    /* 54 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "113-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "113-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "113-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-113-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "110-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "110-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-110-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-112-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "104-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "110-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-104-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "104-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "104-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "104-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "104-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "104-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "104-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "104-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "104-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "104-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "104-san-amb-113": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "104-san-amb-114": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "104-hosp-fh-113": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "104-hosp-fh-114": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 29,
    name: "29th Division",
    subtitle: "Blue and Gray · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "57th Infantry Brigade", ["113-inf", "114-inf", "111-mg"]],
        ["brigade-2", "58th Infantry Brigade", ["115-inf", "116-inf", "112-mg"]],
        ["artillery", "54th Field Artillery Brigade", ["110-fa", "111-fa", "112-fa", "104-mortar"]],
        ["troop-title", "Division troops", ["110-mg", "104-eng", "104-sig"]],
        ["trains", "Division trains", ["104-mp", "104-ammo", "104-supply", "104-eng-train", "104-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "57th Brigade", "58th Brigade", "54th Artillery", "Division troops", "Trains"],
    notes: [
        "New Jersey, Delaware, Maryland, Virginia and the District of Columbia supplied the Guard units that assembled at Camp McClellan. Several companies split among new regiments. A personnel contribution traces the men who transferred and does not establish that the entire company continued under a new name.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Cutchins and Stewart · History of the Twenty-ninth Division, pp. 12–16"],
        [source[2], "New Jersey National Guard · Historical and pictorial review"],
        [source[3], "Maryland National Guard · Historical and pictorial review"],
        [source[4], "Virginia National Guard · Historical and pictorial review"],
        [source[5], "Army War College · Formation and movements"],
        [source[6], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/d29-division.svg",
    markers: {
      "hq": "../US%20Divisions/1918/29ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/29ID/units/brigade-1.png",
      "113-inf": "../US%20Divisions/1918/29ID/units/113-inf.png",
      "1-113-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20113%20IN%20RGT.png",
      "2-113-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20113%20IN%20RGT.png",
      "3-113-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20113%20IN%20RGT.png",
      "114-inf": "../US%20Divisions/1918/29ID/units/114-inf.png",
      "1-114-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20114%20IN%20RGT.png",
      "2-114-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20114%20IN%20RGT.png",
      "3-114-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20114%20IN%20RGT.png",
      "111-mg": "../US%20Divisions/1918/29ID/units/111-mg.png",
      "brigade-2": "../US%20Divisions/1918/29ID/units/brigade-2.png",
      "115-inf": "../US%20Divisions/1918/29ID/units/115-inf.png",
      "1-115-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20115%20IN%20RGT.png",
      "2-115-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20115%20IN%20RGT.png",
      "3-115-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20115%20IN%20RGT.png",
      "116-inf": "../US%20Divisions/1918/29ID/units/116-inf.png",
      "1-116-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20116%20IN%20RGT.png",
      "2-116-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20116%20IN%20RGT.png",
      "3-116-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20116%20IN%20RGT.png",
      "112-mg": "../US%20Divisions/1918/29ID/units/112-mg.png",
      "artillery": "../US%20Divisions/1918/29ID/units/artillery.png",
      "110-fa": "../US%20Divisions/1918/29ID/units/110-fa.png",
      "1-110-fa": "../US%20Divisions/1918/29ID/units/1-110-fa.png",
      "2-110-fa": "../US%20Divisions/1918/29ID/units/2-110-fa.png",
      "111-fa": "../US%20Divisions/1918/29ID/units/111-fa.png",
      "1-111-fa": "../US%20Divisions/1918/29ID/units/1-111-fa.png",
      "2-111-fa": "../US%20Divisions/1918/29ID/units/2-111-fa.png",
      "112-fa": "../US%20Divisions/1918/29ID/units/112-fa.png",
      "1-112-fa": "../US%20Divisions/1918/29ID/units/1-112-fa.png",
      "2-112-fa": "../US%20Divisions/1918/29ID/units/2-112-fa.png",
      "3-112-fa": "../US%20Divisions/1918/29ID/units/3-112-fa.png",
      "104-mortar": "../US%20Divisions/1918/29ID/units/104-mortar.png",
      "trains": "../US%20Divisions/1918/29ID/units/trains.png",
      "104-mp": "../US%20Divisions/1918/29ID/units/104-mp.png",
      "104-ammo": "../US%20Divisions/1918/29ID/units/104-ammo.png",
      "104-supply": "../US%20Divisions/1918/29ID/units/104-supply.png",
      "104-eng-train": "../US%20Divisions/1918/29ID/units/104-eng-train.png",
      "104-san": "../US%20Divisions/1918/29ID/units/104-san.png",
      "troop-title": "../US%20Divisions/1918/29ID/units/troop-title.png",
      "110-mg": "../US%20Divisions/1918/29ID/units/110-mg.png",
      "104-eng": "../US%20Divisions/1918/29ID/units/104-eng.png",
      "1-104-eng": "../US%20Divisions/1918/29ID/units/1-104-eng.png",
      "2-104-eng": "../US%20Divisions/1918/29ID/units/2-104-eng.png",
      "104-sig": "../US%20Divisions/1918/29ID/units/104-sig.png",
      "hq-troop": "../US%20Divisions/1918/29ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "29th Division",
        origin: "Division headquarters",
        stages: [
          {symbol: "NJ.48.inf.div.29", year: "July 1917", title: "Division headquarters", sub: "Camp Edge, Sea Girt, New Jersey", ref: source[7]},
          {symbol: "US.48.inf.div.29", year: "25 Aug 1917", title: "29th Division", sub: "Camp McClellan, Alabama", ref: source[5]},
          {symbol: "@hq", year: "1918", title: "29th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "VA.50.inf.div.29", year: "Today", title: "29th Infantry Division", sub: "Fort Belvoir, Virginia", ref: source[8]}
        ],
        body: [
          ["A division across state lines", "The War Department grouped the Guard of New Jersey, Delaware, Maryland, Virginia and the District of Columbia on 18 July 1917. Charles W. Barber commanded the first headquarters at Sea Girt. The staff moved to Anniston, Alabama, in August."],
          ["Blue and Gray", "The two halves of the division badge recalled the Union and Confederate states that supplied its regiments. In May 1918 about 5,000 National Army men from New England, New York and the Midwest joined them."],
          ["Bound for France", "Headquarters left Camp Stuart, Virginia, aboard Pastores on 14 June and reached Saint-Nazaire on 28 June 1918."],
          ["1918 order of battle", "The 29th Division’s two infantry brigades took turns serving with the French 18th Division in October 1918. The 58th Brigade went first, followed by the 57th."]
        ],
        rows: [],
        links: [
          [source[9], "Cutchins and Stewart · Division insignia"],
          [source[7], "Division headquarters · July 1917"],
          [source[5], "29th Division · 25 Aug 1917"],
          [source[8], "29th Infantry Division · Today"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "Proposed 8th Division of the Guard",
        stages: [
          {symbol: "US.48.cav.co.HQ.8", year: "1917", title: "Headquarters Troop", sub: "Proposed 8th Division of the Guard", ref: source[1]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "29th Division headquarters", ref: source[0]}
        ],
        body: [
          ["Headquarters escort", "The troop came from the National Guard’s proposed 8th Division. The Army assigned it to the new 29th when it reorganized the Guard at Camp McClellan."]
        ],
        caption: "",
        rows: [
          {
            id: "hq-troop-troop",
            label: "HQ Troop",
            station: "Division headquarters",
            group: "Wartime organization",
            info: description["hq-troop-troop"],
            history: "The projected Guard division furnished the troop that served the 29th Division headquarters.",
            stages: [
                {symbol: "US.48.cav.co.HQ.8", year: "1917", title: "Headquarters Troop", sub: "Proposed 8th Division of the Guard", ref: source[1]}
              ],
            ref: source[1]
          }
        ],
        links: [
          [source[1], "Headquarters Troop · 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[5], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "57th Infantry Brigade",
        origin: "New Jersey Guard · Camp McClellan",
        stages: [
          {symbol: "NJ.48.inf.bde.57", year: "6 Sep 1917", title: "57th Infantry Brigade", sub: "New Jersey Guard · Camp McClellan", ref: source[5]},
          {symbol: "@brigade-1", year: "1918", title: "57th Infantry Brigade", sub: "29th Division", ref: source[0]}
        ],
        body: [
          ["New Jersey brigade", "Brigadier General Charles W. Barber commanded the 113th and 114th Infantry and the 111th Machine Gun Battalion."],
          ["French command", "The brigade trained with the French 151st Division near Boron in July 1918. In October the French 18th Division took it under command from the 10th through the 18th."],
          ["1918 organization", "113th Infantry, 114th Infantry and the 111th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[11], "Division history · Brigade origins"],
          [source[12], "Army order of battle · Alsace"],
          [source[0], "Army order of battle · Attachments"],
          [source[5], "57th Infantry Brigade · 6 Sep 1917"]
        ]
      },
      "113-inf": {
        name: "113th Infantry",
        origin: "1st New Jersey Brigade",
        stages: [
          {symbol: "NJ.48.inf.bde.1", year: "1916", title: "1st New Jersey Brigade", sub: "Mexican border service", ref: source[2]},
          {symbol: "NJ.48.inf.reg.1", year: "1917", title: "1st, 2nd and 4th Infantry", sub: "New Jersey National Guard", ref: source[11]},
          {symbol: "@113-inf", year: "1918", title: "113th Infantry", sub: "57th Infantry Brigade", ref: source[0]},
          {symbol: "NJ.48.inf.reg.113", year: "1940", title: "113th Infantry", sub: "Regimental headquarters · Newark", ref: source[2]}
        ],
        body: [
          ["Three New Jersey regiments", "The Army combined troops of the 1st, 2nd and 4th New Jersey Infantry at Camp McClellan in October 1917. Each new rifle company could draw men from several old companies."],
          ["The 4th Regiment’s companies", "Companies C and G helped form K of the 113th. Companies A and K helped form L. Company E formed the core of M. The old D and F supplied men to all three."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "113-inf-hq",
            label: "HQ Company",
            station: "113th Infantry",
            group: "Regimental companies",
            info: description["113-inf-hq"],
            stages: [
                {symbol: "@113-inf", year: "1918", title: "113th Infantry", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "113-inf-mg",
            label: "Machine Gun Company",
            station: "113th Infantry",
            group: "Regimental companies",
            info: description["113-inf-mg"],
            stages: [
                {symbol: "@113-inf", year: "1918", title: "113th Infantry", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "113-inf-supply",
            label: "Supply Company",
            station: "113th Infantry",
            group: "Regimental companies",
            info: description["113-inf-supply"],
            history: "The New Jersey Guard dates federal recognition to February 1917. On 30 June 1919 the company received recognition in the reorganized 6th Infantry.",
            stages: [
                {symbol: "NJ.48.sup.co.S", year: "22 Feb 1917", title: "Supply Company", sub: "New Jersey National Guard", ref: source[14]}
              ],
            ref: source[14]
          },
          {
            id: "1-113-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@113-inf", year: "1918", title: "113th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@1-113-inf", year: "1918", title: "1st Battalion", sub: "113th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-113-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@113-inf", year: "1918", title: "113th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@1-113-inf", year: "1918", title: "1st Battalion", sub: "113th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-113-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@113-inf", year: "1918", title: "113th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@1-113-inf", year: "1918", title: "1st Battalion", sub: "113th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-113-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@113-inf", year: "1918", title: "113th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@1-113-inf", year: "1918", title: "1st Battalion", sub: "113th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-113-e",
            label: "Company E",
            station: "Somerville, New Jersey",
            group: "2nd Battalion",
            info: description["1-113-a"],
            history: "Somerville’s company began as H of the 3rd New Jersey in 1888 and became M of the 2nd in 1899. On 11 October 1917 its men divided among E, F and H of the 113th.",
            stages: [
                {symbol: "NJ.48.inf.co.M", year: "1917", title: "Company M", sub: "2nd New Jersey Infantry", ref: source[15]}
              ],
            ref: source[15]
          },
          {
            id: "2-113-f",
            label: "Company F",
            station: "Somerville, New Jersey",
            group: "2nd Battalion",
            info: description["1-113-a"],
            history: "Somerville’s company began as H of the 3rd New Jersey in 1888 and became M of the 2nd in 1899. On 11 October 1917 its men divided among E, F and H of the 113th.",
            stages: [
                {symbol: "NJ.48.inf.co.M", year: "1917", title: "Company M", sub: "2nd New Jersey Infantry", ref: source[15]}
              ],
            ref: source[15]
          },
          {
            id: "2-113-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-113-a"],
            history: "The company carried the letter I in the 2nd Regiment from May 1899. It became Company G on 11 October 1917. New Jersey assigned its history to Company L of the 114th in 1924.",
            stages: [
                {symbol: "NJ.48.inf.co.I", year: "1917", title: "Company I", sub: "2nd New Jersey Infantry", ref: source[16]}
              ],
            ref: source[16]
          },
          {
            id: "2-113-h",
            label: "Company H",
            station: "Somerville, New Jersey",
            group: "2nd Battalion",
            info: description["1-113-a"],
            history: "Somerville’s company began as H of the 3rd New Jersey in 1888 and became M of the 2nd in 1899. On 11 October 1917 its men divided among E, F and H of the 113th.",
            stages: [
                {symbol: "NJ.48.inf.co.M", year: "1917", title: "Company M", sub: "2nd New Jersey Infantry", ref: source[15]}
              ],
            ref: source[15]
          },
          {
            id: "3-113-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@113-inf", year: "1918", title: "113th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@3-113-inf", year: "1918", title: "3rd Battalion", sub: "113th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-113-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-113-a"],
            history: "On 12 October 1917 the Army combined these companies with eight men each from D and F of the 4th New Jersey.",
            stages: [
                {symbol: "NJ.48.inf.co.C", year: "1917", title: "Companies C and G", sub: "4th New Jersey Infantry", ref: source[17]}
              ],
            ref: source[17]
          },
          {
            id: "3-113-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-113-a"],
            history: "On 11 October 1917 the Army combined A and K with portions of D and F of the same regiment to form Company L.",
            stages: [
                {symbol: "NJ.48.inf.co.A", year: "1917", title: "Companies A and K", sub: "4th New Jersey Infantry", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "3-113-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-113-a"],
            history: "Men from D and F joined the former Company E on 11 October 1917 to form Company M.",
            stages: [
                {symbol: "NJ.48.inf.co.E", year: "1917", title: "Company E", sub: "4th New Jersey Infantry", ref: source[19]}
              ],
            ref: source[19]
          }
        ],
        related: ["114-inf", "111-mg"],
        links: [
          [source[17], "New Jersey Guard · Company K"],
          [source[18], "New Jersey Guard · Company L"],
          [source[19], "New Jersey Guard · Company M"],
          [source[2], "1st New Jersey Brigade · 1916"],
          [source[11], "1st, 2nd and 4th Infantry · 1917"],
          [source[14], "Supply Company · 113-INF-SUPPLY"],
          [source[15], "Company M · 2-113-E"],
          [source[16], "Company I · 2-113-G"],
          [source[0], "Army War College · Assigned units"],
          [source[5], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "114-inf": {
        name: "114th Infantry",
        origin: "5th Battalion",
        stages: [
          {symbol: "NJ.37.inf.bn.5", year: "9 Mar 1869", title: "5th Battalion", sub: "Burlington and Camden, New Jersey", ref: source[20]},
          {symbol: "NJ+DE.48.inf.reg.3", year: "1917", title: "3rd and 5th New Jersey", sub: "With elements of the 1st Delaware", ref: source[11]},
          {symbol: "@114-inf", year: "1918", title: "114th Infantry", sub: "57th Infantry Brigade", ref: source[0]},
          {symbol: "NJ.48.inf.reg.114", year: "17 Jun 1921", title: "114th Infantry", sub: "44th Division · Camden, New Jersey", ref: source[20]}
        ],
        body: [
          ["New Jersey and Delaware", "The regiment formed on 11 October 1917 at Camp McClellan. Delaware soldiers helped fill its ranks during training. In January 1918 the Delaware contingent left. The 57th Brigade supplied men for a new 3rd Battalion."],
          ["After the war", "The 5th Battalion had become the 6th Regiment in 1870 and the 3rd Infantry in 1899. In 1920 New Jersey reorganized the former 3rd, less its 1st Battalion, at Camden. It again took the number 114 the following June."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "114-inf-hq",
            label: "HQ Company",
            station: "Orange, New Jersey",
            group: "Regimental companies",
            info: description["113-inf-hq"],
            history: "The Orange company disbanded in 1899 and reorganized in 1902. After border duty at Douglas, Arizona, in 1916, it returned to federal service in March 1917 and became the 114th’s headquarters company.",
            stages: [
                {symbol: "NJ.38.inf.co.B.3", year: "6 Oct 1885", title: "Company B, 3rd Battalion", sub: "Orange, New Jersey", ref: source[21]},
                {symbol: "NJ.45.inf.co.I.5", year: "6 Mar 1902", title: "Company I, 5th Regiment", sub: "Orange, New Jersey", ref: source[21]}
              ],
            ref: source[21]
          },
          {
            id: "114-inf-mg",
            label: "Machine Gun Company",
            station: "114th Infantry",
            group: "Regimental companies",
            info: description["113-inf-mg"],
            stages: [
                {symbol: "@114-inf", year: "1918", title: "114th Infantry", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "114-inf-supply",
            label: "Supply Company",
            station: "114th Infantry",
            group: "Regimental companies",
            info: description["113-inf-supply"],
            stages: [
                {symbol: "@114-inf", year: "1918", title: "114th Infantry", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-114-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@114-inf", year: "1918", title: "114th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@1-114-inf", year: "1918", title: "1st Battalion", sub: "114th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-114-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@114-inf", year: "1918", title: "114th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@1-114-inf", year: "1918", title: "1st Battalion", sub: "114th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-114-c",
            label: "Company C",
            station: "Ridgewood, New Jersey",
            group: "1st Battalion",
            info: description["1-113-a"],
            history: "Company L of Ridgewood furnished its enlisted strength to the new company. The New Jersey history also records men from Company C of the 3rd Regiment and Company G of the 5th.",
            stages: [
                {symbol: "NJ.48.inf.co.L", year: "1917", title: "Company L", sub: "5th New Jersey Infantry", ref: source[22]}
              ],
            ref: source[22]
          },
          {
            id: "1-114-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@114-inf", year: "1918", title: "114th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@1-114-inf", year: "1918", title: "1st Battalion", sub: "114th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-114-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@114-inf", year: "1918", title: "114th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@2-114-inf", year: "1918", title: "2nd Battalion", sub: "114th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-114-f",
            label: "Company F",
            station: "Bridgeton, New Jersey",
            group: "2nd Battalion",
            info: description["1-113-a"],
            history: "Bridgeton’s Company K joined Company F on 11 October 1917. New Jersey reorganized K at Bridgeton in July 1920.",
            stages: [
                {symbol: "NJ.48.inf.co.K", year: "1917", title: "Company K", sub: "3rd New Jersey Infantry", ref: source[23]}
              ],
            ref: source[23]
          },
          {
            id: "2-114-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@114-inf", year: "1918", title: "114th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@2-114-inf", year: "1918", title: "2nd Battalion", sub: "114th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-114-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-113-a"],
            history: "The former New Jersey company entered federal service on 25 July and merged into H on 11 October 1917. New Jersey reorganized E in July 1920.",
            stages: [
                {symbol: "NJ.48.inf.co.E", year: "1917", title: "Company E", sub: "3rd New Jersey Infantry", ref: source[24]}
              ],
            ref: source[24]
          },
          {
            id: "3-114-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-113-a"],
            history: "The 1st Delaware originally supplied the 3rd Battalion. In 1918 the brigade rebuilt the battalion with soldiers from its other units. This record describes the battalion as a whole.",
            stages: [
                {symbol: "NJ.48.inf.bde.57", year: "1917", title: "Brigade transfers", sub: "57th Infantry Brigade", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "3-114-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-113-a"],
            history: "The 1st Delaware originally supplied the 3rd Battalion. In 1918 the brigade rebuilt the battalion with soldiers from its other units. This record describes the battalion as a whole.",
            stages: [
                {symbol: "NJ.48.inf.bde.57", year: "1917", title: "Brigade transfers", sub: "57th Infantry Brigade", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "3-114-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-113-a"],
            history: "The 1st Delaware originally supplied the 3rd Battalion. In 1918 the brigade rebuilt the battalion with soldiers from its other units. This record describes the battalion as a whole.",
            stages: [
                {symbol: "NJ.48.inf.bde.57", year: "1917", title: "Brigade transfers", sub: "57th Infantry Brigade", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "3-114-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-113-a"],
            history: "The 1st Delaware originally supplied the 3rd Battalion. In 1918 the brigade rebuilt the battalion with soldiers from its other units. This record describes the battalion as a whole.",
            stages: [
                {symbol: "NJ.48.inf.bde.57", year: "1917", title: "Brigade transfers", sub: "57th Infantry Brigade", ref: source[25]}
              ],
            ref: source[25]
          }
        ],
        related: ["113-inf", "111-mg"],
        links: [
          [source[25], "New Jersey Guard · Original 114th Infantry"],
          [source[20], "5th Battalion · 9 Mar 1869"],
          [source[11], "3rd and 5th New Jersey · 1917"],
          [source[21], "Company I, 5th Regiment · 114-INF-HQ"],
          [source[22], "Company L · 1-114-C"],
          [source[26], "New Jersey Guard · Company G and Ridgewood"],
          [source[23], "Company K · 2-114-F"],
          [source[24], "Company E · 2-114-H"],
          [source[0], "Army War College · Assigned units"],
          [source[5], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "111-mg": {
        name: "111th Machine Gun Battalion",
        origin: "Machine Gun Companies",
        stages: [
          {symbol: "NJ.48.mg.co.MG", year: "1917", title: "Machine Gun Companies", sub: "2nd and 3rd New Jersey Infantry", ref: source[11]},
          {symbol: "@111-mg", year: "1918", title: "111th Machine Gun Battalion", sub: "57th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Brigade machine guns", "Transfers from the infantry regiments supplemented two New Jersey machine gun companies to fill the 57th Brigade’s battalion."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "111-mg-a",
            label: "Company A",
            station: "111th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["113-inf-mg"],
            stages: [
                {symbol: "@111-mg", year: "1918", title: "111th Machine Gun Battalion", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "111-mg-b",
            label: "Company B",
            station: "111th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["113-inf-mg"],
            stages: [
                {symbol: "@111-mg", year: "1918", title: "111th Machine Gun Battalion", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "111-mg-c",
            label: "Company C",
            station: "111th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["113-inf-mg"],
            stages: [
                {symbol: "@111-mg", year: "1918", title: "111th Machine Gun Battalion", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "111-mg-d",
            label: "Company D",
            station: "111th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["113-inf-mg"],
            stages: [
                {symbol: "@111-mg", year: "1918", title: "111th Machine Gun Battalion", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["113-inf", "114-inf"],
        links: [
          [source[11], "Machine Gun Companies · 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[5], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "58th Infantry Brigade",
        origin: "Maryland and Virginia Guard",
        stages: [
          {symbol: "MD+VA.48.inf.bde.58", year: "25 Aug 1917", title: "58th Infantry Brigade", sub: "Maryland and Virginia Guard", ref: source[5]},
          {symbol: "@brigade-2", year: "1918", title: "58th Infantry Brigade", sub: "29th Division", ref: source[0]}
        ],
        body: [
          ["Two states", "Brigadier General Charles D. Gaither commanded Maryland’s 115th Infantry, Virginia’s 116th Infantry and their shared 112th Machine Gun Battalion."],
          ["In Alsace", "The brigade went to Rougemont in July 1918 to train alongside the French 53rd Division."],
          ["1918 organization", "115th Infantry, 116th Infantry and the 112th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[11], "Division history · Brigade origins"],
          [source[12], "Army order of battle · Alsace"],
          [source[5], "58th Infantry Brigade · 25 Aug 1917"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "115-inf": {
        name: "115th Infantry",
        origin: "1st, 4th and 5th Infantry",
        stages: [
          {symbol: "MD.48.inf.reg.1", year: "1917", title: "1st, 4th and 5th Infantry", sub: "Maryland National Guard", ref: source[11]},
          {symbol: "@115-inf", year: "1918", title: "115th Infantry", sub: "58th Infantry Brigade", ref: source[0]},
          {symbol: "MD.48.inf.reg.1", year: "22 Jan 1921", title: "1st Maryland Infantry", sub: "Frederick, Maryland", ref: source[27]},
          {symbol: "MD.48.inf.reg.115", year: "1941", title: "115th Infantry", sub: "Maryland National Guard", ref: source[27]}
        ],
        body: [
          ["Maryland’s consolidation", "On 1 October 1917 the 1st Maryland joined elements of the 4th and 5th to form the 115th. The old regiments also supplied men to other parts of the division."],
          ["Return to Maryland", "Camp Meade demobilized the regiment between 2 and 7 June 1919. Maryland rebuilt the 1st Infantry at Frederick and restored the 115th designation on 1 January 1941."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "115-inf-hq",
            label: "HQ Company",
            station: "115th Infantry",
            group: "Regimental companies",
            info: description["113-inf-hq"],
            stages: [
                {symbol: "@115-inf", year: "1918", title: "115th Infantry", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "115-inf-mg",
            label: "Machine Gun Company",
            station: "115th Infantry",
            group: "Regimental companies",
            info: description["113-inf-mg"],
            stages: [
                {symbol: "@115-inf", year: "1918", title: "115th Infantry", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "115-inf-supply",
            label: "Supply Company",
            station: "115th Infantry",
            group: "Regimental companies",
            info: description["113-inf-supply"],
            stages: [
                {symbol: "@115-inf", year: "1918", title: "115th Infantry", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-115-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@115-inf", year: "1918", title: "115th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@1-115-inf", year: "1918", title: "1st Battalion", sub: "115th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-115-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@115-inf", year: "1918", title: "115th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@1-115-inf", year: "1918", title: "1st Battalion", sub: "115th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-115-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@115-inf", year: "1918", title: "115th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@1-115-inf", year: "1918", title: "1st Battalion", sub: "115th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-115-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@115-inf", year: "1918", title: "115th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@1-115-inf", year: "1918", title: "1st Battalion", sub: "115th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-115-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@115-inf", year: "1918", title: "115th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@2-115-inf", year: "1918", title: "2nd Battalion", sub: "115th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-115-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-113-a"],
            history: "After service at Eagle Pass, Texas, the company guarded railroad crossings in western Maryland. The Army sent it to Anniston and assigned it the same letter in the 115th.",
            stages: [
                {symbol: "MD.48.inf.co.F", year: "1917", title: "Company F", sub: "5th Maryland Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "2-115-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@115-inf", year: "1918", title: "115th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@2-115-inf", year: "1918", title: "2nd Battalion", sub: "115th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-115-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-113-a"],
            history: "At Camp McClellan on 30 September 1917, the two companies combined as Company H of the 115th. Both had served in the 5th Maryland.",
            stages: [
                {symbol: "MD.48.inf.co.H", year: "1917", title: "Companies H and L", sub: "5th Maryland Infantry", ref: source[28]}
              ],
            ref: source[28]
          },
          {
            id: "3-115-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@115-inf", year: "1918", title: "115th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@3-115-inf", year: "1918", title: "3rd Battalion", sub: "115th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-115-k",
            label: "Company K",
            station: "Cockeysville, Maryland · Mobilization",
            group: "3rd Battalion",
            info: description["1-113-a"],
            history: "Company K mobilized at Cockeysville after guarding railroads and waterworks. Its men and soldiers from other Maryland units formed K of the 115th.",
            stages: [
                {symbol: "MD.48.inf.co.K", year: "1917", title: "Company K", sub: "5th Maryland Infantry", ref: source[29]}
              ],
            ref: source[29]
          },
          {
            id: "3-115-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@115-inf", year: "1918", title: "115th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@3-115-inf", year: "1918", title: "3rd Battalion", sub: "115th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-115-m",
            label: "Company M",
            station: "Baltimore, Maryland",
            group: "3rd Battalion",
            info: description["1-113-a"],
            history: "Captain James G. Knight’s company returned to Baltimore from border duty in February 1917. In October it joined M of the 115th.",
            stages: [
                {symbol: "MD.48.inf.co.M", year: "1917", title: "Company M", sub: "5th Maryland Infantry", ref: source[30]}
              ],
            ref: source[30]
          }
        ],
        related: ["116-inf", "112-mg"],
        links: [
          [source[27], "Army lineage · 175th Infantry, 115th Infantry annex"],
          [source[11], "1st, 4th and 5th Infantry · 1917"],
          [source[3], "Company F · 2-115-F"],
          [source[28], "Companies H and L · 2-115-H"],
          [source[29], "Company K · 3-115-K"],
          [source[30], "Company M · 3-115-M"],
          [source[0], "Army War College · Assigned units"],
          [source[5], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "116-inf": {
        name: "116th Infantry",
        origin: "72nd Infantry",
        stages: [
          {symbol: "VA.45.inf.reg.72", year: "19 May 1905", title: "72nd Infantry", sub: "Luray, Virginia", ref: source[31]},
          {symbol: "VA.46.inf.reg.2", year: "1 Sep 1908", title: "2nd Virginia Infantry", sub: "Virginia National Guard", ref: source[31]},
          {symbol: "@116-inf", year: "1918", title: "116th Infantry", sub: "58th Infantry Brigade", ref: source[0]},
          {symbol: "VA.48.inf.reg.2", year: "12 Oct 1921", title: "2nd Virginia Infantry", sub: "Virginia National Guard", ref: source[31]},
          {symbol: "VA.48.inf.reg.116", year: "1948", title: "116th Infantry", sub: "Staunton, Virginia", ref: source[31]}
        ],
        body: [
          ["Three Virginia regiments", "The 2nd Virginia joined the 1st and 4th Virginia Infantry on 4 October 1917. The Army dates the other two regiments to 1851 and 1882 respectively."],
          ["Across the division", "The Virginia regiments also furnished men to machine gun and artillery units. Company M of the 4th, for example, divided its men between the 116th Infantry and the 111th Field Artillery."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "116-inf-hq",
            label: "HQ Company",
            station: "116th Infantry",
            group: "Regimental companies",
            info: description["113-inf-hq"],
            history: "The headquarters company formed under Captain John W. White at Camp McClellan. It landed in France on 27 June 1918.",
            stages: [
                {symbol: "VA.48.hq.co.HQ.116", year: "Oct 1917", title: "Headquarters Company", sub: "Camp McClellan, Alabama", ref: source[32]}
              ],
            ref: source[32]
          },
          {
            id: "116-inf-mg",
            label: "Machine Gun Company",
            station: "116th Infantry",
            group: "Regimental companies",
            info: description["113-inf-mg"],
            stages: [
                {symbol: "@116-inf", year: "1918", title: "116th Infantry", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "116-inf-supply",
            label: "Supply Company",
            station: "116th Infantry",
            group: "Regimental companies",
            info: description["113-inf-supply"],
            stages: [
                {symbol: "@116-inf", year: "1918", title: "116th Infantry", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-116-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@116-inf", year: "1918", title: "116th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@1-116-inf", year: "1918", title: "1st Battalion", sub: "116th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-116-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@116-inf", year: "1918", title: "116th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@1-116-inf", year: "1918", title: "1st Battalion", sub: "116th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-116-c",
            label: "Company C",
            station: "Danville, Virginia",
            group: "1st Battalion",
            info: description["1-113-a"],
            history: "The Danville Grays served on the Mexican border as Company M of the 1st Virginia. The Army drafted the company on 5 August 1917 and assigned it to the 116th as Company C.",
            stages: [
                {symbol: "VA.48.inf.co.M", year: "1917", title: "Company M", sub: "1st Virginia Infantry", ref: source[33]}
              ],
            ref: source[33]
          },
          {
            id: "1-116-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@116-inf", year: "1918", title: "116th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@1-116-inf", year: "1918", title: "1st Battalion", sub: "116th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-116-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@116-inf", year: "1918", title: "116th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@2-116-inf", year: "1918", title: "2nd Battalion", sub: "116th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-116-f",
            label: "Company F",
            station: "Chase City and Roanoke, Virginia",
            group: "2nd Battalion",
            info: description["1-113-a"],
            history: "On 4 October 1917 Company E of Chase City joined F of Roanoke. The new company kept the letter F and the Roanoke commander, Captain Lynwood G. Figgatt.",
            stages: [
                {symbol: "VA.48.inf.co.E", year: "1917", title: "Companies E and F", sub: "2nd Virginia Infantry", ref: source[34]}
              ],
            ref: source[34]
          },
          {
            id: "2-116-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-113-a"],
            history: "Company A of the 2nd Virginia became Company G after guard duty on Virginia bridges and tunnels. Men from Company M of the 4th Virginia joined G while others went to the 111th Field Artillery.",
            stages: [
                {symbol: "VA.48.inf.co.A.2", year: "1917", title: "Company A, 2nd Virginia", sub: "Virginia National Guard", ref: source[35]}
              ],
            ref: source[35]
          },
          {
            id: "2-116-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@116-inf", year: "1918", title: "116th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@2-116-inf", year: "1918", title: "2nd Battalion", sub: "116th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-116-i",
            label: "Company I",
            station: "Winchester, Virginia",
            group: "3rd Battalion",
            info: description["1-113-a"],
            history: "Captain Robert Y. Conrad commanded the Winchester company during Mexican border service. It kept its letter in the new Virginia regiment at Anniston.",
            stages: [
                {symbol: "VA.48.inf.co.I", year: "1917", title: "Company I", sub: "2nd Virginia Infantry", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "3-116-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@116-inf", year: "1918", title: "116th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@3-116-inf", year: "1918", title: "3rd Battalion", sub: "116th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-116-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@116-inf", year: "1918", title: "116th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@3-116-inf", year: "1918", title: "3rd Battalion", sub: "116th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-116-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-113-a"],
            stages: [
                {symbol: "@116-inf", year: "1918", title: "116th Infantry", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@3-116-inf", year: "1918", title: "3rd Battalion", sub: "116th Infantry", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["115-inf", "112-mg"],
        links: [
          [source[31], "Army lineage · 116th Infantry"],
          [source[36], "Virginia Guard · Company M"],
          [source[4], "Company I · 3-116-I"],
          [source[32], "Headquarters Company · 116-INF-HQ"],
          [source[33], "Company M · 1-116-C"],
          [source[34], "Companies E and F · 2-116-F"],
          [source[35], "Company A, 2nd Virginia · 2-116-G"],
          [source[0], "Army War College · Assigned units"],
          [source[5], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "112-mg": {
        name: "112th Machine Gun Battalion",
        origin: "Machine Gun Companies",
        stages: [
          {symbol: "MD+VA.48.mg.co.MG", year: "1917", title: "Machine Gun Companies", sub: "4th Maryland and 4th Virginia Infantry", ref: source[11]},
          {symbol: "@112-mg", year: "1918", title: "112th Machine Gun Battalion", sub: "58th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Brigade machine guns", "The machine gun companies from the two 4th Regiments provided the nucleus. Other men transferred from the 58th Brigade to complete the battalion."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "112-mg-a",
            label: "Company A",
            station: "112th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["113-inf-mg"],
            stages: [
                {symbol: "@112-mg", year: "1918", title: "112th Machine Gun Battalion", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "112-mg-b",
            label: "Company B",
            station: "112th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["113-inf-mg"],
            stages: [
                {symbol: "@112-mg", year: "1918", title: "112th Machine Gun Battalion", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "112-mg-c",
            label: "Company C",
            station: "112th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["113-inf-mg"],
            stages: [
                {symbol: "@112-mg", year: "1918", title: "112th Machine Gun Battalion", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "112-mg-d",
            label: "Company D",
            station: "112th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["113-inf-mg"],
            stages: [
                {symbol: "@112-mg", year: "1918", title: "112th Machine Gun Battalion", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["115-inf", "116-inf"],
        links: [
          [source[11], "Machine Gun Companies · 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[5], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "54th Field Artillery Brigade",
        origin: "Company A, Signal Corps",
        stages: [
          {symbol: "VA.48.sig.co.A", year: "1916", title: "Company A, Signal Corps", sub: "Virginia Guard · Texas border service", ref: source[37]},
          {symbol: "VA.48.art.bde.54", year: "8 Sep 1917", title: "54th Field Artillery Brigade", sub: "Camp McClellan, Alabama", ref: source[38]},
          {symbol: "@artillery", year: "1918", title: "54th Field Artillery Brigade", sub: "29th Division", ref: source[0]},
          {symbol: "VA.48.art.bde.29", year: "1942", title: "29th Division Artillery", sub: "Brigade headquarters lineage", ref: source[38]}
        ],
        body: [
          ["Brigade headquarters", "The Virginia signal company provided men for the brigade headquarters battery. Officers joined them at Anniston to direct artillery from Virginia, Maryland, New Jersey and Washington, D.C."],
          ["Separate training", "The brigade and ammunition train moved to Poitiers in July 1918. They trained apart from the infantry while the rifle brigades entered the line in Alsace."],
          ["1918 organization", "110th Field Artillery, 111th Field Artillery, 112th Field Artillery and the 104th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[38], "Army lineage · 329th Support Group"],
          [source[11], "Division history · Artillery headquarters"],
          [source[12], "Army order of battle · Poitiers"],
          [source[37], "Company A, Signal Corps · 1916"],
          [source[0], "Army War College · Assigned units"],
          [source[5], "Army War College · Formation and movements"]
        ]
      },
      "110-fa": {
        name: "110th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "MD.48.art.co.A", year: "29 Dec 1915", title: "Battery A, Light Artillery", sub: "Baltimore, Maryland", ref: source[39]},
          {symbol: "MD+DC.48.art.reg.112", year: "18 Sep 1917", title: "112th Field Artillery", sub: "Maryland and District of Columbia", ref: source[39]},
          {symbol: "@110-fa", year: "1918", title: "110th Field Artillery", sub: "75 mm guns · 54th Field Artillery Brigade", ref: source[0]},
          {symbol: "MD.48.art.reg.110", year: "31 Mar 1925", title: "110th Field Artillery", sub: "Pikesville, Maryland", ref: source[39]}
        ],
        body: [
          ["Maryland and the District", "Maryland expanded its light battery into Batteries A, B and C in 1917. The new regiment also absorbed Washington’s Batteries A and B and its cavalry troops A through D."],
          ["Exchange of numbers", "On 27 November 1917 this regiment took the number 110. The New Jersey regiment that had carried that number became the 112th."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "110-fa-hq",
            label: "HQ Company",
            station: "110th Field Artillery",
            group: "Regimental companies",
            info: description["110-fa-hq"],
            stages: [
                {symbol: "@110-fa", year: "1918", title: "110th Field Artillery", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[40]
          },
          {
            id: "110-fa-supply",
            label: "Supply Company",
            station: "110th Field Artillery",
            group: "Regimental companies",
            info: description["110-fa-supply"],
            stages: [
                {symbol: "@110-fa", year: "1918", title: "110th Field Artillery", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[40]
          },
          {
            id: "1-110-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-110-fa-a"],
            stages: [
                {symbol: "@110-fa", year: "1918", title: "110th Field Artillery", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@1-110-fa", year: "1918", title: "1st Battalion", sub: "110th Field Artillery", ref: source[0]}
              ],
            ref: source[40]
          },
          {
            id: "1-110-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-110-fa-a"],
            stages: [
                {symbol: "@110-fa", year: "1918", title: "110th Field Artillery", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@1-110-fa", year: "1918", title: "1st Battalion", sub: "110th Field Artillery", ref: source[0]}
              ],
            ref: source[40]
          },
          {
            id: "1-110-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-110-fa-a"],
            history: "Maryland raised this battery in July. The Army drafted it on 5 August 1917. It retained its letter in the new artillery regiment.",
            stages: [
                {symbol: "MD.48.art.co.C", year: "24 Jul 1917", title: "Battery C, Maryland Artillery", sub: "Maryland National Guard", ref: source[41]}
              ],
            ref: source[41]
          },
          {
            id: "2-110-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-110-fa-a"],
            stages: [
                {symbol: "@110-fa", year: "1918", title: "110th Field Artillery", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@2-110-fa", year: "1918", title: "2nd Battalion", sub: "110th Field Artillery", ref: source[0]}
              ],
            ref: source[40]
          },
          {
            id: "2-110-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-110-fa-a"],
            stages: [
                {symbol: "@110-fa", year: "1918", title: "110th Field Artillery", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@2-110-fa", year: "1918", title: "2nd Battalion", sub: "110th Field Artillery", ref: source[0]}
              ],
            ref: source[40]
          },
          {
            id: "2-110-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-110-fa-a"],
            stages: [
                {symbol: "@110-fa", year: "1918", title: "110th Field Artillery", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@2-110-fa", year: "1918", title: "2nd Battalion", sub: "110th Field Artillery", ref: source[0]}
              ],
            ref: source[40]
          }
        ],
        related: ["111-fa", "112-fa", "104-mortar"],
        links: [
          [source[11], "Division history · Battery and troop origins"],
          [source[39], "Army lineage · 110th Field Artillery"],
          [source[41], "Battery C, Maryland Artillery · 1-110-FA-C"],
          [source[0], "Army War College · Assigned units"],
          [source[5], "Army War College · Formation and movements"],
          [source[40], "AEF organization tables · 1918"]
        ]
      },
      "111-fa": {
        name: "111th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "VA.38.art.bn.1", year: "8 Nov 1877", title: "1st Battalion of Artillery", sub: "Richmond, Virginia", ref: source[42]},
          {symbol: "VA.48.art.reg.1", year: "4 Aug 1917", title: "1st Field Artillery", sub: "Virginia National Guard", ref: source[42]},
          {symbol: "@111-fa", year: "1918", title: "111th Field Artillery", sub: "75 mm guns · 54th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Virginia artillery", "The Army designated the Virginia regiment the 111th Field Artillery on 15 September 1917. Its 1st Battalion trained at Fort Oglethorpe, Georgia, before joining the division in December."],
          ["Return", "The regiment demobilized at Camp Lee, Virginia, on 2 June 1919."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "111-fa-hq",
            label: "HQ Company",
            station: "111th Field Artillery",
            group: "Regimental companies",
            info: description["110-fa-hq"],
            stages: [
                {symbol: "@111-fa", year: "1918", title: "111th Field Artillery", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[40]
          },
          {
            id: "111-fa-supply",
            label: "Supply Company",
            station: "111th Field Artillery",
            group: "Regimental companies",
            info: description["110-fa-supply"],
            history: "The 4th Virginia’s Company M supplied men to this artillery supply company and to Company G of the 116th Infantry.",
            stages: [
                {symbol: "VA.48.inf.co.M.4", year: "1917", title: "Company M, 4th Infantry", sub: "Virginia National Guard", ref: source[36]}
              ],
            ref: source[36]
          },
          {
            id: "1-111-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-110-fa-a"],
            stages: [
                {symbol: "@111-fa", year: "1918", title: "111th Field Artillery", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@1-111-fa", year: "1918", title: "1st Battalion", sub: "111th Field Artillery", ref: source[0]}
              ],
            ref: source[40]
          },
          {
            id: "1-111-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-110-fa-a"],
            stages: [
                {symbol: "@111-fa", year: "1918", title: "111th Field Artillery", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@1-111-fa", year: "1918", title: "1st Battalion", sub: "111th Field Artillery", ref: source[0]}
              ],
            ref: source[40]
          },
          {
            id: "1-111-fa-c",
            label: "Battery C",
            station: "Portsmouth, Virginia",
            group: "1st Battalion",
            info: description["1-110-fa-a"],
            history: "Portsmouth residents raised money to equip the battery in 1891. It served on the Mexican border in 1916 and 1917 before joining the 111th as Battery C.",
            stages: [
                {symbol: "VA.44.art.co.C", year: "18 Jul 1891", title: "Grimes Battery", sub: "Portsmouth, Virginia", ref: source[43]}
              ],
            ref: source[43]
          },
          {
            id: "2-111-fa-d",
            label: "Battery D",
            station: "Hampton, Virginia",
            group: "2nd Battalion",
            info: description["1-110-fa-a"],
            history: "Hampton received an independent battery of light artillery in 1914. After border service at Fort Sam Houston, Battery D guarded the Newport News shipyard in April 1917.",
            stages: [
                {symbol: "VA.48.art.co.D", year: "Apr 1915", title: "Battery D, Virginia Artillery", sub: "Hampton, Virginia", ref: source[44]}
              ],
            ref: source[44]
          },
          {
            id: "2-111-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-110-fa-a"],
            stages: [
                {symbol: "@111-fa", year: "1918", title: "111th Field Artillery", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@2-111-fa", year: "1918", title: "2nd Battalion", sub: "111th Field Artillery", ref: source[0]}
              ],
            ref: source[40]
          },
          {
            id: "2-111-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-110-fa-a"],
            stages: [
                {symbol: "@111-fa", year: "1918", title: "111th Field Artillery", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@2-111-fa", year: "1918", title: "2nd Battalion", sub: "111th Field Artillery", ref: source[0]}
              ],
            ref: source[40]
          }
        ],
        related: ["110-fa", "112-fa", "104-mortar"],
        links: [
          [source[11], "Division history · 111th Field Artillery"],
          [source[42], "Army lineage · 111th Field Artillery"],
          [source[36], "Company M, 4th Infantry · 111-FA-SUPPLY"],
          [source[43], "Grimes Battery · 1-111-FA-C"],
          [source[44], "Battery D, Virginia Artillery · 2-111-FA-D"],
          [source[0], "Army War College · Assigned units"],
          [source[5], "Army War College · Formation and movements"],
          [source[40], "AEF organization tables · 1918"]
        ]
      },
      "112-fa": {
        name: "112th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "NJ.48.art.bn.1", year: "3 Apr 1917", title: "1st Battalion, Field Artillery", sub: "Camden, New Jersey", ref: source[45]},
          {symbol: "NJ.48.art.reg.110", year: "15 Sep 1917", title: "110th Field Artillery", sub: "New Jersey National Guard", ref: source[45]},
          {symbol: "@112-fa", year: "1918", title: "112th Field Artillery", sub: "155 mm howitzers · 54th Field Artillery Brigade", ref: source[0]},
          {symbol: "NJ.48.art.reg.112", year: "1922", title: "112th Field Artillery", sub: "New Jersey National Guard", ref: source[45]}
        ],
        body: [
          ["New Jersey artillery", "The battalion expanded into the 1st New Jersey Field Artillery in July. The Army numbered it 110th in September and 112th on 27 November 1917."],
          ["Two different Batteries F", "The original Morristown battery became the division’s trench mortar battery. Two cavalry troops combined to take the vacant letter in the artillery regiment."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "112-fa-hq",
            label: "HQ Company",
            station: "112th Field Artillery",
            group: "Regimental companies",
            info: description["110-fa-hq"],
            stages: [
                {symbol: "@112-fa", year: "1918", title: "112th Field Artillery", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[40]
          },
          {
            id: "112-fa-supply",
            label: "Supply Company",
            station: "112th Field Artillery",
            group: "Regimental companies",
            info: description["110-fa-supply"],
            stages: [
                {symbol: "@112-fa", year: "1918", title: "112th Field Artillery", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[40]
          },
          {
            id: "1-112-fa-a",
            label: "Battery A",
            station: "Elizabeth, New Jersey",
            group: "1st Battalion",
            info: description["1-112-fa-a"],
            history: "The New Jersey history associates the battery with Elizabeth. It served on the Mexican border in 1916 before joining the expanded artillery regiment in 1917.",
            stages: [
                {symbol: "NJ.48.art.co.A", year: "1916", title: "Battery A, New Jersey Artillery", sub: "Elizabeth, New Jersey", ref: source[46]}
              ],
            ref: source[46]
          },
          {
            id: "1-112-fa-b",
            label: "Battery B",
            station: "Camden, New Jersey",
            group: "1st Battalion",
            info: description["1-112-fa-a"],
            history: "The New Jersey history associates the battery with Camden. It served on the Mexican border in 1916 before joining the expanded artillery regiment in 1917.",
            stages: [
                {symbol: "NJ.48.art.co.B", year: "1916", title: "Battery B, New Jersey Artillery", sub: "Camden, New Jersey", ref: source[46]}
              ],
            ref: source[46]
          },
          {
            id: "2-112-fa-c",
            label: "Battery C",
            station: "East Orange, New Jersey",
            group: "2nd Battalion",
            info: description["1-112-fa-a"],
            history: "The New Jersey history associates the battery with East Orange. It served on the Mexican border in 1916 before joining the expanded artillery regiment in 1917.",
            stages: [
                {symbol: "NJ.48.art.co.C", year: "1916", title: "Battery C, New Jersey Artillery", sub: "East Orange, New Jersey", ref: source[46]}
              ],
            ref: source[46]
          },
          {
            id: "2-112-fa-d",
            label: "Battery D",
            station: "Atlantic City, New Jersey",
            group: "2nd Battalion",
            info: description["1-112-fa-a"],
            history: "New Jersey organized this battery at Atlantic City in 1917 when it expanded the artillery battalion into a regiment.",
            stages: [
                {symbol: "NJ.48.art.co.D", year: "1917", title: "Battery D, New Jersey Artillery", sub: "Atlantic City, New Jersey", ref: source[46]}
              ],
            ref: source[46]
          },
          {
            id: "3-112-fa-e",
            label: "Battery E",
            station: "Montclair, New Jersey",
            group: "3rd Battalion",
            info: description["1-112-fa-a"],
            history: "New Jersey organized this battery at Montclair in 1917 when it expanded the artillery battalion into a regiment.",
            stages: [
                {symbol: "NJ.48.art.co.E", year: "1917", title: "Battery E, New Jersey Artillery", sub: "Montclair, New Jersey", ref: source[46]}
              ],
            ref: source[46]
          },
          {
            id: "3-112-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-112-fa-a"],
            history: "The two cavalry troops replaced the original battery that went to the trench mortars. The Army renumbered their artillery regiment on 27 November 1917.",
            stages: [
                {symbol: "NJ.48.cav.bn.1", year: "1917", title: "Troops B and D", sub: "1st Squadron, New Jersey Cavalry", ref: source[47]},
                {symbol: "NJ.48.art.co.F.110", year: "15 Sep 1917", title: "Battery F, 110th Field Artillery", sub: "New Jersey National Guard", ref: source[47]}
              ],
            ref: source[47]
          }
        ],
        related: ["110-fa", "111-fa", "104-mortar"],
        links: [
          [source[46], "New Jersey Guard · Battery stations"],
          [source[48], "New Jersey Guard · Cavalry conversion"],
          [source[47], "New Jersey Militia Museum · 102nd Cavalry"],
          [source[45], "1st Battalion, Field Artillery · 3 Apr 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[5], "Army War College · Formation and movements"],
          [source[40], "AEF organization tables · 1918"]
        ]
      },
      "104-mortar": {
        name: "104th Trench Mortar Battery",
        origin: "Battery F, 1st Field Artillery",
        stages: [
          {symbol: "NJ.48.art.co.F.1", year: "1917", title: "Battery F, 1st Field Artillery", sub: "Morristown, New Jersey", ref: source[46]},
          {symbol: "@104-mortar", year: "1918", title: "104th Trench Mortar Battery", sub: "54th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["From field guns to mortars", "The Army detached Battery F from the 1st New Jersey Field Artillery to serve as the brigade’s trench mortar battery. Captain Clarence Nordine commanded it."]
        ],
        caption: "",
        rows: [
          {
            id: "104-mortar-battery",
            label: "Mortar Battery",
            station: "Morristown, New Jersey",
            group: "Wartime organization",
            info: description["104-mortar-battery"],
            history: "The original Battery F left the regiment to operate trench mortars. Former cavalrymen formed a new Battery F for the field artillery.",
            stages: [
                {symbol: "NJ.48.art.co.F.1", year: "1917", title: "Battery F, 1st Field Artillery", sub: "Morristown, New Jersey", ref: source[46]}
              ],
            ref: source[46]
          }
        ],
        related: ["110-fa", "111-fa", "112-fa"],
        links: [
          [source[49], "Division history · Trench mortar battery"],
          [source[46], "Battery F, 1st Field Artillery · 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[5], "Army War College · Formation and movements"],
          [source[40], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "Camp McClellan, Alabama",
        stages: [
          {symbol: "US.48.mixed.unit.29", year: "1917", title: "Division troops", sub: "Camp McClellan, Alabama", ref: source[49]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "29th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Direct support", "The engineers, signalmen and divisional machine gunners reported directly to division headquarters. The Army listed their units separately from the infantry brigades."]
        ],
        rows: [],
        links: [
          [source[0], "Army order of battle · Division troops"],
          [source[49], "Division troops · 1917"],
          [source[5], "Army War College · Formation and movements"]
        ]
      },
      "110-mg": {
        name: "110th Machine Gun Battalion",
        origin: "Four machine gun companies",
        stages: [
          {symbol: "US.48.mg.co.MG", year: "1917", title: "Four machine gun companies", sub: "Delaware, New Jersey, Maryland and Virginia", ref: source[1]},
          {symbol: "@110-mg", year: "1918", title: "110th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Division reserve", "The 1st Delaware, 4th New Jersey, 5th Maryland and 1st Virginia Infantry furnished their machine gunners for the two divisional companies. Captain James H. Washburn, formerly of the District of Columbia cavalry, assumed command on 23 September."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "110-mg-a",
            label: "Company A",
            station: "110th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["110-mg-a"],
            stages: [
                {symbol: "@110-mg", year: "1918", title: "110th Machine Gun Battalion", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "110-mg-b",
            label: "Company B",
            station: "110th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["110-mg-a"],
            stages: [
                {symbol: "@110-mg", year: "1918", title: "110th Machine Gun Battalion", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["104-eng", "104-sig"],
        links: [
          [source[1], "Four machine gun companies · 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[5], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "104-eng": {
        name: "104th Engineers",
        origin: "1st Battalion, New Jersey Engineers",
        stages: [
          {symbol: "NJ.48.eng.bn.1", year: "1917", title: "1st Battalion, New Jersey Engineers", sub: "Companies A, B and D", ref: source[49]},
          {symbol: "@104-eng", year: "1918", title: "104th Engineers", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["From infantry to engineers", "Colonel Curtis W. Otwell’s regiment absorbed six New Jersey rifle companies alongside the engineers. These were K of the 1st Infantry, G of the 2nd, I and L of the 3rd, L of the 4th and F of the 5th."],
          ["Corps duty", "The regiment served with V Corps from 27 September through 5 October 1918."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-104-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-104-eng-a"],
            stages: [
                {symbol: "@104-eng", year: "1918", title: "104th Engineers", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@1-104-eng", year: "1918", title: "1st Battalion", sub: "104th Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-104-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-104-eng-a"],
            stages: [
                {symbol: "@104-eng", year: "1918", title: "104th Engineers", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@1-104-eng", year: "1918", title: "1st Battalion", sub: "104th Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-104-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-104-eng-a"],
            stages: [
                {symbol: "@104-eng", year: "1918", title: "104th Engineers", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@1-104-eng", year: "1918", title: "1st Battalion", sub: "104th Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-104-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-104-eng-a"],
            stages: [
                {symbol: "@104-eng", year: "1918", title: "104th Engineers", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@2-104-eng", year: "1918", title: "2nd Battalion", sub: "104th Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-104-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-104-eng-a"],
            stages: [
                {symbol: "@104-eng", year: "1918", title: "104th Engineers", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@2-104-eng", year: "1918", title: "2nd Battalion", sub: "104th Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-104-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-104-eng-a"],
            stages: [
                {symbol: "@104-eng", year: "1918", title: "104th Engineers", sub: "Parent unit · 29th Division", ref: source[0]},
                {symbol: "@2-104-eng", year: "1918", title: "2nd Battalion", sub: "104th Engineers", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["104-eng-train"],
        links: [
          [source[0], "Army order of battle · Engineer attachment"],
          [source[49], "1st Battalion, New Jersey Engineers · 1917"],
          [source[5], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "104-sig": {
        name: "104th Field Signal Battalion",
        origin: "Guard Signal Corps",
        stages: [
          {symbol: "NJ+DC.48.sig.bn.1", year: "1917", title: "Guard Signal Corps", sub: "New Jersey and the District of Columbia", ref: source[49]},
          {symbol: "@104-sig", year: "1918", title: "104th Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Three companies", "New Jersey supplied headquarters and two companies. Washington, D.C., supplied the third. Major Charles B. Hazeltine commanded the new battalion."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "104-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["104-sig-a"],
            history: "Company A came from the New Jersey Signal Corps. The same state also provided the battalion headquarters.",
            stages: [
                {symbol: "NJ.48.sig.co.A", year: "1917", title: "Company A, Signal Corps", sub: "New Jersey National Guard", ref: source[49]}
              ],
            ref: source[49]
          },
          {
            id: "104-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["104-sig-b"],
            history: "Company B came from the District of Columbia Signal Corps. It joined the two New Jersey companies at Camp McClellan.",
            stages: [
                {symbol: "DC.48.sig.co.B", year: "1917", title: "Company B, Signal Corps", sub: "District of Columbia National Guard", ref: source[49]}
              ],
            ref: source[49]
          },
          {
            id: "104-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["104-sig-c"],
            history: "Company C came from the New Jersey Signal Corps. The same state also provided the battalion headquarters.",
            stages: [
                {symbol: "NJ.48.sig.co.C", year: "1917", title: "Company C, Signal Corps", sub: "New Jersey National Guard", ref: source[49]}
              ],
            ref: source[49]
          }
        ],
        related: ["110-mg", "104-eng"],
        links: [
          [source[49], "Guard Signal Corps · 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[5], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "Camp McClellan, Alabama",
        stages: [
          {symbol: "US.48.wagon.unit.104", year: "1917", title: "Division trains", sub: "Camp McClellan, Alabama", ref: source[49]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "29th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Several origins", "The 104th trains brought together former cavalrymen, state medical units and men from the depot brigade. Each train had its own personnel history."]
        ],
        rows: [],
        links: [
          [source[50], "Division history · Hospitals and engineer train"],
          [source[49], "Division trains · 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[5], "Army War College · Formation and movements"]
        ]
      },
      "104-mp": {
        name: "104th Train Headquarters and Military Police",
        origin: "1st Squadron, New Jersey Cavalry",
        stages: [
          {symbol: "NJ.48.cav.bn.1", year: "29 May 1913", title: "1st Squadron, New Jersey Cavalry", sub: "Newark, New Jersey", ref: source[47]},
          {symbol: "NJ+MD.48.cav.co.A", year: "1917", title: "Troops A and C with Maryland’s A", sub: "New Jersey and Maryland cavalry", ref: source[49]},
          {symbol: "@104-mp", year: "1918", title: "104th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]},
          {symbol: "US.48.mp.co.29", year: "1 Nov 1918", title: "29th Military Police Company", sub: "Remaining personnel", ref: source[47]}
        ],
        body: [
          ["Mounted troops to military police", "Troops A and C remained with the New Jersey squadron when the Army converted it on 15 September. Troop A of the Maryland cavalry joined the formation. New Jersey’s other two troops went to the artillery."],
          ["Split in France", "On 29 October 1918 Company B became Company C of the First Army Military Police Battalion. On 1 November the remainder became the 29th Military Police Company. The New Jersey record identifies the detached company by letter."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "104-mp-1",
            label: "1st MP Company",
            station: "104th Train Headquarters and Military Police",
            group: "Military police",
            info: description["104-mp-1"],
            stages: [
                {symbol: "@104-mp", year: "1918", title: "104th Train Headquarters and Military Police", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "104-mp-2",
            label: "2nd MP Company",
            station: "104th Train Headquarters and Military Police",
            group: "Military police",
            info: description["104-mp-1"],
            stages: [
                {symbol: "@104-mp", year: "1918", title: "104th Train Headquarters and Military Police", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        links: [
          [source[47], "New Jersey Militia Museum · 102nd Cavalry"],
          [source[49], "Troops A and C with Maryland’s A · 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[5], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "104-ammo": {
        name: "104th Ammunition Train",
        origin: "1st Squadron, Virginia Cavalry",
        stages: [
          {symbol: "VA.48.cav.bn.1", year: "1917", title: "1st Squadron, Virginia Cavalry", sub: "Virginia National Guard", ref: source[49]},
          {symbol: "@104-ammo", year: "1918", title: "104th Ammunition Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["From horses to ammunition", "New recruits joined Virginia cavalrymen to form the ammunition train. Company F preserves one documented link to Richmond’s mounted troops."],
          ["In France", "The ammunition train went to the Poitiers area with the artillery brigade in July 1918."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "104-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["104-ammo-a"],
            stages: [
                {symbol: "@104-ammo", year: "1918", title: "104th Ammunition Train", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "104-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["104-ammo-a"],
            stages: [
                {symbol: "@104-ammo", year: "1918", title: "104th Ammunition Train", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "104-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["104-ammo-a"],
            stages: [
                {symbol: "@104-ammo", year: "1918", title: "104th Ammunition Train", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "104-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["104-ammo-a"],
            stages: [
                {symbol: "@104-ammo", year: "1918", title: "104th Ammunition Train", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "104-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["104-ammo-e"],
            stages: [
                {symbol: "@104-ammo", year: "1918", title: "104th Ammunition Train", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "104-ammo-f",
            label: "Company F",
            station: "Richmond, Virginia",
            group: "Ammunition companies",
            info: description["104-ammo-e"],
            history: "Virginia organized Troop G, Ashby Light Horse, in 1892. After service as infantry, including as Company M of the 4th Virginia Volunteers in 1898, the unit returned to cavalry. It became Company F on 4 December 1917 and demobilized at Camp Lee on 30 May 1919.",
            stages: [
                {symbol: "VA.44.inf.co.B", year: "1 May 1894", title: "Company B, Richmond Light Infantry Blues", sub: "Richmond, Virginia", ref: source[51]},
                {symbol: "VA.48.cav.co.B.1", year: "21 Jun 1916", title: "Troop B, 1st Virginia Cavalry", sub: "Virginia National Guard", ref: source[51]}
              ],
            ref: source[51]
          },
          {
            id: "104-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["104-ammo-g"],
            stages: [
                {symbol: "@104-ammo", year: "1918", title: "104th Ammunition Train", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        links: [
          [source[12], "Army order of battle · Artillery training"],
          [source[49], "1st Squadron, Virginia Cavalry · 1917"],
          [source[51], "Troop B, 1st Virginia Cavalry · 104-AMMO-F"],
          [source[0], "Army War College · Assigned units"],
          [source[5], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "104-supply": {
        name: "104th Supply Train",
        origin: "54th Depot Brigade",
        stages: [
          {symbol: "US.48.inf.bde.54", year: "1917", title: "54th Depot Brigade", sub: "Personnel and new recruits", ref: source[49]},
          {symbol: "@104-supply", year: "1918", title: "104th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Motor transport", "Major R. Baldwin Myers of Virginia commanded the motor supply train. The 54th Depot Brigade and new recruits furnished its personnel."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "104-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["104-supply-a"],
            stages: [
                {symbol: "@104-supply", year: "1918", title: "104th Supply Train", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "104-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["104-supply-a"],
            stages: [
                {symbol: "@104-supply", year: "1918", title: "104th Supply Train", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "104-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["104-supply-a"],
            stages: [
                {symbol: "@104-supply", year: "1918", title: "104th Supply Train", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "104-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["104-supply-a"],
            stages: [
                {symbol: "@104-supply", year: "1918", title: "104th Supply Train", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "104-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["104-supply-a"],
            stages: [
                {symbol: "@104-supply", year: "1918", title: "104th Supply Train", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "104-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["104-supply-a"],
            stages: [
                {symbol: "@104-supply", year: "1918", title: "104th Supply Train", sub: "Parent unit · 29th Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        links: [
          [source[49], "54th Depot Brigade · 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[5], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "104-eng-train": {
        name: "104th Engineer Train",
        origin: "54th Depot Brigade",
        stages: [
          {symbol: "US.48.inf.bde.54", year: "1917", title: "54th Depot Brigade", sub: "Personnel and new recruits", ref: source[50]},
          {symbol: "@104-eng-train", year: "1918", title: "104th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Engineer transport", "First Lieutenant G. E. Wilkinson of New Jersey commanded the train. Its men came from the depot brigade and new recruits, separately from the New Jersey companies that formed the 104th Engineers."]
        ],
        caption: "",
        rows: [
          {
            id: "104-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["104-eng-train-train"],
            history: "The division drew personnel from the 54th Depot Brigade and added recruits to form its engineer train.",
            stages: [
                {symbol: "US.48.inf.bde.54", year: "1917", title: "54th Depot Brigade", sub: "Personnel and new recruits", ref: source[50]}
              ],
            ref: source[50]
          }
        ],
        related: ["104-eng"],
        links: [
          [source[50], "54th Depot Brigade · 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[5], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "104-san": {
        name: "104th Sanitary Train",
        origin: "State medical units",
        stages: [
          {symbol: "MD+NJ+VA.48.med.unit.1", year: "1917", title: "State medical units", sub: "Maryland, New Jersey and Virginia", ref: source[49]},
          {symbol: "@104-san", year: "1918", title: "104th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Ambulance companies", "Lieutenant Colonel J. Harry Ullrich commanded the train. Two state ambulance companies retained their identity. Transfers from other ambulance companies and line units filled two new companies."],
          ["Field hospitals", "Maryland, New Jersey and Virginia each furnished one field hospital. Major Israel Brown directed the hospitals and commanded the fourth, which drew personnel from the other units."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 114 used animal transport. Field Hospital 114 illustrates the matching wagon unit. Its transport assignment is an estimate."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "104-san-amb-113",
            label: "Ambulance Co. 113",
            station: "104th Sanitary Train",
            group: "Ambulance companies",
            info: description["104-san-amb-113"],
            history: "Captain Franklin B. Anderson commanded this company. The Army numbered the former state unit 113 in the new sanitary train.",
            stages: [
                {symbol: "MD.48.med.co.1", year: "1917", title: "1st Maryland Ambulance Company", sub: "Maryland National Guard", ref: source[49]}
              ],
            ref: source[49]
          },
          {
            id: "104-san-amb-114",
            label: "Ambulance Co. 114",
            station: "104th Sanitary Train",
            group: "Ambulance companies",
            info: description["104-san-amb-114"],
            history: "Captain Elias M. Duffield commanded this company. Other ambulance companies and line units supplied the men for this new company.",
            stages: [
                {symbol: "US.48.med.co", year: "1917", title: "Ambulance and line units", sub: "Personnel transfers", ref: source[49]}
              ],
            ref: source[49]
          },
          {
            id: "104-san-amb-115",
            label: "Ambulance Co. 115",
            station: "104th Sanitary Train",
            group: "Ambulance companies",
            info: description["104-san-amb-113"],
            history: "First Lieutenant Thomas V. Williamson commanded this company. The Army numbered the former state unit 115 in the new sanitary train.",
            stages: [
                {symbol: "VA.48.med.co.1", year: "1917", title: "1st Virginia Ambulance Company", sub: "Virginia National Guard", ref: source[49]}
              ],
            ref: source[49]
          },
          {
            id: "104-san-amb-116",
            label: "Ambulance Co. 116",
            station: "104th Sanitary Train",
            group: "Ambulance companies",
            info: description["104-san-amb-113"],
            history: "Captain Clarence P. ErkenBrack commanded this company. Other ambulance companies and line units supplied the men for this new company.",
            stages: [
                {symbol: "US.48.med.co", year: "1917", title: "Ambulance and line units", sub: "Personnel transfers", ref: source[49]}
              ],
            ref: source[49]
          },
          {
            id: "104-hosp-fh-113",
            label: "Field Hospital 113",
            station: "104th Sanitary Train",
            group: "Field hospitals",
            info: description["104-hosp-fh-113"],
            history: "Captain William H. Daniels commanded the hospital. It entered the train from the Maryland National Guard.",
            stages: [
                {symbol: "MD.48.med.co.1", year: "1917", title: "1st Maryland Field Hospital", sub: "Maryland National Guard", ref: source[50]}
              ],
            ref: source[50]
          },
          {
            id: "104-hosp-fh-114",
            label: "Field Hospital 114",
            station: "104th Sanitary Train",
            group: "Field hospitals",
            info: description["104-hosp-fh-114"],
            history: "Major James T. Wyckoff commanded the hospital. It entered the train from the New Jersey National Guard.",
            stages: [
                {symbol: "NJ.48.med.co.1", year: "1917", title: "1st New Jersey Field Hospital", sub: "New Jersey National Guard", ref: source[50]}
              ],
            ref: source[50]
          },
          {
            id: "104-hosp-fh-115",
            label: "Field Hospital 115",
            station: "104th Sanitary Train",
            group: "Field hospitals",
            info: description["104-hosp-fh-113"],
            history: "Major Jacob C. Bowman commanded the hospital. It entered the train from the Virginia National Guard.",
            stages: [
                {symbol: "VA.48.med.co.1", year: "1917", title: "1st Virginia Field Hospital", sub: "Virginia National Guard", ref: source[50]}
              ],
            ref: source[50]
          },
          {
            id: "104-hosp-fh-116",
            label: "Field Hospital 116",
            station: "104th Sanitary Train",
            group: "Field hospitals",
            info: description["104-hosp-fh-113"],
            history: "Major Israel Brown commanded the hospital. Transfers from the other hospitals and line units formed this unit.",
            stages: [
                {symbol: "US.48.med.co", year: "1917", title: "Field hospital personnel", sub: "Transfers to a new hospital", ref: source[50]}
              ],
            ref: source[50]
          }
        ],
        links: [
          [source[50], "Division history · Field hospitals"],
          [source[49], "State medical units · 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[5], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"],
          [source[52], "Army Medical Department · Sanitary train organization, chapter IV"],
          [source[53], "Army Medical Department · Medical units of the 29th Division"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[54]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[54]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[54]}
              ],
            ref: source[54]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[5], "Army War College · Formation and movements"],
          [source[54], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
