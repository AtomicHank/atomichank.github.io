// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=267",
    /* 1 */ "https://www.worldwar1centennial.org/images/official-bulletin/pdf/18-01/2-203-january-09-1918-ww1-official-bulletin.pdf#page=6",
    /* 2 */ "https://upload.wikimedia.org/wikipedia/commons/0/09/History_of_the_Fortieth_(Sunshine)_division;_containing_a_brief_history_of_all_units_under_the_Command_of_Major_General_Frederick_S._Strong,_1917-1919_(IA_historyoffortiet00losa).pdf#page=30",
    /* 3 */ "https://militarymuseum.org/40thORBAT17.html",
    /* 4 */ "https://history.army.mil/LinkClick.aspx?fileticket=Lh_zHl3WI7k%3D&portalid=143",
    /* 5 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=271",
    /* 6 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=266",
    /* 7 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=269",
    /* 8 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 9 */ "https://upload.wikimedia.org/wikipedia/commons/0/09/History_of_the_Fortieth_(Sunshine)_division;_containing_a_brief_history_of_all_units_under_the_Command_of_Major_General_Frederick_S._Strong,_1917-1919_(IA_historyoffortiet00losa).pdf#page=28",
    /* 10 */ "https://upload.wikimedia.org/wikipedia/commons/0/09/History_of_the_Fortieth_(Sunshine)_division;_containing_a_brief_history_of_all_units_under_the_Command_of_Major_General_Frederick_S._Strong,_1917-1919_(IA_historyoffortiet00losa).pdf#page=53",
    /* 11 */ "https://upload.wikimedia.org/wikipedia/commons/0/09/History_of_the_Fortieth_(Sunshine)_division;_containing_a_brief_history_of_all_units_under_the_Command_of_Major_General_Frederick_S._Strong,_1917-1919_(IA_historyoffortiet00losa).pdf#page=33",
    /* 12 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 13 */ "https://upload.wikimedia.org/wikipedia/commons/0/09/History_of_the_Fortieth_(Sunshine)_division;_containing_a_brief_history_of_all_units_under_the_Command_of_Major_General_Frederick_S._Strong,_1917-1919_(IA_historyoffortiet00losa).pdf#page=56",
    /* 14 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=273",
    /* 15 */ "https://upload.wikimedia.org/wikipedia/commons/0/09/History_of_the_Fortieth_(Sunshine)_division;_containing_a_brief_history_of_all_units_under_the_Command_of_Major_General_Frederick_S._Strong,_1917-1919_(IA_historyoffortiet00losa).pdf#page=58",
    /* 16 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=464",
    /* 17 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 18 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/158th%20Infantry%20Regiment.pdf?ver=MedCXEzUmXez0a2trFe2fg%3D%3D",
    /* 19 */ "https://upload.wikimedia.org/wikipedia/commons/0/09/History_of_the_Fortieth_(Sunshine)_division;_containing_a_brief_history_of_all_units_under_the_Command_of_Major_General_Frederick_S._Strong,_1917-1919_(IA_historyoffortiet00losa).pdf#page=59",
    /* 20 */ "https://upload.wikimedia.org/wikipedia/commons/0/09/History_of_the_Fortieth_(Sunshine)_division;_containing_a_brief_history_of_all_units_under_the_Command_of_Major_General_Frederick_S._Strong,_1917-1919_(IA_historyoffortiet00losa).pdf#page=73",
    /* 21 */ "https://upload.wikimedia.org/wikipedia/commons/0/09/History_of_the_Fortieth_(Sunshine)_division;_containing_a_brief_history_of_all_units_under_the_Command_of_Major_General_Frederick_S._Strong,_1917-1919_(IA_historyoffortiet00losa).pdf#page=57",
    /* 22 */ "https://upload.wikimedia.org/wikipedia/commons/0/09/History_of_the_Fortieth_(Sunshine)_division;_containing_a_brief_history_of_all_units_under_the_Command_of_Major_General_Frederick_S._Strong,_1917-1919_(IA_historyoffortiet00losa).pdf#page=31",
    /* 23 */ "https://upload.wikimedia.org/wikipedia/commons/0/09/History_of_the_Fortieth_(Sunshine)_division;_containing_a_brief_history_of_all_units_under_the_Command_of_Major_General_Frederick_S._Strong,_1917-1919_(IA_historyoffortiet00losa).pdf#page=65",
    /* 24 */ "https://upload.wikimedia.org/wikipedia/commons/0/09/History_of_the_Fortieth_(Sunshine)_division;_containing_a_brief_history_of_all_units_under_the_Command_of_Major_General_Frederick_S._Strong,_1917-1919_(IA_historyoffortiet00losa).pdf#page=67",
    /* 25 */ "https://upload.wikimedia.org/wikipedia/commons/0/09/History_of_the_Fortieth_(Sunshine)_division;_containing_a_brief_history_of_all_units_under_the_Command_of_Major_General_Frederick_S._Strong,_1917-1919_(IA_historyoffortiet00losa).pdf#page=62",
    /* 26 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=465",
    /* 27 */ "https://www.militarymuseum.org/LH160thInf.html",
    /* 28 */ "https://upload.wikimedia.org/wikipedia/commons/0/09/History_of_the_Fortieth_(Sunshine)_division;_containing_a_brief_history_of_all_units_under_the_Command_of_Major_General_Frederick_S._Strong,_1917-1919_(IA_historyoffortiet00losa).pdf#page=63",
    /* 29 */ "https://www.militarymuseum.org/LH149AR.html",
    /* 30 */ "https://upload.wikimedia.org/wikipedia/commons/0/09/History_of_the_Fortieth_(Sunshine)_division;_containing_a_brief_history_of_all_units_under_the_Command_of_Major_General_Frederick_S._Strong,_1917-1919_(IA_historyoffortiet00losa).pdf#page=68",
    /* 31 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=490",
    /* 32 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 33 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=494",
    /* 34 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=498",
    /* 35 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=499",
    /* 36 */ "https://upload.wikimedia.org/wikipedia/commons/0/09/History_of_the_Fortieth_(Sunshine)_division;_containing_a_brief_history_of_all_units_under_the_Command_of_Major_General_Frederick_S._Strong,_1917-1919_(IA_historyoffortiet00losa).pdf#page=80",
    /* 37 */ "https://upload.wikimedia.org/wikipedia/commons/0/09/History_of_the_Fortieth_(Sunshine)_division;_containing_a_brief_history_of_all_units_under_the_Command_of_Major_General_Frederick_S._Strong,_1917-1919_(IA_historyoffortiet00losa).pdf#page=32",
    /* 38 */ "https://upload.wikimedia.org/wikipedia/commons/0/09/History_of_the_Fortieth_(Sunshine)_division;_containing_a_brief_history_of_all_units_under_the_Command_of_Major_General_Frederick_S._Strong,_1917-1919_(IA_historyoffortiet00losa).pdf#page=78",
    /* 39 */ "https://www.militarymuseum.org/40th%20Sig%20Co%20%281889-1936%29.pdf",
    /* 40 */ "https://upload.wikimedia.org/wikipedia/commons/0/09/History_of_the_Fortieth_(Sunshine)_division;_containing_a_brief_history_of_all_units_under_the_Command_of_Major_General_Frederick_S._Strong,_1917-1919_(IA_historyoffortiet00losa).pdf#page=74",
    /* 41 */ "https://upload.wikimedia.org/wikipedia/commons/0/09/History_of_the_Fortieth_(Sunshine)_division;_containing_a_brief_history_of_all_units_under_the_Command_of_Major_General_Frederick_S._Strong,_1917-1919_(IA_historyoffortiet00losa).pdf#page=75",
    /* 42 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 43 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "157-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "157-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "157-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-157-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "143-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "143-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-143-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-144-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-145-fa-a": "Battery headquarters, special details, two firing platoons with two 4.7-inch guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "115-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "143-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-115-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "115-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "115-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "115-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "115-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "115-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "115-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "115-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "115-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "115-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "115-san-amb-157": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "115-san-amb-160": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "115-hosp-fh-157": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "115-hosp-fh-160": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 40,
    name: "40th Division",
    subtitle: "Sunshine Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "79th Infantry Brigade", ["157-inf", "158-inf", "144-mg"]],
        ["brigade-2", "80th Infantry Brigade", ["159-inf", "160-inf", "145-mg"]],
        ["artillery", "65th Field Artillery Brigade", ["143-fa", "144-fa", "145-fa", "115-mortar"]],
        ["troop-title", "Division troops", ["143-mg", "115-eng", "115-sig"]],
        ["trains", "Division trains", ["115-mp", "115-ammo", "115-supply", "115-eng-train", "115-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "79th Brigade", "80th Brigade", "65th Artillery", "Division troops", "Trains"],
    notes: [
        "The 40th trained at Camp Kearny, California. In France it operated as the 6th Depot Division. The organization shown here follows the assigned units before their regional detachments.",
        "The California infantry company rows show recruiting towns recorded in the division history. A shared town or letter alone does not establish continuity with an earlier company.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Official Bulletin · 9 January 1918, page 6"],
        [source[2], "History of the Fortieth (Sunshine) Division · 1917–1919"],
        [source[3], "California State Military Museum · Former state designations"],
        [source[4], "U.S. Army · 40th Division headquarters"],
        [source[5], "Army War College · 6th Depot Division"],
        [source[6], "Army order of battle · Interwar headquarters"],
        [source[7], "Army War College · Formation and movements"],
        [source[8], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/d40-division.svg",
    markers: {
      "hq": "../US%20Divisions/1918/40ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/40ID/units/brigade-1.png",
      "157-inf": "../US%20Divisions/1918/40ID/units/157-inf.png",
      "1-157-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20157%20IN%20RGT.png",
      "2-157-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20157%20IN%20RGT.png",
      "3-157-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20157%20IN%20RGT.png",
      "158-inf": "../US%20Divisions/1918/40ID/units/158-inf.png",
      "1-158-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20158%20IN%20RGT.png",
      "2-158-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20158%20IN%20RGT.png",
      "3-158-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20158%20IN%20RGT.png",
      "144-mg": "../US%20Divisions/1918/40ID/units/144-mg.png",
      "brigade-2": "../US%20Divisions/1918/40ID/units/brigade-2.png",
      "159-inf": "../US%20Divisions/1918/40ID/units/159-inf.png",
      "1-159-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20159%20IN%20RGT.png",
      "2-159-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20159%20IN%20RGT.png",
      "3-159-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20159%20IN%20RGT.png",
      "160-inf": "../US%20Divisions/1918/40ID/units/160-inf.png",
      "1-160-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20160%20IN%20RGT.png",
      "2-160-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20160%20IN%20RGT.png",
      "3-160-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20160%20IN%20RGT.png",
      "145-mg": "../US%20Divisions/1918/40ID/units/145-mg.png",
      "artillery": "../US%20Divisions/1918/40ID/units/artillery.png",
      "143-fa": "../US%20Divisions/1918/40ID/units/143-fa.png",
      "1-143-fa": "../US%20Divisions/1918/40ID/units/1-143-fa.png",
      "2-143-fa": "../US%20Divisions/1918/40ID/units/2-143-fa.png",
      "144-fa": "../US%20Divisions/1918/40ID/units/144-fa.png",
      "1-144-fa": "../US%20Divisions/1918/40ID/units/1-144-fa.png",
      "2-144-fa": "../US%20Divisions/1918/40ID/units/2-144-fa.png",
      "3-144-fa": "../US%20Divisions/1918/40ID/units/3-144-fa.png",
      "145-fa": "../US%20Divisions/1918/40ID/units/145-fa.png",
      "1-145-fa": "../US%20Divisions/1918/40ID/units/1-145-fa.png",
      "2-145-fa": "../US%20Divisions/1918/40ID/units/2-145-fa.png",
      "3-145-fa": "../US%20Divisions/1918/40ID/units/3-145-fa.png",
      "115-mortar": "../US%20Divisions/1918/40ID/units/115-mortar.png",
      "trains": "../US%20Divisions/1918/40ID/units/trains.png",
      "115-mp": "../US%20Divisions/1918/40ID/units/115-mp.png",
      "115-ammo": "../US%20Divisions/1918/40ID/units/115-ammo.png",
      "115-supply": "../US%20Divisions/1918/40ID/units/115-supply.png",
      "115-eng-train": "../US%20Divisions/1918/40ID/units/115-eng-train.png",
      "115-san": "../US%20Divisions/1918/40ID/units/115-san.png",
      "troop-title": "../US%20Divisions/1918/40ID/units/troop-title.png",
      "143-mg": "../US%20Divisions/1918/40ID/units/143-mg.png",
      "115-eng": "../US%20Divisions/1918/40ID/units/115-eng.png",
      "1-115-eng": "../US%20Divisions/1918/40ID/units/1-115-eng.png",
      "2-115-eng": "../US%20Divisions/1918/40ID/units/2-115-eng.png",
      "115-sig": "../US%20Divisions/1918/40ID/units/115-sig.png",
      "hq-troop": "../US%20Divisions/1918/40ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "40th Division",
        origin: "Western National Guard",
        stages: [
          {symbol: "US.48.hq.div.40", year: "18 July 1917", title: "Western National Guard", sub: "War Department allocation", ref: source[7]},
          {symbol: "US.48.inf.div.40", year: "25 Aug 1917", title: "40th Division", sub: "Camp Kearny · California", ref: source[4]},
          {symbol: "@hq", year: "1918", title: "40th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "CA.48.hq.div.40", year: "18 June 1926", title: "40th Division", sub: "Berkeley · California National Guard", ref: source[6]},
          {symbol: "CA.48.hq.div.40", year: "1937", title: "40th Division", sub: "Los Angeles · California", ref: source[4]}
        ],
        body: [
          ["From six states to five", "The War Department originally named Arizona, California, Colorado, Nevada, New Mexico and Utah. Its reorganization table lists units from five of the six. Nevada appears in the initial allocation and in the postwar division."],
          ["6th Depot Division", "Maj. Gen. Frederick S. Strong took command at Camp Kearny. In France, the division began training replacements near La Guerche-sur-l’Aubois on 30 August 1918. By 23 October it had forwarded 16,327 replacements."],
          ["California headquarters", "Headquarters demobilized at Camp Kearny on 20 April 1919. California reorganized it in Berkeley and moved it to Los Angeles in 1937. The wartime history calls the division Sunshine. The interwar order of battle uses Sunburst."],
          ["1918 order of battle", "In October 1918 the 40th Division’s 115th Engineers and their train joined VI Corps and the 7th Division. The 115th Field Signal Battalion served with Second Army near Toul."]
        ],
        rows: [],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[4], "U.S. Army · Headquarters, 40th Division"],
          [source[5], "Army War College · 6th Depot Division"],
          [source[9], "Division history · Stations"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"],
          [source[6], "40th Division · 18 June 1926"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "Troop D",
        stages: [
          {symbol: "CA.44.cav.co.D", year: "4 Oct 1893", title: "Troop D", sub: "Los Angeles · California Cavalry", ref: source[10]},
          {symbol: "CA.48.cav.co.D.1", year: "1916", title: "Troop D", sub: "Nogales · Arizona", ref: source[11]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "40th Division headquarters", ref: source[0]}
        ],
        body: [
          ["From a riding club", "A Los Angeles riding club entered the California Guard as Troop D in 1893. The troop served on the Mexican border at Nogales. When the 1st Separate Squadron divided, Troop D went to division headquarters and the other troops helped form the 145th Machine Gun Battalion."]
        ],
        caption: "",
        rows: [
          {
            id: "hq-troop-troop",
            label: "HQ Troop",
            station: "Los Angeles · California",
            group: "Wartime organization",
            info: description["hq-troop-troop"],
            history: "Troop D left the California cavalry squadron to serve division headquarters.",
            stages: [
                {symbol: "CA.44.cav.co.D", year: "4 Oct 1893", title: "Troop D", sub: "Los Angeles · California Cavalry", ref: source[10]},
                {symbol: "CA.48.cav.co.D.1", year: "1916", title: "Troop D", sub: "Nogales · Arizona", ref: source[11]}
              ],
            ref: source[1]
          }
        ],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"],
          [source[10], "Troop D · 4 Oct 1893"],
          [source[11], "Troop D · 1916"]
        ]
      },
      "brigade-1": {
        name: "79th Infantry Brigade",
        origin: "Colorado and Arizona infantry",
        stages: [
          {symbol: "CO+AZ+NM.48.inf.unit", year: "Aug 1917", title: "Colorado and Arizona infantry", sub: "New Mexico machine gun troops", ref: source[1]},
          {symbol: "@brigade-1", year: "1918", title: "79th Infantry Brigade", sub: "40th Division", ref: source[0]}
        ],
        body: [
          ["Formation", "The Army assigned the 1st Colorado and 1st Arizona Infantry to the brigade. Most of the Colorado cavalry joined the 157th. The 1st New Mexico furnished the brigade’s machine gun battalion."],
          ["Regional depots", "In late October the 158th Infantry and 144th Machine Gun Battalion left for Chelles to train First Army replacements. Brigade headquarters demobilized at Camp Kearny on 27 April 1919."],
          ["1918 organization", "157th Infantry, 158th Infantry and the 144th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[13], "Division history · 79th Brigade"],
          [source[5], "Army War College · First Army replacements"],
          [source[14], "Army War College · Demobilization"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"]
        ]
      },
      "157-inf": {
        name: "157th Infantry",
        origin: "1st Colorado Infantry",
        stages: [
          {symbol: "CO.48.inf.reg.1", year: "1916–17", title: "1st Colorado Infantry", sub: "Fort Logan · Colorado", ref: source[15]},
          {symbol: "CO.48.cav.reg.1", year: "Oct 1917", title: "Infantry and cavalry", sub: "1st Colorado Cavalry except Troop E", ref: source[15]},
          {symbol: "@157-inf", year: "1918", title: "157th Infantry", sub: "79th Infantry Brigade", ref: source[0]},
          {symbol: "CO.48.inf.reg.177", year: "Feb 1921", title: "177th Infantry", sub: "Colorado National Guard", ref: source[16]},
          {symbol: "CO.48.inf.reg.157", year: "16 Nov 1921", title: "157th Infantry", sub: "Denver · 45th Division", ref: source[16]}
        ],
        body: [
          ["Two Colorado regiments", "The infantry’s first two battalions had remained in federal service since July 1916. The other battalions joined them at Fort Logan in 1917. The 13 October consolidation brought in the 1st Colorado Cavalry. Troop E went to the engineers."],
          ["Denver", "The regiment demobilized at Fort D. A. Russell, Wyoming, in 1919. Colorado reorganized it in 1921 as the 177th Infantry and restored its number that November."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "157-inf-hq",
            label: "HQ Company",
            station: "157th Infantry",
            group: "Regimental companies",
            info: description["157-inf-hq"],
            stages: [
                {symbol: "@157-inf", year: "1918", title: "157th Infantry", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "157-inf-mg",
            label: "Machine Gun Company",
            station: "157th Infantry",
            group: "Regimental companies",
            info: description["157-inf-mg"],
            stages: [
                {symbol: "@157-inf", year: "1918", title: "157th Infantry", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "157-inf-supply",
            label: "Supply Company",
            station: "157th Infantry",
            group: "Regimental companies",
            info: description["157-inf-supply"],
            stages: [
                {symbol: "@157-inf", year: "1918", title: "157th Infantry", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-157-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-157-a"],
            stages: [
                {symbol: "@157-inf", year: "1918", title: "157th Infantry", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@1-157-inf", year: "1918", title: "1st Battalion", sub: "157th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-157-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-157-a"],
            stages: [
                {symbol: "@157-inf", year: "1918", title: "157th Infantry", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@1-157-inf", year: "1918", title: "1st Battalion", sub: "157th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-157-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-157-a"],
            stages: [
                {symbol: "@157-inf", year: "1918", title: "157th Infantry", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@1-157-inf", year: "1918", title: "1st Battalion", sub: "157th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-157-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-157-a"],
            stages: [
                {symbol: "@157-inf", year: "1918", title: "157th Infantry", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@1-157-inf", year: "1918", title: "1st Battalion", sub: "157th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-157-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-157-a"],
            stages: [
                {symbol: "@157-inf", year: "1918", title: "157th Infantry", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@2-157-inf", year: "1918", title: "2nd Battalion", sub: "157th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-157-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-157-a"],
            stages: [
                {symbol: "@157-inf", year: "1918", title: "157th Infantry", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@2-157-inf", year: "1918", title: "2nd Battalion", sub: "157th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-157-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-157-a"],
            stages: [
                {symbol: "@157-inf", year: "1918", title: "157th Infantry", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@2-157-inf", year: "1918", title: "2nd Battalion", sub: "157th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-157-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-157-a"],
            stages: [
                {symbol: "@157-inf", year: "1918", title: "157th Infantry", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@2-157-inf", year: "1918", title: "2nd Battalion", sub: "157th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-157-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-157-a"],
            stages: [
                {symbol: "@157-inf", year: "1918", title: "157th Infantry", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@3-157-inf", year: "1918", title: "3rd Battalion", sub: "157th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-157-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-157-a"],
            stages: [
                {symbol: "@157-inf", year: "1918", title: "157th Infantry", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@3-157-inf", year: "1918", title: "3rd Battalion", sub: "157th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-157-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-157-a"],
            stages: [
                {symbol: "@157-inf", year: "1918", title: "157th Infantry", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@3-157-inf", year: "1918", title: "3rd Battalion", sub: "157th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-157-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-157-a"],
            stages: [
                {symbol: "@157-inf", year: "1918", title: "157th Infantry", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@3-157-inf", year: "1918", title: "3rd Battalion", sub: "157th Infantry", ref: source[0]}
              ],
            ref: source[17]
          }
        ],
        related: ["158-inf", "144-mg"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"],
          [source[17], "AEF organization tables · 1918"],
          [source[15], "1st Colorado Infantry · 1916–17"],
          [source[16], "177th Infantry · Feb 1921"]
        ]
      },
      "158-inf": {
        name: "158th Infantry",
        origin: "1st Arizona Volunteers",
        stages: [
          {symbol: "AZ.36.inf.reg.1", year: "1865", title: "1st Arizona Volunteers", sub: "Companies A, B, C, E and F", ref: source[18]},
          {symbol: "AZ.38.inf.reg.1", year: "1882–92", title: "1st Arizona Infantry", sub: "Territorial militia", ref: source[18]},
          {symbol: "AZ.48.inf.reg.1", year: "May 1916", title: "1st Arizona Infantry", sub: "Douglas · Border mobilization", ref: source[19]},
          {symbol: "@158-inf", year: "1918", title: "158th Infantry", sub: "79th Infantry Brigade", ref: source[0]},
          {symbol: "AZ.48.inf.reg.158", year: "12 Sept 1924", title: "158th Infantry", sub: "Phoenix · 45th Division", ref: source[18]}
        ],
        body: [
          ["Arizona volunteers", "The Army traces the regiment to five volunteer companies that served in 1865–66. Arizona reorganized its infantry in the territorial militia. In June 1916 the 3rd Battalion moved from Douglas to patrol near Nogales."],
          ["3 October 1917", "The Army’s lineage certificate dates the change to the 158th Infantry to 3 October. The regiment and the 144th Machine Gun Battalion formed a replacement depot at Chelles a year later."],
          ["Postwar", "The regiment demobilized at Camp Kearny on 3 May 1919. Arizona reorganized it under the 45th Division."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "158-inf-hq",
            label: "HQ Company",
            station: "158th Infantry",
            group: "Regimental companies",
            info: description["157-inf-hq"],
            stages: [
                {symbol: "@158-inf", year: "1918", title: "158th Infantry", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "158-inf-mg",
            label: "Machine Gun Company",
            station: "158th Infantry",
            group: "Regimental companies",
            info: description["157-inf-mg"],
            stages: [
                {symbol: "@158-inf", year: "1918", title: "158th Infantry", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "158-inf-supply",
            label: "Supply Company",
            station: "158th Infantry",
            group: "Regimental companies",
            info: description["157-inf-supply"],
            stages: [
                {symbol: "@158-inf", year: "1918", title: "158th Infantry", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-158-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-157-a"],
            stages: [
                {symbol: "@158-inf", year: "1918", title: "158th Infantry", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@1-158-inf", year: "1918", title: "1st Battalion", sub: "158th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-158-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-157-a"],
            stages: [
                {symbol: "@158-inf", year: "1918", title: "158th Infantry", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@1-158-inf", year: "1918", title: "1st Battalion", sub: "158th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-158-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-157-a"],
            stages: [
                {symbol: "@158-inf", year: "1918", title: "158th Infantry", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@1-158-inf", year: "1918", title: "1st Battalion", sub: "158th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-158-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-157-a"],
            stages: [
                {symbol: "@158-inf", year: "1918", title: "158th Infantry", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@1-158-inf", year: "1918", title: "1st Battalion", sub: "158th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-158-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-157-a"],
            stages: [
                {symbol: "@158-inf", year: "1918", title: "158th Infantry", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@2-158-inf", year: "1918", title: "2nd Battalion", sub: "158th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-158-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-157-a"],
            stages: [
                {symbol: "@158-inf", year: "1918", title: "158th Infantry", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@2-158-inf", year: "1918", title: "2nd Battalion", sub: "158th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-158-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-157-a"],
            stages: [
                {symbol: "@158-inf", year: "1918", title: "158th Infantry", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@2-158-inf", year: "1918", title: "2nd Battalion", sub: "158th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-158-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-157-a"],
            stages: [
                {symbol: "@158-inf", year: "1918", title: "158th Infantry", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@2-158-inf", year: "1918", title: "2nd Battalion", sub: "158th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-158-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-157-a"],
            stages: [
                {symbol: "@158-inf", year: "1918", title: "158th Infantry", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@3-158-inf", year: "1918", title: "3rd Battalion", sub: "158th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-158-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-157-a"],
            stages: [
                {symbol: "@158-inf", year: "1918", title: "158th Infantry", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@3-158-inf", year: "1918", title: "3rd Battalion", sub: "158th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-158-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-157-a"],
            stages: [
                {symbol: "@158-inf", year: "1918", title: "158th Infantry", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@3-158-inf", year: "1918", title: "3rd Battalion", sub: "158th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-158-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-157-a"],
            stages: [
                {symbol: "@158-inf", year: "1918", title: "158th Infantry", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@3-158-inf", year: "1918", title: "3rd Battalion", sub: "158th Infantry", ref: source[0]}
              ],
            ref: source[17]
          }
        ],
        related: ["157-inf", "144-mg"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[18], "U.S. Army · 158th Infantry lineage and honors"],
          [source[5], "Army War College · Chelles"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"],
          [source[17], "AEF organization tables · 1918"],
          [source[19], "1st Arizona Infantry · May 1916"]
        ]
      },
      "144-mg": {
        name: "144th Machine Gun Battalion",
        origin: "1st New Mexico Infantry",
        stages: [
          {symbol: "NM.48.inf.reg.1", year: "May 1916", title: "1st New Mexico Infantry", sub: "Columbus · Mexican border", ref: source[20]},
          {symbol: "NM.48.inf.bn.3.1", year: "Oct 1917", title: "3rd Battalion and MG Company", sub: "1st New Mexico Infantry", ref: source[1]},
          {symbol: "@144-mg", year: "1918", title: "144th Machine Gun Battalion", sub: "79th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["New Mexico’s 3rd Battalion", "The regiment assembled at Albuquerque and reached Camp Kearny on 19 October. General Orders No. 23 divided it four days later. The 3rd Battalion and regimental machine gun company went to the 144th under Major Etienne de P. Bujac."],
          ["Chelles", "The battalion accompanied the 158th Infantry to the First Army’s regional replacement depot at the end of October 1918."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "144-mg-a",
            label: "Company A",
            station: "144th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["157-inf-mg"],
            stages: [
                {symbol: "@144-mg", year: "1918", title: "144th Machine Gun Battalion", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "144-mg-b",
            label: "Company B",
            station: "144th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["157-inf-mg"],
            stages: [
                {symbol: "@144-mg", year: "1918", title: "144th Machine Gun Battalion", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "144-mg-c",
            label: "Company C",
            station: "144th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["157-inf-mg"],
            stages: [
                {symbol: "@144-mg", year: "1918", title: "144th Machine Gun Battalion", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "144-mg-d",
            label: "Company D",
            station: "144th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["157-inf-mg"],
            stages: [
                {symbol: "@144-mg", year: "1918", title: "144th Machine Gun Battalion", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[17]
          }
        ],
        related: ["157-inf", "158-inf"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[21], "Division history · 144th Machine Gun Battalion"],
          [source[5], "Army War College · Replacement depots"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"],
          [source[17], "AEF organization tables · 1918"],
          [source[20], "1st New Mexico Infantry · May 1916"]
        ]
      },
      "brigade-2": {
        name: "80th Infantry Brigade",
        origin: "1st California Brigade",
        stages: [
          {symbol: "CA.48.inf.bde.1", year: "June 1916", title: "1st California Brigade", sub: "Sacramento to Nogales", ref: source[22]},
          {symbol: "CA.48.inf.bde.80", year: "24 Sept 1917", title: "80th Infantry Brigade", sub: "Camp Kearny · California", ref: source[23]},
          {symbol: "@brigade-2", year: "1918", title: "80th Infantry Brigade", sub: "40th Division", ref: source[0]}
        ],
        body: [
          ["The California brigade", "The brigade served at Nogales in 1916. At Camp Kearny, the 5th and 7th California Infantry absorbed different parts of the 2nd. The rest of the brigade came from the California cavalry."],
          ["Separate assignments", "The 159th Infantry went to the II Corps depot near Saleux. The 160th and 145th Machine Gun Battalion traveled toward Saint-Dizier. Brigade headquarters demobilized on 27 April 1919."],
          ["1918 organization", "159th Infantry, 160th Infantry and the 145th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[24], "Division history · 80th Brigade movements"],
          [source[14], "Army War College · Return to California"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"],
          [source[22], "1st California Brigade · June 1916"],
          [source[23], "80th Infantry Brigade · 24 Sept 1917"]
        ]
      },
      "159-inf": {
        name: "159th Infantry",
        origin: "5th California Infantry",
        stages: [
          {symbol: "CA.48.inf.reg.5", year: "1916", title: "5th California Infantry", sub: "Nogales · Border duty", ref: source[25]},
          {symbol: "CA.48.inf.reg.5+2", year: "1917", title: "5th and part of 2nd California", sub: "Six companies from the 2nd", ref: source[25]},
          {symbol: "@159-inf", year: "1918", title: "159th Infantry", sub: "80th Infantry Brigade", ref: source[0]},
          {symbol: "CA.48.inf.reg.159", year: "14 June 1922", title: "159th Infantry", sub: "Headquarters · Berkeley", ref: source[26]}
        ],
        body: [
          ["San Francisco Bay area", "The 5th California provided the foundation. Six companies of the 2nd joined it. Recruits from Camps Funston and Lewis brought the new regiment to strength. The towns below follow the company list in the division’s history."],
          ["France and California", "The 159th and 143rd Machine Gun Battalion trained replacements near Saleux. After demobilization at the Presidio on 1 May 1919, California rebuilt the regiment from separate companies."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "159-inf-hq",
            label: "HQ Company",
            station: "Oakland",
            group: "Regimental companies",
            info: description["157-inf-hq"],
            history: "The division’s history lists Oakland as the home station of Headquarters Company in the 159th Infantry.",
            stages: [
                {symbol: "CA.48.hq.co..159", year: "1917", title: "Headquarters Company", sub: "Oakland", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "159-inf-mg",
            label: "Machine Gun Company",
            station: "San Francisco",
            group: "Regimental companies",
            info: description["157-inf-mg"],
            history: "The division’s history lists San Francisco as the home station of Machine Gun Company in the 159th Infantry.",
            stages: [
                {symbol: "CA.48.mg.co..159", year: "1917", title: "Machine Gun Company", sub: "San Francisco", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "159-inf-supply",
            label: "Supply Company",
            station: "Regimental supply",
            group: "Regimental companies",
            info: description["157-inf-supply"],
            history: "The regiment selected men from its other companies to organize the supply company.",
            stages: [
                {symbol: "CA.48.sup.co..159", year: "1917", title: "Supply Company", sub: "Regimental transfers", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "1-159-a",
            label: "Company A",
            station: "Oakland",
            group: "1st Battalion",
            info: description["1-157-a"],
            history: "The division’s history lists Oakland as the home station of Company A in the 159th Infantry.",
            stages: [
                {symbol: "CA.48.inf.co.A.159", year: "1917", title: "Company A", sub: "Oakland", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "1-159-b",
            label: "Company B",
            station: "San Jose",
            group: "1st Battalion",
            info: description["1-157-a"],
            history: "The division’s history lists San Jose as the home station of Company B in the 159th Infantry.",
            stages: [
                {symbol: "CA.48.inf.co.B.159", year: "1917", title: "Company B", sub: "San Jose", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "1-159-c",
            label: "Company C",
            station: "Berkeley",
            group: "1st Battalion",
            info: description["1-157-a"],
            history: "The division’s history lists Berkeley as the home station of Company C in the 159th Infantry.",
            stages: [
                {symbol: "CA.48.inf.co.C.159", year: "1917", title: "Company C", sub: "Berkeley", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "1-159-d",
            label: "Company D",
            station: "San Rafael",
            group: "1st Battalion",
            info: description["1-157-a"],
            history: "The division’s history lists San Rafael as the home station of Company D in the 159th Infantry.",
            stages: [
                {symbol: "CA.48.inf.co.D.159", year: "1917", title: "Company D", sub: "San Rafael", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "2-159-e",
            label: "Company E",
            station: "Santa Rosa",
            group: "2nd Battalion",
            info: description["1-157-a"],
            history: "The division’s history lists Santa Rosa as the home station of Company E in the 159th Infantry.",
            stages: [
                {symbol: "CA.48.inf.co.E.159", year: "1917", title: "Company E", sub: "Santa Rosa", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "2-159-f",
            label: "Company F",
            station: "Oakland",
            group: "2nd Battalion",
            info: description["1-157-a"],
            history: "The division’s history lists Oakland as the home station of Company F in the 159th Infantry.",
            stages: [
                {symbol: "CA.48.inf.co.F.159", year: "1917", title: "Company F", sub: "Oakland", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "2-159-g",
            label: "Company G",
            station: "Alameda",
            group: "2nd Battalion",
            info: description["1-157-a"],
            history: "The division’s history lists Alameda as the home station of Company G in the 159th Infantry.",
            stages: [
                {symbol: "CA.48.inf.co.G.159", year: "1917", title: "Company G", sub: "Alameda", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "2-159-h",
            label: "Company H",
            station: "Hayward",
            group: "2nd Battalion",
            info: description["1-157-a"],
            history: "The division’s history lists Hayward as the home station of Company H in the 159th Infantry.",
            stages: [
                {symbol: "CA.48.inf.co.H.159", year: "1917", title: "Company H", sub: "Hayward", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "3-159-i",
            label: "Company I",
            station: "Livermore",
            group: "3rd Battalion",
            info: description["1-157-a"],
            history: "The division’s history lists Livermore as the home station of Company I in the 159th Infantry.",
            stages: [
                {symbol: "CA.48.inf.co.I.159", year: "1917", title: "Company I", sub: "Livermore", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "3-159-k",
            label: "Company K",
            station: "Petaluma",
            group: "3rd Battalion",
            info: description["1-157-a"],
            history: "The division’s history lists Petaluma as the home station of Company K in the 159th Infantry.",
            stages: [
                {symbol: "CA.48.inf.co.K.159", year: "1917", title: "Company K", sub: "Petaluma", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "3-159-l",
            label: "Company L",
            station: "Palo Alto",
            group: "3rd Battalion",
            info: description["1-157-a"],
            history: "The division’s history lists Palo Alto as the home station of Company L in the 159th Infantry.",
            stages: [
                {symbol: "CA.48.inf.co.L.159", year: "1917", title: "Company L", sub: "Palo Alto", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "3-159-m",
            label: "Company M",
            station: "San Jose",
            group: "3rd Battalion",
            info: description["1-157-a"],
            history: "The division’s history lists San Jose as the home station of Company M in the 159th Infantry.",
            stages: [
                {symbol: "CA.48.inf.co.M.159", year: "1917", title: "Company M", sub: "San Jose", ref: source[25]}
              ],
            ref: source[25]
          }
        ],
        related: ["160-inf", "145-mg"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[25], "Sunshine Division · Company towns, 159th Infantry"],
          [source[5], "Army War College · II Corps depot"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"],
          [source[17], "AEF organization tables · 1918"],
          [source[26], "159th Infantry · 14 June 1922"]
        ]
      },
      "160-inf": {
        name: "160th Infantry",
        origin: "7th Infantry Battalion",
        stages: [
          {symbol: "CA.38.inf.bn.7", year: "22 July 1885", title: "7th Infantry Battalion", sub: "Southern California", ref: source[27]},
          {symbol: "CA.45.inf.reg.7", year: "May 1898", title: "7th California Volunteers", sub: "Presidio of San Francisco", ref: source[27]},
          {symbol: "CA.48.inf.reg.7+2", year: "1917", title: "7th and part of 2nd California", sub: "2nd Battalion, Companies L and M, medical detachment", ref: source[27]},
          {symbol: "@160-inf", year: "1918", title: "160th Infantry", sub: "80th Infantry Brigade", ref: source[0]},
          {symbol: "CA.48.inf.reg.160", year: "31 Jan 1922", title: "160th Infantry", sub: "Headquarters · Los Angeles", ref: source[27]}
        ],
        body: [
          ["Los Angeles and the 7th", "The division history traces the Los Angeles nucleus to the Eagle Corps. The 7th Battalion expanded into a regiment in 1888 and consolidated with the 9th in 1895. It served at Nogales in 1916."],
          ["Consolidation", "The 7th took in six companies and the medical detachment of the 2nd California between September and November 1917. The division history identifies both home stations for Companies E through H."],
          ["2 November 1918", "The brigade recorded the 160th in the Marne department, with its battalions in separate towns. The regiment demobilized at Camp Kearny on 7 May 1919."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "160-inf-hq",
            label: "HQ Company",
            station: "Los Angeles",
            group: "Regimental companies",
            info: description["157-inf-hq"],
            history: "The division’s history lists Los Angeles as the home station of Headquarters Company in the 160th Infantry.",
            stages: [
                {symbol: "CA.48.hq.co..160", year: "1917", title: "Headquarters Company", sub: "Los Angeles", ref: source[28]}
              ],
            ref: source[28]
          },
          {
            id: "160-inf-mg",
            label: "Machine Gun Company",
            station: "Los Angeles",
            group: "Regimental companies",
            info: description["157-inf-mg"],
            history: "The division’s history lists Los Angeles as the home station of Machine Gun Company in the 160th Infantry.",
            stages: [
                {symbol: "CA.48.mg.co..160", year: "1917", title: "Machine Gun Company", sub: "Los Angeles", ref: source[28]}
              ],
            ref: source[28]
          },
          {
            id: "160-inf-supply",
            label: "Supply Company",
            station: "Los Angeles",
            group: "Regimental companies",
            info: description["157-inf-supply"],
            history: "The division’s history lists Los Angeles as the home station of Supply Company in the 160th Infantry.",
            stages: [
                {symbol: "CA.48.sup.co..160", year: "1917", title: "Supply Company", sub: "Los Angeles", ref: source[28]}
              ],
            ref: source[28]
          },
          {
            id: "1-160-a",
            label: "Company A",
            station: "Los Angeles",
            group: "1st Battalion",
            info: description["1-157-a"],
            history: "The division’s history lists Los Angeles as the home station of Company A in the 160th Infantry.",
            stages: [
                {symbol: "CA.48.inf.co.A.160", year: "1917", title: "Company A", sub: "Los Angeles", ref: source[28]}
              ],
            ref: source[28]
          },
          {
            id: "1-160-b",
            label: "Company B",
            station: "Los Angeles",
            group: "1st Battalion",
            info: description["1-157-a"],
            history: "The division’s history lists Los Angeles as the home station of Company B in the 160th Infantry.",
            stages: [
                {symbol: "CA.48.inf.co.B.160", year: "1917", title: "Company B", sub: "Los Angeles", ref: source[28]}
              ],
            ref: source[28]
          },
          {
            id: "1-160-c",
            label: "Company C",
            station: "Los Angeles",
            group: "1st Battalion",
            info: description["1-157-a"],
            history: "The division’s history lists Los Angeles as the home station of Company C in the 160th Infantry.",
            stages: [
                {symbol: "CA.48.inf.co.C.160", year: "1917", title: "Company C", sub: "Los Angeles", ref: source[28]}
              ],
            ref: source[28]
          },
          {
            id: "1-160-d",
            label: "Company D",
            station: "Pomona",
            group: "1st Battalion",
            info: description["1-157-a"],
            history: "The division’s history lists Pomona as the home station of Company D in the 160th Infantry.",
            stages: [
                {symbol: "CA.48.inf.co.D.160", year: "1917", title: "Company D", sub: "Pomona", ref: source[28]}
              ],
            ref: source[28]
          },
          {
            id: "2-160-e",
            label: "Company E",
            station: "Santa Monica and Sacramento",
            group: "2nd Battalion",
            info: description["1-157-a"],
            history: "The 7th California’s Company E came from Santa Monica. The 2nd California contributed its Company E from Sacramento.",
            stages: [
                {symbol: "CA.48.inf.co.E.7+2", year: "1917", title: "Company E · 7th and 2nd", sub: "Santa Monica and Sacramento", ref: source[28]}
              ],
            ref: source[28]
          },
          {
            id: "2-160-f",
            label: "Company F",
            station: "Los Angeles and Woodland",
            group: "2nd Battalion",
            info: description["1-157-a"],
            history: "The 7th California’s Company F came from Los Angeles. The 2nd California contributed its Company F from Woodland.",
            stages: [
                {symbol: "CA.48.inf.co.F.7+2", year: "1917", title: "Company F · 7th and 2nd", sub: "Los Angeles and Woodland", ref: source[28]}
              ],
            ref: source[28]
          },
          {
            id: "2-160-g",
            label: "Company G",
            station: "Redlands and Sacramento",
            group: "2nd Battalion",
            info: description["1-157-a"],
            history: "The 7th California’s Company G came from Redlands. The 2nd California contributed its Company G from Sacramento.",
            stages: [
                {symbol: "CA.48.inf.co.G.7+2", year: "1917", title: "Company G · 7th and 2nd", sub: "Redlands and Sacramento", ref: source[28]}
              ],
            ref: source[28]
          },
          {
            id: "2-160-h",
            label: "Company H",
            station: "Long Beach and Red Bluff",
            group: "2nd Battalion",
            info: description["1-157-a"],
            history: "The 7th California’s Company H came from Long Beach. The 2nd California contributed its Company H from Red Bluff.",
            stages: [
                {symbol: "CA.48.inf.co.H.7+2", year: "1917", title: "Company H · 7th and 2nd", sub: "Long Beach and Red Bluff", ref: source[28]}
              ],
            ref: source[28]
          },
          {
            id: "3-160-i",
            label: "Company I",
            station: "Pasadena",
            group: "3rd Battalion",
            info: description["1-157-a"],
            history: "The division’s history lists Pasadena as the home station of Company I in the 160th Infantry.",
            stages: [
                {symbol: "CA.48.inf.co.I.160", year: "1917", title: "Company I", sub: "Pasadena", ref: source[28]}
              ],
            ref: source[28]
          },
          {
            id: "3-160-k",
            label: "Company K",
            station: "San Bernardino",
            group: "3rd Battalion",
            info: description["1-157-a"],
            history: "The division’s history lists San Bernardino as the home station of Company K in the 160th Infantry.",
            stages: [
                {symbol: "CA.48.inf.co.K.160", year: "1917", title: "Company K", sub: "San Bernardino", ref: source[28]}
              ],
            ref: source[28]
          },
          {
            id: "3-160-l",
            label: "Company L",
            station: "Santa Ana",
            group: "3rd Battalion",
            info: description["1-157-a"],
            history: "The division’s history lists Santa Ana as the home station of Company L in the 160th Infantry.",
            stages: [
                {symbol: "CA.48.inf.co.L.160", year: "1917", title: "Company L", sub: "Santa Ana", ref: source[28]}
              ],
            ref: source[28]
          },
          {
            id: "3-160-m",
            label: "Company M",
            station: "Riverside",
            group: "3rd Battalion",
            info: description["1-157-a"],
            history: "The division’s history lists Riverside as the home station of Company M in the 160th Infantry.",
            stages: [
                {symbol: "CA.48.inf.co.M.160", year: "1917", title: "Company M", sub: "Riverside", ref: source[28]}
              ],
            ref: source[28]
          }
        ],
        related: ["159-inf", "145-mg"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[28], "Sunshine Division · Company towns, 160th Infantry"],
          [source[24], "80th Brigade · Billets in France"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"],
          [source[17], "AEF organization tables · 1918"],
          [source[27], "7th Infantry Battalion · 22 July 1885"]
        ]
      },
      "145-mg": {
        name: "145th Machine Gun Battalion",
        origin: "1st Separate Squadron",
        stages: [
          {symbol: "CA.48.cav.bn.1", year: "1916", title: "1st Separate Squadron", sub: "California Cavalry", ref: source[22]},
          {symbol: "CA.48.cav.bn.1", year: "1917", title: "Troops A, B, C and MG Troop", sub: "1st California Cavalry", ref: source[1]},
          {symbol: "@145-mg", year: "1918", title: "145th Machine Gun Battalion", sub: "80th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Dismounted cavalry", "The California squadron divided at Camp Kearny. Troop D became the headquarters troop. The other three lettered troops and the machine gun troop formed the 145th. The Salinas troop changed letters during the conversion."],
          ["November 1918", "The battalion reached Baudonvilliers on 2 November after moving east from La Guerche."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "145-mg-a",
            label: "Company A",
            station: "145th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["157-inf-mg"],
            stages: [
                {symbol: "@145-mg", year: "1918", title: "145th Machine Gun Battalion", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "145-mg-b",
            label: "Company B",
            station: "Salinas · California",
            group: "Machine gun companies",
            info: description["157-inf-mg"],
            history: "After service on the Mexican border in 1916, Troop C became Company B of the 145th Machine Gun Battalion on 3 October 1917.",
            stages: [
                {symbol: "CA.44.cav.co.C", year: "5 Aug 1895", title: "Troop C", sub: "Salinas · California Cavalry", ref: source[29]},
                {symbol: "CA.48.cav.co.C.1", year: "1911–17", title: "Troop C", sub: "1st Squadron · California", ref: source[29]}
              ],
            ref: source[29]
          },
          {
            id: "145-mg-c",
            label: "Company C",
            station: "145th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["157-inf-mg"],
            stages: [
                {symbol: "@145-mg", year: "1918", title: "145th Machine Gun Battalion", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "145-mg-d",
            label: "Company D",
            station: "145th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["157-inf-mg"],
            stages: [
                {symbol: "@145-mg", year: "1918", title: "145th Machine Gun Battalion", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[17]
          }
        ],
        related: ["159-inf", "160-inf"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[29], "California military museum · Salinas cavalry lineage"],
          [source[24], "80th Brigade · Movement east"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"],
          [source[17], "AEF organization tables · 1918"],
          [source[22], "1st Separate Squadron · 1916"]
        ]
      },
      "artillery": {
        name: "65th Field Artillery Brigade",
        origin: "California and Utah artillery",
        stages: [
          {symbol: "CA+UT.48.art.unit", year: "Aug 1917", title: "California and Utah artillery", sub: "Three Guard regiments", ref: source[7]},
          {symbol: "@artillery", year: "1918", title: "65th Field Artillery Brigade", sub: "40th Division", ref: source[0]}
        ],
        body: [
          ["Three calibers", "The 1st and 2nd California became the 143rd and 144th. The 1st Utah became the 145th. A Colorado machine gun company provided the trench mortar battery."],
          ["Camp de Souge", "The brigade trained separately in France while the rest of the division organized replacement depots. Its units sailed from Bordeaux in December 1918. Brigade headquarters demobilized at Camp Lewis on 30 June 1919."],
          ["1918 organization", "143rd Field Artillery, 144th Field Artillery, 145th Field Artillery and the 115th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[30], "Division history · 65th Field Artillery Brigade"],
          [source[5], "Army War College · Brigade embarkation"],
          [source[14], "Army War College · Demobilization"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"]
        ]
      },
      "143-fa": {
        name: "143rd Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "CA.48.art.bn.1", year: "20 Dec 1912", title: "1st Field Artillery Battalion", sub: "Oakland · California", ref: source[31]},
          {symbol: "CA.48.art.reg.1", year: "3 Aug 1917", title: "1st California Field Artillery", sub: "Expanded to regimental strength", ref: source[31]},
          {symbol: "@143-fa", year: "1918", title: "143rd Field Artillery", sub: "75 mm guns · 65th Field Artillery Brigade", ref: source[0]},
          {symbol: "CA.48.art.bn.1", year: "1 Nov 1921", title: "1st Separate Battalion", sub: "Oakland · California Field Artillery", ref: source[31]}
        ],
        body: [
          ["Oakland", "The state combined existing units under a battalion headquarters in Oakland. The battalion entered federal service in June 1916, expanded into a regiment in August 1917 and became the 143rd on 24 September."],
          ["Return", "The regiment demobilized at the Presidio of San Francisco on 28 January 1919. California revived the organization in Oakland as a separate battalion."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "143-fa-hq",
            label: "HQ Company",
            station: "143rd Field Artillery",
            group: "Regimental companies",
            info: description["143-fa-hq"],
            stages: [
                {symbol: "@143-fa", year: "1918", title: "143rd Field Artillery", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[32]
          },
          {
            id: "143-fa-supply",
            label: "Supply Company",
            station: "143rd Field Artillery",
            group: "Regimental companies",
            info: description["143-fa-supply"],
            stages: [
                {symbol: "@143-fa", year: "1918", title: "143rd Field Artillery", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[32]
          },
          {
            id: "1-143-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-143-fa-a"],
            stages: [
                {symbol: "@143-fa", year: "1918", title: "143rd Field Artillery", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@1-143-fa", year: "1918", title: "1st Battalion", sub: "143rd Field Artillery", ref: source[0]}
              ],
            ref: source[32]
          },
          {
            id: "1-143-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-143-fa-a"],
            stages: [
                {symbol: "@143-fa", year: "1918", title: "143rd Field Artillery", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@1-143-fa", year: "1918", title: "1st Battalion", sub: "143rd Field Artillery", ref: source[0]}
              ],
            ref: source[32]
          },
          {
            id: "1-143-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-143-fa-a"],
            stages: [
                {symbol: "@143-fa", year: "1918", title: "143rd Field Artillery", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@1-143-fa", year: "1918", title: "1st Battalion", sub: "143rd Field Artillery", ref: source[0]}
              ],
            ref: source[32]
          },
          {
            id: "2-143-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-143-fa-a"],
            stages: [
                {symbol: "@143-fa", year: "1918", title: "143rd Field Artillery", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@2-143-fa", year: "1918", title: "2nd Battalion", sub: "143rd Field Artillery", ref: source[0]}
              ],
            ref: source[32]
          },
          {
            id: "2-143-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-143-fa-a"],
            stages: [
                {symbol: "@143-fa", year: "1918", title: "143rd Field Artillery", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@2-143-fa", year: "1918", title: "2nd Battalion", sub: "143rd Field Artillery", ref: source[0]}
              ],
            ref: source[32]
          },
          {
            id: "2-143-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-143-fa-a"],
            stages: [
                {symbol: "@143-fa", year: "1918", title: "143rd Field Artillery", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@2-143-fa", year: "1918", title: "2nd Battalion", sub: "143rd Field Artillery", ref: source[0]}
              ],
            ref: source[32]
          }
        ],
        related: ["144-fa", "145-fa", "115-mortar"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"],
          [source[32], "AEF organization tables · 1918"],
          [source[31], "1st Field Artillery Battalion · 20 Dec 1912"]
        ]
      },
      "144-fa": {
        name: "144th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "CA.48.art.reg.2", year: "Aug 1917", title: "2nd California Field Artillery", sub: "California National Guard", ref: source[1]},
          {symbol: "@144-fa", year: "1918", title: "144th Field Artillery", sub: "155 mm howitzers · 65th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["California’s second regiment", "The 2nd California Field Artillery became the 144th in the 65th Brigade. Its heavy batteries trained in France at Camp de Souge."],
          ["Santa Barbara branch", "The Army’s later 144th Field Artillery certificate follows the wartime Battery C. It records that battery’s return to Santa Barbara as Battery E of the 143rd in 1930."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "144-fa-hq",
            label: "HQ Company",
            station: "144th Field Artillery",
            group: "Regimental companies",
            info: description["143-fa-hq"],
            stages: [
                {symbol: "@144-fa", year: "1918", title: "144th Field Artillery", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[32]
          },
          {
            id: "144-fa-supply",
            label: "Supply Company",
            station: "144th Field Artillery",
            group: "Regimental companies",
            info: description["143-fa-supply"],
            stages: [
                {symbol: "@144-fa", year: "1918", title: "144th Field Artillery", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[32]
          },
          {
            id: "1-144-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-144-fa-a"],
            stages: [
                {symbol: "@144-fa", year: "1918", title: "144th Field Artillery", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@1-144-fa", year: "1918", title: "1st Battalion", sub: "144th Field Artillery", ref: source[0]}
              ],
            ref: source[32]
          },
          {
            id: "1-144-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-144-fa-a"],
            stages: [
                {symbol: "@144-fa", year: "1918", title: "144th Field Artillery", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@1-144-fa", year: "1918", title: "1st Battalion", sub: "144th Field Artillery", ref: source[0]}
              ],
            ref: source[32]
          },
          {
            id: "2-144-fa-c",
            label: "Battery C",
            station: "Santa Barbara · California",
            group: "2nd Battalion",
            info: description["1-144-fa-a"],
            history: "The battery entered the federal draft two days after organization. It kept its letter in the 144th and demobilized at San Francisco on 29 January 1919.",
            stages: [
                {symbol: "CA.48.art.co.C.2", year: "3 Aug 1917", title: "Battery C", sub: "Santa Barbara · 2nd California", ref: source[33]},
                {symbol: "CA.48.art.co.C.144", year: "24 Sept 1917", title: "Battery C", sub: "144th Field Artillery", ref: source[33]}
              ],
            ref: source[33]
          },
          {
            id: "2-144-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-144-fa-a"],
            stages: [
                {symbol: "@144-fa", year: "1918", title: "144th Field Artillery", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@2-144-fa", year: "1918", title: "2nd Battalion", sub: "144th Field Artillery", ref: source[0]}
              ],
            ref: source[32]
          },
          {
            id: "3-144-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-144-fa-a"],
            stages: [
                {symbol: "@144-fa", year: "1918", title: "144th Field Artillery", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@3-144-fa", year: "1918", title: "3rd Battalion", sub: "144th Field Artillery", ref: source[0]}
              ],
            ref: source[32]
          },
          {
            id: "3-144-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-144-fa-a"],
            stages: [
                {symbol: "@144-fa", year: "1918", title: "144th Field Artillery", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@3-144-fa", year: "1918", title: "3rd Battalion", sub: "144th Field Artillery", ref: source[0]}
              ],
            ref: source[32]
          }
        ],
        related: ["143-fa", "145-fa", "115-mortar"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[33], "Army lineage series · Santa Barbara battery"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"],
          [source[32], "AEF organization tables · 1918"]
        ]
      },
      "145-fa": {
        name: "145th Field Artillery",
        origin: "4.7-inch guns",
        stages: [
          {symbol: "UT.44.art.co.A", year: "March 1894", title: "Light Battery A", sub: "Salt Lake City · Utah", ref: source[34]},
          {symbol: "UT.45.art.co.AB", year: "May 1898", title: "Batteries A and B", sub: "Utah Volunteer Artillery", ref: source[34]},
          {symbol: "UT.48.art.reg.1", year: "June–July 1917", title: "1st Utah Field Artillery", sub: "Artillery and 1st Utah Cavalry", ref: source[34]},
          {symbol: "@145-fa", year: "1918", title: "145th Field Artillery", sub: "4.7-inch guns · 65th Field Artillery Brigade", ref: source[0]},
          {symbol: "UT.48.art.reg.145", year: "11 Oct 1921", title: "145th Field Artillery", sub: "Utah · 40th Division", ref: source[35]}
        ],
        body: [
          ["From a territorial battery", "The Utah volunteers returned to state service through Company C of the 1st Utah Infantry in 1900. That company converted back to artillery in September. Battery A served at Fort Douglas in 1916."],
          ["3 October 1917", "The battery and 1st Utah Cavalry formed the 1st Field Artillery that summer. It took the number 145 in October. The Army demobilized the regiment at Logan in January 1919 and reconstituted it in 1921 without the former cavalry."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 4.7-inch guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "145-fa-hq",
            label: "HQ Company",
            station: "145th Field Artillery",
            group: "Regimental companies",
            info: description["143-fa-hq"],
            stages: [
                {symbol: "@145-fa", year: "1918", title: "145th Field Artillery", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[32]
          },
          {
            id: "145-fa-supply",
            label: "Supply Company",
            station: "145th Field Artillery",
            group: "Regimental companies",
            info: description["143-fa-supply"],
            stages: [
                {symbol: "@145-fa", year: "1918", title: "145th Field Artillery", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[32]
          },
          {
            id: "1-145-fa-a",
            label: "Battery A",
            station: "4.7-inch guns",
            group: "1st Battalion",
            info: description["1-145-fa-a"],
            stages: [
                {symbol: "@145-fa", year: "1918", title: "145th Field Artillery", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@1-145-fa", year: "1918", title: "1st Battalion", sub: "145th Field Artillery", ref: source[0]}
              ],
            ref: source[32]
          },
          {
            id: "1-145-fa-b",
            label: "Battery B",
            station: "4.7-inch guns",
            group: "1st Battalion",
            info: description["1-145-fa-a"],
            stages: [
                {symbol: "@145-fa", year: "1918", title: "145th Field Artillery", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@1-145-fa", year: "1918", title: "1st Battalion", sub: "145th Field Artillery", ref: source[0]}
              ],
            ref: source[32]
          },
          {
            id: "2-145-fa-c",
            label: "Battery C",
            station: "4.7-inch guns",
            group: "2nd Battalion",
            info: description["1-145-fa-a"],
            stages: [
                {symbol: "@145-fa", year: "1918", title: "145th Field Artillery", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@2-145-fa", year: "1918", title: "2nd Battalion", sub: "145th Field Artillery", ref: source[0]}
              ],
            ref: source[32]
          },
          {
            id: "2-145-fa-d",
            label: "Battery D",
            station: "4.7-inch guns",
            group: "2nd Battalion",
            info: description["1-145-fa-a"],
            stages: [
                {symbol: "@145-fa", year: "1918", title: "145th Field Artillery", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@2-145-fa", year: "1918", title: "2nd Battalion", sub: "145th Field Artillery", ref: source[0]}
              ],
            ref: source[32]
          },
          {
            id: "3-145-fa-e",
            label: "Battery E",
            station: "4.7-inch guns",
            group: "3rd Battalion",
            info: description["1-145-fa-a"],
            stages: [
                {symbol: "@145-fa", year: "1918", title: "145th Field Artillery", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@3-145-fa", year: "1918", title: "3rd Battalion", sub: "145th Field Artillery", ref: source[0]}
              ],
            ref: source[32]
          },
          {
            id: "3-145-fa-f",
            label: "Battery F",
            station: "4.7-inch guns",
            group: "3rd Battalion",
            info: description["1-145-fa-a"],
            stages: [
                {symbol: "@145-fa", year: "1918", title: "145th Field Artillery", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@3-145-fa", year: "1918", title: "3rd Battalion", sub: "145th Field Artillery", ref: source[0]}
              ],
            ref: source[32]
          }
        ],
        related: ["143-fa", "144-fa", "115-mortar"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"],
          [source[32], "AEF organization tables · 1918"],
          [source[34], "Light Battery A · March 1894"],
          [source[35], "145th Field Artillery · 11 Oct 1921"]
        ]
      },
      "115-mortar": {
        name: "115th Trench Mortar Battery",
        origin: "Machine Gun Company",
        stages: [
          {symbol: "CO.48.mg.co..2", year: "1917", title: "Machine Gun Company", sub: "2nd Colorado Infantry", ref: source[1]},
          {symbol: "@115-mortar", year: "1918", title: "115th Trench Mortar Battery", sub: "65th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Colorado’s machine gunners", "The regiment split among three organizations. Its machine gun company converted to trench mortars while its rifle battalions furnished the ammunition and supply trains."]
        ],
        caption: "",
        rows: [
          {
            id: "115-mortar-battery",
            label: "Mortar Battery",
            station: "2nd Colorado Infantry",
            group: "Wartime organization",
            info: description["115-mortar-battery"],
            history: "The 2nd Colorado’s machine gun company joined the 65th Field Artillery Brigade as its trench mortar battery.",
            stages: [
                {symbol: "CO.48.mg.co..2", year: "1917", title: "Machine Gun Company", sub: "2nd Colorado Infantry", ref: source[1]}
              ],
            ref: source[1]
          }
        ],
        related: ["143-fa", "144-fa", "145-fa"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"],
          [source[32], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "40th Division",
        stages: [
          {symbol: "US.48.inf.div.40", year: "25 Aug 1917", title: "40th Division", sub: "Camp Kearny · California", ref: source[4]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "40th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Three different routes", "The 143rd Machine Gun Battalion joined the 159th Infantry near Saleux. The engineers moved to VI Corps, while the signal battalion went first to a school and then to Second Army."]
        ],
        rows: [],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[5], "Army War College · Detached units"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"],
          [source[4], "40th Division · 25 Aug 1917"]
        ]
      },
      "143-mg": {
        name: "143rd Machine Gun Battalion",
        origin: "1st New Mexico Infantry",
        stages: [
          {symbol: "NM.48.inf.reg.1", year: "May 1916", title: "1st New Mexico Infantry", sub: "Columbus · Mexican border", ref: source[20]},
          {symbol: "NM.48.inf.bn.1+2.1", year: "Oct 1917", title: "1st and 2nd Battalions", sub: "1st New Mexico Infantry", ref: source[1]},
          {symbol: "@143-mg", year: "1918", title: "143rd Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["From the border to Camp Kearny", "The two battalions served on the Mexican border from May 1916 to April 1917. After another call to service, they assembled at Albuquerque and went to California. They furnished the divisional machine gun battalion."],
          ["31 October 1918", "The 143rd and the 159th Infantry went to the Saleux area to form a regional depot for II Corps."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "143-mg-a",
            label: "Company A",
            station: "143rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["143-mg-a"],
            stages: [
                {symbol: "@143-mg", year: "1918", title: "143rd Machine Gun Battalion", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "143-mg-b",
            label: "Company B",
            station: "143rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["143-mg-a"],
            stages: [
                {symbol: "@143-mg", year: "1918", title: "143rd Machine Gun Battalion", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[17]
          }
        ],
        related: ["115-eng", "115-sig"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[36], "Division history · New Mexico battalions"],
          [source[5], "Army War College · Saleux"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"],
          [source[17], "AEF organization tables · 1918"],
          [source[20], "1st New Mexico Infantry · May 1916"]
        ]
      },
      "115-eng": {
        name: "115th Engineers",
        origin: "1st Colorado Engineer Battalion",
        stages: [
          {symbol: "CO.48.eng.bn.1", year: "1917", title: "1st Colorado Engineer Battalion", sub: "Colorado National Guard", ref: source[1]},
          {symbol: "CO.48.eng.reg.115", year: "Autumn 1917", title: "115th Engineers", sub: "Troop E and recruits joined the engineers", ref: source[22]},
          {symbol: "@115-eng", year: "1918", title: "115th Engineers", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["A cavalry contribution", "Troop E of the 1st Colorado Cavalry joined the Colorado engineers. Most of its parent regiment went to the 157th Infantry. Col. George B. Pillsbury commanded the engineers at Camp Kearny."],
          ["27 September 1918", "The regiment and its train left the depot division for VI Corps. Some engineers returned to New York as late as 19 July 1919."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-115-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-115-eng-a"],
            stages: [
                {symbol: "@115-eng", year: "1918", title: "115th Engineers", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@1-115-eng", year: "1918", title: "1st Battalion", sub: "115th Engineers", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-115-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-115-eng-a"],
            stages: [
                {symbol: "@115-eng", year: "1918", title: "115th Engineers", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@1-115-eng", year: "1918", title: "1st Battalion", sub: "115th Engineers", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-115-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-115-eng-a"],
            stages: [
                {symbol: "@115-eng", year: "1918", title: "115th Engineers", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@1-115-eng", year: "1918", title: "1st Battalion", sub: "115th Engineers", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-115-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-115-eng-a"],
            stages: [
                {symbol: "@115-eng", year: "1918", title: "115th Engineers", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@2-115-eng", year: "1918", title: "2nd Battalion", sub: "115th Engineers", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-115-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-115-eng-a"],
            stages: [
                {symbol: "@115-eng", year: "1918", title: "115th Engineers", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@2-115-eng", year: "1918", title: "2nd Battalion", sub: "115th Engineers", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-115-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-115-eng-a"],
            stages: [
                {symbol: "@115-eng", year: "1918", title: "115th Engineers", sub: "Parent unit · 40th Division", ref: source[0]},
                {symbol: "@2-115-eng", year: "1918", title: "2nd Battalion", sub: "115th Engineers", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["115-eng-train"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[5], "Army War College · Transfer to VI Corps"],
          [source[14], "Army War College · Return to the United States"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"],
          [source[22], "115th Engineers · Autumn 1917"]
        ]
      },
      "115-sig": {
        name: "115th Field Signal Battalion",
        origin: "California and Colorado wire companies",
        stages: [
          {symbol: "CA+CO.48.sig.co", year: "1916–17", title: "California and Colorado wire companies", sub: "Mexican border service", ref: source[37]},
          {symbol: "CA+CO.48.sig.bn.115", year: "24 Sept 1917", title: "115th Field Signal Battalion", sub: "Camp Kearny · California", ref: source[38]},
          {symbol: "@115-sig", year: "1918", title: "115th Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Communications specialists", "California and Colorado provided the two wire companies. Recruits from southern California brought the battalion to strength. California’s company history traces Company B to the radio company in the new battalion."],
          ["Signal school and Second Army", "The Army transferred the battalion to the II Corps Signal School on 20 September 1918. It moved to the Toul area in October and joined Second Army on 16 October."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "115-sig-a",
            label: "Company A",
            station: "California Signal Corps",
            group: "Signal companies",
            info: description["115-sig-a"],
            history: "California’s state record follows its Second Company through redesignation as Company B in 1909 and Company A of the 115th in 1917.",
            stages: [
                {symbol: "CA.46.sig.co.B", year: "14 Apr 1909", title: "Company B", sub: "California Signal Corps", ref: source[39]},
                {symbol: "CA.48.sig.co.A.115", year: "13 Oct 1917", title: "Company A", sub: "115th Field Signal Battalion", ref: source[39]}
              ],
            ref: source[39]
          },
          {
            id: "115-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["115-sig-b"],
            stages: [
                {symbol: "@115-sig", year: "1918", title: "115th Field Signal Battalion", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "115-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["115-sig-c"],
            stages: [
                {symbol: "@115-sig", year: "1918", title: "115th Field Signal Battalion", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["143-mg", "115-eng"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[39], "California Guard · Signal company record"],
          [source[5], "Army War College · Detached battalions"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"],
          [source[37], "California and Colorado wire companies · 1916–17"],
          [source[38], "115th Field Signal Battalion · 24 Sept 1917"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "40th Division",
        stages: [
          {symbol: "US.48.inf.div.40", year: "25 Aug 1917", title: "40th Division", sub: "Camp Kearny · California", ref: source[4]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "40th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Transport and medical service", "Colorado supplied the engineer train and two infantry battalions for ammunition transport. The first battalion of the same infantry regiment supported the supply train. New Mexico supplied train headquarters and the military police."],
          ["Service in France", "The depot division handled replacements for ammunition and supply trains as well as infantry. Three of its field hospitals transferred to VI Corps."]
        ],
        rows: [],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[5], "Army War College · Transport and hospital detachments"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"],
          [source[4], "40th Division · 25 Aug 1917"]
        ]
      },
      "115-mp": {
        name: "115th Train Headquarters and Military Police",
        origin: "1st New Mexico Infantry",
        stages: [
          {symbol: "NM.48.inf.reg.1", year: "May 1916", title: "1st New Mexico Infantry", sub: "Columbus · Mexican border", ref: source[20]},
          {symbol: "NM.48.hq.reg.1", year: "23 Oct 1917", title: "Regimental headquarters", sub: "Headquarters and supply companies · 1st New Mexico", ref: source[20]},
          {symbol: "@115-mp", year: "1918", title: "115th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["New Mexico headquarters", "Col. Edmund C. Abbott, formerly commander of the 1st New Mexico, led train headquarters. The police companies drew men with experience at Columbus and Albuquerque."],
          ["Two companies become one", "The division history calls the companies A and B. The 1918 diagrams show them in that order as the first and second companies. They consolidated under Capt. Edward L. Safford on 31 October 1918."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "115-mp-1",
            label: "1st MP Company",
            station: "Company A · New Mexico",
            group: "Military police",
            info: description["115-mp-1"],
            history: "Capt. Edward L. Safford commanded Company A at its formation. Both companies joined the 40th Military Police Company on 31 October 1918.",
            stages: [
                {symbol: "NM.48.mp.co.A.115", year: "Oct 1917", title: "Company A", sub: "115th Military Police", ref: source[20]}
              ],
            ref: source[40]
          },
          {
            id: "115-mp-2",
            label: "2nd MP Company",
            station: "Company B · New Mexico",
            group: "Military police",
            info: description["115-mp-1"],
            history: "Capt. Cyprian W. McSherry commanded Company B at its formation. Both companies joined the 40th Military Police Company on 31 October 1918.",
            stages: [
                {symbol: "NM.48.mp.co.B.115", year: "Oct 1917", title: "Company B", sub: "115th Military Police", ref: source[20]}
              ],
            ref: source[40]
          }
        ],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[40], "Division history · Consolidation of Companies A and B"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"],
          [source[20], "1st New Mexico Infantry · May 1916"]
        ]
      },
      "115-ammo": {
        name: "115th Ammunition Train",
        origin: "2nd Colorado Infantry",
        stages: [
          {symbol: "CO.48.inf.reg.2", year: "May–July 1917", title: "2nd Colorado Infantry", sub: "Volunteer regiment", ref: source[37]},
          {symbol: "CO.48.inf.bn.2+3.2", year: "1917", title: "2nd and 3rd Battalions", sub: "Regimental HQ and HQ Company · 2nd Colorado", ref: source[1]},
          {symbol: "@115-ammo", year: "1918", title: "115th Ammunition Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Ammunition transport", "The regiment provided headquarters and eight rifle companies from its second and third battalions. The new train worked with the 65th Field Artillery Brigade in France."],
          ["Different return dates", "The horse-drawn battalion returned with the division. The motor section went to the Motor Transport Corps in Base Section No. 2 in February 1919."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "115-ammo-a",
            label: "Company A",
            station: "Motor transport",
            group: "Ammunition companies",
            info: description["115-ammo-a"],
            history: "The motor section transferred to the Motor Transport Corps in February 1919.",
            stages: [
                {symbol: "US.48.ammo.bn.1.115", year: "1918", title: "Motor section", sub: "115th Ammunition Train", ref: source[37]}
              ],
            ref: source[37]
          },
          {
            id: "115-ammo-b",
            label: "Company B",
            station: "Motor transport",
            group: "Ammunition companies",
            info: description["115-ammo-a"],
            history: "The motor section transferred to the Motor Transport Corps in February 1919.",
            stages: [
                {symbol: "US.48.ammo.bn.1.115", year: "1918", title: "Motor section", sub: "115th Ammunition Train", ref: source[37]}
              ],
            ref: source[37]
          },
          {
            id: "115-ammo-c",
            label: "Company C",
            station: "Motor transport",
            group: "Ammunition companies",
            info: description["115-ammo-a"],
            history: "The motor section transferred to the Motor Transport Corps in February 1919.",
            stages: [
                {symbol: "US.48.ammo.bn.1.115", year: "1918", title: "Motor section", sub: "115th Ammunition Train", ref: source[37]}
              ],
            ref: source[37]
          },
          {
            id: "115-ammo-d",
            label: "Company D",
            station: "Motor transport",
            group: "Ammunition companies",
            info: description["115-ammo-a"],
            history: "The motor section transferred to the Motor Transport Corps in February 1919.",
            stages: [
                {symbol: "US.48.ammo.bn.1.115", year: "1918", title: "Motor section", sub: "115th Ammunition Train", ref: source[37]}
              ],
            ref: source[37]
          },
          {
            id: "115-ammo-e",
            label: "Company E",
            station: "Horse-drawn transport",
            group: "Ammunition companies",
            info: description["115-ammo-e"],
            history: "The horse-drawn battalion returned with the 40th Division.",
            stages: [
                {symbol: "US.48.ammo.bn.2.115", year: "1918", title: "Horse-drawn battalion", sub: "115th Ammunition Train", ref: source[37]}
              ],
            ref: source[37]
          },
          {
            id: "115-ammo-f",
            label: "Company F",
            station: "Horse-drawn transport",
            group: "Ammunition companies",
            info: description["115-ammo-e"],
            history: "The horse-drawn battalion returned with the 40th Division.",
            stages: [
                {symbol: "US.48.ammo.bn.2.115", year: "1918", title: "Horse-drawn battalion", sub: "115th Ammunition Train", ref: source[37]}
              ],
            ref: source[37]
          },
          {
            id: "115-ammo-g",
            label: "Company G",
            station: "Horse-drawn transport",
            group: "Ammunition companies",
            info: description["115-ammo-g"],
            history: "The horse-drawn battalion returned with the 40th Division.",
            stages: [
                {symbol: "US.48.ammo.bn.2.115", year: "1918", title: "Horse-drawn battalion", sub: "115th Ammunition Train", ref: source[37]}
              ],
            ref: source[37]
          }
        ],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"],
          [source[37], "2nd Colorado Infantry · May–July 1917"]
        ]
      },
      "115-supply": {
        name: "115th Supply Train",
        origin: "2nd Colorado Infantry",
        stages: [
          {symbol: "CO.48.inf.reg.2", year: "May–July 1917", title: "2nd Colorado Infantry", sub: "Volunteer regiment", ref: source[37]},
          {symbol: "CO.48.inf.bn.1.2", year: "1917", title: "Supply Company and 1st Battalion", sub: "2nd Colorado Infantry", ref: source[1]},
          {symbol: "@115-supply", year: "1918", title: "115th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Supply by truck", "The 2nd Colorado split at Camp Kearny. Its 1st Battalion and supply company formed the supply train. They crossed with the division’s later group in August 1918. The records identify the contributors to the train as a whole."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "115-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["115-supply-a"],
            stages: [
                {symbol: "@115-supply", year: "1918", title: "115th Supply Train", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "115-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["115-supply-a"],
            stages: [
                {symbol: "@115-supply", year: "1918", title: "115th Supply Train", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "115-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["115-supply-a"],
            stages: [
                {symbol: "@115-supply", year: "1918", title: "115th Supply Train", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "115-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["115-supply-a"],
            stages: [
                {symbol: "@115-supply", year: "1918", title: "115th Supply Train", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "115-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["115-supply-a"],
            stages: [
                {symbol: "@115-supply", year: "1918", title: "115th Supply Train", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "115-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["115-supply-a"],
            stages: [
                {symbol: "@115-supply", year: "1918", title: "115th Supply Train", sub: "Parent unit · 40th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[41], "Division history · Supply train"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"],
          [source[37], "2nd Colorado Infantry · May–July 1917"]
        ]
      },
      "115-eng-train": {
        name: "115th Engineer Train",
        origin: "Colorado Engineer Train",
        stages: [
          {symbol: "CO.48.eng.unit", year: "8 Sept 1917", title: "Colorado Engineer Train", sub: "Golden · Colorado", ref: source[37]},
          {symbol: "@115-eng-train", year: "1918", title: "115th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["From Golden to VI Corps", "The Colorado Engineer Train left Golden by rail for Camp Kearny. The division kept the train as a separate transport organization. It moved to VI Corps with the 115th Engineers on 27 September 1918."]
        ],
        caption: "",
        rows: [
          {
            id: "115-eng-train-train",
            label: "Engineer Train",
            station: "Golden · Colorado",
            group: "Wartime organization",
            info: description["115-eng-train-train"],
            history: "The Colorado Engineer Train became the 115th Engineer Train and accompanied the regiment to VI Corps.",
            stages: [
                {symbol: "CO.48.eng.unit", year: "8 Sept 1917", title: "Colorado Engineer Train", sub: "Golden · Colorado", ref: source[37]}
              ],
            ref: source[1]
          }
        ],
        related: ["115-eng"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[5], "Army War College · Engineer detachment"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"],
          [source[37], "Colorado Engineer Train · 8 Sept 1917"]
        ]
      },
      "115-san": {
        name: "115th Sanitary Train",
        origin: "Guard medical companies",
        stages: [
          {symbol: "CA+UT+CO.48.med.unit", year: "1913–17", title: "Guard medical companies", sub: "California, Utah and Colorado personnel", ref: source[41]},
          {symbol: "@115-san", year: "1918", title: "115th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Ambulances", "The Napa and Los Angeles companies supplied the first two ambulance companies. Men transferred from both helped train two new companies at Camp Kearny in November."],
          ["Field hospitals", "Two California hospitals and a Utah hospital retained their organizations. Men from the medical detachment of the 2nd Colorado Infantry helped establish the fourth. Field Hospitals 157, 158 and 159 went to VI Corps in September 1918."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 160 and Field Hospital 160 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "115-san-amb-157",
            label: "Ambulance Co. 157",
            station: "Napa",
            group: "Ambulance companies",
            info: description["115-san-amb-157"],
            history: "Capt. C. H. Bulson organized the company in Napa. After service at Nogales, it entered federal service again at Arcadia on 20 August 1917.",
            stages: [
                {symbol: "CA.48.med.co.1", year: "March 1913", title: "1st California Ambulance Company", sub: "Napa", ref: source[41]}
              ],
            ref: source[1]
          },
          {
            id: "115-san-amb-158",
            label: "Ambulance Co. 158",
            station: "Los Angeles",
            group: "Ambulance companies",
            info: description["115-san-amb-157"],
            history: "The Los Angeles company entered federal service at Arcadia on 23 August 1917.",
            stages: [
                {symbol: "CA.48.med.co.2", year: "Apr 1917", title: "2nd California Ambulance Company", sub: "Los Angeles", ref: source[41]}
              ],
            ref: source[1]
          },
          {
            id: "115-san-amb-159",
            label: "Ambulance Co. 159",
            station: "Camp Kearny",
            group: "Ambulance companies",
            info: description["115-san-amb-157"],
            history: "Drafted men and experienced California ambulance personnel formed this company at Camp Kearny.",
            stages: [
                {symbol: "US.48.med.co.159", year: "Nov 1917", title: "New ambulance company", sub: "Camp Kearny", ref: source[41]}
              ],
            ref: source[1]
          },
          {
            id: "115-san-amb-160",
            label: "Ambulance Co. 160",
            station: "Camp Kearny",
            group: "Ambulance companies",
            info: description["115-san-amb-160"],
            history: "The division history identifies the 160th as the horse-drawn company. Men from California’s two established units helped train it.",
            stages: [
                {symbol: "US.48.med.co.160", year: "Nov 1917", title: "New ambulance company", sub: "Camp Kearny", ref: source[41]}
              ],
            ref: source[37]
          },
          {
            id: "115-hosp-fh-157",
            label: "Field Hospital 157",
            station: "Los Angeles district",
            group: "Field hospitals",
            info: description["115-hosp-fh-157"],
            history: "The hospital served at Nogales in 1916 and reentered federal service in August 1917.",
            stages: [
                {symbol: "CA.48.med.co.1", year: "Jan 1912", title: "1st California Field Hospital", sub: "Los Angeles district", ref: source[41]}
              ],
            ref: source[1]
          },
          {
            id: "115-hosp-fh-158",
            label: "Field Hospital 158",
            station: "San Jose and Santa Clara Valley",
            group: "Field hospitals",
            info: description["115-hosp-fh-157"],
            history: "The second hospital recruited in the Santa Clara Valley before entering federal service in August.",
            stages: [
                {symbol: "CA.48.med.co.2", year: "1917", title: "2nd California Field Hospital", sub: "San Jose and Santa Clara Valley", ref: source[41]}
              ],
            ref: source[1]
          },
          {
            id: "115-hosp-fh-159",
            label: "Field Hospital 159",
            station: "Utah National Guard",
            group: "Field hospitals",
            info: description["115-hosp-fh-157"],
            history: "The 1st Utah Field Hospital became the 159th in the division’s sanitary train.",
            stages: [
                {symbol: "UT.48.med.co.1", year: "1917", title: "1st Utah Field Hospital", sub: "Utah National Guard", ref: source[41]}
              ],
            ref: source[1]
          },
          {
            id: "115-hosp-fh-160",
            label: "Field Hospital 160",
            station: "2nd Colorado Infantry · Personnel",
            group: "Field hospitals",
            info: description["115-hosp-fh-160"],
            history: "The Army completed this new hospital on 13 October at Camp Kearny using men from the 2nd Colorado medical detachment.",
            stages: [
                {symbol: "CO.48.med.unit..2", year: "Oct 1917", title: "Sanitary detachment", sub: "2nd Colorado Infantry · Personnel", ref: source[41]}
              ],
            ref: source[37]
          }
        ],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[37], "Division history · Medical assignments"],
          [source[5], "Army War College · Field hospitals"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"],
          [source[41], "Guard medical companies · 1913–17"],
          [source[42], "Army Medical Department · Sanitary train organization, chapter IV"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[43]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[43]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[43]}
              ],
            ref: source[43]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[7], "Army War College · Formation and movements"],
          [source[43], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
