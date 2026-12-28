// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=56",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=59",
    /* 2 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=61",
    /* 3 */ "https://www.officialmilitaryribbons.com/pdf/army_divisions_brigade_lineage_honors_pdf/Headquarters%20and%20Headquarters%20Battalion%2C%203d%20Infantry%20Division.pdf#page=1",
    /* 4 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 5 */ "https://home.army.mil/stewart/units/3ID",
    /* 6 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 7 */ "https://www.officialmilitaryribbons.com/pdf/army_divisions_brigade_lineage_honors_pdf/Special%20Troops%20Battalion%2C%202d%20Brigade%20Combat%20Team%2C%203d%20Infantry%20Division.pdf#page=1",
    /* 8 */ "https://history.army.mil/LinkClick.aspx?fileticket=NRo3rijlGvM%3D&portalid=143#page=1",
    /* 9 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/3d%20Battalion%204th%20Infantry%20Regiment.pdf?ver=GO8BLWBTqp6LWO9VVQ4dMg%3D%3D#page=1",
    /* 10 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 11 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/30th%20Infantry%20Regiment.pdf?ver=VtbwCbRcw2vHisCzMIb8YA%3D%3D#page=1",
    /* 12 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/7th%20Infantry%20Regiment.pdf?ver=r6sJSlpBgXRBWYKOlihObw%3D%3D#page=1",
    /* 13 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/2d%20Battalion%207th%20Infantry%20Regiment.pdf?ver=PAx6d1feKghNlH7XaA-Q3w%3D%3D#page=2",
    /* 14 */ "https://www.officialmilitaryribbons.com/pdf/army_divisions_brigade_lineage_honors_pdf/Headquarters%20and%20Headquarters%20Company%2C%203d%20Brigade%20Combat%20Team%2C%203d%20Infantry%20Division.pdf#page=1",
    /* 15 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/1st%20Battalion%2030th%20Infantry%20Regiment.pdf?ver=yKPI5No9gsf2ZFzqcsxVzg%3D%3D#page=1",
    /* 16 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/2d%20Battalion%2030th%20Infantry%20Regiment.pdf?ver=tzkU2J7mGEdSG7TtwEVMBg%3D%3D#page=1",
    /* 17 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/38th%20Infantry%20Regiment.pdf?ver=DoVFxQxQCXLsFkeSeSNFPg%3D%3D#page=1",
    /* 18 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/1st%20Battalion%2038th%20Infantry%20Regiment.pdf?ver=nfSeP8gL_gfxJo8dZGtLJQ%3D%3D#page=1",
    /* 19 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=525",
    /* 20 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 21 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=527",
    /* 22 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=529",
    /* 23 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=531",
    /* 24 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=533",
    /* 25 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=535",
    /* 26 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=537",
    /* 27 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=670",
    /* 28 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=673",
    /* 29 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=675",
    /* 30 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=677",
    /* 31 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=680",
    /* 32 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=682",
    /* 33 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=684",
    /* 34 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/FieldArtillery/76th%20Field%20Artillery%20Regiment.pdf?ver=R_I8cFqvKTwsbkz_Tdp4TQ%3D%3D#page=1",
    /* 35 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=204",
    /* 36 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=206",
    /* 37 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=207",
    /* 38 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=208",
    /* 39 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=210",
    /* 40 */ "https://content.govdelivery.com/accounts/USWWICC/bulletins/2188f9f",
    /* 41 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/Engineers/6th%20Engineer%20Battalion.pdf?ver=2Ms40R9gWOSo3OznT-vdRw%3D%3D#page=1",
    /* 42 */ "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/S%20PDF/signal-corps.pdf#page=392",
    /* 43 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 44 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter38/",
    /* 45 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "4-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "4-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "4-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-4-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "10-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "10-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-10-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-18-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "3-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "7-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-6-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "5-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "5-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "5-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "3-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "3-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "3-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "3-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "3-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "6-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "3-san-amb-5": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "3-san-amb-26": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "3-hosp-fh-5": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "3-hosp-fh-26": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 3,
    name: "3rd Division",
    subtitle: "Rock of the Marne · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "5th Infantry Brigade", ["4-inf", "7-inf", "8-mg"]],
        ["brigade-2", "6th Infantry Brigade", ["30-inf", "38-inf", "9-mg"]],
        ["artillery", "3rd Field Artillery Brigade", ["10-fa", "18-fa", "76-fa", "3-mortar"]],
        ["troop-title", "Division troops", ["7-mg", "6-eng", "5-sig"]],
        ["trains", "Division trains", ["3-mp", "3-ammo", "3-supply", "6-eng-train", "3-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "5th Brigade", "6th Brigade", "3rd Artillery", "Division troops", "Trains"],
    notes: [
        "The 3rd Division drew on long-serving Regular Army regiments and new formations. Some regimental assignments predate the assembly of division headquarters at Camp Greene.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Army War College · Formation and embarkation"],
        [source[2], "Army War College · The Marne"],
        [source[3], "Army certificate · 3rd Division"],
        [source[4], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/3d-infantry.svg",
    markers: {
      "hq": "../US%20Divisions/BLU%203ID%20short%20v1.png",
      "brigade-1": "../US%20Infantry%20Brigades/WWI%20Brigades/BLU%20USA%205%20IN%20BDE%203ID%201918.png",
      "4-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%204%20IN%20RGT.png",
      "1-4-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%204%20IN%20RGT.png",
      "2-4-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%204%20IN%20RGT.png",
      "3-4-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%204%20IN%20RGT.png",
      "7-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%207%20IN%20RGT.png",
      "1-7-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%207%20IN%20RGT.png",
      "2-7-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%207%20IN%20RGT.png",
      "3-7-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%207%20IN%20RGT.png",
      "8-mg": "../US%20Machine%20Gun%20Battalions/BLU%20USA%208%20MG%20BN%203ID%201918.png",
      "brigade-2": "../US%20Infantry%20Brigades/WWI%20Brigades/BLU%20USA%206%20IN%20BDE%203ID%201918.png",
      "30-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2030%20IN%20RGT.png",
      "1-30-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2030%20IN%20RGT.png",
      "2-30-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2030%20IN%20RGT.png",
      "3-30-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2030%20IN%20RGT.png",
      "38-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2038%20IN%20RGT.png",
      "1-38-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2038%20IN%20RGT.png",
      "2-38-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2038%20IN%20RGT.png",
      "3-38-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2038%20IN%20RGT.png",
      "9-mg": "../US%20Machine%20Gun%20Battalions/BLU%20USA%209%20MG%20BN%203ID%201918.png",
      "artillery": "../US%20Artillery%20Brigades/BLU%20USA%203%20FA%20BDE%203ID%201918.png",
      "10-fa": "../US%20Artillery%20Regiments/BLU%20USA%2010%20FA%20RGT.png",
      "1-10-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%201%20BN%2010%20FA%20RGT.png",
      "2-10-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%202%20BN%2010%20FA%20RGT.png",
      "18-fa": "../US%20Artillery%20Regiments/BLU%20USA%2018%20FA%20RGT.png",
      "1-18-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%201%20BN%2018%20FA%20RGT.png",
      "2-18-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%202%20BN%2018%20FA%20RGT.png",
      "3-18-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%203%20BN%2018%20FA%20RGT.png",
      "76-fa": "../US%20Artillery%20Regiments/BLU%20USA%2076%20FA%20RGT.png",
      "1-76-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%201%20BN%2076%20FA%20RGT.png",
      "2-76-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%202%20BN%2076%20FA%20RGT.png",
      "3-mortar": "../US%20Mortar%20Batteries/BLU%20USA%203%20MORT%20BTY%203ID%201918.png",
      "trains": "../US%20Sustainment%20Brigades/BLU%20SB-3ID%20short%20v1.png",
      "3-mp": "../US%20Sustainment%20Brigades/BLU%20USA%203%20TRAIN%20HQ%20and%20MP%20CO%201918.png",
      "3-ammo": "../US%20Sustainment%20Brigades/BLU%20USA%203%20AMMO%20TRAIN%201918.png",
      "3-supply": "../US%20Sustainment%20Brigades/BLU%20USA%203%20SPT%20TRAIN%201918.png",
      "6-eng-train": "../US%20Sustainment%20Brigades/BLU%20USA%203%20ENG%20TRAIN%201918.png",
      "3-san": "../US%20Sustainment%20Brigades/BLU-USA-3-SANITARY-BN-1918.png",
      "troop-title": "../US%20Special%20Troops/BLU%20USA%20HQ%20TROOPS%20BDE%203ID%201918.png",
      "7-mg": "../US%20Machine%20Gun%20Battalions/BLU%20USA%207%20MG%20BN%203ID%201918.png",
      "6-eng": "../US%20Engineer%20Regiments/BLU%206%20ENG%20RGT.png",
      "1-6-eng": "../US%20Divisions/1918/3ID/units/1-6-eng.png",
      "2-6-eng": "../US%20Divisions/1918/3ID/units/2-6-eng.png",
      "5-sig": "../US%20Signal%20Battalions/BLU%20USA%205%20SIG%20BN%201918.png",
      "hq-troop": "../US%20C2%20Units/BLU%20USA%20HQ%20CO%203ID%201918.png"
    },
    entries: {
      "hq": {
        name: "3rd Division",
        origin: "3rd Division HQ",
        stages: [
          {symbol: "US.48.hq.div.3", year: "12 Nov 1917", title: "3rd Division HQ", sub: "Regular Army · Constituted", ref: source[3]},
          {symbol: "@hq", year: "1918", title: "3rd Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "US.48.inf.div.3", year: "1 Aug 1942", title: "3rd Infantry Division", sub: "Headquarters redesignated", ref: source[3]},
          {symbol: "US.50.inf.div.3", year: "Today", title: "3rd Infantry Division", sub: "Fort Stewart · Georgia", ref: source[5]}
        ],
        body: [
          ["November 1917", "The Army constituted division headquarters on 12 November and organized it at Camp Greene, North Carolina, on 21 November. The regiments came from posts across the country. About 10,000 men from the training camps filled out the division in December and January."],
          ["France", "The engineers sailed first. Most of the division followed in spring 1918. The 7th Machine Gun Battalion entered the line at Château-Thierry on 31 May."],
          ["Later headquarters", "The division added Infantry to its name in August 1942. The headquarters became a headquarters battalion in November 2010."],
          ["1918 order of battle", "The 30th and 38th Infantry fought side by side in the 6th Brigade on the Marne. The 38th earned the name “Rock of the Marne” for its defense of the river on 15 July 1918."]
        ],
        rows: [],
        links: [
          [source[3], "Army certificate · Division headquarters"],
          [source[5], "Fort Stewart · 3rd Infantry Division"],
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · The Marne"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "3rd Division headquarters",
        stages: [
          {symbol: "@hq", year: "21 Nov 1917", title: "3rd Division headquarters", sub: "Camp Greene · North Carolina", ref: source[1]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "3rd Division headquarters", ref: source[0]}
        ],
        body: [
          ["Headquarters at Camp Greene", "The Army began organizing the 3rd Division at Camp Greene on 21 November 1917. The troop appears on the division roster alongside the engineers, signal troops and 7th Machine Gun Battalion."],
          ["Overseas movement", "The Army’s movement record places division headquarters at Bordeaux between 30 March and 6 April 1918. It gives no separate landing date for the headquarters troop."]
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
                {symbol: "@hq", year: "21 Nov 1917", title: "3rd Division headquarters", sub: "Camp Greene · North Carolina", ref: source[1]}
              ],
            ref: source[6]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "5th Infantry Brigade",
        origin: "5th Infantry Brigade HQ",
        stages: [
          {symbol: "US.48.inf.bde.5", year: "Nov 1917", title: "5th Infantry Brigade HQ", sub: "Camp Greene · North Carolina", ref: source[7]},
          {symbol: "@brigade-1", year: "1918", title: "5th Infantry Brigade", sub: "3rd Division", ref: source[0]},
          {symbol: "US.50.inf.bde.2.3", year: "17 June 1963", title: "2nd Brigade HQ", sub: "3rd Infantry Division · Germany", ref: source[7]}
        ],
        body: [
          ["Camp Greene", "The 5th Brigade formed in November 1917 with two long-serving regiments, the 4th and 7th Infantry, and the 8th Machine Gun Battalion. The headquarters landed at Brest on 15 April 1918."],
          ["Later headquarters", "The Army disbanded the headquarters at Vancouver Barracks in October 1939. It reconstituted it as the headquarters of the division’s 2nd Brigade in April 1963 and activated it in Germany on 17 June."],
          ["1918 organization", "4th Infantry, 7th Infantry and the 8th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[7], "Army certificate · 5th Brigade headquarters company"],
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · The Marne"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "4-inf": {
        name: "4th Infantry",
        origin: "14th Infantry",
        stages: [
          {symbol: "US.15.inf.reg.14", year: "1812", title: "14th Infantry", sub: "B and C company lines", ref: source[8]},
          {symbol: "US.15.inf.reg.4", year: "1815", title: "4th Infantry", sub: "Five regimental branches", ref: source[9]},
          {symbol: "@4-inf", year: "1918", title: "4th Infantry", sub: "5th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.4.25", year: "1 Nov 1945", title: "4th Infantry", sub: "Assigned to 25th Infantry Division", ref: source[8]}
        ],
        body: [
          ["War of 1812", "The Army traces Companies B and C through the 14th Infantry. In 1815 their companies merged with companies of the 18th, 20th, 36th and 38th Infantry to form companies of the 4th."],
          ["1869", "Companies of the earlier 30th Infantry joined the regiment. The 30th Infantry that served alongside the 4th in France was a separate regiment organized in 1901."],
          ["France", "The Army assigned the 4th Infantry to the 3rd Division on 1 October 1917. Most of the regiment landed at Brest on 15 April 1918. Its 1st Battalion landed at Saint-Nazaire on 29 April."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "4-inf-hq",
            label: "HQ Company",
            station: "4th Infantry",
            group: "Regimental companies",
            info: description["4-inf-hq"],
            stages: [
                {symbol: "@4-inf", year: "1918", title: "4th Infantry", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "4-inf-mg",
            label: "Machine Gun Company",
            station: "4th Infantry",
            group: "Regimental companies",
            info: description["4-inf-mg"],
            stages: [
                {symbol: "@4-inf", year: "1918", title: "4th Infantry", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "4-inf-supply",
            label: "Supply Company",
            station: "4th Infantry",
            group: "Regimental companies",
            info: description["4-inf-supply"],
            stages: [
                {symbol: "@4-inf", year: "1918", title: "4th Infantry", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-4-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "@4-inf", year: "1918", title: "4th Infantry", sub: "Parent unit · 3rd Division", ref: source[0]},
                {symbol: "@1-4-inf", year: "1918", title: "1st Battalion", sub: "4th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-4-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-4-a"],
            history: "A company of the 14th Infantry entered the 4th in the 1815 consolidation. It received the letter B on 21 August 1816 and absorbed Company B of the earlier 30th Infantry on 31 March 1869.",
            stages: [
                {symbol: "US.15.inf.co..14", year: "1812", title: "Infantry company", sub: "14th Infantry", ref: source[8]},
                {symbol: "US.15.inf.co.B.4", year: "21 Aug 1816", title: "Company B · 4th", sub: "Letter assigned", ref: source[8]}
              ],
            ref: source[8]
          },
          {
            id: "1-4-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-4-a"],
            history: "A company of the 14th Infantry entered the 4th in the 1815 consolidation. It received the letter C on 21 August 1816 and absorbed Company C of the earlier 30th Infantry on 31 March 1869.",
            stages: [
                {symbol: "US.15.inf.co..14", year: "1812", title: "Infantry company", sub: "14th Infantry", ref: source[9]},
                {symbol: "US.15.inf.co.C.4", year: "21 Aug 1816", title: "Company C · 4th", sub: "Letter assigned", ref: source[9]}
              ],
            ref: source[9]
          },
          {
            id: "1-4-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "@4-inf", year: "1918", title: "4th Infantry", sub: "Parent unit · 3rd Division", ref: source[0]},
                {symbol: "@1-4-inf", year: "1918", title: "1st Battalion", sub: "4th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-4-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "@4-inf", year: "1918", title: "4th Infantry", sub: "Parent unit · 3rd Division", ref: source[0]},
                {symbol: "@2-4-inf", year: "1918", title: "2nd Battalion", sub: "4th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-4-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "@4-inf", year: "1918", title: "4th Infantry", sub: "Parent unit · 3rd Division", ref: source[0]},
                {symbol: "@2-4-inf", year: "1918", title: "2nd Battalion", sub: "4th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-4-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "@4-inf", year: "1918", title: "4th Infantry", sub: "Parent unit · 3rd Division", ref: source[0]},
                {symbol: "@2-4-inf", year: "1918", title: "2nd Battalion", sub: "4th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-4-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "@4-inf", year: "1918", title: "4th Infantry", sub: "Parent unit · 3rd Division", ref: source[0]},
                {symbol: "@2-4-inf", year: "1918", title: "2nd Battalion", sub: "4th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-4-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "@4-inf", year: "1918", title: "4th Infantry", sub: "Parent unit · 3rd Division", ref: source[0]},
                {symbol: "@3-4-inf", year: "1918", title: "3rd Battalion", sub: "4th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-4-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "@4-inf", year: "1918", title: "4th Infantry", sub: "Parent unit · 3rd Division", ref: source[0]},
                {symbol: "@3-4-inf", year: "1918", title: "3rd Battalion", sub: "4th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-4-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "@4-inf", year: "1918", title: "4th Infantry", sub: "Parent unit · 3rd Division", ref: source[0]},
                {symbol: "@3-4-inf", year: "1918", title: "3rd Battalion", sub: "4th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-4-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "@4-inf", year: "1918", title: "4th Infantry", sub: "Parent unit · 3rd Division", ref: source[0]},
                {symbol: "@3-4-inf", year: "1918", title: "3rd Battalion", sub: "4th Infantry", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["7-inf", "8-mg"],
        links: [
          [source[8], "Company B · 2nd Battalion certificate"],
          [source[9], "Company C · 3rd Battalion certificate"],
          [source[11], "30th Infantry · 1901 formation"],
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · The Marne"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "7-inf": {
        name: "7th Infantry",
        origin: "8th Infantry",
        stages: [
          {symbol: "US.15.inf.reg.8", year: "1812", title: "8th Infantry", sub: "Tennessee and Georgia", ref: source[12]},
          {symbol: "US.15.inf.reg.7", year: "1815", title: "7th Infantry", sub: "8th, 24th and 39th combined", ref: source[12]},
          {symbol: "@7-inf", year: "1918", title: "7th Infantry", sub: "5th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.7", year: "1 July 1957", title: "7th Infantry", sub: "Parent regiment", ref: source[12]}
        ],
        body: [
          ["1812–15", "The 8th Infantry organized in Tennessee, Georgia and neighboring territories. In 1815 it combined with the 24th and 39th to form the 7th Infantry."],
          ["1869", "The regiment absorbed the 36th Infantry, originally the 3rd Battalion of the 18th Infantry."],
          ["1917–57", "The 7th joined the division on 21 November 1917 and landed at Brest on 15 April 1918. The Army made it a parent regiment on 1 July 1957."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "7-inf-hq",
            label: "HQ Company",
            station: "7th Infantry",
            group: "Regimental companies",
            info: description["4-inf-hq"],
            stages: [
                {symbol: "US.15.inf.reg.7", year: "1815", title: "7th Infantry", sub: "8th, 24th and 39th combined", ref: source[12]}
              ],
            ref: source[10]
          },
          {
            id: "7-inf-mg",
            label: "Machine Gun Company",
            station: "7th Infantry",
            group: "Regimental companies",
            info: description["4-inf-mg"],
            stages: [
                {symbol: "US.15.inf.reg.7", year: "1815", title: "7th Infantry", sub: "8th, 24th and 39th combined", ref: source[12]}
              ],
            ref: source[10]
          },
          {
            id: "7-inf-supply",
            label: "Supply Company",
            station: "7th Infantry",
            group: "Regimental companies",
            info: description["4-inf-supply"],
            stages: [
                {symbol: "US.15.inf.reg.7", year: "1815", title: "7th Infantry", sub: "8th, 24th and 39th combined", ref: source[12]}
              ],
            ref: source[10]
          },
          {
            id: "1-7-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.15.inf.reg.7", year: "1815", title: "7th Infantry", sub: "8th, 24th and 39th combined", ref: source[12]},
                {symbol: "@1-7-inf", year: "1918", title: "1st Battalion", sub: "7th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-7-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-4-a"],
            history: "After the 1815 consolidation the company received the letter B on 21 August 1816. Company B of the 36th joined it on 4 June 1869. The later 2nd Battalion carries this company’s lineage.",
            stages: [
                {symbol: "US.15.inf.co..8", year: "1812", title: "Infantry company", sub: "8th Infantry", ref: source[13]},
                {symbol: "US.15.inf.co.B.7", year: "21 Aug 1816", title: "Company B · 7th", sub: "Letter assigned", ref: source[13]}
              ],
            ref: source[13]
          },
          {
            id: "1-7-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.15.inf.reg.7", year: "1815", title: "7th Infantry", sub: "8th, 24th and 39th combined", ref: source[12]},
                {symbol: "@1-7-inf", year: "1918", title: "1st Battalion", sub: "7th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-7-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.15.inf.reg.7", year: "1815", title: "7th Infantry", sub: "8th, 24th and 39th combined", ref: source[12]},
                {symbol: "@1-7-inf", year: "1918", title: "1st Battalion", sub: "7th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-7-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.15.inf.reg.7", year: "1815", title: "7th Infantry", sub: "8th, 24th and 39th combined", ref: source[12]},
                {symbol: "@2-7-inf", year: "1918", title: "2nd Battalion", sub: "7th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-7-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.15.inf.reg.7", year: "1815", title: "7th Infantry", sub: "8th, 24th and 39th combined", ref: source[12]},
                {symbol: "@2-7-inf", year: "1918", title: "2nd Battalion", sub: "7th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-7-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.15.inf.reg.7", year: "1815", title: "7th Infantry", sub: "8th, 24th and 39th combined", ref: source[12]},
                {symbol: "@2-7-inf", year: "1918", title: "2nd Battalion", sub: "7th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-7-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.15.inf.reg.7", year: "1815", title: "7th Infantry", sub: "8th, 24th and 39th combined", ref: source[12]},
                {symbol: "@2-7-inf", year: "1918", title: "2nd Battalion", sub: "7th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-7-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.15.inf.reg.7", year: "1815", title: "7th Infantry", sub: "8th, 24th and 39th combined", ref: source[12]},
                {symbol: "@3-7-inf", year: "1918", title: "3rd Battalion", sub: "7th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-7-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.15.inf.reg.7", year: "1815", title: "7th Infantry", sub: "8th, 24th and 39th combined", ref: source[12]},
                {symbol: "@3-7-inf", year: "1918", title: "3rd Battalion", sub: "7th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-7-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.15.inf.reg.7", year: "1815", title: "7th Infantry", sub: "8th, 24th and 39th combined", ref: source[12]},
                {symbol: "@3-7-inf", year: "1918", title: "3rd Battalion", sub: "7th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-7-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.15.inf.reg.7", year: "1815", title: "7th Infantry", sub: "8th, 24th and 39th combined", ref: source[12]},
                {symbol: "@3-7-inf", year: "1918", title: "3rd Battalion", sub: "7th Infantry", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["4-inf", "8-mg"],
        links: [
          [source[12], "Army certificate · 7th Infantry"],
          [source[13], "Company B · 2nd Battalion"],
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · The Marne"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "8-mg": {
        name: "8th Machine Gun Battalion",
        origin: "Liverpool · England",
        stages: [
          {symbol: "US.48.mg.bn.8", year: "12 Apr 1918", title: "8th Machine Gun Battalion", sub: "Liverpool · England", ref: source[1]},
          {symbol: "@8-mg", year: "1918", title: "8th Machine Gun Battalion", sub: "5th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["12 Apr 1918", "The battalion landed at Liverpool with the other two machine gun battalions and the 30th Infantry. Its assignment was 5th Infantry Brigade."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "8-mg-a",
            label: "Company A",
            station: "8th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["4-inf-mg"],
            stages: [
                {symbol: "@8-mg", year: "1918", title: "8th Machine Gun Battalion", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "8-mg-b",
            label: "Company B",
            station: "8th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["4-inf-mg"],
            stages: [
                {symbol: "@8-mg", year: "1918", title: "8th Machine Gun Battalion", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "8-mg-c",
            label: "Company C",
            station: "8th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["4-inf-mg"],
            stages: [
                {symbol: "@8-mg", year: "1918", title: "8th Machine Gun Battalion", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "8-mg-d",
            label: "Company D",
            station: "8th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["4-inf-mg"],
            stages: [
                {symbol: "@8-mg", year: "1918", title: "8th Machine Gun Battalion", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["4-inf", "7-inf"],
        links: [
          [source[1], "Army War College · Organization and movements"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "6th Infantry Brigade",
        origin: "6th Infantry Brigade HQ",
        stages: [
          {symbol: "US.48.inf.bde.6", year: "1 Dec 1917", title: "6th Infantry Brigade HQ", sub: "Camp Greene · North Carolina", ref: source[14]},
          {symbol: "@brigade-2", year: "1918", title: "6th Infantry Brigade", sub: "3rd Division", ref: source[0]},
          {symbol: "US.50.inf.bde.3.3", year: "20 June 1963", title: "3rd Brigade HQ", sub: "3rd Infantry Division · Germany", ref: source[14]},
          {symbol: "US.50.inf.bde.3.3", year: "2004", title: "3rd Brigade Combat Team", sub: "Headquarters branch", ref: source[14]}
        ],
        body: [
          ["Camp Greene", "Headquarters organized on 1 December 1917. The 30th and 38th Infantry shared a connection before joining the brigade. The 30th supplied men to organize the 38th at Syracuse."],
          ["The Marne", "In June 1918 the brigade placed the 30th Infantry on the right and the 38th on the left along the river."],
          ["Later headquarters", "Disbanded at Fort Douglas in October 1939, the headquarters returned in June 1963 as the division’s 3rd Brigade in Germany. In 2004 it became the 3rd Brigade Combat Team headquarters."],
          ["1918 organization", "30th Infantry, 38th Infantry and the 9th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[14], "Army certificate · 6th Brigade headquarters"],
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · The Marne"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "30-inf": {
        name: "30th Infantry",
        origin: "Regular Army expansion",
        stages: [
          {symbol: "US.45.inf.reg.30", year: "2 Feb 1901", title: "30th Infantry", sub: "Regular Army expansion", ref: source[11]},
          {symbol: "@30-inf", year: "1918", title: "30th Infantry", sub: "6th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.30", year: "1 July 1957", title: "30th Infantry", sub: "Parent regiment", ref: source[11]}
        ],
        body: [
          ["1901", "The Army formed the 30th at Fort Logan in Colorado, the Presidio of San Francisco and posts in the Philippines. The regiment dates from the expansion of the Regular Army in February 1901."],
          ["1917–18", "The 30th provided personnel for the new 38th Infantry. Both served in the 6th Brigade. The 30th arrived at Liverpool on 12 April 1918."],
          ["Later organization", "The regiment became a parent regiment in 1957. Company A became the headquarters company of the 1st Battle Group, which the Army redesignated the 1st Battalion in 1963."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "30-inf-hq",
            label: "HQ Company",
            station: "30th Infantry",
            group: "Regimental companies",
            info: description["4-inf-hq"],
            stages: [
                {symbol: "US.45.inf.reg.30", year: "2 Feb 1901", title: "30th Infantry", sub: "Regular Army expansion", ref: source[11]}
              ],
            ref: source[10]
          },
          {
            id: "30-inf-mg",
            label: "Machine Gun Company",
            station: "30th Infantry",
            group: "Regimental companies",
            info: description["4-inf-mg"],
            stages: [
                {symbol: "US.45.inf.reg.30", year: "2 Feb 1901", title: "30th Infantry", sub: "Regular Army expansion", ref: source[11]}
              ],
            ref: source[10]
          },
          {
            id: "30-inf-supply",
            label: "Supply Company",
            station: "30th Infantry",
            group: "Regimental companies",
            info: description["4-inf-supply"],
            stages: [
                {symbol: "US.45.inf.reg.30", year: "2 Feb 1901", title: "30th Infantry", sub: "Regular Army expansion", ref: source[11]}
              ],
            ref: source[10]
          },
          {
            id: "1-30-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-4-a"],
            history: "The Army constituted Company A on 2 February 1901 and organized it at the Presidio of San Francisco on 16 March.",
            stages: [
                {symbol: "US.45.inf.co.A.30", year: "16 Mar 1901", title: "Company A · 30th", sub: "Presidio of San Francisco", ref: source[15]}
              ],
            ref: source[15]
          },
          {
            id: "1-30-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-4-a"],
            history: "The Army constituted Company B on 2 February 1901 and organized it at the Presidio of San Francisco on 16 March.",
            stages: [
                {symbol: "US.45.inf.co.B.30", year: "16 Mar 1901", title: "Company B · 30th", sub: "Presidio of San Francisco", ref: source[16]}
              ],
            ref: source[16]
          },
          {
            id: "1-30-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.45.inf.reg.30", year: "2 Feb 1901", title: "30th Infantry", sub: "Regular Army expansion", ref: source[11]},
                {symbol: "@1-30-inf", year: "1918", title: "1st Battalion", sub: "30th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-30-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.45.inf.reg.30", year: "2 Feb 1901", title: "30th Infantry", sub: "Regular Army expansion", ref: source[11]},
                {symbol: "@1-30-inf", year: "1918", title: "1st Battalion", sub: "30th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-30-e",
            label: "Company E",
            station: "2nd Battalion · Crogis",
            group: "2nd Battalion",
            info: description["1-4-a"],
            history: "On 5 June 1918 Company E relieved elements of the French 10th Colonial Division north of Crogis.",
            stages: [
                {symbol: "US.45.inf.reg.30", year: "2 Feb 1901", title: "30th Infantry", sub: "Regular Army expansion", ref: source[11]},
                {symbol: "@2-30-inf", year: "1918", title: "2nd Battalion", sub: "30th Infantry", ref: source[0]}
              ],
            ref: source[2]
          },
          {
            id: "2-30-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.45.inf.reg.30", year: "2 Feb 1901", title: "30th Infantry", sub: "Regular Army expansion", ref: source[11]},
                {symbol: "@2-30-inf", year: "1918", title: "2nd Battalion", sub: "30th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-30-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.45.inf.reg.30", year: "2 Feb 1901", title: "30th Infantry", sub: "Regular Army expansion", ref: source[11]},
                {symbol: "@2-30-inf", year: "1918", title: "2nd Battalion", sub: "30th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-30-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.45.inf.reg.30", year: "2 Feb 1901", title: "30th Infantry", sub: "Regular Army expansion", ref: source[11]},
                {symbol: "@2-30-inf", year: "1918", title: "2nd Battalion", sub: "30th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-30-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.45.inf.reg.30", year: "2 Feb 1901", title: "30th Infantry", sub: "Regular Army expansion", ref: source[11]},
                {symbol: "@3-30-inf", year: "1918", title: "3rd Battalion", sub: "30th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-30-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.45.inf.reg.30", year: "2 Feb 1901", title: "30th Infantry", sub: "Regular Army expansion", ref: source[11]},
                {symbol: "@3-30-inf", year: "1918", title: "3rd Battalion", sub: "30th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-30-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.45.inf.reg.30", year: "2 Feb 1901", title: "30th Infantry", sub: "Regular Army expansion", ref: source[11]},
                {symbol: "@3-30-inf", year: "1918", title: "3rd Battalion", sub: "30th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-30-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.45.inf.reg.30", year: "2 Feb 1901", title: "30th Infantry", sub: "Regular Army expansion", ref: source[11]},
                {symbol: "@3-30-inf", year: "1918", title: "3rd Battalion", sub: "30th Infantry", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["38-inf", "9-mg"],
        links: [
          [source[11], "Army certificate · 30th Infantry"],
          [source[15], "Company A · 1st Battalion"],
          [source[16], "Company B · 2nd Battalion"],
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · The Marne"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "38-inf": {
        name: "38th Infantry",
        origin: "Syracuse · Cadre from the 30th",
        stages: [
          {symbol: "US.48.inf.reg.38", year: "1 June 1917", title: "38th Infantry", sub: "Syracuse · Cadre from the 30th", ref: source[17]},
          {symbol: "@38-inf", year: "1918", title: "38th Infantry", sub: "6th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.38.2", year: "16 Oct 1939", title: "38th Infantry", sub: "Assigned to 2nd Division", ref: source[17]}
        ],
        body: [
          ["1917", "The Army constituted the regiment on 15 May and organized it on 1 June at Syracuse, New York, with personnel from the 30th Infantry. Its assignment to the 3rd Division dates from 1 October."],
          ["1918", "The regiment crossed in stages. Part reached Glasgow on 4 April. The 3rd Battalion landed at Brest on 13 April. The 38th held the left subsector on the Marne in June."],
          ["1939", "On 16 October the Army transferred the 38th from the 3rd to the 2nd Division."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "38-inf-hq",
            label: "HQ Company",
            station: "38th Infantry",
            group: "Regimental companies",
            info: description["4-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.38", year: "1 June 1917", title: "38th Infantry", sub: "Syracuse · Cadre from the 30th", ref: source[17]}
              ],
            ref: source[10]
          },
          {
            id: "38-inf-mg",
            label: "Machine Gun Company",
            station: "38th Infantry",
            group: "Regimental companies",
            info: description["4-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.38", year: "1 June 1917", title: "38th Infantry", sub: "Syracuse · Cadre from the 30th", ref: source[17]}
              ],
            ref: source[10]
          },
          {
            id: "38-inf-supply",
            label: "Supply Company",
            station: "38th Infantry",
            group: "Regimental companies",
            info: description["4-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.38", year: "1 June 1917", title: "38th Infantry", sub: "Syracuse · Cadre from the 30th", ref: source[17]}
              ],
            ref: source[10]
          },
          {
            id: "1-38-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-4-a"],
            history: "The Army organized Company A at Syracuse on 1 June 1917. Its first period of service ended at Fort Sill on 1 October 1933. It returned there on 1 May 1939.",
            stages: [
                {symbol: "US.48.inf.co.A.38", year: "1 June 1917", title: "Company A · 38th", sub: "Syracuse · New York", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "1-38-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.48.inf.reg.38", year: "1 June 1917", title: "38th Infantry", sub: "Syracuse · Cadre from the 30th", ref: source[17]},
                {symbol: "@1-38-inf", year: "1918", title: "1st Battalion", sub: "38th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-38-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.48.inf.reg.38", year: "1 June 1917", title: "38th Infantry", sub: "Syracuse · Cadre from the 30th", ref: source[17]},
                {symbol: "@1-38-inf", year: "1918", title: "1st Battalion", sub: "38th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-38-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.48.inf.reg.38", year: "1 June 1917", title: "38th Infantry", sub: "Syracuse · Cadre from the 30th", ref: source[17]},
                {symbol: "@1-38-inf", year: "1918", title: "1st Battalion", sub: "38th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-38-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.48.inf.reg.38", year: "1 June 1917", title: "38th Infantry", sub: "Syracuse · Cadre from the 30th", ref: source[17]},
                {symbol: "@2-38-inf", year: "1918", title: "2nd Battalion", sub: "38th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-38-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.48.inf.reg.38", year: "1 June 1917", title: "38th Infantry", sub: "Syracuse · Cadre from the 30th", ref: source[17]},
                {symbol: "@2-38-inf", year: "1918", title: "2nd Battalion", sub: "38th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-38-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.48.inf.reg.38", year: "1 June 1917", title: "38th Infantry", sub: "Syracuse · Cadre from the 30th", ref: source[17]},
                {symbol: "@2-38-inf", year: "1918", title: "2nd Battalion", sub: "38th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-38-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.48.inf.reg.38", year: "1 June 1917", title: "38th Infantry", sub: "Syracuse · Cadre from the 30th", ref: source[17]},
                {symbol: "@2-38-inf", year: "1918", title: "2nd Battalion", sub: "38th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-38-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.48.inf.reg.38", year: "1 June 1917", title: "38th Infantry", sub: "Syracuse · Cadre from the 30th", ref: source[17]},
                {symbol: "@3-38-inf", year: "1918", title: "3rd Battalion", sub: "38th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-38-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.48.inf.reg.38", year: "1 June 1917", title: "38th Infantry", sub: "Syracuse · Cadre from the 30th", ref: source[17]},
                {symbol: "@3-38-inf", year: "1918", title: "3rd Battalion", sub: "38th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-38-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.48.inf.reg.38", year: "1 June 1917", title: "38th Infantry", sub: "Syracuse · Cadre from the 30th", ref: source[17]},
                {symbol: "@3-38-inf", year: "1918", title: "3rd Battalion", sub: "38th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-38-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-4-a"],
            stages: [
                {symbol: "US.48.inf.reg.38", year: "1 June 1917", title: "38th Infantry", sub: "Syracuse · Cadre from the 30th", ref: source[17]},
                {symbol: "@3-38-inf", year: "1918", title: "3rd Battalion", sub: "38th Infantry", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["30-inf", "9-mg"],
        links: [
          [source[17], "Army certificate · 38th Infantry"],
          [source[18], "Company A · 1st Battalion"],
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · The Marne"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "9-mg": {
        name: "9th Machine Gun Battalion",
        origin: "Liverpool · England",
        stages: [
          {symbol: "US.48.mg.bn.9", year: "12 Apr 1918", title: "9th Machine Gun Battalion", sub: "Liverpool · England", ref: source[1]},
          {symbol: "@9-mg", year: "1918", title: "9th Machine Gun Battalion", sub: "6th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["12 Apr 1918", "The battalion landed at Liverpool with the other two machine gun battalions and the 30th Infantry. Its assignment was 6th Infantry Brigade."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "9-mg-a",
            label: "Company A",
            station: "9th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["4-inf-mg"],
            stages: [
                {symbol: "@9-mg", year: "1918", title: "9th Machine Gun Battalion", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "9-mg-b",
            label: "Company B",
            station: "9th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["4-inf-mg"],
            stages: [
                {symbol: "@9-mg", year: "1918", title: "9th Machine Gun Battalion", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "9-mg-c",
            label: "Company C",
            station: "9th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["4-inf-mg"],
            stages: [
                {symbol: "@9-mg", year: "1918", title: "9th Machine Gun Battalion", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "9-mg-d",
            label: "Company D",
            station: "9th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["4-inf-mg"],
            stages: [
                {symbol: "@9-mg", year: "1918", title: "9th Machine Gun Battalion", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["30-inf", "38-inf"],
        links: [
          [source[1], "Army War College · Organization and movements"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "3rd Field Artillery Brigade",
        origin: "Artillery Brigade HQ",
        stages: [
          {symbol: "US.48.art.bde.3", year: "26 Nov 1917", title: "Artillery Brigade HQ", sub: "Camp Stanley · Texas", ref: source[1]},
          {symbol: "@artillery", year: "1918", title: "3rd Field Artillery Brigade", sub: "3rd Division", ref: source[0]}
        ],
        body: [
          ["26 Nov 1917", "The headquarters began organizing at Camp Stanley and moved to Camp Travis on 28 December. The brigade assembled for the first time at Camp Merritt in March 1918. The regiments trained at Camp Coëtquidan."],
          ["1918 organization", "10th Field Artillery, 18th Field Artillery, 76th Field Artillery and the 3rd Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · The Marne"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "10-fa": {
        name: "10th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.reg.10", year: "1 June 1917", title: "10th Field Artillery", sub: "Douglas, Arizona", ref: source[19]},
          {symbol: "@10-fa", year: "1918", title: "10th Field Artillery", sub: "75 mm guns · 3rd Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.bn.10", year: "1 Oct 1940", title: "10th Field Artillery Battalion", sub: "3rd Division", ref: source[19]}
        ],
        body: [
          ["1917", "10th Field Artillery organized at Douglas, Arizona on 1 June 1917. Personnel from the 6th Field Artillery furnished the cadre."],
          ["Overseas", "The regiment reached Bordeaux on 7 May 1918 with the 3rd Battalion of the 18th Field Artillery."],
          ["Later organization", "The Army reduced the regiment to a battalion in 1940. In 1957 the 10th Artillery became a parent regiment."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "10-fa-hq",
            label: "HQ Company",
            station: "10th Field Artillery",
            group: "Regimental companies",
            info: description["10-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.10", year: "1 June 1917", title: "10th Field Artillery", sub: "Douglas, Arizona", ref: source[19]}
              ],
            ref: source[20]
          },
          {
            id: "10-fa-supply",
            label: "Supply Company",
            station: "10th Field Artillery",
            group: "Regimental companies",
            info: description["10-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.10", year: "1 June 1917", title: "10th Field Artillery", sub: "Douglas, Arizona", ref: source[19]}
              ],
            ref: source[20]
          },
          {
            id: "1-10-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-10-fa-a"],
            history: "The Army constituted Battery A in 1916 and organized it at Douglas, Arizona on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.A.10", year: "1 July 1916", title: "Battery A", sub: "Constituted · 10th Field Artillery", ref: source[21]},
                {symbol: "US.48.art.co.A.10", year: "1 June 1917", title: "Battery A", sub: "Douglas · Arizona", ref: source[21]}
              ],
            ref: source[21]
          },
          {
            id: "1-10-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-10-fa-a"],
            history: "The Army constituted Battery B in 1916 and organized it at Douglas, Arizona on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.B.10", year: "1 July 1916", title: "Battery B", sub: "Constituted · 10th Field Artillery", ref: source[22]},
                {symbol: "US.48.art.co.B.10", year: "1 June 1917", title: "Battery B", sub: "Douglas · Arizona", ref: source[22]}
              ],
            ref: source[22]
          },
          {
            id: "1-10-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-10-fa-a"],
            history: "The Army constituted Battery C in 1916 and organized it at Douglas, Arizona on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.C.10", year: "1 July 1916", title: "Battery C", sub: "Constituted · 10th Field Artillery", ref: source[23]},
                {symbol: "US.48.art.co.C.10", year: "1 June 1917", title: "Battery C", sub: "Douglas · Arizona", ref: source[23]}
              ],
            ref: source[23]
          },
          {
            id: "2-10-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-10-fa-a"],
            history: "The Army constituted Battery D in 1916 and organized it at Douglas, Arizona on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.D.10", year: "1 July 1916", title: "Battery D", sub: "Constituted · 10th Field Artillery", ref: source[24]},
                {symbol: "US.48.art.co.D.10", year: "1 June 1917", title: "Battery D", sub: "Douglas · Arizona", ref: source[24]}
              ],
            ref: source[24]
          },
          {
            id: "2-10-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-10-fa-a"],
            history: "The Army constituted Battery E in 1916 and organized it at Douglas, Arizona on 1 July 1917.",
            stages: [
                {symbol: "US.48.art.co.E.10", year: "1 July 1916", title: "Battery E", sub: "Constituted · 10th Field Artillery", ref: source[25]},
                {symbol: "US.48.art.co.E.10", year: "1 July 1917", title: "Battery E", sub: "Douglas · Arizona", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "2-10-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-10-fa-a"],
            history: "The Army constituted Battery F in 1916 and organized it at Douglas, Arizona on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.F.10", year: "1 July 1916", title: "Battery F", sub: "Constituted · 10th Field Artillery", ref: source[26]},
                {symbol: "US.48.art.co.F.10", year: "1 June 1917", title: "Battery F", sub: "Douglas · Arizona", ref: source[26]}
              ],
            ref: source[26]
          }
        ],
        related: ["18-fa", "76-fa", "3-mortar"],
        links: [
          [source[19], "Army field artillery lineage · 10th"],
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · The Marne"],
          [source[0], "Army War College · Assigned units"],
          [source[20], "AEF organization tables · 1918"]
        ]
      },
      "18-fa": {
        name: "18th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "US.48.art.reg.18", year: "1 June 1917", title: "18th Field Artillery", sub: "Fort Bliss, Texas", ref: source[27]},
          {symbol: "@18-fa", year: "1918", title: "18th Field Artillery", sub: "155 mm howitzers · 3rd Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.18", year: "1 Mar 1943", title: "18th Field Artillery Group", sub: "Headquarters branch", ref: source[27]}
        ],
        body: [
          ["1917", "18th Field Artillery organized at Fort Bliss, Texas on 1 June 1917. Personnel from the 5th Field Artillery furnished the cadre."],
          ["Overseas", "The 3rd Battalion arrived at Bordeaux on 7 May 1918. Other elements of the brigade landed at Saint-Nazaire on 12 and 13 May."],
          ["Later organization", "Headquarters became the group headquarters. Four battalions became the 685th, 687th, 689th and 693rd Field Artillery Battalions."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "18-fa-hq",
            label: "HQ Company",
            station: "18th Field Artillery",
            group: "Regimental companies",
            info: description["10-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.18", year: "1 June 1917", title: "18th Field Artillery", sub: "Fort Bliss, Texas", ref: source[27]}
              ],
            ref: source[20]
          },
          {
            id: "18-fa-supply",
            label: "Supply Company",
            station: "18th Field Artillery",
            group: "Regimental companies",
            info: description["10-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.18", year: "1 June 1917", title: "18th Field Artillery", sub: "Fort Bliss, Texas", ref: source[27]}
              ],
            ref: source[20]
          },
          {
            id: "1-18-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-18-fa-a"],
            history: "The Army constituted Battery A in 1916 and organized it at Fort Bliss, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.A.18", year: "1 July 1916", title: "Battery A", sub: "Constituted · 18th Field Artillery", ref: source[28]},
                {symbol: "US.48.art.co.A.18", year: "1 June 1917", title: "Battery A", sub: "Fort Bliss · Texas", ref: source[28]}
              ],
            ref: source[28]
          },
          {
            id: "1-18-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-18-fa-a"],
            history: "The Army constituted Battery B in 1916 and organized it at Fort Bliss, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.B.18", year: "1 July 1916", title: "Battery B", sub: "Constituted · 18th Field Artillery", ref: source[29]},
                {symbol: "US.48.art.co.B.18", year: "1 June 1917", title: "Battery B", sub: "Fort Bliss · Texas", ref: source[29]}
              ],
            ref: source[29]
          },
          {
            id: "2-18-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-18-fa-a"],
            history: "The Army constituted Battery C in 1916 and organized it at Fort Bliss, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.C.18", year: "1 July 1916", title: "Battery C", sub: "Constituted · 18th Field Artillery", ref: source[30]},
                {symbol: "US.48.art.co.C.18", year: "1 June 1917", title: "Battery C", sub: "Fort Bliss · Texas", ref: source[30]}
              ],
            ref: source[30]
          },
          {
            id: "2-18-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-18-fa-a"],
            history: "The Army constituted Battery D in 1916 and organized it at Fort Bliss, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.D.18", year: "1 July 1916", title: "Battery D", sub: "Constituted · 18th Field Artillery", ref: source[31]},
                {symbol: "US.48.art.co.D.18", year: "1 June 1917", title: "Battery D", sub: "Fort Bliss · Texas", ref: source[31]}
              ],
            ref: source[31]
          },
          {
            id: "3-18-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-18-fa-a"],
            history: "The Army constituted Battery E in 1916 and organized it at Fort Bliss, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.E.18", year: "1 July 1916", title: "Battery E", sub: "Constituted · 18th Field Artillery", ref: source[32]},
                {symbol: "US.48.art.co.E.18", year: "1 June 1917", title: "Battery E", sub: "Fort Bliss · Texas", ref: source[32]}
              ],
            ref: source[32]
          },
          {
            id: "3-18-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-18-fa-a"],
            history: "The Army constituted Battery F in 1916 and organized it at Fort Bliss, Texas on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.F.18", year: "1 July 1916", title: "Battery F", sub: "Constituted · 18th Field Artillery", ref: source[33]},
                {symbol: "US.48.art.co.F.18", year: "1 June 1917", title: "Battery F", sub: "Fort Bliss · Texas", ref: source[33]}
              ],
            ref: source[33]
          }
        ],
        related: ["10-fa", "76-fa", "3-mortar"],
        links: [
          [source[27], "Army field artillery lineage · 18th"],
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · The Marne"],
          [source[0], "Army War College · Assigned units"],
          [source[20], "AEF organization tables · 1918"]
        ]
      },
      "76-fa": {
        name: "76th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.cav.reg.18", year: "13 June 1917", title: "18th Cavalry", sub: "Fort Ethan Allen · Vermont", ref: source[34]},
          {symbol: "US.48.art.reg.76", year: "1 Nov 1917", title: "76th Field Artillery", sub: "Converted from cavalry", ref: source[34]},
          {symbol: "@76-fa", year: "1918", title: "76th Field Artillery", sub: "75 mm guns · 3rd Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.bn.76", year: "22 Jan 1941", title: "76th Field Artillery Battalion", sub: "7th Division", ref: source[34]}
        ],
        body: [
          ["Cavalry origin", "The 18th Cavalry organized on 13 June 1917 at Fort Ethan Allen, Vermont. The Army converted it to the 76th Field Artillery on 1 November and assigned it to the division on 12 November."],
          ["France", "The regiment, less the 2nd Battalion, arrived at Brest on 6 May 1918."],
          ["1941", "After leaving the 3rd Division in 1939, the regiment joined the 7th Division in July 1940. It became a battalion on 22 January 1941."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "76-fa-hq",
            label: "HQ Company",
            station: "76th Field Artillery",
            group: "Regimental companies",
            info: description["10-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.76", year: "1 Nov 1917", title: "76th Field Artillery", sub: "Converted from cavalry", ref: source[34]}
              ],
            ref: source[20]
          },
          {
            id: "76-fa-supply",
            label: "Supply Company",
            station: "76th Field Artillery",
            group: "Regimental companies",
            info: description["10-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.76", year: "1 Nov 1917", title: "76th Field Artillery", sub: "Converted from cavalry", ref: source[34]}
              ],
            ref: source[20]
          },
          {
            id: "1-76-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-10-fa-a"],
            history: "Troops A and B of the 18th Cavalry combined to form Battery A on 1 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.AB.18", year: "13 June 1917", title: "Troops A and B", sub: "18th Cavalry", ref: source[35]},
                {symbol: "US.48.art.co.A.76", year: "1 Nov 1917", title: "Battery A", sub: "76th Field Artillery", ref: source[35]}
              ],
            ref: source[35]
          },
          {
            id: "1-76-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-10-fa-a"],
            history: "Troops C and D of the 18th Cavalry combined to form Battery B on 1 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.CD.18", year: "13 June 1917", title: "Troops C and D", sub: "18th Cavalry", ref: source[36]},
                {symbol: "US.48.art.co.B.76", year: "1 Nov 1917", title: "Battery B", sub: "76th Field Artillery", ref: source[36]}
              ],
            ref: source[36]
          },
          {
            id: "1-76-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-10-fa-a"],
            history: "Troops E and F of the 18th Cavalry combined to form Battery C on 1 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.EF.18", year: "13 June 1917", title: "Troops E and F", sub: "18th Cavalry", ref: source[37]},
                {symbol: "US.48.art.co.C.76", year: "1 Nov 1917", title: "Battery C", sub: "76th Field Artillery", ref: source[37]}
              ],
            ref: source[37]
          },
          {
            id: "2-76-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-10-fa-a"],
            history: "Troops G and H of the 18th Cavalry combined to form Battery D on 1 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.GH.18", year: "13 June 1917", title: "Troops G and H", sub: "18th Cavalry", ref: source[38]},
                {symbol: "US.48.art.co.D.76", year: "1 Nov 1917", title: "Battery D", sub: "76th Field Artillery", ref: source[38]}
              ],
            ref: source[38]
          },
          {
            id: "2-76-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-10-fa-a"],
            history: "Troops I and K of the 18th Cavalry combined to form Battery E on 1 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.IK.18", year: "13 June 1917", title: "Troops I and K", sub: "18th Cavalry", ref: source[39]},
                {symbol: "US.48.art.co.E.76", year: "1 Nov 1917", title: "Battery E", sub: "76th Field Artillery", ref: source[39]}
              ],
            ref: source[39]
          },
          {
            id: "2-76-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-10-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.76", year: "1 Nov 1917", title: "76th Field Artillery", sub: "Converted from cavalry", ref: source[34]},
                {symbol: "@2-76-fa", year: "1918", title: "2nd Battalion", sub: "76th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          }
        ],
        related: ["10-fa", "18-fa", "3-mortar"],
        links: [
          [source[34], "Army certificate · 76th Field Artillery"],
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · The Marne"],
          [source[0], "Army War College · Assigned units"],
          [source[20], "AEF organization tables · 1918"]
        ]
      },
      "3-mortar": {
        name: "3rd Trench Mortar Battery",
        origin: "3rd Field Artillery Brigade",
        stages: [
          {symbol: "US.48.art.bde.3", year: "1917–18", title: "3rd Field Artillery Brigade", sub: "Parent command", ref: source[0]},
          {symbol: "@3-mortar", year: "1918", title: "3rd Trench Mortar Battery", sub: "3rd Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["14–15 July 1918", "An account of Pfc. George Wiley Byrd’s service places six of the battery’s mortars on the south bank of the Marne opposite Gland. Men prepared additional positions near Mézy. Byrd died near Fossoy on 15 July."]
        ],
        caption: "",
        rows: [
          {
            id: "3-mortar-battery",
            label: "Mortar Battery",
            station: "3rd Field Artillery Brigade",
            group: "Wartime organization",
            info: description["3-mortar-battery"],
            stages: [
                {symbol: "US.48.art.bde.3", year: "1917–18", title: "3rd Field Artillery Brigade", sub: "Parent command", ref: source[0]}
              ],
            ref: source[20]
          }
        ],
        related: ["10-fa", "18-fa", "76-fa"],
        links: [
          [source[40], "U.S. World War I Centennial Commission · George Wiley Byrd"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[20], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "First elements overseas",
        stages: [
          {symbol: "US.48.hq.unit", year: "Dec 1917", title: "Division troops", sub: "First elements overseas", ref: source[1]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "3rd Division · Support units", ref: source[0]}
        ],
        body: [
          ["Dec 1917", "The engineers sailed in December. The signal battalion followed the advance detachment overseas in February. The divisional machine gun battalion reached Liverpool in April."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Organization and movements"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "7-mg": {
        name: "7th Machine Gun Battalion",
        origin: "Camp Greene · North Carolina",
        stages: [
          {symbol: "US.48.mg.bn.7", year: "Nov 1917", title: "7th Machine Gun Battalion", sub: "Camp Greene · North Carolina", ref: source[1]},
          {symbol: "@7-mg", year: "1918", title: "7th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["12 Apr 1918", "The battalion landed at Liverpool with the other two machine gun battalions and the 30th Infantry. Its assignment was Division troops."],
          ["31 May 1918", "Attached to the French 10th Colonial Division, the battalion entered the line on the south bank of the Marne at Château-Thierry."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "7-mg-a",
            label: "Company A",
            station: "7th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["7-mg-a"],
            stages: [
                {symbol: "@7-mg", year: "1918", title: "7th Machine Gun Battalion", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "7-mg-b",
            label: "Company B",
            station: "7th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["7-mg-a"],
            stages: [
                {symbol: "@7-mg", year: "1918", title: "7th Machine Gun Battalion", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["6-eng", "5-sig"],
        links: [
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · The Marne"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "6-eng": {
        name: "6th Engineers",
        origin: "Provisional engineer battalion",
        stages: [
          {symbol: "US.34.eng.bn", year: "31 Dec 1861", title: "Provisional engineer battalion", sub: "Washington · D.C.", ref: source[41]},
          {symbol: "US.48.eng.reg.1", year: "July 1916", title: "1st Engineer Regiment", sub: "Parent of the 6th", ref: source[41]},
          {symbol: "@6-eng", year: "1918", title: "6th Engineers", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.eng.bn.6", year: "12 Oct 1939", title: "6th Engineer Battalion", sub: "1st Battalion branch", ref: source[41]}
        ],
        body: [
          ["1861–1917", "The provisional engineer battalion formed in Washington in December 1861. The 1st Battalion emerged from the 1901 expansion and became a regiment in 1916. In May 1917 it expanded into the 1st, 6th and 7th Regiments of Engineers."],
          ["France", "The 6th Engineers and their train sailed from Hoboken in December 1917. In March 1918 elements fought as infantry with the British Fifth Army on the Somme."],
          ["12 October 1939", "The regiment split. Its 1st Battalion became the 6th Engineer Battalion, assigned to the 6th Division. Its 2nd Battalion became the separate 10th Engineer Battalion."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-6-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-6-eng-a"],
            stages: [
                {symbol: "@6-eng", year: "1918", title: "6th Engineers", sub: "Parent unit · 3rd Division", ref: source[0]},
                {symbol: "@1-6-eng", year: "1918", title: "1st Battalion", sub: "6th Engineers", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "1-6-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-6-eng-a"],
            stages: [
                {symbol: "@6-eng", year: "1918", title: "6th Engineers", sub: "Parent unit · 3rd Division", ref: source[0]},
                {symbol: "@1-6-eng", year: "1918", title: "1st Battalion", sub: "6th Engineers", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "1-6-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-6-eng-a"],
            stages: [
                {symbol: "@6-eng", year: "1918", title: "6th Engineers", sub: "Parent unit · 3rd Division", ref: source[0]},
                {symbol: "@1-6-eng", year: "1918", title: "1st Battalion", sub: "6th Engineers", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "2-6-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-6-eng-a"],
            stages: [
                {symbol: "@6-eng", year: "1918", title: "6th Engineers", sub: "Parent unit · 3rd Division", ref: source[0]},
                {symbol: "@2-6-eng", year: "1918", title: "2nd Battalion", sub: "6th Engineers", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "2-6-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-6-eng-a"],
            stages: [
                {symbol: "@6-eng", year: "1918", title: "6th Engineers", sub: "Parent unit · 3rd Division", ref: source[0]},
                {symbol: "@2-6-eng", year: "1918", title: "2nd Battalion", sub: "6th Engineers", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "2-6-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-6-eng-a"],
            stages: [
                {symbol: "@6-eng", year: "1918", title: "6th Engineers", sub: "Parent unit · 3rd Division", ref: source[0]},
                {symbol: "@2-6-eng", year: "1918", title: "2nd Battalion", sub: "6th Engineers", ref: source[0]}
              ],
            ref: source[6]
          }
        ],
        related: ["6-eng-train"],
        links: [
          [source[41], "Army certificate · 6th Engineer Battalion"],
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · The Marne"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "5-sig": {
        name: "5th Field Signal Battalion",
        origin: "5th Field Battalion",
        stages: [
          {symbol: "US.48.sig.bn.5", year: "26 June 1917", title: "5th Field Battalion", sub: "Signal Corps · Fort Leavenworth", ref: source[42]},
          {symbol: "@5-sig", year: "1918", title: "5th Field Signal Battalion", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.sig.co.3", year: "14 Feb 1921", title: "3rd Signal Company", sub: "3rd Division", ref: source[42]},
          {symbol: "US.48.sig.co.HQ.123", year: "1 July 1957", title: "123rd Signal Battalion", sub: "Headquarters company", ref: source[42]}
        ],
        body: [
          ["1917", "Organized as the 5th Field Battalion, Signal Corps, on 26 June at Fort Leavenworth, the unit took its wartime name on 3 August. The Army assigned it to the division on 12 November."],
          ["1918", "It sailed on 27 February with the division’s advance detachment and reached Brest on 11 March."],
          ["Later designations", "The 3rd Signal Company succeeded the battalion in February 1921. The company became the headquarters company of the 123rd Signal Battalion in 1957."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "5-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["5-sig-a"],
            stages: [
                {symbol: "@5-sig", year: "1918", title: "5th Field Signal Battalion", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "5-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["5-sig-b"],
            stages: [
                {symbol: "@5-sig", year: "1918", title: "5th Field Signal Battalion", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "5-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["5-sig-c"],
            stages: [
                {symbol: "@5-sig", year: "1918", title: "5th Field Signal Battalion", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[6]
          }
        ],
        related: ["7-mg", "6-eng"],
        links: [
          [source[42], "Signal Corps · 123rd Signal Battalion"],
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · The Marne"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "Liverpool · England",
        stages: [
          {symbol: "US.48.trn.unit.3", year: "29 Mar 1918", title: "Division trains", sub: "Liverpool · England", ref: source[1]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "3rd Division · Support units", ref: source[0]}
        ],
        body: [
          ["29 Mar 1918", "The train headquarters and military police landed with the ammunition train at Liverpool. The supply and sanitary trains followed through Brest in April."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Organization and movements"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "3-mp": {
        name: "3rd Train Headquarters and Military Police",
        origin: "Train HQ and military police",
        stages: [
          {symbol: "US.48.mp.unit.3", year: "29 Mar 1918", title: "Train HQ and military police", sub: "Liverpool · England", ref: source[1]},
          {symbol: "@3-mp", year: "1918", title: "3rd Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["29 Mar 1918", "The train headquarters and military police landed with the ammunition train at Liverpool. The supply and sanitary trains followed through Brest in April."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "3-mp-1",
            label: "1st MP Company",
            station: "3rd Train Headquarters and Military Police",
            group: "Military police",
            info: description["3-mp-1"],
            stages: [
                {symbol: "@3-mp", year: "1918", title: "3rd Train Headquarters and Military Police", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "3-mp-2",
            label: "2nd MP Company",
            station: "3rd Train Headquarters and Military Police",
            group: "Military police",
            info: description["3-mp-1"],
            stages: [
                {symbol: "@3-mp", year: "1918", title: "3rd Train Headquarters and Military Police", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[6]
          }
        ],
        links: [
          [source[1], "Army War College · Organization and movements"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "3-ammo": {
        name: "3rd Ammunition Train",
        origin: "Liverpool · England",
        stages: [
          {symbol: "US.48.ammo.unit.3", year: "29 Mar 1918", title: "3rd Ammunition Train", sub: "Liverpool · England", ref: source[1]},
          {symbol: "@3-ammo", year: "1918", title: "3rd Ammunition Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["29 Mar 1918", "The train headquarters and military police landed with the ammunition train at Liverpool. The supply and sanitary trains followed through Brest in April."],
          ["7 April 1918", "The ammunition train led the artillery brigade’s movement from Le Havre to Camp Coëtquidan."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "3-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["3-ammo-a"],
            stages: [
                {symbol: "@3-ammo", year: "1918", title: "3rd Ammunition Train", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "3-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["3-ammo-a"],
            stages: [
                {symbol: "@3-ammo", year: "1918", title: "3rd Ammunition Train", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "3-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["3-ammo-a"],
            stages: [
                {symbol: "@3-ammo", year: "1918", title: "3rd Ammunition Train", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "3-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["3-ammo-a"],
            stages: [
                {symbol: "@3-ammo", year: "1918", title: "3rd Ammunition Train", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "3-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["3-ammo-e"],
            stages: [
                {symbol: "@3-ammo", year: "1918", title: "3rd Ammunition Train", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "3-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["3-ammo-e"],
            stages: [
                {symbol: "@3-ammo", year: "1918", title: "3rd Ammunition Train", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "3-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["3-ammo-g"],
            stages: [
                {symbol: "@3-ammo", year: "1918", title: "3rd Ammunition Train", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[6]
          }
        ],
        links: [
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · The Marne"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "3-supply": {
        name: "3rd Supply Train",
        origin: "Brest · France",
        stages: [
          {symbol: "US.48.sup.unit.3", year: "28 Apr 1918", title: "3rd Supply Train", sub: "Brest · France", ref: source[1]},
          {symbol: "@3-supply", year: "1918", title: "3rd Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["28 Apr 1918", "The supply and sanitary trains reached Brest a month after the ammunition train landed in England."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "3-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["3-supply-a"],
            stages: [
                {symbol: "@3-supply", year: "1918", title: "3rd Supply Train", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "3-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["3-supply-a"],
            stages: [
                {symbol: "@3-supply", year: "1918", title: "3rd Supply Train", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "3-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["3-supply-a"],
            stages: [
                {symbol: "@3-supply", year: "1918", title: "3rd Supply Train", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "3-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["3-supply-a"],
            stages: [
                {symbol: "@3-supply", year: "1918", title: "3rd Supply Train", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "3-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["3-supply-a"],
            stages: [
                {symbol: "@3-supply", year: "1918", title: "3rd Supply Train", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "3-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["3-supply-a"],
            stages: [
                {symbol: "@3-supply", year: "1918", title: "3rd Supply Train", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[6]
          }
        ],
        links: [
          [source[1], "Army War College · Organization and movements"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "6-eng-train": {
        name: "6th Engineer Train",
        origin: "Hoboken · New Jersey",
        stages: [
          {symbol: "US.48.eng.unit.6", year: "4–5 Dec 1917", title: "6th Engineer Train", sub: "Hoboken · New Jersey", ref: source[1]},
          {symbol: "@6-eng-train", year: "1918", title: "6th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["4–5 Dec 1917", "The train crossed the Atlantic with the 6th Engineers. The two units landed at Brest and Saint-Nazaire on 21 and 22 December, months before most of the division."]
        ],
        caption: "",
        rows: [
          {
            id: "6-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["6-eng-train-train"],
            stages: [
                {symbol: "US.48.eng.unit.6", year: "4–5 Dec 1917", title: "6th Engineer Train", sub: "Hoboken · New Jersey", ref: source[1]}
              ],
            ref: source[6]
          }
        ],
        related: ["6-eng"],
        links: [
          [source[1], "Army War College · Organization and movements"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "3-san": {
        name: "3rd Sanitary Train",
        origin: "Advance medical units",
        stages: [
          {symbol: "US.48.med.unit.3", year: "Mar–Apr 1918", title: "3rd Sanitary Train", sub: "Advance medical units", ref: source[1]},
          {symbol: "@3-san", year: "1918", title: "3rd Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Mar–Apr 1918", "Field Hospital 5 reached Saint-Nazaire on 27 March. Ambulance Companies 7 and 27 and Field Hospital 27 landed at Bordeaux between 30 March and 6 April. The sanitary train arrived at Brest on 28 April."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 26 and Field Hospital 26 used animal transport."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "3-san-amb-5",
            label: "Ambulance Co. 5",
            station: "3rd Sanitary Train",
            group: "Ambulance companies",
            info: description["3-san-amb-5"],
            stages: [
                {symbol: "@3-san", year: "1918", title: "3rd Sanitary Train", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "3-san-amb-7",
            label: "Ambulance Co. 7",
            station: "Bordeaux · March–April",
            group: "Ambulance companies",
            info: description["3-san-amb-5"],
            history: "This unit landed in France ahead of the main body of the sanitary train.",
            stages: [
                {symbol: "@3-san", year: "1918", title: "3rd Sanitary Train", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[1]
          },
          {
            id: "3-san-amb-26",
            label: "Ambulance Co. 26",
            station: "3rd Sanitary Train",
            group: "Ambulance companies",
            info: description["3-san-amb-26"],
            stages: [
                {symbol: "@3-san", year: "1918", title: "3rd Sanitary Train", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "3-san-amb-27",
            label: "Ambulance Co. 27",
            station: "Bordeaux · March–April",
            group: "Ambulance companies",
            info: description["3-san-amb-5"],
            history: "This unit landed in France ahead of the main body of the sanitary train.",
            stages: [
                {symbol: "@3-san", year: "1918", title: "3rd Sanitary Train", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[1]
          },
          {
            id: "3-hosp-fh-5",
            label: "Field Hospital 5",
            station: "Saint-Nazaire · 27 March",
            group: "Field hospitals",
            info: description["3-hosp-fh-5"],
            history: "This unit landed in France ahead of the main body of the sanitary train.",
            stages: [
                {symbol: "@3-san", year: "1918", title: "3rd Sanitary Train", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[1]
          },
          {
            id: "3-hosp-fh-7",
            label: "Field Hospital 7",
            station: "3rd Sanitary Train",
            group: "Field hospitals",
            info: description["3-hosp-fh-5"],
            stages: [
                {symbol: "@3-san", year: "1918", title: "3rd Sanitary Train", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "3-hosp-fh-26",
            label: "Field Hospital 26",
            station: "3rd Sanitary Train",
            group: "Field hospitals",
            info: description["3-hosp-fh-26"],
            stages: [
                {symbol: "@3-san", year: "1918", title: "3rd Sanitary Train", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "3-hosp-fh-27",
            label: "Field Hospital 27",
            station: "Bordeaux · March–April",
            group: "Field hospitals",
            info: description["3-hosp-fh-5"],
            history: "This unit landed in France ahead of the main body of the sanitary train.",
            stages: [
                {symbol: "@3-san", year: "1918", title: "3rd Sanitary Train", sub: "Parent unit · 3rd Division", ref: source[0]}
              ],
            ref: source[1]
          }
        ],
        links: [
          [source[1], "Army War College · Organization and movements"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "AEF organization tables · 1918"],
          [source[43], "U.S. Army Medical Department · U.S. Army Medical Department, divisional medical service, chapter IV"],
          [source[44], "U.S. Army Medical Department · U.S. Army Medical Department, Field Operations, medical units of the"]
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
