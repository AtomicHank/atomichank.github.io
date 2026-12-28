// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=341",
    /* 1 */ "https://www.80thdivision.com/synopsis.html",
    /* 2 */ "https://80thaef.com/summary-history-of-the-318th-infantry-regiment/",
    /* 3 */ "https://80thdivision.com/pdfs/80th_Division_Summary_of_Operations_in_the_World_War.pdf#page=32",
    /* 4 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=345",
    /* 5 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=347",
    /* 6 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=349",
    /* 7 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=279",
    /* 8 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=361",
    /* 9 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=489",
    /* 10 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=343",
    /* 11 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 12 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 13 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 14 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=490",
    /* 15 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=362",
    /* 16 */ "https://80thdivision.com/pdfs/80th_Division_Summary_of_Operations_in_the_World_War.pdf#page=52",
    /* 17 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=491",
    /* 18 */ "https://80thdivision.com/pdfs/80th_Division_Summary_of_Operations_in_the_World_War.pdf#page=54",
    /* 19 */ "https://80thdivision.com/pdfs/80th_Division_Summary_of_Operations_in_the_World_War.pdf#page=33",
    /* 20 */ "https://80thdivision.com/pdfs/80th_Division_Summary_of_Operations_in_the_World_War.pdf#page=53",
    /* 21 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=280",
    /* 22 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 23 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 24 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "317-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "317-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "317-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-317-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "313-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "313-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-313-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-315-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "305-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "314-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-305-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "305-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "305-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "305-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "305-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "305-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "305-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "305-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "305-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "305-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "305-san-amb-317": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "305-san-amb-320": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "305-hosp-fh-317": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "305-hosp-fh-320": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 80,
    name: "80th Division",
    subtitle: "Blue Ridge Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "159th Infantry Brigade", ["317-inf", "318-inf", "313-mg"]],
        ["brigade-2", "160th Infantry Brigade", ["319-inf", "320-inf", "315-mg"]],
        ["artillery", "155th Field Artillery Brigade", ["313-fa", "314-fa", "315-fa", "305-mortar"]],
        ["troop-title", "Division troops", ["314-mg", "305-eng", "305-sig"]],
        ["trains", "Division trains", ["305-mp", "305-ammo", "305-supply", "305-eng-train", "305-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "159th Brigade", "160th Brigade", "155th Artillery", "Division troops", "Trains"],
    notes: [
        "The 80th drew its first drafts from three states. Recruiting areas on these cards describe the men who joined the new National Army regiments.",
        "The 1921 and 1922 cards show reserve headquarters. Several Pennsylvania and West Virginia units received new home stations outside their original recruiting areas.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "80th Division Veterans Association · Recruiting areas"],
        [source[2], "80th AEF · 318th Infantry history"],
        [source[3], "American Battle Monuments Commission · 80th Division operations"],
        [source[4], "Army War College · British training and Saint-Mihiel"],
        [source[5], "Army War College · Meuse-Argonne"],
        [source[6], "Army War College · Final advance and return"],
        [source[7], "Steven E. Clay · Interwar division headquarters"],
        [source[8], "Clay · Infantry brigades in the Organized Reserve"],
        [source[9], "Clay · Infantry regiments and battalion stations"],
        [source[10], "Army War College · Formation and movements"],
        [source[11], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/d80-division.svg",
    markers: {
      "hq": "../US%20Divisions/1918/80ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/80ID/units/brigade-1.png",
      "317-inf": "../US%20Divisions/1918/80ID/units/317-inf.png",
      "1-317-inf": "../US%20Divisions/1918/80ID/units/1-317.png",
      "2-317-inf": "../US%20Divisions/1918/80ID/units/2-317.png",
      "3-317-inf": "../US%20Divisions/1918/80ID/units/3-317.png",
      "318-inf": "../US%20Divisions/1918/80ID/units/318-inf.png",
      "1-318-inf": "../US%20Divisions/1918/80ID/units/1-318.png",
      "2-318-inf": "../US%20Divisions/1918/80ID/units/2-318.png",
      "3-318-inf": "../US%20Divisions/1918/80ID/units/3-318.png",
      "313-mg": "../US%20Divisions/1918/80ID/units/313-mg.png",
      "brigade-2": "../US%20Divisions/1918/80ID/units/brigade-2.png",
      "319-inf": "../US%20Divisions/1918/80ID/units/319-inf.png",
      "1-319-inf": "../US%20Divisions/1918/80ID/units/1-319.png",
      "2-319-inf": "../US%20Divisions/1918/80ID/units/2-319.png",
      "3-319-inf": "../US%20Divisions/1918/80ID/units/3-319.png",
      "320-inf": "../US%20Divisions/1918/80ID/units/320-inf.png",
      "1-320-inf": "../US%20Divisions/1918/80ID/units/1-320.png",
      "2-320-inf": "../US%20Divisions/1918/80ID/units/2-320.png",
      "3-320-inf": "../US%20Divisions/1918/80ID/units/3-320.png",
      "315-mg": "../US%20Divisions/1918/80ID/units/315-mg.png",
      "artillery": "../US%20Divisions/1918/80ID/units/artillery.png",
      "313-fa": "../US%20Divisions/1918/80ID/units/313-fa.png",
      "1-313-fa": "../US%20Divisions/1918/80ID/units/1-313-fa.png",
      "2-313-fa": "../US%20Divisions/1918/80ID/units/2-313-fa.png",
      "314-fa": "../US%20Divisions/1918/80ID/units/314-fa.png",
      "1-314-fa": "../US%20Divisions/1918/80ID/units/1-314-fa.png",
      "2-314-fa": "../US%20Divisions/1918/80ID/units/2-314-fa.png",
      "315-fa": "../US%20Divisions/1918/80ID/units/315-fa.png",
      "1-315-fa": "../US%20Divisions/1918/80ID/units/1-315-fa.png",
      "2-315-fa": "../US%20Divisions/1918/80ID/units/2-315-fa.png",
      "3-315-fa": "../US%20Divisions/1918/80ID/units/3-315-fa.png",
      "305-mortar": "../US%20Divisions/1918/80ID/units/305-mortar.png",
      "trains": "../US%20Divisions/1918/80ID/units/trains.png",
      "305-mp": "../US%20Divisions/1918/80ID/units/305-mp.png",
      "305-ammo": "../US%20Divisions/1918/80ID/units/305-ammo.png",
      "305-supply": "../US%20Divisions/1918/80ID/units/305-supply.png",
      "305-eng-train": "../US%20Divisions/1918/80ID/units/305-eng-train.png",
      "305-san": "../US%20Divisions/1918/80ID/units/305-san.png",
      "troop-title": "../US%20Divisions/1918/80ID/units/troop-title.png",
      "314-mg": "../US%20Divisions/1918/80ID/units/314-mg.png",
      "305-eng": "../US%20Divisions/1918/80ID/units/305-eng.png",
      "1-305-eng": "../US%20Divisions/1918/80ID/units/1-305-eng.png",
      "2-305-eng": "../US%20Divisions/1918/80ID/units/2-305-eng.png",
      "305-sig": "../US%20Divisions/1918/80ID/units/305-sig.png",
      "hq-troop": "../US%20Divisions/1918/80ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "80th Division",
        origin: "National Army",
        stages: [
          {symbol: "PA+VA+WV.48.inf.unit", year: "5 Aug 1917", title: "National Army", sub: "Pennsylvania · Virginia · West Virginia", ref: source[10]},
          {symbol: "US.48.hq.div.80", year: "27 Aug 1917", title: "80th Division", sub: "Camp Lee · Virginia", ref: source[10]},
          {symbol: "@hq", year: "1918", title: "80th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "VA.48.hq.div.80", year: "1 Sept 1921", title: "80th Division", sub: "Richmond · Organized Reserve", ref: source[7]}
        ],
        body: [
          ["Mobilization", "Brig. Gen. Herman Hall took command at Camp Lee near Petersburg. The first 2,300 draftees arrived on 5–10 September. By the time the infantry began leaving camp in May 1918, some 40,000 men had passed through the division."],
          ["Organized Reserve", "Headquarters demobilized at Camp Lee on 5 June 1919. The Army reconstituted the 80th in June 1921 and assigned it to Virginia, Maryland and the District of Columbia. The new staff opened its office at 1014 East Main Street in Richmond."],
          ["1918 order of battle", "The 80th Division sent the 320th Infantry and 315th Machine Gun Battalion to serve with the French 2nd Dismounted Cavalry Division from 13 to 16 September 1918."]
        ],
        rows: [],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[7], "80th Division · 1 Sept 1921"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "80th Division",
        stages: [
          {symbol: "US.48.inf.div.80", year: "5 Aug 1917", title: "80th Division", sub: "Camp Lee · Virginia", ref: source[10]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "80th Division headquarters", ref: source[0]}
        ],
        body: [
          ["At division headquarters", "The headquarters troop belonged to the division staff group. Headquarters sailed in May and the staff worked with the British during training in the Samer area. The troop remained a separate entry in the division roster."]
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
                {symbol: "US.48.inf.div.80", year: "5 Aug 1917", title: "80th Division", sub: "Camp Lee · Virginia", ref: source[10]}
              ],
            ref: source[12]
          }
        ],
        links: [
          [source[0], "Army War College · British training and Saint-Mihiel"],
          [source[10], "Army War College · British training and Saint-Mihiel"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "159th Infantry Brigade",
        origin: "80th Division",
        stages: [
          {symbol: "US.48.inf.div.80", year: "5 Aug 1917", title: "80th Division", sub: "Camp Lee · Virginia", ref: source[10]},
          {symbol: "@brigade-1", year: "1918", title: "159th Infantry Brigade", sub: "80th Division", ref: source[0]},
          {symbol: "VA.48.inf.bde.159", year: "16 Dec 1921", title: "159th Infantry Brigade", sub: "Richmond · Organized Reserve", ref: source[8]}
        ],
        body: [
          ["From Virginia to the Somme", "The two infantry regiments drew heavily from Virginia. In July 1918 British IV and V Corps supervised the brigade. It led the division’s October attack toward the Bois des Ogons."],
          ["1918 organization", "317th Infantry, 318th Infantry and the 313th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "80th Division Veterans Association · Recruiting areas"],
          [source[4], "Army War College · British training and Saint-Mihiel"],
          [source[5], "Army War College · British training and Saint-Mihiel"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[8], "159th Infantry Brigade · 16 Dec 1921"]
        ]
      },
      "317-inf": {
        name: "317th Infantry",
        origin: "Piedmont and western Virginia",
        stages: [
          {symbol: "VA.48.inf.reg.317", year: "1917", title: "317th Infantry", sub: "Piedmont and western Virginia", ref: source[1]},
          {symbol: "@317-inf", year: "1918", title: "317th Infantry", sub: "159th Infantry Brigade", ref: source[0]},
          {symbol: "VA.48.inf.reg.317", year: "19 Oct 1921", title: "317th Infantry", sub: "Lynchburg · Organized Reserve", ref: source[9]}
        ],
        body: [
          ["Piedmont and western Virginia", "Men from western Virginia and the Piedmont joined the 317th at Camp Lee. On the night of 15–16 August its 2nd Battalion advanced with New Zealand troops east of Serre."],
          ["Battalion stations", "The reserve regiment established headquarters at Lynchburg. The 1st, 2nd and 3rd Battalion headquarters opened at Lynchburg, Roanoke and Staunton, respectively."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "317-inf-hq",
            label: "HQ Company",
            station: "317th Infantry",
            group: "Regimental companies",
            info: description["317-inf-hq"],
            stages: [
                {symbol: "VA.48.inf.reg.317", year: "1917", title: "317th Infantry", sub: "Piedmont and western Virginia", ref: source[1]}
              ],
            ref: source[13]
          },
          {
            id: "317-inf-mg",
            label: "Machine Gun Company",
            station: "317th Infantry",
            group: "Regimental companies",
            info: description["317-inf-mg"],
            stages: [
                {symbol: "VA.48.inf.reg.317", year: "1917", title: "317th Infantry", sub: "Piedmont and western Virginia", ref: source[1]}
              ],
            ref: source[13]
          },
          {
            id: "317-inf-supply",
            label: "Supply Company",
            station: "317th Infantry",
            group: "Regimental companies",
            info: description["317-inf-supply"],
            stages: [
                {symbol: "VA.48.inf.reg.317", year: "1917", title: "317th Infantry", sub: "Piedmont and western Virginia", ref: source[1]}
              ],
            ref: source[13]
          },
          {
            id: "1-317-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "VA.48.inf.reg.317", year: "1917", title: "317th Infantry", sub: "Piedmont and western Virginia", ref: source[1]},
                {symbol: "@1-317-inf", year: "1918", title: "1st Battalion", sub: "317th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-317-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "VA.48.inf.reg.317", year: "1917", title: "317th Infantry", sub: "Piedmont and western Virginia", ref: source[1]},
                {symbol: "@1-317-inf", year: "1918", title: "1st Battalion", sub: "317th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-317-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "VA.48.inf.reg.317", year: "1917", title: "317th Infantry", sub: "Piedmont and western Virginia", ref: source[1]},
                {symbol: "@1-317-inf", year: "1918", title: "1st Battalion", sub: "317th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-317-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "VA.48.inf.reg.317", year: "1917", title: "317th Infantry", sub: "Piedmont and western Virginia", ref: source[1]},
                {symbol: "@1-317-inf", year: "1918", title: "1st Battalion", sub: "317th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-317-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "VA.48.inf.reg.317", year: "1917", title: "317th Infantry", sub: "Piedmont and western Virginia", ref: source[1]},
                {symbol: "@2-317-inf", year: "1918", title: "2nd Battalion", sub: "317th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-317-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "VA.48.inf.reg.317", year: "1917", title: "317th Infantry", sub: "Piedmont and western Virginia", ref: source[1]},
                {symbol: "@2-317-inf", year: "1918", title: "2nd Battalion", sub: "317th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-317-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "VA.48.inf.reg.317", year: "1917", title: "317th Infantry", sub: "Piedmont and western Virginia", ref: source[1]},
                {symbol: "@2-317-inf", year: "1918", title: "2nd Battalion", sub: "317th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-317-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "VA.48.inf.reg.317", year: "1917", title: "317th Infantry", sub: "Piedmont and western Virginia", ref: source[1]},
                {symbol: "@2-317-inf", year: "1918", title: "2nd Battalion", sub: "317th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-317-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "VA.48.inf.reg.317", year: "1917", title: "317th Infantry", sub: "Piedmont and western Virginia", ref: source[1]},
                {symbol: "@3-317-inf", year: "1918", title: "3rd Battalion", sub: "317th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-317-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "VA.48.inf.reg.317", year: "1917", title: "317th Infantry", sub: "Piedmont and western Virginia", ref: source[1]},
                {symbol: "@3-317-inf", year: "1918", title: "3rd Battalion", sub: "317th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-317-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "VA.48.inf.reg.317", year: "1917", title: "317th Infantry", sub: "Piedmont and western Virginia", ref: source[1]},
                {symbol: "@3-317-inf", year: "1918", title: "3rd Battalion", sub: "317th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-317-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "VA.48.inf.reg.317", year: "1917", title: "317th Infantry", sub: "Piedmont and western Virginia", ref: source[1]},
                {symbol: "@3-317-inf", year: "1918", title: "3rd Battalion", sub: "317th Infantry", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["318-inf", "313-mg"],
        links: [
          [source[1], "80th Division Veterans Association · Recruiting areas"],
          [source[4], "Army War College · British training and Saint-Mihiel"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"],
          [source[9], "317th Infantry · 19 Oct 1921"]
        ]
      },
      "318-inf": {
        name: "318th Infantry",
        origin: "Camp Lee · Virginia",
        stages: [
          {symbol: "VA.48.inf.reg.318", year: "5 Sept 1917", title: "318th Infantry", sub: "Camp Lee · Virginia", ref: source[2]},
          {symbol: "@318-inf", year: "1918", title: "318th Infantry", sub: "159th Infantry Brigade", ref: source[0]},
          {symbol: "VA.48.inf.reg.318", year: "19 Oct 1921", title: "318th Infantry", sub: "Richmond · Organized Reserve", ref: source[14]}
        ],
        body: [
          ["Detached to the 4th Division", "The 318th organized at Camp Lee with Virginia draftees. The regiment joined the 4th Division on 27 September 1918. Most of it returned on 3 October, followed by the 1st Battalion on 5 October."],
          ["Battalion stations", "The reserve regiment established headquarters at Richmond. The 1st, 2nd and 3rd Battalion headquarters opened at Richmond, Norfolk and Newport News, respectively."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "318-inf-hq",
            label: "HQ Company",
            station: "318th Infantry",
            group: "Regimental companies",
            info: description["317-inf-hq"],
            stages: [
                {symbol: "VA.48.inf.reg.318", year: "5 Sept 1917", title: "318th Infantry", sub: "Camp Lee · Virginia", ref: source[2]}
              ],
            ref: source[13]
          },
          {
            id: "318-inf-mg",
            label: "Machine Gun Company",
            station: "Red and blue square",
            group: "Regimental companies",
            info: description["317-inf-mg"],
            history: "The 318th used a square as its regimental sign. The machine gun company distinguished its square with red and blue.",
            stages: [
                {symbol: "VA.48.inf.reg.318", year: "5 Sept 1917", title: "318th Infantry", sub: "Camp Lee · Virginia", ref: source[2]}
              ],
            ref: source[1]
          },
          {
            id: "318-inf-supply",
            label: "Supply Company",
            station: "318th Infantry",
            group: "Regimental companies",
            info: description["317-inf-supply"],
            stages: [
                {symbol: "VA.48.inf.reg.318", year: "5 Sept 1917", title: "318th Infantry", sub: "Camp Lee · Virginia", ref: source[2]}
              ],
            ref: source[13]
          },
          {
            id: "1-318-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "VA.48.inf.reg.318", year: "5 Sept 1917", title: "318th Infantry", sub: "Camp Lee · Virginia", ref: source[2]},
                {symbol: "@1-318-inf", year: "1918", title: "1st Battalion", sub: "318th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-318-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "VA.48.inf.reg.318", year: "5 Sept 1917", title: "318th Infantry", sub: "Camp Lee · Virginia", ref: source[2]},
                {symbol: "@1-318-inf", year: "1918", title: "1st Battalion", sub: "318th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-318-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "VA.48.inf.reg.318", year: "5 Sept 1917", title: "318th Infantry", sub: "Camp Lee · Virginia", ref: source[2]},
                {symbol: "@1-318-inf", year: "1918", title: "1st Battalion", sub: "318th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-318-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "VA.48.inf.reg.318", year: "5 Sept 1917", title: "318th Infantry", sub: "Camp Lee · Virginia", ref: source[2]},
                {symbol: "@1-318-inf", year: "1918", title: "1st Battalion", sub: "318th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-318-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "VA.48.inf.reg.318", year: "5 Sept 1917", title: "318th Infantry", sub: "Camp Lee · Virginia", ref: source[2]},
                {symbol: "@2-318-inf", year: "1918", title: "2nd Battalion", sub: "318th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-318-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "VA.48.inf.reg.318", year: "5 Sept 1917", title: "318th Infantry", sub: "Camp Lee · Virginia", ref: source[2]},
                {symbol: "@2-318-inf", year: "1918", title: "2nd Battalion", sub: "318th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-318-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "VA.48.inf.reg.318", year: "5 Sept 1917", title: "318th Infantry", sub: "Camp Lee · Virginia", ref: source[2]},
                {symbol: "@2-318-inf", year: "1918", title: "2nd Battalion", sub: "318th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-318-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "VA.48.inf.reg.318", year: "5 Sept 1917", title: "318th Infantry", sub: "Camp Lee · Virginia", ref: source[2]},
                {symbol: "@2-318-inf", year: "1918", title: "2nd Battalion", sub: "318th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-318-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "VA.48.inf.reg.318", year: "5 Sept 1917", title: "318th Infantry", sub: "Camp Lee · Virginia", ref: source[2]},
                {symbol: "@3-318-inf", year: "1918", title: "3rd Battalion", sub: "318th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-318-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "VA.48.inf.reg.318", year: "5 Sept 1917", title: "318th Infantry", sub: "Camp Lee · Virginia", ref: source[2]},
                {symbol: "@3-318-inf", year: "1918", title: "3rd Battalion", sub: "318th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-318-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "VA.48.inf.reg.318", year: "5 Sept 1917", title: "318th Infantry", sub: "Camp Lee · Virginia", ref: source[2]},
                {symbol: "@3-318-inf", year: "1918", title: "3rd Battalion", sub: "318th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-318-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "VA.48.inf.reg.318", year: "5 Sept 1917", title: "318th Infantry", sub: "Camp Lee · Virginia", ref: source[2]},
                {symbol: "@3-318-inf", year: "1918", title: "3rd Battalion", sub: "318th Infantry", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["317-inf", "313-mg"],
        links: [
          [source[2], "80th AEF · 318th Infantry history"],
          [source[5], "Army War College · British training and Saint-Mihiel"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"],
          [source[14], "318th Infantry · 19 Oct 1921"]
        ]
      },
      "313-mg": {
        name: "313th Machine Gun Battalion",
        origin: "Erie area · Pennsylvania",
        stages: [
          {symbol: "PA.48.mg.bn.313", year: "1917", title: "313th Machine Gun Battalion", sub: "Erie area · Pennsylvania", ref: source[1]},
          {symbol: "@313-mg", year: "1918", title: "313th Machine Gun Battalion", sub: "159th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Erie recruits", "The division association places most of the battalion’s original men in the Erie area of Pennsylvania. They served beside the two Virginia infantry regiments in the 159th Brigade."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "313-mg-a",
            label: "Company A",
            station: "313th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["317-inf-mg"],
            stages: [
                {symbol: "@313-mg", year: "1918", title: "313th Machine Gun Battalion", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "313-mg-b",
            label: "Company B",
            station: "313th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["317-inf-mg"],
            stages: [
                {symbol: "@313-mg", year: "1918", title: "313th Machine Gun Battalion", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "313-mg-c",
            label: "Company C",
            station: "313th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["317-inf-mg"],
            stages: [
                {symbol: "@313-mg", year: "1918", title: "313th Machine Gun Battalion", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "313-mg-d",
            label: "Company D",
            station: "313th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["317-inf-mg"],
            stages: [
                {symbol: "@313-mg", year: "1918", title: "313th Machine Gun Battalion", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["317-inf", "318-inf"],
        links: [
          [source[1], "80th Division Veterans Association · Recruiting areas"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "160th Infantry Brigade",
        origin: "80th Division",
        stages: [
          {symbol: "US.48.inf.div.80", year: "5 Aug 1917", title: "80th Division", sub: "Camp Lee · Virginia", ref: source[10]},
          {symbol: "@brigade-2", year: "1918", title: "160th Infantry Brigade", sub: "80th Division", ref: source[0]},
          {symbol: "MD.48.inf.bde.160", year: "12 Dec 1921", title: "160th Infantry Brigade", sub: "Baltimore · Organized Reserve", ref: source[15]}
        ],
        body: [
          ["Opening the advance", "The brigade trained with British VI Corps in July. It led the 80th across the ground south of Béthincourt on 26 September and again attacked first on 1 November, between Saint-Georges and Saint-Juvin."],
          ["1918 organization", "319th Infantry, 320th Infantry and the 315th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[4], "Army War College · British training and Saint-Mihiel"],
          [source[5], "Army War College · British training and Saint-Mihiel"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[15], "160th Infantry Brigade · 12 Dec 1921"]
        ]
      },
      "319-inf": {
        name: "319th Infantry",
        origin: "Western Pennsylvania · Eastern Ohio",
        stages: [
          {symbol: "PA+OH.48.inf.reg.319", year: "1917", title: "319th Infantry", sub: "Western Pennsylvania · Eastern Ohio", ref: source[1]},
          {symbol: "@319-inf", year: "1918", title: "319th Infantry", sub: "160th Infantry Brigade", ref: source[0]},
          {symbol: "MD.48.inf.reg.319", year: "24 Oct 1921", title: "319th Infantry", sub: "Baltimore · Organized Reserve", ref: source[14]}
        ],
        body: [
          ["Allegheny County to the Meuse", "The regiment drew men from Allegheny County, the country north toward Erie and eastern Ohio. Its 3rd Battalion relieved part of the 33rd Division on 21–22 September. In the reserve all but one company initially assembled at Baltimore."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "319-inf-hq",
            label: "HQ Company",
            station: "319th Infantry",
            group: "Regimental companies",
            info: description["317-inf-hq"],
            stages: [
                {symbol: "PA+OH.48.inf.reg.319", year: "1917", title: "319th Infantry", sub: "Western Pennsylvania · Eastern Ohio", ref: source[1]}
              ],
            ref: source[13]
          },
          {
            id: "319-inf-mg",
            label: "Machine Gun Company",
            station: "Imécourt",
            group: "Regimental companies",
            info: description["317-inf-mg"],
            history: "On 1 November the regimental machine gunners reinforced the line along the road to Sivry and the northern edge of Imécourt.",
            stages: [
                {symbol: "PA+OH.48.inf.reg.319", year: "1917", title: "319th Infantry", sub: "Western Pennsylvania · Eastern Ohio", ref: source[1]}
              ],
            ref: source[16]
          },
          {
            id: "319-inf-supply",
            label: "Supply Company",
            station: "319th Infantry",
            group: "Regimental companies",
            info: description["317-inf-supply"],
            stages: [
                {symbol: "PA+OH.48.inf.reg.319", year: "1917", title: "319th Infantry", sub: "Western Pennsylvania · Eastern Ohio", ref: source[1]}
              ],
            ref: source[13]
          },
          {
            id: "1-319-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "PA+OH.48.inf.reg.319", year: "1917", title: "319th Infantry", sub: "Western Pennsylvania · Eastern Ohio", ref: source[1]},
                {symbol: "@1-319-inf", year: "1918", title: "1st Battalion", sub: "319th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-319-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "PA+OH.48.inf.reg.319", year: "1917", title: "319th Infantry", sub: "Western Pennsylvania · Eastern Ohio", ref: source[1]},
                {symbol: "@1-319-inf", year: "1918", title: "1st Battalion", sub: "319th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-319-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "PA+OH.48.inf.reg.319", year: "1917", title: "319th Infantry", sub: "Western Pennsylvania · Eastern Ohio", ref: source[1]},
                {symbol: "@1-319-inf", year: "1918", title: "1st Battalion", sub: "319th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-319-d",
            label: "Company D",
            station: "Fontaine des Parades",
            group: "1st Battalion",
            info: description["1-317-a"],
            history: "On 1 November Company D worked with marines and machine gunners to maintain contact between the 2nd and 80th Divisions.",
            stages: [
                {symbol: "PA+OH.48.inf.reg.319", year: "1917", title: "319th Infantry", sub: "Western Pennsylvania · Eastern Ohio", ref: source[1]},
                {symbol: "@1-319-inf", year: "1918", title: "1st Battalion", sub: "319th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-319-e",
            label: "Company E",
            station: "Imécourt",
            group: "2nd Battalion",
            info: description["1-317-a"],
            history: "On 1 November Companies E and G defended Imécourt with the 3rd Battalion against attacks across the road to Sivry.",
            stages: [
                {symbol: "PA+OH.48.inf.reg.319", year: "1917", title: "319th Infantry", sub: "Western Pennsylvania · Eastern Ohio", ref: source[1]},
                {symbol: "@2-319-inf", year: "1918", title: "2nd Battalion", sub: "319th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-319-f",
            label: "Company F",
            station: "Malmy road",
            group: "2nd Battalion",
            info: description["1-317-a"],
            history: "Company F extended the line southwest of Company H on 1 November. Its left rested on the road to Buzancy.",
            stages: [
                {symbol: "PA+OH.48.inf.reg.319", year: "1917", title: "319th Infantry", sub: "Western Pennsylvania · Eastern Ohio", ref: source[1]},
                {symbol: "@2-319-inf", year: "1918", title: "2nd Battalion", sub: "319th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-319-g",
            label: "Company G",
            station: "Imécourt",
            group: "2nd Battalion",
            info: description["1-317-a"],
            history: "On 1 November Companies E and G defended Imécourt with the 3rd Battalion against attacks across the road to Sivry.",
            stages: [
                {symbol: "PA+OH.48.inf.reg.319", year: "1917", title: "319th Infantry", sub: "Western Pennsylvania · Eastern Ohio", ref: source[1]},
                {symbol: "@2-319-inf", year: "1918", title: "2nd Battalion", sub: "319th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-319-h",
            label: "Company H",
            station: "Fontaine des Parades",
            group: "2nd Battalion",
            info: description["1-317-a"],
            history: "Company H secured the west edge of the wood and found the liaison detachment on the evening of 1 November.",
            stages: [
                {symbol: "PA+OH.48.inf.reg.319", year: "1917", title: "319th Infantry", sub: "Western Pennsylvania · Eastern Ohio", ref: source[1]},
                {symbol: "@2-319-inf", year: "1918", title: "2nd Battalion", sub: "319th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-319-i",
            label: "Company I",
            station: "Bois Juré",
            group: "3rd Battalion",
            info: description["1-317-a"],
            history: "On 26 September Company I joined the 1st Battalion and occupied the northern part of the wood.",
            stages: [
                {symbol: "PA+OH.48.inf.reg.319", year: "1917", title: "319th Infantry", sub: "Western Pennsylvania · Eastern Ohio", ref: source[1]},
                {symbol: "@3-319-inf", year: "1918", title: "3rd Battalion", sub: "319th Infantry", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "3-319-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "PA+OH.48.inf.reg.319", year: "1917", title: "319th Infantry", sub: "Western Pennsylvania · Eastern Ohio", ref: source[1]},
                {symbol: "@3-319-inf", year: "1918", title: "3rd Battalion", sub: "319th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-319-l",
            label: "Company L",
            station: "Bois Juré",
            group: "3rd Battalion",
            info: description["1-317-a"],
            history: "The 1st Battalion received Companies I and L as reinforcements in the wood on 26 September.",
            stages: [
                {symbol: "PA+OH.48.inf.reg.319", year: "1917", title: "319th Infantry", sub: "Western Pennsylvania · Eastern Ohio", ref: source[1]},
                {symbol: "@3-319-inf", year: "1918", title: "3rd Battalion", sub: "319th Infantry", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "3-319-m",
            label: "Company M",
            station: "Bois Sachet",
            group: "3rd Battalion",
            info: description["1-317-a"],
            history: "On 26 September Company M extended from Bois Juré across open ground to Bois Sachet in support of the 1st Battalion.",
            stages: [
                {symbol: "PA+OH.48.inf.reg.319", year: "1917", title: "319th Infantry", sub: "Western Pennsylvania · Eastern Ohio", ref: source[1]},
                {symbol: "@3-319-inf", year: "1918", title: "3rd Battalion", sub: "319th Infantry", ref: source[0]}
              ],
            ref: source[3]
          }
        ],
        related: ["320-inf", "315-mg"],
        links: [
          [source[1], "80th Division Veterans Association · Recruiting areas"],
          [source[4], "Army War College · British training and Saint-Mihiel"],
          [source[14], "Steven E. Clay · Interwar division headquarters"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "320-inf": {
        name: "320th Infantry",
        origin: "Pittsburgh · Pennsylvania",
        stages: [
          {symbol: "PA.48.inf.reg.320", year: "1917", title: "320th Infantry", sub: "Pittsburgh · Pennsylvania", ref: source[1]},
          {symbol: "@320-inf", year: "1918", title: "320th Infantry", sub: "160th Infantry Brigade", ref: source[0]},
          {symbol: "DC.48.inf.reg.320", year: "24 Oct 1921", title: "320th Infantry", sub: "Washington · Organized Reserve", ref: source[17]}
        ],
        body: [
          ["Pittsburgh recruits", "Much of the regiment came from Pittsburgh. On 17 August it took over a British Guards sector at Ransart. All but one company of the reserve regiment initially organized in Washington."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "320-inf-hq",
            label: "HQ Company",
            station: "320th Infantry",
            group: "Regimental companies",
            info: description["317-inf-hq"],
            stages: [
                {symbol: "PA.48.inf.reg.320", year: "1917", title: "320th Infantry", sub: "Pittsburgh · Pennsylvania", ref: source[1]}
              ],
            ref: source[13]
          },
          {
            id: "320-inf-mg",
            label: "Machine Gun Company",
            station: "320th Infantry",
            group: "Regimental companies",
            info: description["317-inf-mg"],
            stages: [
                {symbol: "PA.48.inf.reg.320", year: "1917", title: "320th Infantry", sub: "Pittsburgh · Pennsylvania", ref: source[1]}
              ],
            ref: source[13]
          },
          {
            id: "320-inf-supply",
            label: "Supply Company",
            station: "320th Infantry",
            group: "Regimental companies",
            info: description["317-inf-supply"],
            stages: [
                {symbol: "PA.48.inf.reg.320", year: "1917", title: "320th Infantry", sub: "Pittsburgh · Pennsylvania", ref: source[1]}
              ],
            ref: source[13]
          },
          {
            id: "1-320-a",
            label: "Company A",
            station: "Ridge 214",
            group: "1st Battalion",
            info: description["1-317-a"],
            history: "Company A joined Company B of the 305th Infantry and two machine gun platoons to maintain contact with the 77th Division on 1 November.",
            stages: [
                {symbol: "PA.48.inf.reg.320", year: "1917", title: "320th Infantry", sub: "Pittsburgh · Pennsylvania", ref: source[1]},
                {symbol: "@1-320-inf", year: "1918", title: "1st Battalion", sub: "320th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-320-b",
            label: "Company B",
            station: "Béthincourt sector",
            group: "1st Battalion",
            info: description["1-317-a"],
            history: "A detachment from Company B joined the afternoon reinforcement of the front line on 26 September.",
            stages: [
                {symbol: "PA.48.inf.reg.320", year: "1917", title: "320th Infantry", sub: "Pittsburgh · Pennsylvania", ref: source[1]},
                {symbol: "@1-320-inf", year: "1918", title: "1st Battalion", sub: "320th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "1-320-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "PA.48.inf.reg.320", year: "1917", title: "320th Infantry", sub: "Pittsburgh · Pennsylvania", ref: source[1]},
                {symbol: "@1-320-inf", year: "1918", title: "1st Battalion", sub: "320th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-320-d",
            label: "Company D",
            station: "Béthincourt sector",
            group: "1st Battalion",
            info: description["1-317-a"],
            history: "Company D sent two platoons forward at 2 p.m. on 26 September to reinforce the attack.",
            stages: [
                {symbol: "PA.48.inf.reg.320", year: "1917", title: "320th Infantry", sub: "Pittsburgh · Pennsylvania", ref: source[1]},
                {symbol: "@1-320-inf", year: "1918", title: "1st Battalion", sub: "320th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "2-320-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "PA.48.inf.reg.320", year: "1917", title: "320th Infantry", sub: "Pittsburgh · Pennsylvania", ref: source[1]},
                {symbol: "@2-320-inf", year: "1918", title: "2nd Battalion", sub: "320th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-320-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "PA.48.inf.reg.320", year: "1917", title: "320th Infantry", sub: "Pittsburgh · Pennsylvania", ref: source[1]},
                {symbol: "@2-320-inf", year: "1918", title: "2nd Battalion", sub: "320th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-320-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "PA.48.inf.reg.320", year: "1917", title: "320th Infantry", sub: "Pittsburgh · Pennsylvania", ref: source[1]},
                {symbol: "@2-320-inf", year: "1918", title: "2nd Battalion", sub: "320th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-320-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-317-a"],
            stages: [
                {symbol: "PA.48.inf.reg.320", year: "1917", title: "320th Infantry", sub: "Pittsburgh · Pennsylvania", ref: source[1]},
                {symbol: "@2-320-inf", year: "1918", title: "2nd Battalion", sub: "320th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-320-i",
            label: "Company I",
            station: "Ridge 214",
            group: "3rd Battalion",
            info: description["1-317-a"],
            history: "At dusk on 1 November Companies L, I and K moved north into the wood, in that order from right to left.",
            stages: [
                {symbol: "PA.48.inf.reg.320", year: "1917", title: "320th Infantry", sub: "Pittsburgh · Pennsylvania", ref: source[1]},
                {symbol: "@3-320-inf", year: "1918", title: "3rd Battalion", sub: "320th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "3-320-k",
            label: "Company K",
            station: "Ridge 214",
            group: "3rd Battalion",
            info: description["1-317-a"],
            history: "At dusk on 1 November Companies L, I and K moved north into the wood, in that order from right to left.",
            stages: [
                {symbol: "PA.48.inf.reg.320", year: "1917", title: "320th Infantry", sub: "Pittsburgh · Pennsylvania", ref: source[1]},
                {symbol: "@3-320-inf", year: "1918", title: "3rd Battalion", sub: "320th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "3-320-l",
            label: "Company L",
            station: "Ridge 214",
            group: "3rd Battalion",
            info: description["1-317-a"],
            history: "At dusk on 1 November Companies L, I and K moved north into the wood, in that order from right to left.",
            stages: [
                {symbol: "PA.48.inf.reg.320", year: "1917", title: "320th Infantry", sub: "Pittsburgh · Pennsylvania", ref: source[1]},
                {symbol: "@3-320-inf", year: "1918", title: "3rd Battalion", sub: "320th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "3-320-m",
            label: "Company M",
            station: "Ravin aux Pierres",
            group: "3rd Battalion",
            info: description["1-317-a"],
            history: "Company M led on the right of the 3rd Battalion on 1 November. Fire from the ridge stopped the company shortly after it set out.",
            stages: [
                {symbol: "PA.48.inf.reg.320", year: "1917", title: "320th Infantry", sub: "Pittsburgh · Pennsylvania", ref: source[1]},
                {symbol: "@3-320-inf", year: "1918", title: "3rd Battalion", sub: "320th Infantry", ref: source[0]}
              ],
            ref: source[20]
          }
        ],
        related: ["319-inf", "315-mg"],
        links: [
          [source[1], "80th Division Veterans Association · Recruiting areas"],
          [source[4], "Army War College · British training and Saint-Mihiel"],
          [source[17], "Steven E. Clay · Interwar division headquarters"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "315-mg": {
        name: "315th Machine Gun Battalion",
        origin: "Pittsburgh and Erie",
        stages: [
          {symbol: "PA.48.mg.bn.315", year: "1917", title: "315th Machine Gun Battalion", sub: "Pittsburgh and Erie", ref: source[1]},
          {symbol: "@315-mg", year: "1918", title: "315th Machine Gun Battalion", sub: "160th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["With the 320th Infantry", "Men from Pittsburgh and Erie joined the battalion. It accompanied the 320th Infantry to the French 2nd Dismounted Cavalry Division during the Saint-Mihiel offensive."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "315-mg-a",
            label: "Company A",
            station: "Imécourt ridge",
            group: "Machine gun companies",
            info: description["317-inf-mg"],
            history: "At 6.30 p.m. on 1 November the battalion posted Companies A, B and C between Imécourt and Saint-Georges to cover the gap between the regiments.",
            stages: [
                {symbol: "@315-mg", year: "1918", title: "315th Machine Gun Battalion", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "315-mg-b",
            label: "Company B",
            station: "Imécourt ridge",
            group: "Machine gun companies",
            info: description["317-inf-mg"],
            history: "At 6.30 p.m. on 1 November the battalion posted Companies A, B and C between Imécourt and Saint-Georges to cover the gap between the regiments.",
            stages: [
                {symbol: "@315-mg", year: "1918", title: "315th Machine Gun Battalion", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "315-mg-c",
            label: "Company C",
            station: "Imécourt ridge",
            group: "Machine gun companies",
            info: description["317-inf-mg"],
            history: "At 6.30 p.m. on 1 November the battalion posted Companies A, B and C between Imécourt and Saint-Georges to cover the gap between the regiments.",
            stages: [
                {symbol: "@315-mg", year: "1918", title: "315th Machine Gun Battalion", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "315-mg-d",
            label: "Company D",
            station: "315th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["317-inf-mg"],
            stages: [
                {symbol: "@315-mg", year: "1918", title: "315th Machine Gun Battalion", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["319-inf", "320-inf"],
        links: [
          [source[1], "80th Division Veterans Association · Recruiting areas"],
          [source[0], "Army War College · British training and Saint-Mihiel"],
          [source[10], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "155th Field Artillery Brigade",
        origin: "80th Division",
        stages: [
          {symbol: "US.48.inf.div.80", year: "5 Aug 1917", title: "80th Division", sub: "Camp Lee · Virginia", ref: source[10]},
          {symbol: "@artillery", year: "1918", title: "155th Field Artillery Brigade", sub: "80th Division", ref: source[0]},
          {symbol: "DC.48.art.bde.155", year: "1922", title: "155th Field Artillery Brigade", sub: "Washington · Reserve headquarters", ref: source[21]}
        ],
        body: [
          ["West Virginia gunners", "The field artillery regiments drew most of their original men from West Virginia. The brigade trained apart from the infantry at Redon and Meucon and returned to division control on 13 September."],
          ["1918 organization", "313th Field Artillery, 314th Field Artillery, 315th Field Artillery and the 305th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "80th Division Veterans Association · Recruiting areas"],
          [source[10], "Army War College · British training and Saint-Mihiel"],
          [source[4], "Army War College · British training and Saint-Mihiel"],
          [source[0], "Army War College · Assigned units"],
          [source[21], "155th Field Artillery Brigade · 1922"]
        ]
      },
      "313-fa": {
        name: "313th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "WV.48.art.reg.313", year: "1917–18", title: "313th Field Artillery", sub: "West Virginia recruits", ref: source[1]},
          {symbol: "@313-fa", year: "1918", title: "313th Field Artillery", sub: "75 mm guns · 155th Field Artillery Brigade", ref: source[0]},
          {symbol: "MD.48.art.reg.313", year: "1922", title: "313th Field Artillery", sub: "Baltimore · Reserve headquarters", ref: source[21]}
        ],
        body: [
          ["Training in Brittany", "The 313th belonged to the brigade that trained at Redon from June to August while the division’s infantry trained with British troops."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "313-fa-hq",
            label: "HQ Company",
            station: "313th Field Artillery",
            group: "Regimental companies",
            info: description["313-fa-hq"],
            stages: [
                {symbol: "WV.48.art.reg.313", year: "1917–18", title: "313th Field Artillery", sub: "West Virginia recruits", ref: source[1]}
              ],
            ref: source[22]
          },
          {
            id: "313-fa-supply",
            label: "Supply Company",
            station: "313th Field Artillery",
            group: "Regimental companies",
            info: description["313-fa-supply"],
            stages: [
                {symbol: "WV.48.art.reg.313", year: "1917–18", title: "313th Field Artillery", sub: "West Virginia recruits", ref: source[1]}
              ],
            ref: source[22]
          },
          {
            id: "1-313-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-313-fa-a"],
            stages: [
                {symbol: "WV.48.art.reg.313", year: "1917–18", title: "313th Field Artillery", sub: "West Virginia recruits", ref: source[1]},
                {symbol: "@1-313-fa", year: "1918", title: "1st Battalion", sub: "313th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "1-313-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-313-fa-a"],
            stages: [
                {symbol: "WV.48.art.reg.313", year: "1917–18", title: "313th Field Artillery", sub: "West Virginia recruits", ref: source[1]},
                {symbol: "@1-313-fa", year: "1918", title: "1st Battalion", sub: "313th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "1-313-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-313-fa-a"],
            stages: [
                {symbol: "WV.48.art.reg.313", year: "1917–18", title: "313th Field Artillery", sub: "West Virginia recruits", ref: source[1]},
                {symbol: "@1-313-fa", year: "1918", title: "1st Battalion", sub: "313th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "2-313-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-313-fa-a"],
            stages: [
                {symbol: "WV.48.art.reg.313", year: "1917–18", title: "313th Field Artillery", sub: "West Virginia recruits", ref: source[1]},
                {symbol: "@2-313-fa", year: "1918", title: "2nd Battalion", sub: "313th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "2-313-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-313-fa-a"],
            stages: [
                {symbol: "WV.48.art.reg.313", year: "1917–18", title: "313th Field Artillery", sub: "West Virginia recruits", ref: source[1]},
                {symbol: "@2-313-fa", year: "1918", title: "2nd Battalion", sub: "313th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "2-313-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-313-fa-a"],
            stages: [
                {symbol: "WV.48.art.reg.313", year: "1917–18", title: "313th Field Artillery", sub: "West Virginia recruits", ref: source[1]},
                {symbol: "@2-313-fa", year: "1918", title: "2nd Battalion", sub: "313th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          }
        ],
        related: ["314-fa", "315-fa", "305-mortar"],
        links: [
          [source[1], "80th Division Veterans Association · Recruiting areas"],
          [source[10], "Army War College · British training and Saint-Mihiel"],
          [source[0], "Army War College · Assigned units"],
          [source[22], "AEF organization tables · 1918"],
          [source[21], "313th Field Artillery · 1922"]
        ]
      },
      "314-fa": {
        name: "314th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "WV.48.art.reg.314", year: "1917–18", title: "314th Field Artillery", sub: "West Virginia recruits", ref: source[1]},
          {symbol: "@314-fa", year: "1918", title: "314th Field Artillery", sub: "75 mm guns · 155th Field Artillery Brigade", ref: source[0]},
          {symbol: "VA.48.art.reg.314", year: "1922", title: "314th Field Artillery", sub: "Richmond · Reserve headquarters", ref: source[21]}
        ],
        body: [
          ["Supporting other divisions", "After the 80th infantry left the line in October, the 155th Brigade continued to support the 5th Division and then the 90th Division."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "314-fa-hq",
            label: "HQ Company",
            station: "314th Field Artillery",
            group: "Regimental companies",
            info: description["313-fa-hq"],
            stages: [
                {symbol: "WV.48.art.reg.314", year: "1917–18", title: "314th Field Artillery", sub: "West Virginia recruits", ref: source[1]}
              ],
            ref: source[22]
          },
          {
            id: "314-fa-supply",
            label: "Supply Company",
            station: "314th Field Artillery",
            group: "Regimental companies",
            info: description["313-fa-supply"],
            stages: [
                {symbol: "WV.48.art.reg.314", year: "1917–18", title: "314th Field Artillery", sub: "West Virginia recruits", ref: source[1]}
              ],
            ref: source[22]
          },
          {
            id: "1-314-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-313-fa-a"],
            stages: [
                {symbol: "WV.48.art.reg.314", year: "1917–18", title: "314th Field Artillery", sub: "West Virginia recruits", ref: source[1]},
                {symbol: "@1-314-fa", year: "1918", title: "1st Battalion", sub: "314th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "1-314-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-313-fa-a"],
            stages: [
                {symbol: "WV.48.art.reg.314", year: "1917–18", title: "314th Field Artillery", sub: "West Virginia recruits", ref: source[1]},
                {symbol: "@1-314-fa", year: "1918", title: "1st Battalion", sub: "314th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "1-314-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-313-fa-a"],
            stages: [
                {symbol: "WV.48.art.reg.314", year: "1917–18", title: "314th Field Artillery", sub: "West Virginia recruits", ref: source[1]},
                {symbol: "@1-314-fa", year: "1918", title: "1st Battalion", sub: "314th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "2-314-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-313-fa-a"],
            stages: [
                {symbol: "WV.48.art.reg.314", year: "1917–18", title: "314th Field Artillery", sub: "West Virginia recruits", ref: source[1]},
                {symbol: "@2-314-fa", year: "1918", title: "2nd Battalion", sub: "314th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "2-314-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-313-fa-a"],
            stages: [
                {symbol: "WV.48.art.reg.314", year: "1917–18", title: "314th Field Artillery", sub: "West Virginia recruits", ref: source[1]},
                {symbol: "@2-314-fa", year: "1918", title: "2nd Battalion", sub: "314th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "2-314-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-313-fa-a"],
            stages: [
                {symbol: "WV.48.art.reg.314", year: "1917–18", title: "314th Field Artillery", sub: "West Virginia recruits", ref: source[1]},
                {symbol: "@2-314-fa", year: "1918", title: "2nd Battalion", sub: "314th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          }
        ],
        related: ["313-fa", "315-fa", "305-mortar"],
        links: [
          [source[1], "80th Division Veterans Association · Recruiting areas"],
          [source[5], "Army War College · British training and Saint-Mihiel"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[22], "AEF organization tables · 1918"],
          [source[21], "314th Field Artillery · 1922"]
        ]
      },
      "315-fa": {
        name: "315th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "WV.48.art.reg.315", year: "1917–18", title: "315th Field Artillery", sub: "West Virginia recruits", ref: source[1]},
          {symbol: "@315-fa", year: "1918", title: "315th Field Artillery", sub: "155 mm howitzers · 155th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Detached heavy battalion", "The 2nd Battalion supported the 4th Division through 7 October, several days after most of the brigade returned to the 80th."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "315-fa-hq",
            label: "HQ Company",
            station: "315th Field Artillery",
            group: "Regimental companies",
            info: description["313-fa-hq"],
            stages: [
                {symbol: "WV.48.art.reg.315", year: "1917–18", title: "315th Field Artillery", sub: "West Virginia recruits", ref: source[1]}
              ],
            ref: source[22]
          },
          {
            id: "315-fa-supply",
            label: "Supply Company",
            station: "315th Field Artillery",
            group: "Regimental companies",
            info: description["313-fa-supply"],
            stages: [
                {symbol: "WV.48.art.reg.315", year: "1917–18", title: "315th Field Artillery", sub: "West Virginia recruits", ref: source[1]}
              ],
            ref: source[22]
          },
          {
            id: "1-315-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-315-fa-a"],
            stages: [
                {symbol: "WV.48.art.reg.315", year: "1917–18", title: "315th Field Artillery", sub: "West Virginia recruits", ref: source[1]},
                {symbol: "@1-315-fa", year: "1918", title: "1st Battalion", sub: "315th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "1-315-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-315-fa-a"],
            stages: [
                {symbol: "WV.48.art.reg.315", year: "1917–18", title: "315th Field Artillery", sub: "West Virginia recruits", ref: source[1]},
                {symbol: "@1-315-fa", year: "1918", title: "1st Battalion", sub: "315th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "2-315-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-315-fa-a"],
            stages: [
                {symbol: "WV.48.art.reg.315", year: "1917–18", title: "315th Field Artillery", sub: "West Virginia recruits", ref: source[1]},
                {symbol: "@2-315-fa", year: "1918", title: "2nd Battalion", sub: "315th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "2-315-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-315-fa-a"],
            stages: [
                {symbol: "WV.48.art.reg.315", year: "1917–18", title: "315th Field Artillery", sub: "West Virginia recruits", ref: source[1]},
                {symbol: "@2-315-fa", year: "1918", title: "2nd Battalion", sub: "315th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "3-315-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-315-fa-a"],
            stages: [
                {symbol: "WV.48.art.reg.315", year: "1917–18", title: "315th Field Artillery", sub: "West Virginia recruits", ref: source[1]},
                {symbol: "@3-315-fa", year: "1918", title: "3rd Battalion", sub: "315th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          },
          {
            id: "3-315-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-315-fa-a"],
            stages: [
                {symbol: "WV.48.art.reg.315", year: "1917–18", title: "315th Field Artillery", sub: "West Virginia recruits", ref: source[1]},
                {symbol: "@3-315-fa", year: "1918", title: "3rd Battalion", sub: "315th Field Artillery", ref: source[0]}
              ],
            ref: source[22]
          }
        ],
        related: ["313-fa", "314-fa", "305-mortar"],
        links: [
          [source[1], "80th Division Veterans Association · Recruiting areas"],
          [source[5], "Army War College · British training and Saint-Mihiel"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[22], "AEF organization tables · 1918"]
        ]
      },
      "305-mortar": {
        name: "305th Trench Mortar Battery",
        origin: "155th Field Artillery Brigade",
        stages: [
          {symbol: "US.48.art.bde.155", year: "1917–18", title: "155th Field Artillery Brigade", sub: "Camp Lee · Virginia", ref: source[0]},
          {symbol: "@305-mortar", year: "1918", title: "305th Trench Mortar Battery", sub: "155th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Early return", "The trench mortar battery served under the 155th Field Artillery Brigade. It left Brest on 12 February 1919, three months before the division headquarters sailed."]
        ],
        caption: "",
        rows: [
          {
            id: "305-mortar-battery",
            label: "Mortar Battery",
            station: "155th Field Artillery Brigade",
            group: "Wartime organization",
            info: description["305-mortar-battery"],
            stages: [
                {symbol: "US.48.art.bde.155", year: "1917–18", title: "155th Field Artillery Brigade", sub: "Camp Lee · Virginia", ref: source[0]}
              ],
            ref: source[22]
          }
        ],
        related: ["313-fa", "314-fa", "315-fa"],
        links: [
          [source[6], "Army War College · British training and Saint-Mihiel"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[22], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "80th Division",
        stages: [
          {symbol: "US.48.inf.div.80", year: "5 Aug 1917", title: "80th Division", sub: "Camp Lee · Virginia", ref: source[10]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "80th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Direct assignments", "The 80th retained the 314th Machine Gun Battalion for division assignments. Its engineers and signal battalion also reported directly to division headquarters."]
        ],
        rows: [],
        links: [
          [source[0], "Army War College · British training and Saint-Mihiel"],
          [source[10], "Army War College · Formation and movements"]
        ]
      },
      "314-mg": {
        name: "314th Machine Gun Battalion",
        origin: "Tidewater · Virginia",
        stages: [
          {symbol: "VA.48.mg.bn.314", year: "1917", title: "314th Machine Gun Battalion", sub: "Tidewater · Virginia", ref: source[1]},
          {symbol: "@314-mg", year: "1918", title: "314th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Virginia Tidewater", "The division association traces this battalion’s recruits to the Tidewater region. The 314th served at division level between the two brigade machine gun battalions in the numbering sequence."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "314-mg-a",
            label: "Company A",
            station: "314th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["314-mg-a"],
            stages: [
                {symbol: "@314-mg", year: "1918", title: "314th Machine Gun Battalion", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "314-mg-b",
            label: "Company B",
            station: "314th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["314-mg-a"],
            stages: [
                {symbol: "@314-mg", year: "1918", title: "314th Machine Gun Battalion", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["305-eng", "305-sig"],
        links: [
          [source[1], "80th Division Veterans Association · Recruiting areas"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "305-eng": {
        name: "305th Engineers",
        origin: "80th Division",
        stages: [
          {symbol: "US.48.inf.div.80", year: "5 Aug 1917", title: "80th Division", sub: "Camp Lee · Virginia", ref: source[10]},
          {symbol: "@305-eng", year: "1918", title: "305th Engineers", sub: "Division troops", ref: source[0]},
          {symbol: "VA.48.eng.reg.305", year: "1922", title: "305th Engineers", sub: "Richmond · Reserve headquarters", ref: source[21]}
        ],
        body: [
          ["Pittsburgh district", "The 305th drew recruits from areas east and north of Pittsburgh. In November a detachment repairing the road from Imécourt to Sivry came under attack."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-305-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-305-eng-a"],
            stages: [
                {symbol: "@305-eng", year: "1918", title: "305th Engineers", sub: "Parent unit · 80th Division", ref: source[0]},
                {symbol: "@1-305-eng", year: "1918", title: "1st Battalion", sub: "305th Engineers", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-305-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-305-eng-a"],
            stages: [
                {symbol: "@305-eng", year: "1918", title: "305th Engineers", sub: "Parent unit · 80th Division", ref: source[0]},
                {symbol: "@1-305-eng", year: "1918", title: "1st Battalion", sub: "305th Engineers", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-305-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-305-eng-a"],
            stages: [
                {symbol: "@305-eng", year: "1918", title: "305th Engineers", sub: "Parent unit · 80th Division", ref: source[0]},
                {symbol: "@1-305-eng", year: "1918", title: "1st Battalion", sub: "305th Engineers", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-305-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-305-eng-a"],
            stages: [
                {symbol: "@305-eng", year: "1918", title: "305th Engineers", sub: "Parent unit · 80th Division", ref: source[0]},
                {symbol: "@2-305-eng", year: "1918", title: "2nd Battalion", sub: "305th Engineers", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-305-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-305-eng-a"],
            stages: [
                {symbol: "@305-eng", year: "1918", title: "305th Engineers", sub: "Parent unit · 80th Division", ref: source[0]},
                {symbol: "@2-305-eng", year: "1918", title: "2nd Battalion", sub: "305th Engineers", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-305-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-305-eng-a"],
            stages: [
                {symbol: "@305-eng", year: "1918", title: "305th Engineers", sub: "Parent unit · 80th Division", ref: source[0]},
                {symbol: "@2-305-eng", year: "1918", title: "2nd Battalion", sub: "305th Engineers", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["305-eng-train"],
        links: [
          [source[1], "80th Division Veterans Association · Recruiting areas"],
          [source[16], "American Battle Monuments Commission · 80th Division operations"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"],
          [source[21], "305th Engineers · 1922"]
        ]
      },
      "305-sig": {
        name: "305th Field Signal Battalion",
        origin: "80th Division",
        stages: [
          {symbol: "US.48.inf.div.80", year: "5 Aug 1917", title: "80th Division", sub: "Camp Lee · Virginia", ref: source[10]},
          {symbol: "@305-sig", year: "1918", title: "305th Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Divisional communications", "The 305th Field Signal Battalion belonged to the division troops. Its radio, wire and outpost companies served headquarters and the units spread across the front."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "305-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["305-sig-a"],
            stages: [
                {symbol: "@305-sig", year: "1918", title: "305th Field Signal Battalion", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "305-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["305-sig-b"],
            stages: [
                {symbol: "@305-sig", year: "1918", title: "305th Field Signal Battalion", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "305-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["305-sig-c"],
            stages: [
                {symbol: "@305-sig", year: "1918", title: "305th Field Signal Battalion", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["314-mg", "305-eng"],
        links: [
          [source[0], "Army War College · British training and Saint-Mihiel"],
          [source[10], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "80th Division",
        stages: [
          {symbol: "US.48.inf.div.80", year: "5 Aug 1917", title: "80th Division", sub: "Camp Lee · Virginia", ref: source[10]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "80th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Three-state draft", "The division association identifies western Pennsylvania, Virginia and West Virginia as the source of the ammunition, supply and sanitary trains. Their wartime assignments soon diverged."]
        ],
        rows: [],
        links: [
          [source[1], "80th Division Veterans Association · Recruiting areas"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"]
        ]
      },
      "305-mp": {
        name: "305th Train Headquarters and Military Police",
        origin: "80th Division",
        stages: [
          {symbol: "US.48.inf.div.80", year: "5 Aug 1917", title: "80th Division", sub: "Camp Lee · Virginia", ref: source[10]},
          {symbol: "@305-mp", year: "1918", title: "305th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Train headquarters", "The 305th combined train headquarters with military police. Its two companies served the entire division, including the road traffic behind the infantry brigades."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "305-mp-1",
            label: "1st MP Company",
            station: "305th Train Headquarters and Military Police",
            group: "Military police",
            info: description["305-mp-1"],
            stages: [
                {symbol: "@305-mp", year: "1918", title: "305th Train Headquarters and Military Police", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "305-mp-2",
            label: "2nd MP Company",
            station: "305th Train Headquarters and Military Police",
            group: "Military police",
            info: description["305-mp-1"],
            stages: [
                {symbol: "@305-mp", year: "1918", title: "305th Train Headquarters and Military Police", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        links: [
          [source[0], "Army War College · British training and Saint-Mihiel"],
          [source[10], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "305-ammo": {
        name: "305th Ammunition Train",
        origin: "80th Division",
        stages: [
          {symbol: "US.48.inf.div.80", year: "5 Aug 1917", title: "80th Division", sub: "Camp Lee · Virginia", ref: source[10]},
          {symbol: "@305-ammo", year: "1918", title: "305th Ammunition Train", sub: "Division trains", ref: source[0]},
          {symbol: "DC.48.sup.unit.305", year: "1922", title: "305th Ammunition Train", sub: "Washington · Reserve headquarters", ref: source[21]}
        ],
        body: [
          ["Ammunition for the artillery", "The train accompanied the artillery to Redon and Meucon. It later remained with the 90th Division until 11 December, after the artillery had left that command."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "305-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["305-ammo-a"],
            stages: [
                {symbol: "@305-ammo", year: "1918", title: "305th Ammunition Train", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "305-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["305-ammo-a"],
            stages: [
                {symbol: "@305-ammo", year: "1918", title: "305th Ammunition Train", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "305-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["305-ammo-a"],
            stages: [
                {symbol: "@305-ammo", year: "1918", title: "305th Ammunition Train", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "305-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["305-ammo-a"],
            stages: [
                {symbol: "@305-ammo", year: "1918", title: "305th Ammunition Train", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "305-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["305-ammo-e"],
            stages: [
                {symbol: "@305-ammo", year: "1918", title: "305th Ammunition Train", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "305-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["305-ammo-e"],
            stages: [
                {symbol: "@305-ammo", year: "1918", title: "305th Ammunition Train", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "305-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["305-ammo-g"],
            stages: [
                {symbol: "@305-ammo", year: "1918", title: "305th Ammunition Train", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        links: [
          [source[0], "Army War College · British training and Saint-Mihiel"],
          [source[4], "Army War College · British training and Saint-Mihiel"],
          [source[10], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"],
          [source[21], "305th Ammunition Train · 1922"]
        ]
      },
      "305-supply": {
        name: "305th Supply Train",
        origin: "80th Division",
        stages: [
          {symbol: "US.48.inf.div.80", year: "5 Aug 1917", title: "80th Division", sub: "Camp Lee · Virginia", ref: source[10]},
          {symbol: "@305-supply", year: "1918", title: "305th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Services of Supply", "The 305th worked under the Services of Supply from June through August 1918. This assignment kept the train separate from the infantry during British training."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "305-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["305-supply-a"],
            stages: [
                {symbol: "@305-supply", year: "1918", title: "305th Supply Train", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "305-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["305-supply-a"],
            stages: [
                {symbol: "@305-supply", year: "1918", title: "305th Supply Train", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "305-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["305-supply-a"],
            stages: [
                {symbol: "@305-supply", year: "1918", title: "305th Supply Train", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "305-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["305-supply-a"],
            stages: [
                {symbol: "@305-supply", year: "1918", title: "305th Supply Train", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "305-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["305-supply-a"],
            stages: [
                {symbol: "@305-supply", year: "1918", title: "305th Supply Train", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "305-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["305-supply-a"],
            stages: [
                {symbol: "@305-supply", year: "1918", title: "305th Supply Train", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        links: [
          [source[0], "Army War College · British training and Saint-Mihiel"],
          [source[10], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "305-eng-train": {
        name: "305th Engineer Train",
        origin: "80th Division",
        stages: [
          {symbol: "US.48.inf.div.80", year: "5 Aug 1917", title: "80th Division", sub: "Camp Lee · Virginia", ref: source[10]},
          {symbol: "@305-eng-train", year: "1918", title: "305th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Corps assignments", "The train followed the 305th Engineers. The pair worked with the 5th Division on 12–13 October and with III and V Corps on 6–10 November."]
        ],
        caption: "",
        rows: [
          {
            id: "305-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["305-eng-train-train"],
            stages: [
                {symbol: "US.48.inf.div.80", year: "5 Aug 1917", title: "80th Division", sub: "Camp Lee · Virginia", ref: source[10]}
              ],
            ref: source[12]
          }
        ],
        related: ["305-eng"],
        links: [
          [source[0], "Army War College · British training and Saint-Mihiel"],
          [source[10], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "305-san": {
        name: "305th Sanitary Train",
        origin: "80th Division",
        stages: [
          {symbol: "US.48.inf.div.80", year: "5 Aug 1917", title: "80th Division", sub: "Camp Lee · Virginia", ref: source[10]},
          {symbol: "@305-san", year: "1918", title: "305th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Medical units from three states", "Recruits from western Pennsylvania, Virginia and West Virginia staffed the train. The Army gave its ambulance companies and field hospitals matching numbers from 317 through 320."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 320 and Field Hospital 320 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "305-san-amb-317",
            label: "Ambulance Co. 317",
            station: "305th Sanitary Train",
            group: "Ambulance companies",
            info: description["305-san-amb-317"],
            stages: [
                {symbol: "@305-san", year: "1918", title: "305th Sanitary Train", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "305-san-amb-318",
            label: "Ambulance Co. 318",
            station: "305th Sanitary Train",
            group: "Ambulance companies",
            info: description["305-san-amb-317"],
            stages: [
                {symbol: "@305-san", year: "1918", title: "305th Sanitary Train", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "305-san-amb-319",
            label: "Ambulance Co. 319",
            station: "305th Sanitary Train",
            group: "Ambulance companies",
            info: description["305-san-amb-317"],
            stages: [
                {symbol: "@305-san", year: "1918", title: "305th Sanitary Train", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "305-san-amb-320",
            label: "Ambulance Co. 320",
            station: "305th Sanitary Train",
            group: "Ambulance companies",
            info: description["305-san-amb-320"],
            stages: [
                {symbol: "@305-san", year: "1918", title: "305th Sanitary Train", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "305-hosp-fh-317",
            label: "Field Hospital 317",
            station: "305th Sanitary Train",
            group: "Field hospitals",
            info: description["305-hosp-fh-317"],
            stages: [
                {symbol: "@305-san", year: "1918", title: "305th Sanitary Train", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "305-hosp-fh-318",
            label: "Field Hospital 318",
            station: "305th Sanitary Train",
            group: "Field hospitals",
            info: description["305-hosp-fh-317"],
            stages: [
                {symbol: "@305-san", year: "1918", title: "305th Sanitary Train", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "305-hosp-fh-319",
            label: "Field Hospital 319",
            station: "305th Sanitary Train",
            group: "Field hospitals",
            info: description["305-hosp-fh-317"],
            stages: [
                {symbol: "@305-san", year: "1918", title: "305th Sanitary Train", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "305-hosp-fh-320",
            label: "Field Hospital 320",
            station: "305th Sanitary Train",
            group: "Field hospitals",
            info: description["305-hosp-fh-320"],
            stages: [
                {symbol: "@305-san", year: "1918", title: "305th Sanitary Train", sub: "Parent unit · 80th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        links: [
          [source[1], "80th Division Veterans Association · Recruiting areas"],
          [source[0], "Army War College · British training and Saint-Mihiel"],
          [source[10], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"],
          [source[23], "Army Medical Department · Sanitary train organization, chapter IV"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[24]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[24]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[24]}
              ],
            ref: source[24]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[10], "Army War College · Formation and movements"],
          [source[24], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
