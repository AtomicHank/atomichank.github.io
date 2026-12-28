// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=34",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=37",
    /* 2 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=39",
    /* 3 */ "https://www.marines.mil/Portals/1/Publications/The%20United%20States%20Marine%20Corps%20in%20the%20World%20War%20%20PCN%2019000411300.pdf#page=37",
    /* 4 */ "https://www.usmcu.edu/Portals/218/HD/WW%20I-Order%20of%20Battle.pdf?timestamp=1556197463190&ver=2019-04-25-090207-660#page=58",
    /* 5 */ "https://www.officialmilitaryribbons.com/pdf/army_divisions_brigade_lineage_honors_pdf/Headquarters%20and%20Headquarters%20Battalion%2C%202d%20Infantry%20Division.pdf#page=1",
    /* 6 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 7 */ "https://www.2id.korea.army.mil/About-Us/History/",
    /* 8 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 9 */ "https://www.officialmilitaryribbons.com/pdf/army_divisions_brigade_lineage_honors_pdf/Headquarters%20and%20Headquarters%20Company%2C%203d%20Brigade%20Combat%20Team%2C%202d%20Infantry%20Division.pdf#page=1",
    /* 10 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/9th%20Infantry%20Regiment.pdf?ver=jftokowdccoBIQbIqSedpQ%3D%3D#page=1",
    /* 11 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 12 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/2d%20Battalion%209th%20Infantry%20Regiment.pdf?ver=T1QW_MuP1AQRmOQXJz-EWQ%3D%3D#page=1",
    /* 13 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/23d%20Infantry%20Regiment.pdf?ver=C4E6umQ9mTyCLCxjxWl9iQ%3D%3D#page=1",
    /* 14 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/1st%20Battalion%2023d%20Infantry%20Regiment.pdf?ver=aHUGylBPpCUta6Jg1NY1Xg%3D%3D#page=1",
    /* 15 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/2d%20Battalion%2023d%20Infantry%20Regiment.pdf?ver=pGdk0dKM2zxxaQ2UB48-oQ%3D%3D#page=1",
    /* 16 */ "https://www.1stmardiv.marines.mil/Units/5TH-MARINE-REGT/History/Lineage/",
    /* 17 */ "https://www.marines.mil/Portals/1/Publications/A%20Brief%20History%20of%20the%206th%20Marines%20%20PCN%2019000310000_4.pdf?ver=2012-10-11-163145-723#page=61",
    /* 18 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=557",
    /* 19 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 20 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=560",
    /* 21 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=562",
    /* 22 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=565",
    /* 23 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=567",
    /* 24 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=569",
    /* 25 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=571",
    /* 26 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=609",
    /* 27 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=612",
    /* 28 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=614",
    /* 29 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=616",
    /* 30 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=618",
    /* 31 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=620",
    /* 32 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=622",
    /* 33 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=649",
    /* 34 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=651",
    /* 35 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=653",
    /* 36 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=656",
    /* 37 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=658",
    /* 38 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=660",
    /* 39 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=662",
    /* 40 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/Engineers/2d%20Engineer%20Battalion.pdf?ver=h8b_vcpOIzJTzrJSNXVW2w%3D%3D#page=1",
    /* 41 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-15.pdf#page=388",
    /* 42 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-15.pdf#page=389",
    /* 43 */ "https://tile.loc.gov/storage-services/public/gdcmassbookdig/officialhistoryo00uni/officialhistoryo00uni.pdf#page=107",
    /* 44 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 45 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter10/",
    /* 46 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "9-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "9-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "9-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-9-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "12-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "12-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-12-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-17-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "2-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "4-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-2-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "1-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "1-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "1-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "2-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "2-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "2-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "2-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "2-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "2-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "2-san-amb-1": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "2-san-amb-16": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "2-hosp-fh-1": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "2-hosp-fh-16": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 2,
    name: "2nd Division",
    subtitle: "Indianhead · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "3rd Infantry Brigade", ["9-inf", "23-inf", "5-mg"]],
        ["brigade-2", "4th Marine Brigade (Infantry)", ["5-inf", "6-inf", "6-mg"]],
        ["artillery", "2nd Field Artillery Brigade", ["12-fa", "15-fa", "17-fa", "2-mortar"]],
        ["troop-title", "Division troops", ["4-mg", "2-eng", "1-sig"]],
        ["trains", "Division trains", ["2-mp", "2-ammo", "2-supply", "2-eng-train", "2-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "3rd Brigade", "4th Marine Brigade", "2nd Artillery", "Division troops", "Trains"],
    notes: [
        "The 2nd Division assembled in France from Regular Army and Marine Corps units. Marine company numbers and their corresponding letters identify the same companies.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Army War College · Formation and embarkation"],
        [source[2], "Army War College · Assembly in France"],
        [source[3], "Marine Corps · Companies of the 4th Brigade"],
        [source[4], "Marine Corps · Machine gun organization"],
        [source[5], "Army certificate · 2nd Division"],
        [source[6], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/2d-infantry.svg",
    markers: {
      "hq": "../US%20Divisions/BLU%202ID%20short%20v1.png",
      "brigade-1": "../US%20Infantry%20Brigades/WWI%20Brigades/BLU%20USA%203%20IN%20BDE%202ID%201918.png",
      "9-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%209%20IN%20RGT.png",
      "1-9-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%209%20IN%20RGT.png",
      "2-9-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%209%20IN%20RGT.png",
      "3-9-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%209%20IN%20RGT.png",
      "23-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2023%20IN%20RGT.png",
      "1-23-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2023%20IN%20RGT.png",
      "2-23-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2023%20IN%20RGT.png",
      "3-23-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2023%20IN%20RGT.png",
      "5-mg": "../US%20Machine%20Gun%20Battalions/BLU%20USA%205%20MG%20BN%202D%201918.png",
      "brigade-2": "../US%20Marines/Brigades/BLU%20USA%204%20MAR%20BDE%202ID%201918.png",
      "5-inf": "../US%20Marines/Regiments/BLU%20USA%205%20MAR%20RGT%201918.png",
      "1-5-inf": "../US%20Marines/Battalions/BLU%20USA%201%20BN%205%20MAR%20RGT%201918.png",
      "2-5-inf": "../US%20Marines/Battalions/BLU%20USA%202%20BN%205%20MAR%20RGT%201918.png",
      "3-5-inf": "../US%20Divisions/1918/2ID/units/3-5.png",
      "6-inf": "../US%20Marines/Regiments/BLU%20USA%206%20MAR%20RGT%201918.png",
      "1-6-inf": "../US%20Marines/Battalions/BLU%20USA%201%20BN%206%20MAR%20RGT%201918.png",
      "2-6-inf": "../US%20Marines/Battalions/BLU%20USA%202%20BN%206%20MAR%20RGT%201918.png",
      "3-6-inf": "../US%20Divisions/1918/2ID/units/3-6.png",
      "6-mg": "../US%20Machine%20Gun%20Battalions/BLU%20USA%206%20MG%20BN%202ID%201918.png",
      "artillery": "../US%20Artillery%20Brigades/BLU%20USA%202%20FA%20BDE%202ID%201918.png",
      "12-fa": "../US%20Artillery%20Regiments/BLU%20USA%2012%20FA%20RGT.png",
      "1-12-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%201%20BN%2012%20FA%20RGT.png",
      "2-12-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%202%20BN%2012%20FA%20RGT.png",
      "15-fa": "../US%20Artillery%20Regiments/BLU%20USA%2015%20FA%20RGT.png",
      "1-15-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%201%20BN%2015%20FA%20RGT.png",
      "2-15-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%202%20BN%2015%20FA%20RGT.png",
      "17-fa": "../US%20Artillery%20Regiments/BLU%20USA%2017%20FA%20RGT.png",
      "1-17-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%201%20BN%2017%20FA%20RGT.png",
      "2-17-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%202%20BN%2017%20FA%20RGT.png",
      "3-17-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%203%20BN%2017%20FA%20RGT.png",
      "2-mortar": "../US%20Mortar%20Batteries/BLU%20USA%202%20MORT%20BTY%202ID%201918.png",
      "trains": "../US%20Sustainment%20Brigades/BLU%20SB-2ID%20short%20v1.png",
      "2-mp": "../US%20Sustainment%20Brigades/BLU%20USA%202%20TRAIN%20HQ%20and%20MP%20CO%201918.png",
      "2-ammo": "../US%20Sustainment%20Brigades/BLU%20USA%202%20AMMO%20TRAIN%201918.png",
      "2-supply": "../US%20Sustainment%20Brigades/BLU%20USA%202%20SPT%20TRAIN%201918.png",
      "2-eng-train": "../US%20Sustainment%20Brigades/BLU%20USA%202%20ENG%20TRAIN%201918.png",
      "2-san": "../US%20Sustainment%20Brigades/BLU-USA-2-SANITARY-BN-1918.png",
      "troop-title": "../US%20Special%20Troops/BLU%20USA%20HQ%20TROOPS%20BDE%202ID%201918.png",
      "4-mg": "../US%20Machine%20Gun%20Battalions/BLU%20USA%204%20MG%20BN%202ID%201918.png",
      "2-eng": "../US%20Engineer%20Regiments/BLU%202%20ENG%20RGT.png",
      "1-2-eng": "../US%20Divisions/1918/2ID/units/1-2-eng.png",
      "2-2-eng": "../US%20Divisions/1918/2ID/units/2-2-eng.png",
      "1-sig": "../US%20Signal%20Battalions/BLU%20USA%201%20SIG%20BN%201918.png",
      "hq-troop": "../US%20C2%20Units/BLU%20USA%20HQ%20CO%202ID%201918.png"
    },
    entries: {
      "hq": {
        name: "2nd Division",
        origin: "2nd Division HQ",
        stages: [
          {symbol: "US.48.hq.div.2", year: "21 Sept 1917", title: "2nd Division HQ", sub: "Regular Army · Constituted", ref: source[5]},
          {symbol: "@hq", year: "1918", title: "2nd Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "US.48.inf.div.2", year: "1 Aug 1942", title: "2nd Infantry Division", sub: "Headquarters redesignated", ref: source[5]},
          {symbol: "US.50.inf.div.2", year: "Today", title: "2nd Infantry Division", sub: "Republic of Korea", ref: source[7]}
        ],
        body: [
          ["September 1917", "The Army constituted the headquarters on 21 September. The War Department ordered the division’s organization the next day. The 9th and 23rd Infantry were already crossing the Atlantic or landing in France."],
          ["26 October 1917", "Brig. Gen. Charles A. Doyen assumed command at Bourmont, France. The Army and Marine brigades assembled there while the artillery trained separately at Le Valdahon."],
          ["After World War I", "The headquarters took the name 2nd Infantry Division in 1942. In May 2010 the Army reorganized the command element as Headquarters and Headquarters Battalion."],
          ["1918 order of battle", "The 2nd Division paired the Army’s 3rd Infantry Brigade with the 4th Marine Brigade. The 5th and 6th Marines fought at Belleau Wood in June 1918."]
        ],
        rows: [],
        links: [
          [source[5], "Army certificate · Division headquarters"],
          [source[7], "2nd Division · Official history"],
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · Assembly in France"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "2nd Division headquarters",
        stages: [
          {symbol: "@hq", year: "26 October 1917", title: "2nd Division headquarters", sub: "Bourmont, Haute-Marne, France", ref: source[0]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "2nd Division headquarters", ref: source[0]}
        ],
        body: [
          ["Headquarters personnel", "The enlisted contingent for division headquarters sailed from Hoboken on 12 December and reached Brest on 27 December. The movement record covers the headquarters collectively."]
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
                {symbol: "@hq", year: "26 October 1917", title: "2nd Division headquarters", sub: "Bourmont, Haute-Marne, France", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · Assembly in France"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "3rd Infantry Brigade",
        origin: "1st Provisional Brigade",
        stages: [
          {symbol: "US.48.inf.bde.1", year: "11 Aug 1917", title: "1st Provisional Brigade", sub: "Syracuse · New York", ref: source[9]},
          {symbol: "@brigade-1", year: "1918", title: "3rd Infantry Brigade", sub: "2nd Division", ref: source[0]},
          {symbol: "US.50.inf.bde.3.2", year: "1963", title: "3rd Brigade HQ", sub: "2nd Infantry Division · Fort Benning", ref: source[9]}
        ],
        body: [
          ["Syracuse", "The Army organized the 1st Provisional Brigade headquarters on 11 August 1917. Its 9th and 23rd Infantry and provisional machine gun battalion sailed in September."],
          ["Two dates", "The Army certificate dates the new designation to 22 September. The War College chronology records the brigade’s change of name in France on 6 October."],
          ["Later headquarters", "The Army disbanded the headquarters at Fort Sam Houston in 1939 and reconstituted it in January 1963. It activated at Fort Benning on 1 February."],
          ["1918 organization", "9th Infantry, 23rd Infantry and the 5th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[9], "Army certificate · Arrowhead Brigade"],
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · Assembly in France"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "9-inf": {
        name: "9th Infantry",
        origin: "Fort Monroe · Virginia",
        stages: [
          {symbol: "US.31.inf.reg.9", year: "26 Mar 1855", title: "9th Infantry", sub: "Fort Monroe · Virginia", ref: source[10]},
          {symbol: "US.37.inf.reg.9", year: "June 1869", title: "9th Infantry", sub: "Consolidated with the 27th", ref: source[10]},
          {symbol: "@9-inf", year: "1918", title: "9th Infantry", sub: "3rd Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.9", year: "20 June 1957", title: "9th Infantry", sub: "Parent regiment", ref: source[10]}
        ],
        body: [
          ["1855–69", "The 9th organized at Fort Monroe, Virginia, on 26 March 1855. In 1869 it absorbed the 27th Infantry, formerly the 2nd Battalion of the 18th Infantry."],
          ["1917", "The regiment sailed in two groups. The first landed at Saint-Nazaire on 20 September and the second at Liverpool on 3 October. The regiment joined the division on the rolls on 22 September."],
          ["1957", "The Army ended the regiment’s divisional assignment on 20 June and made it a parent regiment under the Combat Arms Regimental System."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "9-inf-hq",
            label: "HQ Company",
            station: "9th Infantry",
            group: "Regimental companies",
            info: description["9-inf-hq"],
            stages: [
                {symbol: "US.37.inf.reg.9", year: "June 1869", title: "9th Infantry", sub: "Consolidated with the 27th", ref: source[10]}
              ],
            ref: source[11]
          },
          {
            id: "9-inf-mg",
            label: "Machine Gun Company",
            station: "9th Infantry",
            group: "Regimental companies",
            info: description["9-inf-mg"],
            stages: [
                {symbol: "US.37.inf.reg.9", year: "June 1869", title: "9th Infantry", sub: "Consolidated with the 27th", ref: source[10]}
              ],
            ref: source[11]
          },
          {
            id: "9-inf-supply",
            label: "Supply Company",
            station: "9th Infantry",
            group: "Regimental companies",
            info: description["9-inf-supply"],
            stages: [
                {symbol: "US.37.inf.reg.9", year: "June 1869", title: "9th Infantry", sub: "Consolidated with the 27th", ref: source[10]}
              ],
            ref: source[11]
          },
          {
            id: "1-9-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-9-a"],
            stages: [
                {symbol: "US.37.inf.reg.9", year: "June 1869", title: "9th Infantry", sub: "Consolidated with the 27th", ref: source[10]},
                {symbol: "@1-9-inf", year: "1918", title: "1st Battalion", sub: "9th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-9-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-9-a"],
            history: "The Army traces the later 2nd Battalion through Company B. In 1869 it absorbed Company B of the 27th Infantry.",
            stages: [
                {symbol: "US.31.inf.co.B.9", year: "1855", title: "Company B · 9th", sub: "Fort Monroe · Virginia", ref: source[12]},
                {symbol: "US.37.inf.co.B.9", year: "June 1869", title: "Company B · 9th", sub: "Joined by B of the 27th", ref: source[12]}
              ],
            ref: source[12]
          },
          {
            id: "1-9-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-9-a"],
            stages: [
                {symbol: "US.37.inf.reg.9", year: "June 1869", title: "9th Infantry", sub: "Consolidated with the 27th", ref: source[10]},
                {symbol: "@1-9-inf", year: "1918", title: "1st Battalion", sub: "9th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-9-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-9-a"],
            stages: [
                {symbol: "US.37.inf.reg.9", year: "June 1869", title: "9th Infantry", sub: "Consolidated with the 27th", ref: source[10]},
                {symbol: "@1-9-inf", year: "1918", title: "1st Battalion", sub: "9th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-9-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-9-a"],
            stages: [
                {symbol: "US.37.inf.reg.9", year: "June 1869", title: "9th Infantry", sub: "Consolidated with the 27th", ref: source[10]},
                {symbol: "@2-9-inf", year: "1918", title: "2nd Battalion", sub: "9th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-9-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-9-a"],
            stages: [
                {symbol: "US.37.inf.reg.9", year: "June 1869", title: "9th Infantry", sub: "Consolidated with the 27th", ref: source[10]},
                {symbol: "@2-9-inf", year: "1918", title: "2nd Battalion", sub: "9th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-9-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-9-a"],
            stages: [
                {symbol: "US.37.inf.reg.9", year: "June 1869", title: "9th Infantry", sub: "Consolidated with the 27th", ref: source[10]},
                {symbol: "@2-9-inf", year: "1918", title: "2nd Battalion", sub: "9th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-9-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-9-a"],
            stages: [
                {symbol: "US.37.inf.reg.9", year: "June 1869", title: "9th Infantry", sub: "Consolidated with the 27th", ref: source[10]},
                {symbol: "@2-9-inf", year: "1918", title: "2nd Battalion", sub: "9th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-9-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-9-a"],
            stages: [
                {symbol: "US.37.inf.reg.9", year: "June 1869", title: "9th Infantry", sub: "Consolidated with the 27th", ref: source[10]},
                {symbol: "@3-9-inf", year: "1918", title: "3rd Battalion", sub: "9th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-9-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-9-a"],
            stages: [
                {symbol: "US.37.inf.reg.9", year: "June 1869", title: "9th Infantry", sub: "Consolidated with the 27th", ref: source[10]},
                {symbol: "@3-9-inf", year: "1918", title: "3rd Battalion", sub: "9th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-9-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-9-a"],
            stages: [
                {symbol: "US.37.inf.reg.9", year: "June 1869", title: "9th Infantry", sub: "Consolidated with the 27th", ref: source[10]},
                {symbol: "@3-9-inf", year: "1918", title: "3rd Battalion", sub: "9th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-9-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-9-a"],
            stages: [
                {symbol: "US.37.inf.reg.9", year: "June 1869", title: "9th Infantry", sub: "Consolidated with the 27th", ref: source[10]},
                {symbol: "@3-9-inf", year: "1918", title: "3rd Battalion", sub: "9th Infantry", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["23-inf", "5-mg"],
        links: [
          [source[10], "Army certificate · 9th Infantry"],
          [source[12], "Company B · 2nd Battalion"],
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · Assembly in France"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "23-inf": {
        name: "23rd Infantry",
        origin: "1st Battalion · 14th",
        stages: [
          {symbol: "US.34.inf.bn.1.14", year: "8 July 1861", title: "1st Battalion · 14th", sub: "Fort Trumbull · Connecticut", ref: source[13]},
          {symbol: "US.36.inf.reg.23", year: "21 Sept 1866", title: "23rd Infantry", sub: "From 2nd Battalion · 14th", ref: source[13]},
          {symbol: "@23-inf", year: "1918", title: "23rd Infantry", sub: "3rd Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.23", year: "20 June 1957", title: "23rd Infantry", sub: "Parent regiment", ref: source[13]}
        ],
        body: [
          ["1861–66", "The 1st Battalion of the 14th Infantry organized at Fort Trumbull, Connecticut. It became the 2nd Battalion in April 1862 and a separate regiment, the 23rd Infantry, in September 1866."],
          ["September 1917", "The regiment sailed from Hoboken on 7 September and landed at Saint-Nazaire on 20 September. Its assignment to the 2nd Division dates from 22 September."],
          ["1957", "On 20 June the 23rd became a parent regiment. Company A became the headquarters company of the 1st Battle Group."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "23-inf-hq",
            label: "HQ Company",
            station: "23rd Infantry",
            group: "Regimental companies",
            info: description["9-inf-hq"],
            stages: [
                {symbol: "US.36.inf.reg.23", year: "21 Sept 1866", title: "23rd Infantry", sub: "From 2nd Battalion · 14th", ref: source[13]}
              ],
            ref: source[11]
          },
          {
            id: "23-inf-mg",
            label: "Machine Gun Company",
            station: "23rd Infantry",
            group: "Regimental companies",
            info: description["9-inf-mg"],
            stages: [
                {symbol: "US.36.inf.reg.23", year: "21 Sept 1866", title: "23rd Infantry", sub: "From 2nd Battalion · 14th", ref: source[13]}
              ],
            ref: source[11]
          },
          {
            id: "23-inf-supply",
            label: "Supply Company",
            station: "23rd Infantry",
            group: "Regimental companies",
            info: description["9-inf-supply"],
            stages: [
                {symbol: "US.36.inf.reg.23", year: "21 Sept 1866", title: "23rd Infantry", sub: "From 2nd Battalion · 14th", ref: source[13]}
              ],
            ref: source[11]
          },
          {
            id: "1-23-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-9-a"],
            history: "Company A of the 1st Battalion, 14th Infantry, kept its letter when the battalion became the 2nd in April 1862 and again when it became the 23rd Infantry in September 1866.",
            stages: [
                {symbol: "US.34.inf.co.A.14", year: "8 July 1861", title: "Company A · 14th", sub: "1st Battalion · Fort Trumbull", ref: source[14]},
                {symbol: "US.36.inf.co.A.23", year: "21 Sept 1866", title: "Company A · 23rd", sub: "Formerly 2nd Battalion · 14th", ref: source[14]}
              ],
            ref: source[14]
          },
          {
            id: "1-23-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-9-a"],
            history: "Company B of the 1st Battalion, 14th Infantry, kept its letter when the battalion became the 2nd in April 1862 and again when it became the 23rd Infantry in September 1866.",
            stages: [
                {symbol: "US.34.inf.co.B.14", year: "8 July 1861", title: "Company B · 14th", sub: "1st Battalion · Fort Trumbull", ref: source[15]},
                {symbol: "US.36.inf.co.B.23", year: "21 Sept 1866", title: "Company B · 23rd", sub: "Formerly 2nd Battalion · 14th", ref: source[15]}
              ],
            ref: source[15]
          },
          {
            id: "1-23-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-9-a"],
            stages: [
                {symbol: "US.36.inf.reg.23", year: "21 Sept 1866", title: "23rd Infantry", sub: "From 2nd Battalion · 14th", ref: source[13]},
                {symbol: "@1-23-inf", year: "1918", title: "1st Battalion", sub: "23rd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-23-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-9-a"],
            stages: [
                {symbol: "US.36.inf.reg.23", year: "21 Sept 1866", title: "23rd Infantry", sub: "From 2nd Battalion · 14th", ref: source[13]},
                {symbol: "@1-23-inf", year: "1918", title: "1st Battalion", sub: "23rd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-23-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-9-a"],
            stages: [
                {symbol: "US.36.inf.reg.23", year: "21 Sept 1866", title: "23rd Infantry", sub: "From 2nd Battalion · 14th", ref: source[13]},
                {symbol: "@2-23-inf", year: "1918", title: "2nd Battalion", sub: "23rd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-23-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-9-a"],
            stages: [
                {symbol: "US.36.inf.reg.23", year: "21 Sept 1866", title: "23rd Infantry", sub: "From 2nd Battalion · 14th", ref: source[13]},
                {symbol: "@2-23-inf", year: "1918", title: "2nd Battalion", sub: "23rd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-23-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-9-a"],
            stages: [
                {symbol: "US.36.inf.reg.23", year: "21 Sept 1866", title: "23rd Infantry", sub: "From 2nd Battalion · 14th", ref: source[13]},
                {symbol: "@2-23-inf", year: "1918", title: "2nd Battalion", sub: "23rd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-23-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-9-a"],
            stages: [
                {symbol: "US.36.inf.reg.23", year: "21 Sept 1866", title: "23rd Infantry", sub: "From 2nd Battalion · 14th", ref: source[13]},
                {symbol: "@2-23-inf", year: "1918", title: "2nd Battalion", sub: "23rd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-23-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-9-a"],
            stages: [
                {symbol: "US.36.inf.reg.23", year: "21 Sept 1866", title: "23rd Infantry", sub: "From 2nd Battalion · 14th", ref: source[13]},
                {symbol: "@3-23-inf", year: "1918", title: "3rd Battalion", sub: "23rd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-23-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-9-a"],
            stages: [
                {symbol: "US.36.inf.reg.23", year: "21 Sept 1866", title: "23rd Infantry", sub: "From 2nd Battalion · 14th", ref: source[13]},
                {symbol: "@3-23-inf", year: "1918", title: "3rd Battalion", sub: "23rd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-23-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-9-a"],
            stages: [
                {symbol: "US.36.inf.reg.23", year: "21 Sept 1866", title: "23rd Infantry", sub: "From 2nd Battalion · 14th", ref: source[13]},
                {symbol: "@3-23-inf", year: "1918", title: "3rd Battalion", sub: "23rd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-23-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-9-a"],
            stages: [
                {symbol: "US.36.inf.reg.23", year: "21 Sept 1866", title: "23rd Infantry", sub: "From 2nd Battalion · 14th", ref: source[13]},
                {symbol: "@3-23-inf", year: "1918", title: "3rd Battalion", sub: "23rd Infantry", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["9-inf", "5-mg"],
        links: [
          [source[13], "Army certificate · 23rd Infantry"],
          [source[14], "Company A · 1st Battalion"],
          [source[15], "Company B · 2nd Battalion"],
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · Assembly in France"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "5-mg": {
        name: "5th Machine Gun Battalion",
        origin: "Provisional machine gun battalion",
        stages: [
          {symbol: "US.48.mg.bn", year: "Aug 1917", title: "Provisional machine gun battalion", sub: "1st Provisional Brigade", ref: source[1]},
          {symbol: "@5-mg", year: "1918", title: "5th Machine Gun Battalion", sub: "3rd Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Aug 1917", "The battalion sailed from New York on 18 September and landed at Le Havre on 5 October. It joined the 9th and 23rd Infantry at Bourmont."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "5-mg-a",
            label: "Company A",
            station: "5th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["9-inf-mg"],
            stages: [
                {symbol: "@5-mg", year: "1918", title: "5th Machine Gun Battalion", sub: "Parent unit · 2nd Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "5-mg-b",
            label: "Company B",
            station: "5th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["9-inf-mg"],
            stages: [
                {symbol: "@5-mg", year: "1918", title: "5th Machine Gun Battalion", sub: "Parent unit · 2nd Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "5-mg-c",
            label: "Company C",
            station: "5th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["9-inf-mg"],
            stages: [
                {symbol: "@5-mg", year: "1918", title: "5th Machine Gun Battalion", sub: "Parent unit · 2nd Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "5-mg-d",
            label: "Company D",
            station: "5th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["9-inf-mg"],
            stages: [
                {symbol: "@5-mg", year: "1918", title: "5th Machine Gun Battalion", sub: "Parent unit · 2nd Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["9-inf", "23-inf"],
        links: [
          [source[1], "Army War College · Organization and movements"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "4th Marine Brigade (Infantry)",
        origin: "4th Marine Brigade",
        stages: [
          {symbol: "US.48.inf.bde.4", year: "23 Oct 1917", title: "4th Marine Brigade", sub: "Bourmont · France", ref: source[3]},
          {symbol: "@brigade-2", year: "1918", title: "4th Marine Brigade (Infantry)", sub: "2nd Division", ref: source[0]},
          {symbol: "US.48.inf.bde.4", year: "8 Aug 1919", title: "4th Marine Brigade", sub: "Returned to naval control", ref: source[3]}
        ],
        body: [
          ["23 October 1917", "The 5th Marines were already serving in France when the Marine Corps formed the brigade. The 6th Marines and the machine gun battalion arrived in stages."],
          ["Army service", "The brigade joined the Army’s 2nd Division on 26 October. The Marines retained numbered companies. The Marine Corps roster also gives their corresponding letters."],
          ["8 August 1919", "The brigade returned to naval control after occupation duty. Its infantry regiments deactivated at Quantico five days later."],
          ["1918 organization", "5th Marines, 6th Marines and the 6th Machine Gun Battalion (Marines) served in this brigade."]
        ],
        rows: [],
        links: [
          [source[3], "Marine Corps · Companies of the 4th Brigade"],
          [source[4], "Marine Corps · Machine gun organization"],
          [source[16], "5th Marines · Lineage"],
          [source[17], "6th Marines · Lineage"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"]
        ]
      },
      "5-inf": {
        name: "5th Marines",
        origin: "Philadelphia Navy Yard",
        stages: [
          {symbol: "US.48.inf.reg.5", year: "June 1917", title: "5th Marines", sub: "Philadelphia Navy Yard", ref: source[16]},
          {symbol: "US.48.inf.reg.5.1", year: "27 June 1917", title: "5th Marines", sub: "1st Division · Saint-Nazaire", ref: source[3]},
          {symbol: "@5-inf", year: "1918", title: "5th Marines", sub: "4th Marine Brigade (Infantry)", ref: source[0]},
          {symbol: "US.48.inf.reg.5.1", year: "Feb 1941", title: "5th Marines", sub: "1st Marine Division", ref: source[16]}
        ],
        body: [
          ["Philadelphia · June 1917", "The Marine Corps wartime account dates organization to 7 June. The regimental lineage lists activation on 8 June. The Marines sailed in three transports and reported to the 1st Division at Saint-Nazaire."],
          ["October 1917", "The regiment joined the new 4th Marine Brigade of the 2nd Division. Its 8th Company served as the regimental machine gun company. The 15th and 23rd joined the brigade’s machine gun battalion."],
          ["After the armistice", "The regiment served in the Rhineland, deactivated on 13 August 1919 and returned at Quantico on 8 July 1920. In February 1941 it joined the 1st Marine Division."]
        ],
        caption: "The Marines used numbered companies. The letter and number on a card identify the same company.",
        rows: [
          {
            id: "5-inf-hq",
            label: "HQ Company",
            station: "5th Marines",
            group: "Regimental companies",
            info: description["9-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.5.1", year: "27 June 1917", title: "5th Marines", sub: "1st Division · Saint-Nazaire", ref: source[3]}
              ],
            ref: source[11]
          },
          {
            id: "5-inf-8",
            label: "8th Company",
            station: "Regimental machine guns",
            group: "Regimental companies",
            info: description["9-inf-mg"],
            history: "The 8th remained with the 5th Marines as its machine gun company when the brigade reorganized.",
            stages: [
                {symbol: "US.48.inf.reg.5.1", year: "27 June 1917", title: "5th Marines", sub: "1st Division · Saint-Nazaire", ref: source[3]}
              ],
            ref: source[4]
          },
          {
            id: "5-inf-supply",
            label: "Supply Company",
            station: "5th Marines",
            group: "Regimental companies",
            info: description["9-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.5.1", year: "27 June 1917", title: "5th Marines", sub: "1st Division · Saint-Nazaire", ref: source[3]}
              ],
            ref: source[11]
          },
          {
            id: "1-5-17",
            label: "17th Company",
            station: "Company A · 1st Battalion",
            group: "1st Battalion",
            info: description["1-9-a"],
            history: "The Marine Corps lists the 17th Company as Company A in the 1st Battalion, 5th Marines. The number and letter identify the same company.",
            stages: [
                {symbol: "US.48.inf.reg.5.1", year: "27 June 1917", title: "5th Marines", sub: "1st Division · Saint-Nazaire", ref: source[3]},
                {symbol: "@1-5-inf", year: "1918", title: "1st Battalion", sub: "5th Marines", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "1-5-49",
            label: "49th Company",
            station: "Company B · 1st Battalion",
            group: "1st Battalion",
            info: description["1-9-a"],
            history: "The Marine Corps lists the 49th Company as Company B in the 1st Battalion, 5th Marines. The number and letter identify the same company.",
            stages: [
                {symbol: "US.48.inf.reg.5.1", year: "27 June 1917", title: "5th Marines", sub: "1st Division · Saint-Nazaire", ref: source[3]},
                {symbol: "@1-5-inf", year: "1918", title: "1st Battalion", sub: "5th Marines", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "1-5-66",
            label: "66th Company",
            station: "Company C · 1st Battalion",
            group: "1st Battalion",
            info: description["1-9-a"],
            history: "The Marine Corps lists the 66th Company as Company C in the 1st Battalion, 5th Marines. The number and letter identify the same company.",
            stages: [
                {symbol: "US.48.inf.reg.5.1", year: "27 June 1917", title: "5th Marines", sub: "1st Division · Saint-Nazaire", ref: source[3]},
                {symbol: "@1-5-inf", year: "1918", title: "1st Battalion", sub: "5th Marines", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "1-5-67",
            label: "67th Company",
            station: "Company D · 1st Battalion",
            group: "1st Battalion",
            info: description["1-9-a"],
            history: "The Marine Corps lists the 67th Company as Company D in the 1st Battalion, 5th Marines. The number and letter identify the same company.",
            stages: [
                {symbol: "US.48.inf.reg.5.1", year: "27 June 1917", title: "5th Marines", sub: "1st Division · Saint-Nazaire", ref: source[3]},
                {symbol: "@1-5-inf", year: "1918", title: "1st Battalion", sub: "5th Marines", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "2-5-18",
            label: "18th Company",
            station: "Company E · 2nd Battalion",
            group: "2nd Battalion",
            info: description["1-9-a"],
            history: "The Marine Corps lists the 18th Company as Company E in the 2nd Battalion, 5th Marines. The number and letter identify the same company.",
            stages: [
                {symbol: "US.48.inf.reg.5.1", year: "27 June 1917", title: "5th Marines", sub: "1st Division · Saint-Nazaire", ref: source[3]},
                {symbol: "@2-5-inf", year: "1918", title: "2nd Battalion", sub: "5th Marines", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "2-5-43",
            label: "43rd Company",
            station: "Company F · 2nd Battalion",
            group: "2nd Battalion",
            info: description["1-9-a"],
            history: "The Marine Corps lists the 43rd Company as Company F in the 2nd Battalion, 5th Marines. The number and letter identify the same company.",
            stages: [
                {symbol: "US.48.inf.reg.5.1", year: "27 June 1917", title: "5th Marines", sub: "1st Division · Saint-Nazaire", ref: source[3]},
                {symbol: "@2-5-inf", year: "1918", title: "2nd Battalion", sub: "5th Marines", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "2-5-51",
            label: "51st Company",
            station: "Company G · 2nd Battalion",
            group: "2nd Battalion",
            info: description["1-9-a"],
            history: "The Marine Corps lists the 51st Company as Company G in the 2nd Battalion, 5th Marines. The number and letter identify the same company.",
            stages: [
                {symbol: "US.48.inf.reg.5.1", year: "27 June 1917", title: "5th Marines", sub: "1st Division · Saint-Nazaire", ref: source[3]},
                {symbol: "@2-5-inf", year: "1918", title: "2nd Battalion", sub: "5th Marines", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "2-5-55",
            label: "55th Company",
            station: "Company H · 2nd Battalion",
            group: "2nd Battalion",
            info: description["1-9-a"],
            history: "The Marine Corps lists the 55th Company as Company H in the 2nd Battalion, 5th Marines. The number and letter identify the same company.",
            stages: [
                {symbol: "US.48.inf.reg.5.1", year: "27 June 1917", title: "5th Marines", sub: "1st Division · Saint-Nazaire", ref: source[3]},
                {symbol: "@2-5-inf", year: "1918", title: "2nd Battalion", sub: "5th Marines", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "3-5-16",
            label: "16th Company",
            station: "Company I · 3rd Battalion",
            group: "3rd Battalion",
            info: description["1-9-a"],
            history: "The Marine Corps lists the 16th Company as Company I in the 3rd Battalion, 5th Marines. The number and letter identify the same company.",
            stages: [
                {symbol: "US.48.inf.reg.5.1", year: "27 June 1917", title: "5th Marines", sub: "1st Division · Saint-Nazaire", ref: source[3]},
                {symbol: "@3-5-inf", year: "1918", title: "3rd Battalion", sub: "5th Marines", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "3-5-20",
            label: "20th Company",
            station: "Company K · 3rd Battalion",
            group: "3rd Battalion",
            info: description["1-9-a"],
            history: "The Marine Corps lists the 20th Company as Company K in the 3rd Battalion, 5th Marines. The number and letter identify the same company.",
            stages: [
                {symbol: "US.48.inf.reg.5.1", year: "27 June 1917", title: "5th Marines", sub: "1st Division · Saint-Nazaire", ref: source[3]},
                {symbol: "@3-5-inf", year: "1918", title: "3rd Battalion", sub: "5th Marines", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "3-5-45",
            label: "45th Company",
            station: "Company L · 3rd Battalion",
            group: "3rd Battalion",
            info: description["1-9-a"],
            history: "The Marine Corps lists the 45th Company as Company L in the 3rd Battalion, 5th Marines. The number and letter identify the same company.",
            stages: [
                {symbol: "US.48.inf.reg.5.1", year: "27 June 1917", title: "5th Marines", sub: "1st Division · Saint-Nazaire", ref: source[3]},
                {symbol: "@3-5-inf", year: "1918", title: "3rd Battalion", sub: "5th Marines", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "3-5-47",
            label: "47th Company",
            station: "Company M · 3rd Battalion",
            group: "3rd Battalion",
            info: description["1-9-a"],
            history: "The Marine Corps lists the 47th Company as Company M in the 3rd Battalion, 5th Marines. The number and letter identify the same company.",
            stages: [
                {symbol: "US.48.inf.reg.5.1", year: "27 June 1917", title: "5th Marines", sub: "1st Division · Saint-Nazaire", ref: source[3]},
                {symbol: "@3-5-inf", year: "1918", title: "3rd Battalion", sub: "5th Marines", ref: source[0]}
              ],
            ref: source[3]
          }
        ],
        related: ["6-inf", "6-mg"],
        links: [
          [source[16], "5th Marines · Regimental lineage"],
          [source[3], "Marine Corps · Companies of the 4th Brigade"],
          [source[4], "Marine Corps · Machine gun organization"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "6-inf": {
        name: "6th Marines",
        origin: "Quantico · Virginia",
        stages: [
          {symbol: "US.48.inf.reg.6", year: "11 July 1917", title: "6th Marines", sub: "Quantico · Virginia", ref: source[17]},
          {symbol: "@6-inf", year: "1918", title: "6th Marines", sub: "4th Marine Brigade (Infantry)", ref: source[0]},
          {symbol: "US.48.inf.reg.6", year: "1 Sept 1934", title: "6th Marines", sub: "Fleet Marine Force · San Diego", ref: source[17]}
        ],
        body: [
          ["Quantico · 1917", "The regimental lineage dates activation to 11 July. The 1st Battalion landed at Saint-Nazaire on 5 October. The 2nd Battalion reached the port on 6 February 1918."],
          ["4th Marine Brigade", "The 73rd Company operated the regiment’s machine guns. The 77th and 81st Companies formed the nucleus of the separate brigade machine gun battalion."],
          ["After the armistice", "The regiment deactivated on 13 August 1919. It returned at Quantico in 1921, Philadelphia in 1927 and San Diego in 1934, with further periods of inactivity between activations."]
        ],
        caption: "The Marines used numbered companies. The letter and number on a card identify the same company.",
        rows: [
          {
            id: "6-inf-hq",
            label: "HQ Company",
            station: "6th Marines",
            group: "Regimental companies",
            info: description["9-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.6", year: "11 July 1917", title: "6th Marines", sub: "Quantico · Virginia", ref: source[17]}
              ],
            ref: source[11]
          },
          {
            id: "6-inf-73",
            label: "73rd Company",
            station: "Regimental machine guns",
            group: "Regimental companies",
            info: description["9-inf-mg"],
            history: "The 73rd remained with the 6th Marines as its machine gun company when the brigade reorganized.",
            stages: [
                {symbol: "US.48.inf.reg.6", year: "11 July 1917", title: "6th Marines", sub: "Quantico · Virginia", ref: source[17]}
              ],
            ref: source[4]
          },
          {
            id: "6-inf-supply",
            label: "Supply Company",
            station: "6th Marines",
            group: "Regimental companies",
            info: description["9-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.6", year: "11 July 1917", title: "6th Marines", sub: "Quantico · Virginia", ref: source[17]}
              ],
            ref: source[11]
          },
          {
            id: "1-6-74",
            label: "74th Company",
            station: "Company A · 1st Battalion",
            group: "1st Battalion",
            info: description["1-9-a"],
            history: "The Marine Corps lists the 74th Company as Company A in the 1st Battalion, 6th Marines. The number and letter identify the same company.",
            stages: [
                {symbol: "US.48.inf.reg.6", year: "11 July 1917", title: "6th Marines", sub: "Quantico · Virginia", ref: source[17]},
                {symbol: "@1-6-inf", year: "1918", title: "1st Battalion", sub: "6th Marines", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "1-6-75",
            label: "75th Company",
            station: "Company B · 1st Battalion",
            group: "1st Battalion",
            info: description["1-9-a"],
            history: "The Marine Corps lists the 75th Company as Company B in the 1st Battalion, 6th Marines. The number and letter identify the same company.",
            stages: [
                {symbol: "US.48.inf.reg.6", year: "11 July 1917", title: "6th Marines", sub: "Quantico · Virginia", ref: source[17]},
                {symbol: "@1-6-inf", year: "1918", title: "1st Battalion", sub: "6th Marines", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "1-6-76",
            label: "76th Company",
            station: "Company C · 1st Battalion",
            group: "1st Battalion",
            info: description["1-9-a"],
            history: "The Marine Corps lists the 76th Company as Company C in the 1st Battalion, 6th Marines. The number and letter identify the same company.",
            stages: [
                {symbol: "US.48.inf.reg.6", year: "11 July 1917", title: "6th Marines", sub: "Quantico · Virginia", ref: source[17]},
                {symbol: "@1-6-inf", year: "1918", title: "1st Battalion", sub: "6th Marines", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "1-6-95",
            label: "95th Company",
            station: "Company D · 1st Battalion",
            group: "1st Battalion",
            info: description["1-9-a"],
            history: "The Marine Corps lists the 95th Company as Company D in the 1st Battalion, 6th Marines. The number and letter identify the same company.",
            stages: [
                {symbol: "US.48.inf.reg.6", year: "11 July 1917", title: "6th Marines", sub: "Quantico · Virginia", ref: source[17]},
                {symbol: "@1-6-inf", year: "1918", title: "1st Battalion", sub: "6th Marines", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "2-6-78",
            label: "78th Company",
            station: "Company E · 2nd Battalion",
            group: "2nd Battalion",
            info: description["1-9-a"],
            history: "The Marine Corps lists the 78th Company as Company E in the 2nd Battalion, 6th Marines. The number and letter identify the same company.",
            stages: [
                {symbol: "US.48.inf.reg.6", year: "11 July 1917", title: "6th Marines", sub: "Quantico · Virginia", ref: source[17]},
                {symbol: "@2-6-inf", year: "1918", title: "2nd Battalion", sub: "6th Marines", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "2-6-79",
            label: "79th Company",
            station: "Company F · 2nd Battalion",
            group: "2nd Battalion",
            info: description["1-9-a"],
            history: "The Marine Corps lists the 79th Company as Company F in the 2nd Battalion, 6th Marines. The number and letter identify the same company.",
            stages: [
                {symbol: "US.48.inf.reg.6", year: "11 July 1917", title: "6th Marines", sub: "Quantico · Virginia", ref: source[17]},
                {symbol: "@2-6-inf", year: "1918", title: "2nd Battalion", sub: "6th Marines", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "2-6-80",
            label: "80th Company",
            station: "Company G · 2nd Battalion",
            group: "2nd Battalion",
            info: description["1-9-a"],
            history: "The Marine Corps lists the 80th Company as Company G in the 2nd Battalion, 6th Marines. The number and letter identify the same company.",
            stages: [
                {symbol: "US.48.inf.reg.6", year: "11 July 1917", title: "6th Marines", sub: "Quantico · Virginia", ref: source[17]},
                {symbol: "@2-6-inf", year: "1918", title: "2nd Battalion", sub: "6th Marines", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "2-6-96",
            label: "96th Company",
            station: "Company H · 2nd Battalion",
            group: "2nd Battalion",
            info: description["1-9-a"],
            history: "The Marine Corps lists the 96th Company as Company H in the 2nd Battalion, 6th Marines. The number and letter identify the same company.",
            stages: [
                {symbol: "US.48.inf.reg.6", year: "11 July 1917", title: "6th Marines", sub: "Quantico · Virginia", ref: source[17]},
                {symbol: "@2-6-inf", year: "1918", title: "2nd Battalion", sub: "6th Marines", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "3-6-82",
            label: "82nd Company",
            station: "Company I · 3rd Battalion",
            group: "3rd Battalion",
            info: description["1-9-a"],
            history: "The Marine Corps lists the 82nd Company as Company I in the 3rd Battalion, 6th Marines. The number and letter identify the same company.",
            stages: [
                {symbol: "US.48.inf.reg.6", year: "11 July 1917", title: "6th Marines", sub: "Quantico · Virginia", ref: source[17]},
                {symbol: "@3-6-inf", year: "1918", title: "3rd Battalion", sub: "6th Marines", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "3-6-83",
            label: "83rd Company",
            station: "Company K · 3rd Battalion",
            group: "3rd Battalion",
            info: description["1-9-a"],
            history: "The Marine Corps lists the 83rd Company as Company K in the 3rd Battalion, 6th Marines. The number and letter identify the same company.",
            stages: [
                {symbol: "US.48.inf.reg.6", year: "11 July 1917", title: "6th Marines", sub: "Quantico · Virginia", ref: source[17]},
                {symbol: "@3-6-inf", year: "1918", title: "3rd Battalion", sub: "6th Marines", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "3-6-84",
            label: "84th Company",
            station: "Company L · 3rd Battalion",
            group: "3rd Battalion",
            info: description["1-9-a"],
            history: "The Marine Corps lists the 84th Company as Company L in the 3rd Battalion, 6th Marines. The number and letter identify the same company.",
            stages: [
                {symbol: "US.48.inf.reg.6", year: "11 July 1917", title: "6th Marines", sub: "Quantico · Virginia", ref: source[17]},
                {symbol: "@3-6-inf", year: "1918", title: "3rd Battalion", sub: "6th Marines", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "3-6-97",
            label: "97th Company",
            station: "Company M · 3rd Battalion",
            group: "3rd Battalion",
            info: description["1-9-a"],
            history: "The Marine Corps lists the 97th Company as Company M in the 3rd Battalion, 6th Marines. The number and letter identify the same company.",
            stages: [
                {symbol: "US.48.inf.reg.6", year: "11 July 1917", title: "6th Marines", sub: "Quantico · Virginia", ref: source[17]},
                {symbol: "@3-6-inf", year: "1918", title: "3rd Battalion", sub: "6th Marines", ref: source[0]}
              ],
            ref: source[3]
          }
        ],
        related: ["5-inf", "6-mg"],
        links: [
          [source[17], "6th Marines · Official lineage"],
          [source[3], "Marine Corps · Companies of the 4th Brigade"],
          [source[4], "Marine Corps · Machine gun organization"],
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · Assembly in France"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "6-mg": {
        name: "6th Machine Gun Battalion (Marines)",
        origin: "1st Machine Gun Battalion",
        stages: [
          {symbol: "US.48.mg.bn.1", year: "Aug 1917", title: "1st Machine Gun Battalion", sub: "Marines · Quantico", ref: source[2]},
          {symbol: "@6-mg", year: "1918", title: "6th Machine Gun Battalion (Marines)", sub: "4th Marine Brigade (Infantry)", ref: source[0]}
        ],
        body: [
          ["Formation", "The 77th and 81st Companies formed the Marine machine gun battalion at Quantico. It sailed as the 1st Machine Gun Battalion of Marines on 14 December and reached Saint-Nazaire on 28 December."],
          ["January 1918", "The 15th and 23rd Companies came from the 5th Marines. Together the four companies provided brigade machine gun support. The 8th and 73rd remained at regimental level."]
        ],
        caption: "The Marines used numbered companies. The letter and number on a card identify the same company.",
        rows: [
          {
            id: "6-mg-15",
            label: "15th Company",
            station: "Company A · Marines",
            group: "Machine gun companies",
            info: description["9-inf-mg"],
            history: "The 15th Company served in the 5th Marines and joined the brigade machine gun battalion in January 1918.",
            stages: [
                {symbol: "US.48.mg.co.15.5", year: "1917", title: "15th Company", sub: "5th Marines", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "6-mg-23",
            label: "23rd Company",
            station: "Company B · Marines",
            group: "Machine gun companies",
            info: description["9-inf-mg"],
            history: "The 23rd Company served in the 5th Marines and joined the brigade machine gun battalion in January 1918.",
            stages: [
                {symbol: "US.48.mg.co.23.5", year: "1917", title: "23rd Company", sub: "5th Marines", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "6-mg-77",
            label: "77th Company",
            station: "Company C · Marines",
            group: "Machine gun companies",
            info: description["9-inf-mg"],
            history: "The 77th Company was one of the battalion’s two original companies at Quantico.",
            stages: [
                {symbol: "US.48.mg.co.77.1", year: "1917", title: "77th Company", sub: "1st Machine Gun Battalion", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "6-mg-81",
            label: "81st Company",
            station: "Company D · Marines",
            group: "Machine gun companies",
            info: description["9-inf-mg"],
            history: "The 81st Company was one of the battalion’s two original companies at Quantico.",
            stages: [
                {symbol: "US.48.mg.co.81.1", year: "1917", title: "81st Company", sub: "1st Machine Gun Battalion", ref: source[4]}
              ],
            ref: source[4]
          }
        ],
        related: ["5-inf", "6-inf"],
        links: [
          [source[3], "Marine Corps · Companies of the 4th Brigade"],
          [source[4], "Marine Corps · Machine gun organization"],
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · Assembly in France"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "2nd Field Artillery Brigade",
        origin: "Artillery HQ personnel",
        stages: [
          {symbol: "US.48.art.bde.2", year: "Dec 1917", title: "Artillery HQ personnel", sub: "Hoboken to Brest", ref: source[1]},
          {symbol: "@artillery", year: "1918", title: "2nd Field Artillery Brigade", sub: "2nd Division", ref: source[0]}
        ],
        body: [
          ["12 Dec 1917", "The brigade’s enlisted headquarters personnel sailed with division headquarters personnel from Hoboken and reached Brest on 27 December."],
          ["January 1918", "The Army organized the brigade on 1 January at Le Valdahon. The three regiments concentrated there by 30 January for training."],
          ["1918 organization", "12th Field Artillery, 15th Field Artillery, 17th Field Artillery and the 2nd Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · Assembly in France"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "12-fa": {
        name: "12th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.reg.12", year: "7 June 1917", title: "12th Field Artillery", sub: "Fort Myer, Virginia", ref: source[18]},
          {symbol: "@12-fa", year: "1918", title: "12th Field Artillery", sub: "75 mm guns · 2nd Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.bn.12", year: "1 Oct 1940", title: "12th Field Artillery Battalion", sub: "2nd Division", ref: source[18]}
        ],
        body: [
          ["1917", "12th Field Artillery organized at Fort Myer, Virginia on 7 June 1917. Personnel from the 3rd Field Artillery furnished the cadre."],
          ["Overseas", "The regiment sailed from New York on 11 January 1918 and reached Liverpool on 19 January."],
          ["Later organization", "The Army reorganized the regiment as a battalion in 1940. In 1951 it consolidated the battalion with the 503rd Field Artillery Battalion."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "12-fa-hq",
            label: "HQ Company",
            station: "12th Field Artillery",
            group: "Regimental companies",
            info: description["12-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.12", year: "7 June 1917", title: "12th Field Artillery", sub: "Fort Myer, Virginia", ref: source[18]}
              ],
            ref: source[19]
          },
          {
            id: "12-fa-supply",
            label: "Supply Company",
            station: "12th Field Artillery",
            group: "Regimental companies",
            info: description["12-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.12", year: "7 June 1917", title: "12th Field Artillery", sub: "Fort Myer, Virginia", ref: source[18]}
              ],
            ref: source[19]
          },
          {
            id: "1-12-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-12-fa-a"],
            history: "The Army constituted Battery A in 1916 and organized it at Fort Myer, Virginia on 7 June 1917.",
            stages: [
                {symbol: "US.48.art.co.A.12", year: "1 July 1916", title: "Battery A", sub: "Constituted · 12th Field Artillery", ref: source[20]},
                {symbol: "US.48.art.co.A.12", year: "7 June 1917", title: "Battery A", sub: "Fort Myer · Virginia", ref: source[20]}
              ],
            ref: source[20]
          },
          {
            id: "1-12-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-12-fa-a"],
            history: "The Army constituted Battery B in 1916 and organized it at Fort Myer, Virginia on 7 June 1917.",
            stages: [
                {symbol: "US.48.art.co.B.12", year: "1 July 1916", title: "Battery B", sub: "Constituted · 12th Field Artillery", ref: source[21]},
                {symbol: "US.48.art.co.B.12", year: "7 June 1917", title: "Battery B", sub: "Fort Myer · Virginia", ref: source[21]}
              ],
            ref: source[21]
          },
          {
            id: "1-12-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-12-fa-a"],
            history: "The Army constituted Battery C in 1916 and organized it at Fort Myer, Virginia on 7 June 1917.",
            stages: [
                {symbol: "US.48.art.co.C.12", year: "1 July 1916", title: "Battery C", sub: "Constituted · 12th Field Artillery", ref: source[22]},
                {symbol: "US.48.art.co.C.12", year: "7 June 1917", title: "Battery C", sub: "Fort Myer · Virginia", ref: source[22]}
              ],
            ref: source[22]
          },
          {
            id: "2-12-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-12-fa-a"],
            history: "The Army constituted Battery D in 1916 and organized it at Fort Myer, Virginia on 7 June 1917.",
            stages: [
                {symbol: "US.48.art.co.D.12", year: "1 July 1916", title: "Battery D", sub: "Constituted · 12th Field Artillery", ref: source[23]},
                {symbol: "US.48.art.co.D.12", year: "7 June 1917", title: "Battery D", sub: "Fort Myer · Virginia", ref: source[23]}
              ],
            ref: source[23]
          },
          {
            id: "2-12-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-12-fa-a"],
            history: "The Army constituted Battery E in 1916 and organized it at Fort Myer, Virginia on 7 June 1917.",
            stages: [
                {symbol: "US.48.art.co.E.12", year: "1 July 1916", title: "Battery E", sub: "Constituted · 12th Field Artillery", ref: source[24]},
                {symbol: "US.48.art.co.E.12", year: "7 June 1917", title: "Battery E", sub: "Fort Myer · Virginia", ref: source[24]}
              ],
            ref: source[24]
          },
          {
            id: "2-12-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-12-fa-a"],
            history: "The Army constituted Battery F in 1916 and organized it at Fort Myer, Virginia on 7 June 1917.",
            stages: [
                {symbol: "US.48.art.co.F.12", year: "1 July 1916", title: "Battery F", sub: "Constituted · 12th Field Artillery", ref: source[25]},
                {symbol: "US.48.art.co.F.12", year: "7 June 1917", title: "Battery F", sub: "Fort Myer · Virginia", ref: source[25]}
              ],
            ref: source[25]
          }
        ],
        related: ["15-fa", "17-fa", "2-mortar"],
        links: [
          [source[18], "Army field artillery lineage · 12th"],
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · Assembly in France"],
          [source[0], "Army War College · Assigned units"],
          [source[19], "AEF organization tables · 1918"]
        ]
      },
      "15-fa": {
        name: "15th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.reg.15", year: "1 June 1917", title: "15th Field Artillery", sub: "Syracuse, New York", ref: source[26]},
          {symbol: "@15-fa", year: "1918", title: "15th Field Artillery", sub: "75 mm guns · 2nd Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.bn.15", year: "1 Oct 1940", title: "15th Field Artillery Battalion", sub: "Regiment reorganized", ref: source[26]}
        ],
        body: [
          ["1917", "15th Field Artillery organized at Syracuse, New York on 1 June 1917. Personnel from the 4th Field Artillery furnished the cadre."],
          ["Overseas", "The 15th reached Liverpool on Christmas Day 1917. It arrived at Le Valdahon on 30 December."],
          ["Later organization", "The Army reorganized the regiment as a battalion in 1940. In 1956 it became the 15th Armored Field Artillery Battalion."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "15-fa-hq",
            label: "HQ Company",
            station: "15th Field Artillery",
            group: "Regimental companies",
            info: description["12-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.15", year: "1 June 1917", title: "15th Field Artillery", sub: "Syracuse, New York", ref: source[26]}
              ],
            ref: source[19]
          },
          {
            id: "15-fa-supply",
            label: "Supply Company",
            station: "15th Field Artillery",
            group: "Regimental companies",
            info: description["12-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.15", year: "1 June 1917", title: "15th Field Artillery", sub: "Syracuse, New York", ref: source[26]}
              ],
            ref: source[19]
          },
          {
            id: "1-15-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-12-fa-a"],
            history: "The Army constituted Battery A in 1916 and organized it at Syracuse, New York on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.A.15", year: "1 July 1916", title: "Battery A", sub: "Constituted · 15th Field Artillery", ref: source[27]},
                {symbol: "US.48.art.co.A.15", year: "1 June 1917", title: "Battery A", sub: "Syracuse · New York", ref: source[27]}
              ],
            ref: source[27]
          },
          {
            id: "1-15-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-12-fa-a"],
            history: "The Army constituted Battery B in 1916 and organized it at Syracuse, New York on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.B.15", year: "1 July 1916", title: "Battery B", sub: "Constituted · 15th Field Artillery", ref: source[28]},
                {symbol: "US.48.art.co.B.15", year: "1 June 1917", title: "Battery B", sub: "Syracuse · New York", ref: source[28]}
              ],
            ref: source[28]
          },
          {
            id: "1-15-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-12-fa-a"],
            history: "The Army constituted Battery C in 1916 and organized it at Syracuse, New York on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.C.15", year: "1 July 1916", title: "Battery C", sub: "Constituted · 15th Field Artillery", ref: source[29]},
                {symbol: "US.48.art.co.C.15", year: "1 June 1917", title: "Battery C", sub: "Syracuse · New York", ref: source[29]}
              ],
            ref: source[29]
          },
          {
            id: "2-15-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-12-fa-a"],
            history: "The Army constituted Battery D in 1916 and organized it at Syracuse, New York on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.D.15", year: "1 July 1916", title: "Battery D", sub: "Constituted · 15th Field Artillery", ref: source[30]},
                {symbol: "US.48.art.co.D.15", year: "1 June 1917", title: "Battery D", sub: "Syracuse · New York", ref: source[30]}
              ],
            ref: source[30]
          },
          {
            id: "2-15-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-12-fa-a"],
            history: "The Army constituted Battery E in 1916 and organized it at Syracuse, New York on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.E.15", year: "1 July 1916", title: "Battery E", sub: "Constituted · 15th Field Artillery", ref: source[31]},
                {symbol: "US.48.art.co.E.15", year: "1 June 1917", title: "Battery E", sub: "Syracuse · New York", ref: source[31]}
              ],
            ref: source[31]
          },
          {
            id: "2-15-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-12-fa-a"],
            history: "The Army constituted Battery F in 1916 and organized it at Syracuse, New York on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.F.15", year: "1 July 1916", title: "Battery F", sub: "Constituted · 15th Field Artillery", ref: source[32]},
                {symbol: "US.48.art.co.F.15", year: "1 June 1917", title: "Battery F", sub: "Syracuse · New York", ref: source[32]}
              ],
            ref: source[32]
          }
        ],
        related: ["12-fa", "17-fa", "2-mortar"],
        links: [
          [source[26], "Army field artillery lineage · 15th"],
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · Assembly in France"],
          [source[0], "Army War College · Assigned units"],
          [source[19], "AEF organization tables · 1918"]
        ]
      },
      "17-fa": {
        name: "17th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "US.48.art.reg.17", year: "6 June 1917", title: "17th Field Artillery", sub: "Camp Robinson, Wisconsin", ref: source[33]},
          {symbol: "@17-fa", year: "1918", title: "17th Field Artillery", sub: "155 mm howitzers · 2nd Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.17", year: "1 Mar 1944", title: "17th Field Artillery Group", sub: "Headquarters branch", ref: source[33]}
        ],
        body: [
          ["1917", "17th Field Artillery organized at Camp Robinson, Wisconsin on 6 June 1917. Personnel from the 8th Field Artillery furnished the cadre."],
          ["Overseas", "The regiment departed Hoboken in December 1917 and reached Brest on 28 December."],
          ["Later organization", "The Army split the regiment in 1944. Its headquarters became the group headquarters. The first two battalions became the 17th and 630th Field Artillery Battalions."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "17-fa-hq",
            label: "HQ Company",
            station: "17th Field Artillery",
            group: "Regimental companies",
            info: description["12-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.17", year: "6 June 1917", title: "17th Field Artillery", sub: "Camp Robinson, Wisconsin", ref: source[33]}
              ],
            ref: source[19]
          },
          {
            id: "17-fa-supply",
            label: "Supply Company",
            station: "17th Field Artillery",
            group: "Regimental companies",
            info: description["12-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.17", year: "6 June 1917", title: "17th Field Artillery", sub: "Camp Robinson, Wisconsin", ref: source[33]}
              ],
            ref: source[19]
          },
          {
            id: "1-17-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-17-fa-a"],
            history: "The Army constituted Battery A in 1916 and organized it at Camp Robinson, Wisconsin on 6 June 1917.",
            stages: [
                {symbol: "US.48.art.co.A.17", year: "1 July 1916", title: "Battery A", sub: "Constituted · 17th Field Artillery", ref: source[34]},
                {symbol: "US.48.art.co.A.17", year: "6 June 1917", title: "Battery A", sub: "Camp Robinson · Wisconsin", ref: source[34]}
              ],
            ref: source[34]
          },
          {
            id: "1-17-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-17-fa-a"],
            history: "The Army constituted Battery B in 1916 and organized it at Camp Robinson, Wisconsin on 6 June 1917.",
            stages: [
                {symbol: "US.48.art.co.B.17", year: "1 July 1916", title: "Battery B", sub: "Constituted · 17th Field Artillery", ref: source[35]},
                {symbol: "US.48.art.co.B.17", year: "6 June 1917", title: "Battery B", sub: "Camp Robinson · Wisconsin", ref: source[35]}
              ],
            ref: source[35]
          },
          {
            id: "2-17-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-17-fa-a"],
            history: "The Army constituted Battery C in 1916 and organized it at Camp Robinson, Wisconsin on 6 June 1917.",
            stages: [
                {symbol: "US.48.art.co.C.17", year: "1 July 1916", title: "Battery C", sub: "Constituted · 17th Field Artillery", ref: source[36]},
                {symbol: "US.48.art.co.C.17", year: "6 June 1917", title: "Battery C", sub: "Camp Robinson · Wisconsin", ref: source[36]}
              ],
            ref: source[36]
          },
          {
            id: "2-17-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-17-fa-a"],
            history: "The Army constituted Battery D in 1916 and organized it at Camp Robinson, Wisconsin on 6 June 1917.",
            stages: [
                {symbol: "US.48.art.co.D.17", year: "1 July 1916", title: "Battery D", sub: "Constituted · 17th Field Artillery", ref: source[37]},
                {symbol: "US.48.art.co.D.17", year: "6 June 1917", title: "Battery D", sub: "Camp Robinson · Wisconsin", ref: source[37]}
              ],
            ref: source[37]
          },
          {
            id: "3-17-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-17-fa-a"],
            history: "The Army constituted Battery E in 1916 and organized it at Camp Robinson, Wisconsin on 6 June 1917.",
            stages: [
                {symbol: "US.48.art.co.E.17", year: "1 July 1916", title: "Battery E", sub: "Constituted · 17th Field Artillery", ref: source[38]},
                {symbol: "US.48.art.co.E.17", year: "6 June 1917", title: "Battery E", sub: "Camp Robinson · Wisconsin", ref: source[38]}
              ],
            ref: source[38]
          },
          {
            id: "3-17-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-17-fa-a"],
            history: "The Army constituted Battery F in 1916 and organized it at Camp Robinson, Wisconsin on 6 June 1917.",
            stages: [
                {symbol: "US.48.art.co.F.17", year: "1 July 1916", title: "Battery F", sub: "Constituted · 17th Field Artillery", ref: source[39]},
                {symbol: "US.48.art.co.F.17", year: "6 June 1917", title: "Battery F", sub: "Camp Robinson · Wisconsin", ref: source[39]}
              ],
            ref: source[39]
          }
        ],
        related: ["12-fa", "15-fa", "2-mortar"],
        links: [
          [source[33], "Army field artillery lineage · 17th"],
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · Assembly in France"],
          [source[0], "Army War College · Assigned units"],
          [source[19], "AEF organization tables · 1918"]
        ]
      },
      "2-mortar": {
        name: "2nd Trench Mortar Battery",
        origin: "Gettysburg · Pennsylvania",
        stages: [
          {symbol: "US.48.art.co.2", year: "15 Dec 1917", title: "2nd Trench Mortar Battery", sub: "Gettysburg · Pennsylvania", ref: source[2]},
          {symbol: "@2-mortar", year: "1918", title: "2nd Trench Mortar Battery", sub: "2nd Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["15 Dec 1917", "The battery moved from Gettysburg to Camp Merritt with the 4th Machine Gun Battalion. It sailed on Christmas Eve and reached Liverpool on 8 January 1918."]
        ],
        caption: "",
        rows: [
          {
            id: "2-mortar-battery",
            label: "Mortar Battery",
            station: "2nd Field Artillery Brigade",
            group: "Wartime organization",
            info: description["2-mortar-battery"],
            stages: [
                {symbol: "US.48.art.co.2", year: "15 Dec 1917", title: "2nd Trench Mortar Battery", sub: "Gettysburg · Pennsylvania", ref: source[2]}
              ],
            ref: source[19]
          }
        ],
        related: ["12-fa", "15-fa", "17-fa"],
        links: [
          [source[2], "Army War College · Organization and movements"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[19], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "Engineers, signals and machine guns",
        stages: [
          {symbol: "US.48.hq.unit", year: "Autumn 1917", title: "Division troops", sub: "Engineers, signals and machine guns", ref: source[2]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "2nd Division · Support units", ref: source[0]}
        ],
        body: [
          ["Autumn 1917", "The engineers crossed first. The field signal battalion and the divisional machine gun battalion reached Liverpool in January 1918. All three joined the division that month."]
        ],
        rows: [],
        links: [
          [source[2], "Army War College · Organization and movements"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"]
        ]
      },
      "4-mg": {
        name: "4th Machine Gun Battalion",
        origin: "Gettysburg · Pennsylvania",
        stages: [
          {symbol: "US.48.mg.bn.4", year: "15 Dec 1917", title: "4th Machine Gun Battalion", sub: "Gettysburg · Pennsylvania", ref: source[2]},
          {symbol: "@4-mg", year: "1918", title: "4th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["15 Dec 1917", "The divisional battalion left Gettysburg with the trench mortar battery. They sailed from Portland on 24 December and arrived at Liverpool on 8 January."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "4-mg-a",
            label: "Company A",
            station: "4th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["4-mg-a"],
            stages: [
                {symbol: "@4-mg", year: "1918", title: "4th Machine Gun Battalion", sub: "Parent unit · 2nd Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "4-mg-b",
            label: "Company B",
            station: "4th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["4-mg-a"],
            stages: [
                {symbol: "@4-mg", year: "1918", title: "4th Machine Gun Battalion", sub: "Parent unit · 2nd Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["2-eng", "1-sig"],
        links: [
          [source[2], "Army War College · Organization and movements"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "2-eng": {
        name: "2nd Engineers",
        origin: "Provisional engineer battalion",
        stages: [
          {symbol: "US.34.eng.bn", year: "31 Dec 1861", title: "Provisional engineer battalion", sub: "Washington · D.C.", ref: source[40]},
          {symbol: "US.45.eng.bn.2", year: "1901", title: "2nd Battalion of Engineers", sub: "Regular Army", ref: source[40]},
          {symbol: "@2-eng", year: "1918", title: "2nd Engineers", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.eng.bn.2", year: "16 Oct 1939", title: "2nd Engineer Battalion", sub: "1st Battalion branch", ref: source[40]}
        ],
        body: [
          ["1861–1916", "A provisional battalion formed in Washington on 31 December 1861. Its expansion in 1901 produced two battalions. The 2nd grew into the 2nd Regiment of Engineers in 1916."],
          ["1917", "The regiment furnished elements for the 4th and 5th Regiments of Engineers. The remaining 2nd Engineers sailed from Hoboken on 10 September and reached Le Havre on 6 October."],
          ["1939", "On 16 October the 1st Battalion became the 2nd Engineer Battalion. The Army disbanded the remainder of the regiment."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-2-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-2-eng-a"],
            stages: [
                {symbol: "@2-eng", year: "1918", title: "2nd Engineers", sub: "Parent unit · 2nd Division", ref: source[0]},
                {symbol: "@1-2-eng", year: "1918", title: "1st Battalion", sub: "2nd Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-2-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-2-eng-a"],
            stages: [
                {symbol: "@2-eng", year: "1918", title: "2nd Engineers", sub: "Parent unit · 2nd Division", ref: source[0]},
                {symbol: "@1-2-eng", year: "1918", title: "1st Battalion", sub: "2nd Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-2-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-2-eng-a"],
            stages: [
                {symbol: "@2-eng", year: "1918", title: "2nd Engineers", sub: "Parent unit · 2nd Division", ref: source[0]},
                {symbol: "@1-2-eng", year: "1918", title: "1st Battalion", sub: "2nd Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-2-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-2-eng-a"],
            stages: [
                {symbol: "@2-eng", year: "1918", title: "2nd Engineers", sub: "Parent unit · 2nd Division", ref: source[0]},
                {symbol: "@2-2-eng", year: "1918", title: "2nd Battalion", sub: "2nd Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-2-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-2-eng-a"],
            stages: [
                {symbol: "@2-eng", year: "1918", title: "2nd Engineers", sub: "Parent unit · 2nd Division", ref: source[0]},
                {symbol: "@2-2-eng", year: "1918", title: "2nd Battalion", sub: "2nd Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-2-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-2-eng-a"],
            stages: [
                {symbol: "@2-eng", year: "1918", title: "2nd Engineers", sub: "Parent unit · 2nd Division", ref: source[0]},
                {symbol: "@2-2-eng", year: "1918", title: "2nd Battalion", sub: "2nd Engineers", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["2-eng-train"],
        links: [
          [source[40], "Army certificate · 2nd Engineer Battalion"],
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · Assembly in France"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "1-sig": {
        name: "1st Field Signal Battalion",
        origin: "1st Field Battalion",
        stages: [
          {symbol: "US.48.sig.bn.1", year: "10 Oct 1916", title: "1st Field Battalion", sub: "Signal Corps · Fort Bliss", ref: source[41]},
          {symbol: "@1-sig", year: "1918", title: "1st Field Signal Battalion", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.sig.co.2", year: "23 Apr 1921", title: "2nd Signal Company", sub: "2nd Division", ref: source[42]},
          {symbol: "US.48.sig.co.HQ.122", year: "20 June 1957", title: "122nd Signal Battalion", sub: "Headquarters company", ref: source[42]}
        ],
        body: [
          ["Fort Bliss", "The 1st Field Battalion, Signal Corps, organized on 10 October 1916. Older companies from the Philippines and California became Companies A and B. Company C formed in May 1917."],
          ["1917–18", "Renamed on 3 August and assigned to the 2nd Division on 21 September, the battalion sailed from New York on Christmas Day. It landed at Liverpool on 8 January 1918."],
          ["Later designations", "The 2nd Signal Company succeeded the field battalion in 1921. It became the headquarters company of the 122nd Signal Battalion in June 1957."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["1-sig-a"],
            history: "Signal Corps Company E became Field Company E on 5 April 1910 and Company A of the 1st Field Battalion on 11 November 1916.",
            stages: [
                {symbol: "US.45.sig.co.E", year: "28 May 1899", title: "Company E", sub: "Philippine Islands", ref: source[41]},
                {symbol: "US.48.sig.co.A.1", year: "11 Nov 1916", title: "Company A", sub: "1st Field Battalion", ref: source[41]}
              ],
            ref: source[41]
          },
          {
            id: "1-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["1-sig-b"],
            history: "Signal Corps Company I became Field Company I on 5 April 1910 and Company B of the 1st Field Battalion on 11 November 1916.",
            stages: [
                {symbol: "US.45.sig.co.I", year: "1 July 1904", title: "Company I", sub: "Benicia Barracks · California", ref: source[41]},
                {symbol: "US.48.sig.co.B.1", year: "11 Nov 1916", title: "Company B", sub: "1st Field Battalion", ref: source[41]}
              ],
            ref: source[41]
          },
          {
            id: "1-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["1-sig-c"],
            history: "Company C organized at Fort Bliss in May 1917.",
            stages: [
                {symbol: "US.48.sig.co.C", year: "May 1917", title: "Company C", sub: "Fort Bliss · Texas", ref: source[41]}
              ],
            ref: source[41]
          }
        ],
        related: ["4-mg", "2-eng"],
        links: [
          [source[41], "Signal Corps · Company origins"],
          [source[42], "Signal Corps · 122nd Signal Battalion"],
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · Assembly in France"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "Chickamauga Park",
        stages: [
          {symbol: "US.48.trn.unit.2", year: "22 Dec 1917", title: "Division trains", sub: "Chickamauga Park", ref: source[2]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "2nd Division · Support units", ref: source[0]}
        ],
        body: [
          ["22 Dec 1917", "The train headquarters and military police, ammunition train and supply train moved together from Chickamauga Park to Camp Merritt. They sailed on 8 January 1918 and reached Liverpool on 24 January."]
        ],
        rows: [],
        links: [
          [source[2], "Army War College · Organization and movements"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"]
        ]
      },
      "2-mp": {
        name: "2nd Train Headquarters and Military Police",
        origin: "Train HQ and military police",
        stages: [
          {symbol: "US.48.mp.unit.2", year: "22 Dec 1917", title: "Train HQ and military police", sub: "Chickamauga Park", ref: source[2]},
          {symbol: "@2-mp", year: "1918", title: "2nd Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["22 Dec 1917", "The train headquarters and military police, ammunition train and supply train moved together from Chickamauga Park to Camp Merritt. They sailed on 8 January 1918 and reached Liverpool on 24 January."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "2-mp-1",
            label: "1st MP Company",
            station: "2nd Train Headquarters and Military Police",
            group: "Military police",
            info: description["2-mp-1"],
            stages: [
                {symbol: "@2-mp", year: "1918", title: "2nd Train Headquarters and Military Police", sub: "Parent unit · 2nd Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-mp-2",
            label: "2nd MP Company",
            station: "2nd Train Headquarters and Military Police",
            group: "Military police",
            info: description["2-mp-1"],
            stages: [
                {symbol: "@2-mp", year: "1918", title: "2nd Train Headquarters and Military Police", sub: "Parent unit · 2nd Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[2], "Army War College · Organization and movements"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "2-ammo": {
        name: "2nd Ammunition Train",
        origin: "Chickamauga Park",
        stages: [
          {symbol: "US.48.ammo.unit.2", year: "22 Dec 1917", title: "2nd Ammunition Train", sub: "Chickamauga Park", ref: source[2]},
          {symbol: "@2-ammo", year: "1918", title: "2nd Ammunition Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["22 Dec 1917", "The train headquarters and military police, ammunition train and supply train moved together from Chickamauga Park to Camp Merritt. They sailed on 8 January 1918 and reached Liverpool on 24 January."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "2-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["2-ammo-a"],
            stages: [
                {symbol: "@2-ammo", year: "1918", title: "2nd Ammunition Train", sub: "Parent unit · 2nd Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["2-ammo-a"],
            stages: [
                {symbol: "@2-ammo", year: "1918", title: "2nd Ammunition Train", sub: "Parent unit · 2nd Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["2-ammo-a"],
            stages: [
                {symbol: "@2-ammo", year: "1918", title: "2nd Ammunition Train", sub: "Parent unit · 2nd Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["2-ammo-a"],
            stages: [
                {symbol: "@2-ammo", year: "1918", title: "2nd Ammunition Train", sub: "Parent unit · 2nd Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["2-ammo-e"],
            stages: [
                {symbol: "@2-ammo", year: "1918", title: "2nd Ammunition Train", sub: "Parent unit · 2nd Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["2-ammo-e"],
            stages: [
                {symbol: "@2-ammo", year: "1918", title: "2nd Ammunition Train", sub: "Parent unit · 2nd Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["2-ammo-g"],
            stages: [
                {symbol: "@2-ammo", year: "1918", title: "2nd Ammunition Train", sub: "Parent unit · 2nd Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[2], "Army War College · Organization and movements"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "2-supply": {
        name: "2nd Supply Train",
        origin: "Chickamauga Park",
        stages: [
          {symbol: "US.48.sup.unit.2", year: "22 Dec 1917", title: "2nd Supply Train", sub: "Chickamauga Park", ref: source[2]},
          {symbol: "@2-supply", year: "1918", title: "2nd Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["22 Dec 1917", "The train headquarters and military police, ammunition train and supply train moved together from Chickamauga Park to Camp Merritt. They sailed on 8 January 1918 and reached Liverpool on 24 January."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "2-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["2-supply-a"],
            stages: [
                {symbol: "@2-supply", year: "1918", title: "2nd Supply Train", sub: "Parent unit · 2nd Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["2-supply-a"],
            stages: [
                {symbol: "@2-supply", year: "1918", title: "2nd Supply Train", sub: "Parent unit · 2nd Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["2-supply-a"],
            stages: [
                {symbol: "@2-supply", year: "1918", title: "2nd Supply Train", sub: "Parent unit · 2nd Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["2-supply-a"],
            stages: [
                {symbol: "@2-supply", year: "1918", title: "2nd Supply Train", sub: "Parent unit · 2nd Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["2-supply-a"],
            stages: [
                {symbol: "@2-supply", year: "1918", title: "2nd Supply Train", sub: "Parent unit · 2nd Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["2-supply-a"],
            stages: [
                {symbol: "@2-supply", year: "1918", title: "2nd Supply Train", sub: "Parent unit · 2nd Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[2], "Army War College · Organization and movements"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "2-eng-train": {
        name: "2nd Engineer Train",
        origin: "2nd Engineer Regiment",
        stages: [
          {symbol: "US.48.eng.reg.2", year: "23 Apr 1917", title: "2nd Engineer Regiment", sub: "El Paso · Texas", ref: source[43]},
          {symbol: "@2-eng-train", year: "1918", title: "2nd Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["23 April 1917", "At Courchesne Bridge in El Paso, Lt. Gordon R. Young and 16 enlisted men transferred from the 2nd Engineer Regiment to form the train."],
          ["June–August", "By June the train had 166 enlisted men in headquarters, pontoon and searchlight sections. In August the last two sections transferred out. The headquarters section continued as the train."]
        ],
        caption: "",
        rows: [
          {
            id: "2-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["2-eng-train-train"],
            stages: [
                {symbol: "US.48.eng.reg.2", year: "23 Apr 1917", title: "2nd Engineer Regiment", sub: "El Paso · Texas", ref: source[43]}
              ],
            ref: source[8]
          }
        ],
        related: ["2-eng"],
        links: [
          [source[43], "Official history · 2nd Engineer Train"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "2-san": {
        name: "2nd Sanitary Train",
        origin: "Sanitary train detachments",
        stages: [
          {symbol: "US.48.med.unit.2", year: "Nov 1917", title: "Sanitary train detachments", sub: "Four home stations", ref: source[1]},
          {symbol: "@2-san", year: "1918", title: "2nd Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Nov 1917", "Three pairs of ambulance companies and hospitals shipped in December. The 16th pair left Fort Riley in January and reached Brest on 5 February 1918."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 16 and Field Hospital 16 used animal transport."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "2-san-amb-1",
            label: "Ambulance Co. 1",
            station: "2nd Sanitary Train",
            group: "Ambulance companies",
            info: description["2-san-amb-1"],
            history: "Ambulance Company 1 traveled from El Paso via Hoboken and arrived at Saint-Nazaire on 22 December 1917.",
            stages: [
                {symbol: "US.48.med.co.1", year: "Nov 1917", title: "Ambulance Company 1", sub: "El Paso", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "2-san-amb-15",
            label: "Ambulance Co. 15",
            station: "2nd Sanitary Train",
            group: "Ambulance companies",
            info: description["2-san-amb-1"],
            history: "Ambulance Company 15 traveled from Fort Benjamin Harrison via Hoboken and arrived at Brest on 21 December 1917.",
            stages: [
                {symbol: "US.48.med.co.15", year: "Dec 1917", title: "Ambulance Company 15", sub: "Fort Benjamin Harrison", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "2-san-amb-16",
            label: "Ambulance Co. 16",
            station: "2nd Sanitary Train",
            group: "Ambulance companies",
            info: description["2-san-amb-16"],
            history: "Ambulance Company 16 traveled from Fort Riley via Hoboken and arrived at Brest on 5 February 1918.",
            stages: [
                {symbol: "US.48.med.co.16", year: "Jan 1918", title: "Ambulance Company 16", sub: "Fort Riley", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "2-san-amb-23",
            label: "Ambulance Co. 23",
            station: "2nd Sanitary Train",
            group: "Ambulance companies",
            info: description["2-san-amb-1"],
            history: "Ambulance Company 23 traveled from Fort Oglethorpe via Hoboken and arrived at Saint-Nazaire on 22 December 1917.",
            stages: [
                {symbol: "US.48.med.co.23", year: "Dec 1917", title: "Ambulance Company 23", sub: "Fort Oglethorpe", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "2-hosp-fh-1",
            label: "Field Hospital 1",
            station: "2nd Sanitary Train",
            group: "Field hospitals",
            info: description["2-hosp-fh-1"],
            history: "Field Hospital 1 traveled from El Paso via Hoboken and arrived at Saint-Nazaire on 22 December 1917.",
            stages: [
                {symbol: "US.48.med.co.1", year: "Nov 1917", title: "Field Hospital 1", sub: "El Paso", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "2-hosp-fh-15",
            label: "Field Hospital 15",
            station: "2nd Sanitary Train",
            group: "Field hospitals",
            info: description["2-hosp-fh-1"],
            history: "Field Hospital 15 traveled from Fort Benjamin Harrison via Hoboken and arrived at Brest on 21 December 1917.",
            stages: [
                {symbol: "US.48.med.co.15", year: "Dec 1917", title: "Field Hospital 15", sub: "Fort Benjamin Harrison", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "2-hosp-fh-16",
            label: "Field Hospital 16",
            station: "2nd Sanitary Train",
            group: "Field hospitals",
            info: description["2-hosp-fh-16"],
            history: "Field Hospital 16 traveled from Fort Riley via Hoboken and arrived at Brest on 5 February 1918.",
            stages: [
                {symbol: "US.48.med.co.16", year: "Jan 1918", title: "Field Hospital 16", sub: "Fort Riley", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "2-hosp-fh-23",
            label: "Field Hospital 23",
            station: "2nd Sanitary Train",
            group: "Field hospitals",
            info: description["2-hosp-fh-1"],
            history: "Field Hospital 23 traveled from Fort Oglethorpe via Hoboken and arrived at Saint-Nazaire on 22 December 1917.",
            stages: [
                {symbol: "US.48.med.co.23", year: "Dec 1917", title: "Field Hospital 23", sub: "Fort Oglethorpe", ref: source[1]}
              ],
            ref: source[1]
          }
        ],
        links: [
          [source[1], "Army War College · Formation and embarkation"],
          [source[2], "Army War College · Assembly in France"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"],
          [source[44], "U.S. Army Medical Department · U.S. Army Medical Department, divisional medical service, chapter IV"],
          [source[45], "U.S. Army Medical Department · U.S. Army Medical Department, Field Operations, medical units of the"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[46]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[46]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[46]}
              ],
            ref: source[46]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[46], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
