// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=188",
    /* 1 */ "https://www.worldwar1centennial.org/images/official-bulletin/pdf/17-11/1-170-Nov-27-1917-ww1-official-bulletin.pdf#page=8",
    /* 2 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=191",
    /* 3 */ "https://www.32nd-division.org/history/history-of-the-32d-red-arrow-infantry-division/world-war-i-history-of-the-32d-red-arrow-infantry-division/organization-of-the-division-during-world-war-i/",
    /* 4 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=193",
    /* 5 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Michigan-1940-PDF-Book-Part-1.pdf#page=26",
    /* 6 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Michigan-1940-PDF-Book-Part-2.pdf#page=113",
    /* 7 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=197",
    /* 8 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 9 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=257",
    /* 10 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 11 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=344",
    /* 12 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=447",
    /* 13 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 14 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=448",
    /* 15 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=345",
    /* 16 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=449",
    /* 17 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=416",
    /* 18 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 19 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Michigan-1940-PDF-Book-Part-2.pdf#page=115",
    /* 20 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=419",
    /* 21 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Michigan-1940-PDF-Book-Part-2.pdf#page=207",
    /* 22 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 23 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter13/",
    /* 24 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "125-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "125-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "125-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-125-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "119-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "119-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-119-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-121-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "107-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "119-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-107-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "107-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "107-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "107-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "107-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "107-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "107-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "107-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "107-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "107-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "107-san-amb-125": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "107-san-amb-128": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "107-hosp-fh-125": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "107-hosp-fh-128": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 32,
    name: "32nd Division",
    subtitle: "Red Arrow · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "63rd Infantry Brigade", ["125-inf", "126-inf", "120-mg"]],
        ["brigade-2", "64th Infantry Brigade", ["127-inf", "128-inf", "121-mg"]],
        ["artillery", "57th Field Artillery Brigade", ["119-fa", "120-fa", "121-fa", "107-mortar"]],
        ["troop-title", "Division troops", ["119-mg", "107-eng", "107-sig"]],
        ["trains", "Division trains", ["107-mp", "107-ammo", "107-supply", "107-eng-train", "107-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "63rd Brigade", "64th Brigade", "57th Artillery", "Division troops", "Trains"],
    notes: [
        "The 32nd combined Michigan and Wisconsin units at Camp MacArthur, Texas. Several armories supplied portions of companies to more than one wartime formation.",
        "The conversion table gives the contributing units. The Red Arrow association supplies company details. The town names identify the earlier armories. A shared letter can represent several distinct companies.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
        [source[2], "Army War College · Formation and embarkation"],
        [source[3], "Red Arrow history · Company origins, armories and commanders"],
        [source[4], "Army War College · Replacement duty and Alsace"],
        [source[5], "Michigan National Guard · Organization in 1917"],
        [source[6], "Michigan National Guard · Artillery and medical histories"],
        [source[7], "Army War College · Fismes and Oise-Aisne"],
        [source[8], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/d32-division.svg",
    markers: {
      "hq": "../US%20Divisions/1918/32ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/32ID/units/brigade-1.png",
      "125-inf": "../US%20Divisions/1918/32ID/units/125-inf.png",
      "1-125-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20125%20IN%20RGT.png",
      "2-125-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20125%20IN%20RGT.png",
      "3-125-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20125%20IN%20RGT.png",
      "126-inf": "../US%20Divisions/1918/32ID/units/126-inf.png",
      "1-126-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20126%20IN%20RGT.png",
      "2-126-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20126%20IN%20RGT.png",
      "3-126-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20126%20IN%20RGT.png",
      "120-mg": "../US%20Divisions/1918/32ID/units/120-mg.png",
      "brigade-2": "../US%20Divisions/1918/32ID/units/brigade-2.png",
      "127-inf": "../US%20Divisions/1918/32ID/units/127-inf.png",
      "1-127-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20127%20IN%20RGT.png",
      "2-127-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20127%20IN%20RGT.png",
      "3-127-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20127%20IN%20RGT.png",
      "128-inf": "../US%20Divisions/1918/32ID/units/128-inf.png",
      "1-128-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20128%20IN%20RGT.png",
      "2-128-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20128%20IN%20RGT.png",
      "3-128-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20128%20IN%20RGT.png",
      "121-mg": "../US%20Divisions/1918/32ID/units/121-mg.png",
      "artillery": "../US%20Divisions/1918/32ID/units/artillery.png",
      "119-fa": "../US%20Divisions/1918/32ID/units/119-fa.png",
      "1-119-fa": "../US%20Divisions/1918/32ID/units/1-119-fa.png",
      "2-119-fa": "../US%20Divisions/1918/32ID/units/2-119-fa.png",
      "120-fa": "../US%20Divisions/1918/32ID/units/120-fa.png",
      "1-120-fa": "../US%20Divisions/1918/32ID/units/1-120-fa.png",
      "2-120-fa": "../US%20Divisions/1918/32ID/units/2-120-fa.png",
      "121-fa": "../US%20Divisions/1918/32ID/units/121-fa.png",
      "1-121-fa": "../US%20Divisions/1918/32ID/units/1-121-fa.png",
      "2-121-fa": "../US%20Divisions/1918/32ID/units/2-121-fa.png",
      "3-121-fa": "../US%20Divisions/1918/32ID/units/3-121-fa.png",
      "107-mortar": "../US%20Divisions/1918/32ID/units/107-mortar.png",
      "trains": "../US%20Divisions/1918/32ID/units/trains.png",
      "107-mp": "../US%20Divisions/1918/32ID/units/107-mp.png",
      "107-ammo": "../US%20Divisions/1918/32ID/units/107-ammo.png",
      "107-supply": "../US%20Divisions/1918/32ID/units/107-supply.png",
      "107-eng-train": "../US%20Divisions/1918/32ID/units/107-eng-train.png",
      "107-san": "../US%20Divisions/1918/32ID/units/107-san.png",
      "troop-title": "../US%20Divisions/1918/32ID/units/troop-title.png",
      "119-mg": "../US%20Divisions/1918/32ID/units/119-mg.png",
      "107-eng": "../US%20Divisions/1918/32ID/units/107-eng.png",
      "1-107-eng": "../US%20Divisions/1918/32ID/units/1-107-eng.png",
      "2-107-eng": "../US%20Divisions/1918/32ID/units/2-107-eng.png",
      "107-sig": "../US%20Divisions/1918/32ID/units/107-sig.png",
      "hq-troop": "../US%20Divisions/1918/32ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "32nd Division",
        origin: "Michigan and Wisconsin Guard",
        stages: [
          {symbol: "MI+WI.48.inf.unit", year: "July 1917", title: "Michigan and Wisconsin Guard", sub: "Federal call · 15 July", ref: source[2]},
          {symbol: "MI+WI.48.inf.div.32", year: "Aug 1917", title: "32nd Division", sub: "Camp MacArthur · Waco, Texas", ref: source[2]},
          {symbol: "@hq", year: "1918", title: "32nd Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "WI.48.hq.div.32", year: "24 July 1924", title: "32nd Division", sub: "Sparta · Wisconsin", ref: source[9]},
          {symbol: "MI.48.hq.div.32", year: "1926", title: "32nd Division", sub: "Lansing · Michigan", ref: source[9]}
        ],
        body: [
          ["A two-state division", "Maj. Gen. James Parker took command on 26 August. From 22 September to 20 October the Guard reorganized at Waco. Camp Custer and Camp Grant later supplied recruits."],
          ["Replacement duty", "The division furnished replacements for I Corps. On 10 April 1918 the 41st Division assumed that work and the 32nd rebuilt its infantry for the front in Alsace."],
          ["After the war", "Headquarters returned aboard the George Washington and demobilized at Camp Custer on 23 May 1919. Michigan and Wisconsin shared the peacetime division."],
          ["1918 order of battle", "The 32nd Division drew artillery support from several divisions in the Meuse-Argonne. Its own 57th Field Artillery Brigade also supported other American formations."]
        ],
        rows: [],
        links: [
          [source[3], "Red Arrow history · Company origins, armories and commanders"],
          [source[4], "Army War College · Replacement duty and Alsace"],
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "32nd Division · 24 July 1924"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "Infantry and cavalry",
        stages: [
          {symbol: "WI+MI.48.mixed.unit", year: "1917", title: "Infantry and cavalry", sub: "Wisconsin and Michigan", ref: source[1]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "32nd Division headquarters", ref: source[0]}
        ],
        body: [
          ["Headquarters detail", "The War Department lists personnel from the 3rd and 6th Wisconsin Infantry and the 1st Michigan Cavalry for the division headquarters troop."]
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
                {symbol: "WI+MI.48.mixed.unit", year: "1917", title: "Infantry and cavalry", sub: "Wisconsin and Michigan", ref: source[1]}
              ],
            ref: source[10]
          }
        ],
        links: [
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "63rd Infantry Brigade",
        origin: "1st Michigan Brigade",
        stages: [
          {symbol: "MI.48.inf.bde.1", year: "1917", title: "1st Michigan Brigade", sub: "Infantry headquarters", ref: source[1]},
          {symbol: "@brigade-1", year: "1918", title: "63rd Infantry Brigade", sub: "32nd Division", ref: source[0]},
          {symbol: "MI.48.inf.bde.63", year: "1922", title: "63rd Infantry Brigade", sub: "Lansing · Michigan", ref: source[11]}
        ],
        body: [
          ["11 September 1917", "Brig. Gen. Louis Covell came from Michigan’s 1st Brigade. The 31st, 32nd and 33rd Michigan Infantry supplied most of the men for the 63rd."],
          ["1918 organization", "125th Infantry, 126th Infantry and the 120th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[3], "Red Arrow history · Company origins, armories and commanders"],
          [source[4], "Army War College · Replacement duty and Alsace"],
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "63rd Infantry Brigade · 1922"]
        ]
      },
      "125-inf": {
        name: "125th Infantry",
        origin: "33rd and 31st Michigan",
        stages: [
          {symbol: "MI.48.inf.unit", year: "1917", title: "33rd and 31st Michigan", sub: "Michigan National Guard", ref: source[1]},
          {symbol: "@125-inf", year: "1918", title: "125th Infantry", sub: "63rd Infantry Brigade", ref: source[0]},
          {symbol: "MI.48.inf.reg.125", year: "26 Jan 1922", title: "125th Infantry", sub: "Flint · Michigan", ref: source[12]}
        ],
        body: [
          ["Michigan armories", "Col. John Boucher of the 33rd Michigan commanded. The division history traces most of the 33rd and five companies of the 31st into the regiment. The November table also lists a contribution from the 5th Wisconsin. The 1st Battalion reached Saint-Nazaire on 24 February 1918."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "125-inf-hq",
            label: "HQ Company",
            station: "125th Infantry",
            group: "Regimental companies",
            info: description["125-inf-hq"],
            stages: [
                {symbol: "@125-inf", year: "1918", title: "125th Infantry", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "125-inf-mg",
            label: "Machine Gun Company",
            station: "Flint",
            group: "Regimental companies",
            info: description["125-inf-mg"],
            history: "The 33rd Michigan Infantry supplied this company from Flint.",
            stages: [
                {symbol: "MI.48.mg.co..33", year: "1917", title: "Machine Gun Company", sub: "33rd Michigan Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "125-inf-supply",
            label: "Supply Company",
            station: "Grayling",
            group: "Regimental companies",
            info: description["125-inf-supply"],
            history: "The 33rd Michigan Infantry supplied this company from Grayling.",
            stages: [
                {symbol: "MI.48.sup.co..33", year: "1917", title: "Supply Company", sub: "33rd Michigan Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "1-125-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-125-a"],
            stages: [
                {symbol: "@125-inf", year: "1918", title: "125th Infantry", sub: "Parent unit · 32nd Division", ref: source[0]},
                {symbol: "@1-125-inf", year: "1918", title: "1st Battalion", sub: "125th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-125-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-125-a"],
            stages: [
                {symbol: "@125-inf", year: "1918", title: "125th Infantry", sub: "Parent unit · 32nd Division", ref: source[0]},
                {symbol: "@1-125-inf", year: "1918", title: "1st Battalion", sub: "125th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-125-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-125-a"],
            stages: [
                {symbol: "@125-inf", year: "1918", title: "125th Infantry", sub: "Parent unit · 32nd Division", ref: source[0]},
                {symbol: "@1-125-inf", year: "1918", title: "1st Battalion", sub: "125th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-125-d",
            label: "Company D",
            station: "Michigan",
            group: "1st Battalion",
            info: description["1-125-a"],
            history: "Companies D and K of the 31st Michigan Infantry supplied men to Company D at Camp MacArthur.",
            stages: [
                {symbol: "MI.48.inf.co.DK.31", year: "1917", title: "Companies D and K", sub: "31st Michigan Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "2-125-e",
            label: "Company E",
            station: "Flint",
            group: "2nd Battalion",
            info: description["1-125-a"],
            history: "Company A of the 33rd Michigan Infantry supplied men to Company E at Camp MacArthur.",
            stages: [
                {symbol: "MI.48.inf.co.A.33", year: "1917", title: "Company A", sub: "33rd Michigan Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "2-125-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-125-a"],
            stages: [
                {symbol: "@125-inf", year: "1918", title: "125th Infantry", sub: "Parent unit · 32nd Division", ref: source[0]},
                {symbol: "@2-125-inf", year: "1918", title: "2nd Battalion", sub: "125th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-125-g",
            label: "Company G",
            station: "Houghton",
            group: "2nd Battalion",
            info: description["1-125-a"],
            history: "Company G of the 33rd Michigan Infantry supplied men to Company G at Camp MacArthur.",
            stages: [
                {symbol: "MI.48.inf.co.G.33", year: "1917", title: "Company G", sub: "33rd Michigan Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "2-125-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-125-a"],
            stages: [
                {symbol: "@125-inf", year: "1918", title: "125th Infantry", sub: "Parent unit · 32nd Division", ref: source[0]},
                {symbol: "@2-125-inf", year: "1918", title: "2nd Battalion", sub: "125th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-125-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-125-a"],
            stages: [
                {symbol: "@125-inf", year: "1918", title: "125th Infantry", sub: "Parent unit · 32nd Division", ref: source[0]},
                {symbol: "@3-125-inf", year: "1918", title: "3rd Battalion", sub: "125th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-125-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-125-a"],
            stages: [
                {symbol: "@125-inf", year: "1918", title: "125th Infantry", sub: "Parent unit · 32nd Division", ref: source[0]},
                {symbol: "@3-125-inf", year: "1918", title: "3rd Battalion", sub: "125th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-125-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-125-a"],
            stages: [
                {symbol: "@125-inf", year: "1918", title: "125th Infantry", sub: "Parent unit · 32nd Division", ref: source[0]},
                {symbol: "@3-125-inf", year: "1918", title: "3rd Battalion", sub: "125th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-125-m",
            label: "Company M",
            station: "Owosso",
            group: "3rd Battalion",
            info: description["1-125-a"],
            history: "Company H of the 33rd Michigan Infantry supplied men to Company M at Camp MacArthur.",
            stages: [
                {symbol: "MI.48.inf.co.H.33", year: "1917", title: "Company H", sub: "33rd Michigan Infantry", ref: source[3]}
              ],
            ref: source[3]
          }
        ],
        related: ["126-inf", "120-mg"],
        links: [
          [source[3], "Red Arrow history · Company origins, armories and commanders"],
          [source[4], "Army War College · Replacement duty and Alsace"],
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"],
          [source[12], "125th Infantry · 26 Jan 1922"]
        ]
      },
      "126-inf": {
        name: "126th Infantry",
        origin: "32nd and 31st Michigan",
        stages: [
          {symbol: "MI.48.inf.unit", year: "1917", title: "32nd and 31st Michigan", sub: "Michigan National Guard", ref: source[1]},
          {symbol: "@126-inf", year: "1918", title: "126th Infantry", sub: "63rd Infantry Brigade", ref: source[0]},
          {symbol: "MI.48.inf.reg.126", year: "10 June 1921", title: "126th Infantry", sub: "Grand Rapids · Michigan", ref: source[14]}
        ],
        body: [
          ["A new 2nd Battalion", "Col. Joseph Westnedge came from the 32nd Michigan. The regiment drew its 2nd Battalion from the 31st Michigan. Company M of that regiment split between the new Companies E and F."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "126-inf-hq",
            label: "HQ Company",
            station: "Grand Rapids",
            group: "Regimental companies",
            info: description["125-inf-hq"],
            history: "The 32nd Michigan Infantry supplied this company from Grand Rapids.",
            stages: [
                {symbol: "MI.48.inf.co.L.32", year: "1917", title: "Company L", sub: "32nd Michigan Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "126-inf-mg",
            label: "Machine Gun Company",
            station: "Grand Rapids",
            group: "Regimental companies",
            info: description["125-inf-mg"],
            history: "The 32nd Michigan Infantry supplied this company from Grand Rapids.",
            stages: [
                {symbol: "MI.48.mg.co..32", year: "1917", title: "Machine Gun Company", sub: "32nd Michigan Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "126-inf-supply",
            label: "Supply Company",
            station: "Grand Rapids",
            group: "Regimental companies",
            info: description["125-inf-supply"],
            history: "The 32nd Michigan Infantry supplied this company from Grand Rapids.",
            stages: [
                {symbol: "MI.48.sup.co..32", year: "1917", title: "Supply Company", sub: "32nd Michigan Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "1-126-a",
            label: "Company A",
            station: "Coldwater",
            group: "1st Battalion",
            info: description["1-125-a"],
            history: "Company A of the 32nd Michigan Infantry supplied men to Company A at Camp MacArthur.",
            stages: [
                {symbol: "MI.48.inf.co.A.32", year: "1917", title: "Company A", sub: "32nd Michigan Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "1-126-b",
            label: "Company B",
            station: "Adrian",
            group: "1st Battalion",
            info: description["1-125-a"],
            history: "Company B of the 32nd Michigan Infantry supplied men to Company B at Camp MacArthur.",
            stages: [
                {symbol: "MI.48.inf.co.B.32", year: "1917", title: "Company B", sub: "32nd Michigan Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "1-126-c",
            label: "Company C",
            station: "Kalamazoo",
            group: "1st Battalion",
            info: description["1-125-a"],
            history: "Company C and part of D of the 32nd Michigan Infantry supplied men to Company C at Camp MacArthur.",
            stages: [
                {symbol: "MI.48.inf.co.CD.32", year: "1917", title: "Company C and part of D", sub: "32nd Michigan Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "1-126-d",
            label: "Company D",
            station: "Ionia",
            group: "1st Battalion",
            info: description["1-125-a"],
            history: "Company E of the 32nd Michigan Infantry supplied men to Company D at Camp MacArthur.",
            stages: [
                {symbol: "MI.48.inf.co.E.32", year: "1917", title: "Company E", sub: "32nd Michigan Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "2-126-e",
            label: "Company E",
            station: "Ann Arbor",
            group: "2nd Battalion",
            info: description["1-125-a"],
            history: "Company I and part of M of the 31st Michigan Infantry supplied men to Company E at Camp MacArthur.",
            stages: [
                {symbol: "MI.48.inf.co.IM.31", year: "1917", title: "Company I and part of M", sub: "31st Michigan Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "2-126-f",
            label: "Company F",
            station: "Jackson",
            group: "2nd Battalion",
            info: description["1-125-a"],
            history: "Company L and part of M of the 31st Michigan Infantry supplied men to Company F at Camp MacArthur.",
            stages: [
                {symbol: "MI.48.inf.co.LM.31", year: "1917", title: "Company L and part of M", sub: "31st Michigan Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "2-126-g",
            label: "Company G",
            station: "Detroit",
            group: "2nd Battalion",
            info: description["1-125-a"],
            history: "Company G of the 31st Michigan Infantry supplied men to Company G at Camp MacArthur.",
            stages: [
                {symbol: "MI.48.inf.co.G.31", year: "1917", title: "Company G", sub: "31st Michigan Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "2-126-h",
            label: "Company H",
            station: "Detroit",
            group: "2nd Battalion",
            info: description["1-125-a"],
            history: "Company H of the 31st Michigan Infantry supplied men to Company H at Camp MacArthur.",
            stages: [
                {symbol: "MI.48.inf.co.H.31", year: "1917", title: "Company H", sub: "31st Michigan Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "3-126-i",
            label: "Company I",
            station: "Big Rapids and Muskegon",
            group: "3rd Battalion",
            info: description["1-125-a"],
            history: "Company H and part of G of the 32nd Michigan Infantry supplied men to Company I at Camp MacArthur.",
            stages: [
                {symbol: "MI.48.inf.co.HG.32", year: "1917", title: "Company H and part of G", sub: "32nd Michigan Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "3-126-k",
            label: "Company K",
            station: "Grand Rapids",
            group: "3rd Battalion",
            info: description["1-125-a"],
            history: "Company K and part of I of the 32nd Michigan Infantry supplied men to Company K at Camp MacArthur.",
            stages: [
                {symbol: "MI.48.inf.co.KI.32", year: "1917", title: "Company K and part of I", sub: "32nd Michigan Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "3-126-l",
            label: "Company L",
            station: "Grand Haven and Muskegon",
            group: "3rd Battalion",
            info: description["1-125-a"],
            history: "Company F and part of G of the 32nd Michigan Infantry supplied men to Company L at Camp MacArthur.",
            stages: [
                {symbol: "MI.48.inf.co.FG.32", year: "1917", title: "Company F and part of G", sub: "32nd Michigan Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "3-126-m",
            label: "Company M",
            station: "Grand Rapids",
            group: "3rd Battalion",
            info: description["1-125-a"],
            history: "Company M and part of I of the 32nd Michigan Infantry supplied men to Company M at Camp MacArthur.",
            stages: [
                {symbol: "MI.48.inf.co.MI.32", year: "1917", title: "Company M and part of I", sub: "32nd Michigan Infantry", ref: source[3]}
              ],
            ref: source[3]
          }
        ],
        related: ["125-inf", "120-mg"],
        links: [
          [source[3], "Red Arrow history · Company origins, armories and commanders"],
          [source[4], "Army War College · Replacement duty and Alsace"],
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"],
          [source[14], "126th Infantry · 10 June 1921"]
        ]
      },
      "120-mg": {
        name: "120th Machine Gun Battalion",
        origin: "31st and 33rd Michigan",
        stages: [
          {symbol: "MI.48.inf.unit", year: "1917", title: "31st and 33rd Michigan", sub: "Michigan infantry companies", ref: source[1]},
          {symbol: "@120-mg", year: "1918", title: "120th Machine Gun Battalion", sub: "63rd Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Michigan and Wisconsin", "Maj. David Cleary came from the 3rd Battalion, 31st Michigan. In France Company C of the divisional 119th Machine Gun Battalion became Company D of this battalion."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "120-mg-a",
            label: "Company A",
            station: "120th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["125-inf-mg"],
            stages: [
                {symbol: "@120-mg", year: "1918", title: "120th Machine Gun Battalion", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "120-mg-b",
            label: "Company B",
            station: "120th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["125-inf-mg"],
            stages: [
                {symbol: "@120-mg", year: "1918", title: "120th Machine Gun Battalion", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "120-mg-c",
            label: "Company C",
            station: "Michigan",
            group: "Machine gun companies",
            info: description["125-inf-mg"],
            history: "The 31st Michigan Infantry contributed to Company C of the 120th Machine Gun Battalion.",
            stages: [
                {symbol: "MI.48.inf.co..31", year: "1917", title: "Company F", sub: "31st Michigan Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "120-mg-d",
            label: "Company D",
            station: "Bay View and Watertown",
            group: "Machine gun companies",
            info: description["125-inf-mg"],
            history: "In France the divisional company became Company D of the brigade’s 120th Machine Gun Battalion.",
            stages: [
                {symbol: "WI.48.mg.co..5", year: "1917", title: "Machine gunners and E", sub: "5th Wisconsin Infantry", ref: source[3]},
                {symbol: "WI.48.mg.co.C.119", year: "1917", title: "Company C", sub: "119th Machine Gun Battalion", ref: source[3]}
              ],
            ref: source[3]
          }
        ],
        related: ["125-inf", "126-inf"],
        links: [
          [source[3], "Red Arrow history · Company origins, armories and commanders"],
          [source[4], "Army War College · Replacement duty and Alsace"],
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "64th Infantry Brigade",
        origin: "1st Wisconsin Brigade",
        stages: [
          {symbol: "WI.48.inf.bde.1", year: "1917", title: "1st Wisconsin Brigade", sub: "Infantry headquarters", ref: source[1]},
          {symbol: "@brigade-2", year: "1918", title: "64th Infantry Brigade", sub: "32nd Division", ref: source[0]},
          {symbol: "WI.48.inf.bde.64", year: "1921", title: "64th Infantry Brigade", sub: "Sparta · Wisconsin", ref: source[15]}
        ],
        body: [
          ["8 September 1917", "All six Wisconsin infantry regiments contributed to the 64th Brigade. In Alsace the brigade served with the French 10th Division south of the Rhône–Rhine Canal."],
          ["1918 organization", "127th Infantry, 128th Infantry and the 121st Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[3], "Red Arrow history · Company origins, armories and commanders"],
          [source[4], "Army War College · Replacement duty and Alsace"],
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[15], "64th Infantry Brigade · 1921"]
        ]
      },
      "127-inf": {
        name: "127th Infantry",
        origin: "1st through 6th Wisconsin",
        stages: [
          {symbol: "WI.48.inf.unit", year: "1917", title: "1st through 6th Wisconsin", sub: "National Guard infantry regiments", ref: source[1]},
          {symbol: "@127-inf", year: "1918", title: "127th Infantry", sub: "64th Infantry Brigade", ref: source[0]},
          {symbol: "WI.48.inf.reg.127", year: "1 Apr 1921", title: "127th Infantry", sub: "Oconto · Wisconsin", ref: source[14]}
        ],
        body: [
          ["Six Wisconsin regiments", "The 2nd Wisconsin supplied the largest contingent, including Col. Wilbur Lee. Men from Beaver Dam’s Company K went to two different battalions, serving in Companies D and M."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "127-inf-hq",
            label: "HQ Company",
            station: "127th Infantry",
            group: "Regimental companies",
            info: description["125-inf-hq"],
            stages: [
                {symbol: "@127-inf", year: "1918", title: "127th Infantry", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "127-inf-mg",
            label: "Machine Gun Company",
            station: "Ashland",
            group: "Regimental companies",
            info: description["125-inf-mg"],
            history: "The 2nd Wisconsin Infantry supplied this company from Ashland.",
            stages: [
                {symbol: "WI.48.mg.co..2", year: "1917", title: "Machine Gun Company", sub: "2nd Wisconsin Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "127-inf-supply",
            label: "Supply Company",
            station: "127th Infantry",
            group: "Regimental companies",
            info: description["125-inf-supply"],
            stages: [
                {symbol: "@127-inf", year: "1918", title: "127th Infantry", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-127-a",
            label: "Company A",
            station: "Marshfield",
            group: "1st Battalion",
            info: description["1-125-a"],
            history: "Company A of the 2nd Wisconsin Infantry supplied men to Company A at Camp MacArthur.",
            stages: [
                {symbol: "WI.48.inf.co.A.2", year: "1917", title: "Company A", sub: "2nd Wisconsin Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "1-127-b",
            label: "Company B",
            station: "Fort Atkinson and Oshkosh",
            group: "1st Battalion",
            info: description["1-125-a"],
            history: "The division association traces Company B to contributors from the 1st and 2nd Wisconsin Infantry. The two armories were at Fort Atkinson and Oshkosh.",
            stages: [
                {symbol: "WI.48.inf.co.B", year: "1917", title: "Two B companies", sub: "1st and 2nd Wisconsin", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "1-127-c",
            label: "Company C",
            station: "Sheboygan",
            group: "1st Battalion",
            info: description["1-125-a"],
            history: "Company C of the 2nd Wisconsin Infantry supplied men to Company C at Camp MacArthur.",
            stages: [
                {symbol: "WI.48.inf.co.C.2", year: "1917", title: "Company C", sub: "2nd Wisconsin Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "1-127-d",
            label: "Company D",
            station: "Milwaukee and Beaver Dam",
            group: "1st Battalion",
            info: description["1-125-a"],
            history: "The division association traces Company D to contributors from the 1st and 2nd Wisconsin Infantry. The two armories were at Milwaukee and Beaver Dam.",
            stages: [
                {symbol: "WI.48.inf.co.DK", year: "1917", title: "D and half of K", sub: "1st and 2nd Wisconsin", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "2-127-e",
            label: "Company E",
            station: "Eau Claire",
            group: "2nd Battalion",
            info: description["1-125-a"],
            history: "Company E of the 3rd Wisconsin Infantry supplied men to Company E at Camp MacArthur.",
            stages: [
                {symbol: "WI.48.inf.co.E.3", year: "1917", title: "Company E", sub: "3rd Wisconsin Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "2-127-f",
            label: "Company F",
            station: "Milwaukee and Shawano",
            group: "2nd Battalion",
            info: description["1-125-a"],
            history: "The division association traces Company F to contributors from the 1st and 4th Wisconsin Infantry. The two armories were at Milwaukee and Shawano.",
            stages: [
                {symbol: "WI.48.inf.co.F", year: "1917", title: "Two F companies", sub: "1st and 4th Wisconsin", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "2-127-g",
            label: "Company G",
            station: "Madison and Beloit",
            group: "2nd Battalion",
            info: description["1-125-a"],
            history: "Company G and part of L of the 1st Wisconsin Infantry supplied men to Company G at Camp MacArthur.",
            stages: [
                {symbol: "WI.48.inf.co.GL.1", year: "1917", title: "Company G and part of L", sub: "1st Wisconsin Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "2-127-h",
            label: "Company H",
            station: "Manitowoc and Monroe",
            group: "2nd Battalion",
            info: description["1-125-a"],
            history: "The division association traces Company H to contributors from the 2nd and 1st Wisconsin Infantry. The two armories were at Manitowoc and Monroe.",
            stages: [
                {symbol: "WI.48.inf.co.H", year: "1917", title: "Two H companies", sub: "2nd and 1st Wisconsin", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "3-127-i",
            label: "Company I",
            station: "Marinette and Superior",
            group: "3rd Battalion",
            info: description["1-125-a"],
            history: "The division association traces Company I to contributors from the 2nd and 3rd Wisconsin Infantry. The two armories were at Marinette and Superior.",
            stages: [
                {symbol: "WI.48.inf.co.I", year: "1917", title: "Two I companies", sub: "2nd and 3rd Wisconsin", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "3-127-k",
            label: "Company K",
            station: "Milwaukee",
            group: "3rd Battalion",
            info: description["1-125-a"],
            history: "Company K of the 1st Wisconsin Infantry supplied men to Company K at Camp MacArthur.",
            stages: [
                {symbol: "WI.48.inf.co.K.1", year: "1917", title: "Company K", sub: "1st Wisconsin Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "3-127-l",
            label: "Company L",
            station: "Rhinelander and Beloit",
            group: "3rd Battalion",
            info: description["1-125-a"],
            history: "The division association traces Company L to contributors from the 2nd and 1st Wisconsin Infantry. The two armories were at Rhinelander and Beloit.",
            stages: [
                {symbol: "WI.48.inf.co.L", year: "1917", title: "L and part of L", sub: "2nd and 1st Wisconsin", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "3-127-m",
            label: "Company M",
            station: "Oconto and Beaver Dam",
            group: "3rd Battalion",
            info: description["1-125-a"],
            history: "Company M and half of K of the 2nd Wisconsin Infantry supplied men to Company M at Camp MacArthur.",
            stages: [
                {symbol: "WI.48.inf.co.MK.2", year: "1917", title: "Company M and half of K", sub: "2nd Wisconsin Infantry", ref: source[3]}
              ],
            ref: source[3]
          }
        ],
        related: ["128-inf", "121-mg"],
        links: [
          [source[3], "Red Arrow history · Company origins, armories and commanders"],
          [source[4], "Army War College · Replacement duty and Alsace"],
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"],
          [source[14], "127th Infantry · 1 Apr 1921"]
        ]
      },
      "128-inf": {
        name: "128th Infantry",
        origin: "1st through 6th Wisconsin",
        stages: [
          {symbol: "WI.48.inf.unit", year: "1917", title: "1st through 6th Wisconsin", sub: "National Guard infantry regiments", ref: source[1]},
          {symbol: "@128-inf", year: "1918", title: "128th Infantry", sub: "64th Infantry Brigade", ref: source[0]},
          {symbol: "WI.48.inf.reg.128", year: "16 Apr 1921", title: "128th Infantry", sub: "West Salem · Wisconsin", ref: source[16]}
        ],
        body: [
          ["A second Wisconsin regiment", "Col. John Turner brought the largest contingent from the 3rd Wisconsin. A dozen Michigan signalmen joined the regiment. In March 1918 the 128th sent its captains and privates to the 1st Division. The 32nd subsequently balanced its regiments through transfers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "128-inf-hq",
            label: "HQ Company",
            station: "128th Infantry",
            group: "Regimental companies",
            info: description["125-inf-hq"],
            stages: [
                {symbol: "@128-inf", year: "1918", title: "128th Infantry", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "128-inf-mg",
            label: "Machine Gun Company",
            station: "128th Infantry",
            group: "Regimental companies",
            info: description["125-inf-mg"],
            stages: [
                {symbol: "@128-inf", year: "1918", title: "128th Infantry", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "128-inf-supply",
            label: "Supply Company",
            station: "128th Infantry",
            group: "Regimental companies",
            info: description["125-inf-supply"],
            stages: [
                {symbol: "@128-inf", year: "1918", title: "128th Infantry", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-128-a",
            label: "Company A",
            station: "Reedsburg and Neillsville",
            group: "1st Battalion",
            info: description["1-125-a"],
            history: "The division association traces Company A to contributors from the 1st and 3rd Wisconsin Infantry. The two armories were at Reedsburg and Neillsville.",
            stages: [
                {symbol: "WI.48.inf.co.A", year: "1917", title: "Two A companies", sub: "1st and 3rd Wisconsin", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "1-128-b",
            label: "Company B",
            station: "Ripon and La Crosse",
            group: "1st Battalion",
            info: description["1-125-a"],
            history: "The division association traces Company B to contributors from the 2nd and 3rd Wisconsin Infantry. The two armories were at Ripon and La Crosse.",
            stages: [
                {symbol: "WI.48.inf.co.DB", year: "1917", title: "Companies D and B", sub: "2nd and 3rd Wisconsin", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "1-128-c",
            label: "Company C",
            station: "Hudson",
            group: "1st Battalion",
            info: description["1-125-a"],
            history: "Company C of the 3rd Wisconsin Infantry supplied men to Company C at Camp MacArthur.",
            stages: [
                {symbol: "WI.48.inf.co.C.3", year: "1917", title: "Company C", sub: "3rd Wisconsin Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "1-128-d",
            label: "Company D",
            station: "Mauston",
            group: "1st Battalion",
            info: description["1-125-a"],
            history: "Company D of the 3rd Wisconsin Infantry supplied men to Company D at Camp MacArthur.",
            stages: [
                {symbol: "WI.48.inf.co.D.3", year: "1917", title: "Company D", sub: "3rd Wisconsin Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "2-128-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-125-a"],
            stages: [
                {symbol: "@128-inf", year: "1918", title: "128th Infantry", sub: "Parent unit · 32nd Division", ref: source[0]},
                {symbol: "@2-128-inf", year: "1918", title: "2nd Battalion", sub: "128th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-128-f",
            label: "Company F",
            station: "Portage",
            group: "2nd Battalion",
            info: description["1-125-a"],
            history: "Company F of the 3rd Wisconsin Infantry supplied men to Company F at Camp MacArthur.",
            stages: [
                {symbol: "WI.48.inf.co.F.3", year: "1917", title: "Company F", sub: "3rd Wisconsin Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "2-128-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-125-a"],
            stages: [
                {symbol: "@128-inf", year: "1918", title: "128th Infantry", sub: "Parent unit · 32nd Division", ref: source[0]},
                {symbol: "@2-128-inf", year: "1918", title: "2nd Battalion", sub: "128th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-128-h",
            label: "Company H",
            station: "Menomonie",
            group: "2nd Battalion",
            info: description["1-125-a"],
            history: "Company H of the 3rd Wisconsin Infantry supplied men to Company H at Camp MacArthur.",
            stages: [
                {symbol: "WI.48.inf.co.H.3", year: "1917", title: "Company H", sub: "3rd Wisconsin Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "3-128-i",
            label: "Company I",
            station: "Neenah",
            group: "3rd Battalion",
            info: description["1-125-a"],
            history: "Company I of the 1st Wisconsin Infantry supplied men to Company I at Camp MacArthur.",
            stages: [
                {symbol: "WI.48.inf.co.I.1", year: "1917", title: "Company I", sub: "1st Wisconsin Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "3-128-k",
            label: "Company K",
            station: "Whitewater",
            group: "3rd Battalion",
            info: description["1-125-a"],
            history: "Company C of the 1st Wisconsin Infantry supplied men to Company K at Camp MacArthur.",
            stages: [
                {symbol: "WI.48.inf.co.C.1", year: "1917", title: "Company C", sub: "1st Wisconsin Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "3-128-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-125-a"],
            stages: [
                {symbol: "@128-inf", year: "1918", title: "128th Infantry", sub: "Parent unit · 32nd Division", ref: source[0]},
                {symbol: "@3-128-inf", year: "1918", title: "3rd Battalion", sub: "128th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-128-m",
            label: "Company M",
            station: "Janesville",
            group: "3rd Battalion",
            info: description["1-125-a"],
            history: "Company M of the 1st Wisconsin Infantry supplied men to Company M at Camp MacArthur.",
            stages: [
                {symbol: "WI.48.inf.co.M.1", year: "1917", title: "Company M", sub: "1st Wisconsin Infantry", ref: source[3]}
              ],
            ref: source[3]
          }
        ],
        related: ["127-inf", "121-mg"],
        links: [
          [source[3], "Red Arrow history · Company origins, armories and commanders"],
          [source[4], "Army War College · Replacement duty and Alsace"],
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"],
          [source[16], "128th Infantry · 16 Apr 1921"]
        ]
      },
      "121-mg": {
        name: "121st Machine Gun Battalion",
        origin: "3rd and 5th Wisconsin",
        stages: [
          {symbol: "WI.48.inf.unit", year: "1917", title: "3rd and 5th Wisconsin", sub: "Wisconsin infantry companies", ref: source[1]},
          {symbol: "@121-mg", year: "1918", title: "121st Machine Gun Battalion", sub: "64th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Brigade machine gunners", "Maj. Frank Fowler of the 3rd Wisconsin commanded. The division association identifies a machine gun company at Rice Lake and an infantry company at Tomah as two of the contributors."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "121-mg-a",
            label: "Company A",
            station: "Rice Lake",
            group: "Machine gun companies",
            info: description["125-inf-mg"],
            history: "The 3rd Wisconsin Infantry contributed to Company A of the 121st Machine Gun Battalion.",
            stages: [
                {symbol: "WI.48.mg.co..3", year: "1917", title: "Machine Gun Company", sub: "3rd Wisconsin Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "121-mg-b",
            label: "Company B",
            station: "Tomah",
            group: "Machine gun companies",
            info: description["125-inf-mg"],
            history: "The 3rd Wisconsin Infantry contributed to Company B of the 121st Machine Gun Battalion.",
            stages: [
                {symbol: "WI.48.inf.co..3", year: "1917", title: "Company K", sub: "3rd Wisconsin Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "121-mg-c",
            label: "Company C",
            station: "121st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["125-inf-mg"],
            stages: [
                {symbol: "@121-mg", year: "1918", title: "121st Machine Gun Battalion", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "121-mg-d",
            label: "Company D",
            station: "121st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["125-inf-mg"],
            stages: [
                {symbol: "@121-mg", year: "1918", title: "121st Machine Gun Battalion", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["127-inf", "128-inf"],
        links: [
          [source[3], "Red Arrow history · Company origins, armories and commanders"],
          [source[4], "Army War College · Replacement duty and Alsace"],
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "57th Field Artillery Brigade",
        origin: "Camp MacArthur · Texas",
        stages: [
          {symbol: "WI+MI.48.art.bde.57", year: "25 Aug 1917", title: "57th Field Artillery Brigade", sub: "Camp MacArthur · Texas", ref: source[2]},
          {symbol: "@artillery", year: "1918", title: "57th Field Artillery Brigade", sub: "32nd Division", ref: source[0]}
        ],
        body: [
          ["Artillery, infantry and cavalry", "The brigade drew on both states. Brig. Gen. William Haan commanded. The brigade and ammunition train trained at Coëtquidan. Most rejoined the division in June. During August they supported the 28th and 77th Divisions."],
          ["1918 organization", "119th Field Artillery, 120th Field Artillery, 121st Field Artillery and the 107th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[3], "Red Arrow history · Company origins, armories and commanders"],
          [source[4], "Army War College · Replacement duty and Alsace"],
          [source[7], "Army War College · Fismes and Oise-Aisne"],
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "119-fa": {
        name: "119th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "MI.46.art.bn.1", year: "6 Nov 1911", title: "1st Battalion, Field Artillery", sub: "Michigan National Guard", ref: source[17]},
          {symbol: "@119-fa", year: "1918", title: "119th Field Artillery", sub: "75 mm guns · 57th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Michigan batteries", "Batteries A and B served at El Paso. Michigan reformed the battalion in June 1917. On 23 September it became the 119th’s 1st Battalion. Cavalry and infantry also furnished men. The regiment reached Liverpool on 6 March 1918 and later supported the 26th Division at Toul-Boucq."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "119-fa-hq",
            label: "HQ Company",
            station: "119th Field Artillery",
            group: "Regimental companies",
            info: description["119-fa-hq"],
            stages: [
                {symbol: "@119-fa", year: "1918", title: "119th Field Artillery", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "119-fa-supply",
            label: "Supply Company",
            station: "119th Field Artillery",
            group: "Regimental companies",
            info: description["119-fa-supply"],
            stages: [
                {symbol: "@119-fa", year: "1918", title: "119th Field Artillery", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-119-fa-a",
            label: "Battery A",
            station: "Lansing · Michigan",
            group: "1st Battalion",
            info: description["1-119-fa-a"],
            history: "The Lansing battery served at El Paso before joining the 119th.",
            stages: [
                {symbol: "MI.37.inf.co.K.1", year: "June 1877", title: "Company K", sub: "1st Michigan Infantry", ref: source[6]},
                {symbol: "MI.45.art.unit.4.1", year: "1905", title: "4th Section", sub: "1st Michigan Battery", ref: source[6]},
                {symbol: "MI.46.art.co.A.1", year: "1911", title: "Battery A", sub: "1st Michigan Field Artillery", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "1-119-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-119-fa-a"],
            history: "The Michigan review traces the company to 1876. Its men converted to artillery in November 1911 and served at El Paso in 1916–17.",
            stages: [
                {symbol: "MI.46.inf.co.E.2", year: "Before 1911", title: "Company E", sub: "2nd Michigan Infantry", ref: source[19]},
                {symbol: "MI.46.art.bn.1", year: "1911", title: "Michigan Field Artillery", sub: "1st Battalion", ref: source[19]}
              ],
            ref: source[19]
          },
          {
            id: "1-119-fa-c",
            label: "Battery C",
            station: "Lansing · Michigan",
            group: "1st Battalion",
            info: description["1-119-fa-a"],
            history: "Capt. Amos Henry Ashley commanded this battery from Lansing.",
            stages: [
                {symbol: "MI.48.art.co.C.1", year: "1917", title: "Battery C", sub: "1st Michigan Field Artillery", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "2-119-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-119-fa-a"],
            stages: [
                {symbol: "@119-fa", year: "1918", title: "119th Field Artillery", sub: "Parent unit · 32nd Division", ref: source[0]},
                {symbol: "@2-119-fa", year: "1918", title: "2nd Battalion", sub: "119th Field Artillery", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "2-119-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-119-fa-a"],
            stages: [
                {symbol: "@119-fa", year: "1918", title: "119th Field Artillery", sub: "Parent unit · 32nd Division", ref: source[0]},
                {symbol: "@2-119-fa", year: "1918", title: "2nd Battalion", sub: "119th Field Artillery", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "2-119-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-119-fa-a"],
            stages: [
                {symbol: "@119-fa", year: "1918", title: "119th Field Artillery", sub: "Parent unit · 32nd Division", ref: source[0]},
                {symbol: "@2-119-fa", year: "1918", title: "2nd Battalion", sub: "119th Field Artillery", ref: source[0]}
              ],
            ref: source[18]
          }
        ],
        related: ["120-fa", "121-fa", "107-mortar"],
        links: [
          [source[3], "Red Arrow history · Company origins, armories and commanders"],
          [source[4], "Army War College · Replacement duty and Alsace"],
          [source[6], "Michigan National Guard · Artillery and medical histories"],
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[18], "AEF organization tables · 1918"],
          [source[17], "1st Battalion, Field Artillery · 6 Nov 1911"]
        ]
      },
      "120-fa": {
        name: "120th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "WI.38.cav.bn", year: "26 Apr 1880", title: "Light Horse Squadron", sub: "Milwaukee · Wisconsin", ref: source[20]},
          {symbol: "WI.48.cav.reg.1", year: "1917", title: "1st Wisconsin Cavalry", sub: "Three squadrons", ref: source[20]},
          {symbol: "@120-fa", year: "1918", title: "120th Field Artillery", sub: "75 mm guns · 57th Field Artillery Brigade", ref: source[0]},
          {symbol: "WI.48.art.reg.120", year: "1921", title: "120th Field Artillery", sub: "Former 2nd and 3rd Squadrons", ref: source[20]}
        ],
        body: [
          ["28 September 1917", "The three cavalry squadrons consolidated and became an artillery regiment. Col. Carl Penner retained command. The regiment demobilized at Camp Grant in May 1919. The former 2nd and 3rd Squadrons later returned as Wisconsin’s 2nd Field Artillery."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "120-fa-hq",
            label: "HQ Company",
            station: "Milwaukee and Sheboygan",
            group: "Regimental companies",
            info: description["119-fa-hq"],
            history: "The division association links the Headquarters Troop and Troop M of the 1st Wisconsin Cavalry to this regimental organization.",
            stages: [
                {symbol: "WI.48.hq.co..1", year: "1917", title: "Headquarters Troop and Troop M", sub: "1st Wisconsin Cavalry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "120-fa-supply",
            label: "Supply Company",
            station: "Milwaukee",
            group: "Regimental companies",
            info: description["119-fa-supply"],
            history: "The division association links the Supply Troop of the 1st Wisconsin Cavalry to this regimental organization.",
            stages: [
                {symbol: "WI.48.sup.co..1", year: "1917", title: "Supply Troop", sub: "1st Wisconsin Cavalry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "1-120-fa-a",
            label: "Battery A",
            station: "Milwaukee",
            group: "1st Battalion",
            info: description["1-119-fa-a"],
            history: "The Wisconsin cavalrymen from Milwaukee converted to Battery A in September 1917.",
            stages: [
                {symbol: "WI.48.cav.co.A.1", year: "1917", title: "Troop A and machine gunners", sub: "1st Wisconsin Cavalry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "1-120-fa-b",
            label: "Battery B",
            station: "Milwaukee and Ladysmith",
            group: "1st Battalion",
            info: description["1-119-fa-a"],
            history: "The Wisconsin cavalrymen from Milwaukee and Ladysmith converted to Battery B in September 1917.",
            stages: [
                {symbol: "WI.48.cav.co.BK.1", year: "1917", title: "Troops B and K", sub: "1st Wisconsin Cavalry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "1-120-fa-c",
            label: "Battery C",
            station: "Milwaukee and Eau Claire",
            group: "1st Battalion",
            info: description["1-119-fa-a"],
            history: "The Wisconsin cavalrymen from Milwaukee and Eau Claire converted to Battery C in September 1917.",
            stages: [
                {symbol: "WI.48.cav.co.CL.1", year: "1917", title: "Troops C and L", sub: "1st Wisconsin Cavalry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "2-120-fa-d",
            label: "Battery D",
            station: "Milwaukee and Wisconsin Rapids",
            group: "2nd Battalion",
            info: description["1-119-fa-a"],
            history: "The Wisconsin cavalrymen from Milwaukee and Wisconsin Rapids converted to Battery D in September 1917.",
            stages: [
                {symbol: "WI.48.cav.co.DG.1", year: "1917", title: "Troops D and G", sub: "1st Wisconsin Cavalry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "2-120-fa-e",
            label: "Battery E",
            station: "Kenosha and Stevens Point",
            group: "2nd Battalion",
            info: description["1-119-fa-a"],
            history: "The Wisconsin cavalrymen from Kenosha and Stevens Point converted to Battery E in September 1917.",
            stages: [
                {symbol: "WI.48.cav.co.EI.1", year: "1917", title: "Troops E and I", sub: "1st Wisconsin Cavalry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "2-120-fa-f",
            label: "Battery F",
            station: "Lake Geneva and Merrill",
            group: "2nd Battalion",
            info: description["1-119-fa-a"],
            history: "The Wisconsin cavalrymen from Lake Geneva and Merrill converted to Battery F in September 1917.",
            stages: [
                {symbol: "WI.48.cav.co.FH.1", year: "1917", title: "Troops F and H", sub: "1st Wisconsin Cavalry", ref: source[3]}
              ],
            ref: source[3]
          }
        ],
        related: ["119-fa", "121-fa", "107-mortar"],
        links: [
          [source[3], "Red Arrow history · Company origins, armories and commanders"],
          [source[4], "Army War College · Replacement duty and Alsace"],
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[18], "AEF organization tables · 1918"],
          [source[20], "Light Horse Squadron · 26 Apr 1880"]
        ]
      },
      "121-fa": {
        name: "121st Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "WI.48.art.reg.1", year: "1917", title: "1st Wisconsin Field Artillery", sub: "Six batteries", ref: source[1]},
          {symbol: "@121-fa", year: "1918", title: "121st Field Artillery", sub: "155 mm howitzers · 57th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Three battery towns", "Each of Whitefish Bay, Green Bay and Racine furnished two firing batteries. The War Department also lists personnel from the 4th, 5th and 6th Wisconsin Infantry and Field Hospital No. 2."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "121-fa-hq",
            label: "HQ Company",
            station: "Milwaukee",
            group: "Regimental companies",
            info: description["119-fa-hq"],
            history: "The division association links the Headquarters Company of the 1st Wisconsin Field Artillery to this regimental organization.",
            stages: [
                {symbol: "WI.48.hq.co..1", year: "1917", title: "Headquarters Company", sub: "1st Wisconsin Field Artillery", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "121-fa-supply",
            label: "Supply Company",
            station: "Milwaukee",
            group: "Regimental companies",
            info: description["119-fa-supply"],
            history: "The division association links the Supply Company of the 1st Wisconsin Field Artillery to this regimental organization.",
            stages: [
                {symbol: "WI.48.sup.co..1", year: "1917", title: "Supply Company", sub: "1st Wisconsin Field Artillery", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "1-121-fa-a",
            label: "Battery A",
            station: "Whitefish Bay",
            group: "1st Battalion",
            info: description["1-121-fa-a"],
            history: "The battery from Whitefish Bay kept its letter in the 121st.",
            stages: [
                {symbol: "WI.48.art.co.A.1", year: "1917", title: "Battery A", sub: "1st Wisconsin Field Artillery", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "1-121-fa-b",
            label: "Battery B",
            station: "Green Bay",
            group: "1st Battalion",
            info: description["1-121-fa-a"],
            history: "The battery from Green Bay kept its letter in the 121st.",
            stages: [
                {symbol: "WI.48.art.co.B.1", year: "1917", title: "Battery B", sub: "1st Wisconsin Field Artillery", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "2-121-fa-c",
            label: "Battery C",
            station: "Racine",
            group: "2nd Battalion",
            info: description["1-121-fa-a"],
            history: "The battery from Racine kept its letter in the 121st.",
            stages: [
                {symbol: "WI.48.art.co.C.1", year: "1917", title: "Battery C", sub: "1st Wisconsin Field Artillery", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "2-121-fa-d",
            label: "Battery D",
            station: "Whitefish Bay",
            group: "2nd Battalion",
            info: description["1-121-fa-a"],
            history: "The battery from Whitefish Bay kept its letter in the 121st.",
            stages: [
                {symbol: "WI.48.art.co.D.1", year: "1917", title: "Battery D", sub: "1st Wisconsin Field Artillery", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "3-121-fa-e",
            label: "Battery E",
            station: "Green Bay",
            group: "3rd Battalion",
            info: description["1-121-fa-a"],
            history: "The battery from Green Bay kept its letter in the 121st.",
            stages: [
                {symbol: "WI.48.art.co.E.1", year: "1917", title: "Battery E", sub: "1st Wisconsin Field Artillery", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "3-121-fa-f",
            label: "Battery F",
            station: "Racine",
            group: "3rd Battalion",
            info: description["1-121-fa-a"],
            history: "The battery from Racine kept its letter in the 121st.",
            stages: [
                {symbol: "WI.48.art.co.F.1", year: "1917", title: "Battery F", sub: "1st Wisconsin Field Artillery", ref: source[3]}
              ],
            ref: source[3]
          }
        ],
        related: ["119-fa", "120-fa", "107-mortar"],
        links: [
          [source[3], "Red Arrow history · Company origins, armories and commanders"],
          [source[4], "Army War College · Replacement duty and Alsace"],
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[18], "AEF organization tables · 1918"]
        ]
      },
      "107-mortar": {
        name: "107th Trench Mortar Battery",
        origin: "Company G",
        stages: [
          {symbol: "WI.48.inf.co.G.4", year: "1917", title: "Company G", sub: "4th Wisconsin · Antigo", ref: source[3]},
          {symbol: "@107-mortar", year: "1918", title: "107th Trench Mortar Battery", sub: "57th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Infantry to mortars", "The November conversion table lists the 4th Wisconsin. The division association identifies its Company G at Antigo as the source of the trench mortar battery."]
        ],
        caption: "",
        rows: [
          {
            id: "107-mortar-battery",
            label: "Mortar Battery",
            station: "57th Field Artillery Brigade",
            group: "Wartime organization",
            info: description["107-mortar-battery"],
            history: "The Antigo infantrymen took up trench mortar duties in the 57th Brigade.",
            stages: [
                {symbol: "WI.48.inf.co.G.4", year: "1917", title: "Company G", sub: "4th Wisconsin · Antigo", ref: source[3]}
              ],
            ref: source[3]
          }
        ],
        related: ["119-fa", "120-fa", "121-fa"],
        links: [
          [source[3], "Red Arrow history · Company origins, armories and commanders"],
          [source[4], "Army War College · Replacement duty and Alsace"],
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[18], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "32nd Division",
        stages: [
          {symbol: "MI+WI.48.inf.div.32", year: "Aug 1917", title: "32nd Division", sub: "Camp MacArthur · Waco, Texas", ref: source[2]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "32nd Division · Support units", ref: source[0]}
        ],
        body: [
          ["Division troops", "Both states contributed engineers and signal personnel. The division’s machine gun battalion drew on Wisconsin infantry companies. The battalion served with the Services of Supply in March 1918."]
        ],
        rows: [],
        links: [
          [source[3], "Red Arrow history · Company origins, armories and commanders"],
          [source[4], "Army War College · Replacement duty and Alsace"],
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "119-mg": {
        name: "119th Machine Gun Battalion",
        origin: "4th, 5th and 6th Wisconsin",
        stages: [
          {symbol: "WI.48.inf.unit", year: "1917", title: "4th, 5th and 6th Wisconsin", sub: "National Guard infantry", ref: source[1]},
          {symbol: "@119-mg", year: "1918", title: "119th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["A changing roster", "Maj. Percy Atkinson came from the 6th Wisconsin. The original battalion had four companies. The wartime two-company diagram shows A and B. The association traces the former Company C to the brigade’s 120th Machine Gun Battalion."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "119-mg-a",
            label: "Company A",
            station: "Tomahawk and Stanley",
            group: "Machine gun companies",
            info: description["119-mg-a"],
            history: "The 4th Wisconsin Infantry contributed to Company A of the 119th Machine Gun Battalion.",
            stages: [
                {symbol: "WI.48.mg.co..4", year: "1917", title: "Machine gunners and B", sub: "4th Wisconsin Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "119-mg-b",
            label: "Company B",
            station: "Phillips",
            group: "Machine gun companies",
            info: description["119-mg-a"],
            history: "The 6th Wisconsin Infantry contributed to Company B of the 119th Machine Gun Battalion.",
            stages: [
                {symbol: "WI.48.inf.co..6", year: "1917", title: "Company A", sub: "6th Wisconsin Infantry", ref: source[3]}
              ],
            ref: source[3]
          }
        ],
        related: ["107-eng", "107-sig"],
        links: [
          [source[3], "Red Arrow history · Company origins, armories and commanders"],
          [source[4], "Army War College · Replacement duty and Alsace"],
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "107-eng": {
        name: "107th Engineers",
        origin: "Two engineer battalions",
        stages: [
          {symbol: "MI+WI.48.eng.bn.1", year: "1917", title: "Two engineer battalions", sub: "Michigan and Wisconsin", ref: source[3]},
          {symbol: "@107-eng", year: "1918", title: "107th Engineers", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Houghton and Milwaukee", "Michigan supplied the first battalion and Wisconsin the second. Men from the 4th, 5th and 6th Wisconsin Infantry supplemented them. Maj. Howard Green commanded the regiment."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-107-eng-a",
            label: "Company A",
            station: "Calumet",
            group: "1st Battalion",
            info: description["1-107-eng-a"],
            history: "The state engineer company provided personnel for Company A.",
            stages: [
                {symbol: "MI.48.eng.co.A.1", year: "1917", title: "Company A", sub: "1st Michigan Engineers", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "1-107-eng-b",
            label: "Company B",
            station: "Houghton",
            group: "1st Battalion",
            info: description["1-107-eng-a"],
            history: "The state engineer company provided personnel for Company B.",
            stages: [
                {symbol: "MI.48.eng.co.B.1", year: "1917", title: "Company B", sub: "1st Michigan Engineers", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "1-107-eng-c",
            label: "Company C",
            station: "Houghton",
            group: "1st Battalion",
            info: description["1-107-eng-a"],
            history: "The state engineer company provided personnel for Company C.",
            stages: [
                {symbol: "MI.48.eng.co.C.1", year: "1917", title: "Company C", sub: "1st Michigan Engineers", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "2-107-eng-d",
            label: "Company D",
            station: "Wisconsin",
            group: "2nd Battalion",
            info: description["1-107-eng-a"],
            history: "The Wisconsin engineer battalion furnished this company. Its earlier letter remains uncertain.",
            stages: [
                {symbol: "WI.48.eng.bn.1", year: "1917", title: "Engineer battalion", sub: "1st Wisconsin Engineers", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "2-107-eng-e",
            label: "Company E",
            station: "Milwaukee",
            group: "2nd Battalion",
            info: description["1-107-eng-a"],
            history: "The state engineer company provided personnel for Company E.",
            stages: [
                {symbol: "WI.48.eng.co.B.1", year: "1917", title: "Company B", sub: "1st Wisconsin Engineers", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "2-107-eng-f",
            label: "Company F",
            station: "Wisconsin",
            group: "2nd Battalion",
            info: description["1-107-eng-a"],
            history: "The Wisconsin engineer battalion furnished this company. Its earlier letter remains uncertain.",
            stages: [
                {symbol: "WI.48.eng.bn.1", year: "1917", title: "Engineer battalion", sub: "1st Wisconsin Engineers", ref: source[3]}
              ],
            ref: source[3]
          }
        ],
        related: ["107-eng-train"],
        links: [
          [source[3], "Red Arrow history · Company origins, armories and commanders"],
          [source[4], "Army War College · Replacement duty and Alsace"],
          [source[5], "Michigan National Guard · Organization in 1917"],
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "107-sig": {
        name: "107th Field Signal Battalion",
        origin: "Two signal battalions",
        stages: [
          {symbol: "MI+WI.48.sig.bn.1", year: "1917", title: "Two signal battalions", sub: "Michigan and Wisconsin", ref: source[1]},
          {symbol: "@107-sig", year: "1918", title: "107th Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Communications", "Michigan contributed two officers and 201 men. Wisconsin provided eleven officers and 165 men. Maj. William Mitchell Lewis came from the Wisconsin signal battalion. The unit landed in England on 6 February 1918."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "107-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["107-sig-a"],
            stages: [
                {symbol: "@107-sig", year: "1918", title: "107th Field Signal Battalion", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "107-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["107-sig-b"],
            stages: [
                {symbol: "@107-sig", year: "1918", title: "107th Field Signal Battalion", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "107-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["107-sig-c"],
            stages: [
                {symbol: "@107-sig", year: "1918", title: "107th Field Signal Battalion", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["119-mg", "107-eng"],
        links: [
          [source[3], "Red Arrow history · Company origins, armories and commanders"],
          [source[4], "Army War College · Replacement duty and Alsace"],
          [source[5], "Michigan National Guard · Organization in 1917"],
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "32nd Division",
        stages: [
          {symbol: "MI+WI.48.inf.div.32", year: "Aug 1917", title: "32nd Division", sub: "Camp MacArthur · Waco, Texas", ref: source[2]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "32nd Division · Support units", ref: source[0]}
        ],
        body: [
          ["Support troops", "The 4th, 5th and 6th Wisconsin Infantry supplied large contingents for transport and police duties. Both states supplied medical and engineer personnel. The engineer and supply trains crossed on the Tuscania."]
        ],
        rows: [],
        links: [
          [source[3], "Red Arrow history · Company origins, armories and commanders"],
          [source[4], "Army War College · Replacement duty and Alsace"],
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "107-mp": {
        name: "107th Train Headquarters and Military Police",
        origin: "4th and 6th Wisconsin",
        stages: [
          {symbol: "WI.48.inf.unit", year: "1917", title: "4th and 6th Wisconsin", sub: "Headquarters and police", ref: source[1]},
          {symbol: "@107-mp", year: "1918", title: "107th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Changing duties", "Col. Robert McCoy of the 4th Wisconsin commanded the train headquarters and military police. The division history places personnel from Washburn and Stoughton in Company B. The diagrams use the numerical order of the two companies."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "107-mp-1",
            label: "1st MP Company",
            station: "107th Train Headquarters and Military Police",
            group: "Military police",
            info: description["107-mp-1"],
            stages: [
                {symbol: "@107-mp", year: "1918", title: "107th Train Headquarters and Military Police", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "107-mp-2",
            label: "2nd MP Company",
            station: "Company B · Washburn and Stoughton",
            group: "Military police",
            info: description["107-mp-1"],
            history: "The Red Arrow history identifies Company D of the 6th Wisconsin and part of Company K of the 4th as contributors to its second police company.",
            stages: [
                {symbol: "WI.48.inf.co.DK", year: "1917", title: "Company D and part of K", sub: "6th and 4th Wisconsin", ref: source[3]}
              ],
            ref: source[3]
          }
        ],
        links: [
          [source[3], "Red Arrow history · Company origins, armories and commanders"],
          [source[4], "Army War College · Replacement duty and Alsace"],
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "107-ammo": {
        name: "107th Ammunition Train",
        origin: "4th, 5th and 6th Wisconsin",
        stages: [
          {symbol: "WI.48.inf.unit", year: "1917", title: "4th, 5th and 6th Wisconsin", sub: "National Guard infantry", ref: source[1]},
          {symbol: "@107-ammo", year: "1918", title: "107th Ammunition Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Trucks, caissons and wagons", "Lt. Col. James McCully came from the 5th Wisconsin. The train reached England on 17 February 1918 and trained with the artillery. Its truck and horse-drawn companies drew on different infantry units."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "107-ammo-a",
            label: "Company A",
            station: "Menasha",
            group: "Ammunition companies",
            info: description["107-ammo-a"],
            history: "The division history identifies the 1st Truck Company as the earlier designation of Company A.",
            stages: [
                {symbol: "WI.48.inf.co.E.4", year: "1917", title: "Company E", sub: "4th Wisconsin Infantry", ref: source[3]},
                {symbol: "WI.48.ammo.co..107", year: "1917", title: "1st Truck Company", sub: "107th Ammunition Train", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "107-ammo-b",
            label: "Company B",
            station: "Hartford",
            group: "Ammunition companies",
            info: description["107-ammo-a"],
            history: "The division history identifies the 2nd Truck Company as the earlier designation of Company B.",
            stages: [
                {symbol: "WI.48.inf.co.D.5", year: "1917", title: "Company D", sub: "5th Wisconsin Infantry", ref: source[3]},
                {symbol: "WI.48.ammo.co..107", year: "1917", title: "2nd Truck Company", sub: "107th Ammunition Train", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "107-ammo-c",
            label: "Company C",
            station: "Black River Falls",
            group: "Ammunition companies",
            info: description["107-ammo-a"],
            history: "The division history identifies the 3rd Truck Company as the earlier designation of Company C.",
            stages: [
                {symbol: "WI.48.inf.co.D.4", year: "1917", title: "Company D", sub: "4th Wisconsin Infantry", ref: source[3]},
                {symbol: "WI.48.ammo.co..107", year: "1917", title: "3rd Truck Company", sub: "107th Ammunition Train", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "107-ammo-d",
            label: "Company D",
            station: "Hayward",
            group: "Ammunition companies",
            info: description["107-ammo-a"],
            history: "The division history identifies the 4th Truck Company as the earlier designation of Company D.",
            stages: [
                {symbol: "WI.48.inf.co.H.6", year: "1917", title: "Company H", sub: "6th Wisconsin Infantry", ref: source[3]},
                {symbol: "WI.48.ammo.co..107", year: "1917", title: "4th Truck Company", sub: "107th Ammunition Train", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "107-ammo-e",
            label: "Company E",
            station: "Platteville",
            group: "Ammunition companies",
            info: description["107-ammo-e"],
            history: "The division history identifies the 1st Caisson Company as the earlier designation of Company E.",
            stages: [
                {symbol: "WI.48.inf.co.I.4", year: "1917", title: "Company I", sub: "4th Wisconsin Infantry", ref: source[3]},
                {symbol: "WI.48.ammo.co..107", year: "1917", title: "1st Caisson Company", sub: "107th Ammunition Train", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "107-ammo-f",
            label: "Company F",
            station: "Milwaukee",
            group: "Ammunition companies",
            info: description["107-ammo-e"],
            history: "The division history identifies the 2nd Caisson Company as the earlier designation of Company F.",
            stages: [
                {symbol: "WI.48.inf.co.C.5", year: "1917", title: "Company C and part of I", sub: "5th Wisconsin Infantry", ref: source[3]},
                {symbol: "WI.48.ammo.co..107", year: "1917", title: "2nd Caisson Company", sub: "107th Ammunition Train", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "107-ammo-g",
            label: "Company G",
            station: "Milwaukee",
            group: "Ammunition companies",
            info: description["107-ammo-g"],
            history: "The division history identifies the Wagon Company as the earlier designation of Company G.",
            stages: [
                {symbol: "WI.48.inf.co.B.5", year: "1917", title: "Company B and part of A", sub: "5th Wisconsin Infantry", ref: source[3]},
                {symbol: "WI.48.ammo.co..107", year: "1917", title: "Wagon Company", sub: "107th Ammunition Train", ref: source[3]}
              ],
            ref: source[3]
          }
        ],
        links: [
          [source[3], "Red Arrow history · Company origins, armories and commanders"],
          [source[4], "Army War College · Replacement duty and Alsace"],
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "107-supply": {
        name: "107th Supply Train",
        origin: "4th, 5th and 6th Wisconsin",
        stages: [
          {symbol: "WI.48.inf.unit", year: "1917", title: "4th, 5th and 6th Wisconsin", sub: "National Guard infantry", ref: source[1]},
          {symbol: "@107-supply", year: "1918", title: "107th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["The Tuscania", "Maj. Emil Kraning came from the 6th Wisconsin. The train survived the torpedoing of the Tuscania on 5 February 1918. The Army places the supply and engineer trains in England on 15 February."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "107-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["107-supply-a"],
            stages: [
                {symbol: "@107-supply", year: "1918", title: "107th Supply Train", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "107-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["107-supply-a"],
            stages: [
                {symbol: "@107-supply", year: "1918", title: "107th Supply Train", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "107-supply-c",
            label: "Company C",
            station: "Wautoma",
            group: "Supply companies",
            info: description["107-supply-a"],
            history: "The division association traces personnel in the supply company to the Wisconsin unit at Wautoma.",
            stages: [
                {symbol: "WI.48.inf.co.L.5", year: "1917", title: "Company L", sub: "5th Wisconsin Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "107-supply-d",
            label: "Company D",
            station: "New London",
            group: "Supply companies",
            info: description["107-supply-a"],
            history: "The division association traces personnel in the supply company to the Wisconsin unit at New London.",
            stages: [
                {symbol: "WI.48.inf.co.M.6", year: "1917", title: "Company M", sub: "6th Wisconsin Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "107-supply-e",
            label: "Company E",
            station: "Rice Lake",
            group: "Supply companies",
            info: description["107-supply-a"],
            history: "The division association traces personnel in the supply company to the Wisconsin unit at Rice Lake.",
            stages: [
                {symbol: "WI.48.inf.co.F.6", year: "1917", title: "Company F", sub: "6th Wisconsin Infantry", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "107-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["107-supply-a"],
            stages: [
                {symbol: "@107-supply", year: "1918", title: "107th Supply Train", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        links: [
          [source[3], "Red Arrow history · Company origins, armories and commanders"],
          [source[4], "Army War College · Replacement duty and Alsace"],
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "107-eng-train": {
        name: "107th Engineer Train",
        origin: "Engineer battalions",
        stages: [
          {symbol: "MI+WI.48.eng.bn.1", year: "1917", title: "Engineer battalions", sub: "Michigan and Wisconsin", ref: source[1]},
          {symbol: "@107-eng-train", year: "1918", title: "107th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Transport at sea", "The Army identifies both state engineer battalions as contributors. The train crossed aboard the Tuscania alongside the supply train and reached England after the sinking."]
        ],
        caption: "",
        rows: [
          {
            id: "107-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["107-eng-train-train"],
            stages: [
                {symbol: "MI+WI.48.eng.bn.1", year: "1917", title: "Engineer battalions", sub: "Michigan and Wisconsin", ref: source[1]}
              ],
            ref: source[10]
          }
        ],
        related: ["107-eng"],
        links: [
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "107-san": {
        name: "107th Sanitary Train",
        origin: "State sanitary trains",
        stages: [
          {symbol: "MI+WI.48.med.unit", year: "1917", title: "State sanitary trains", sub: "Michigan and Wisconsin", ref: source[1]},
          {symbol: "@107-san", year: "1918", title: "107th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["The medical companies", "State hospitals and ambulance units supplied the train. The division history also lists Wisconsin infantrymen and a Michigan cavalry officer. Ambulance Companies 125 and 128 landed at Saint-Nazaire on 6 February 1918."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 128 used animal transport. Field Hospital 128 illustrates the matching wagon unit. Its transport assignment is an estimate."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "107-san-amb-125",
            label: "Ambulance Co. 125",
            station: "107th Sanitary Train",
            group: "Ambulance companies",
            info: description["107-san-amb-125"],
            stages: [
                {symbol: "@107-san", year: "1918", title: "107th Sanitary Train", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "107-san-amb-126",
            label: "Ambulance Co. 126",
            station: "107th Sanitary Train",
            group: "Ambulance companies",
            info: description["107-san-amb-125"],
            stages: [
                {symbol: "@107-san", year: "1918", title: "107th Sanitary Train", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "107-san-amb-127",
            label: "Ambulance Co. 127",
            station: "107th Sanitary Train",
            group: "Ambulance companies",
            info: description["107-san-amb-125"],
            history: "The association places Wisconsin’s second ambulance company in the 127th.",
            stages: [
                {symbol: "WI.48.med.co.2", year: "1917", title: "Ambulance Company No. 2", sub: "Wisconsin National Guard", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "107-san-amb-128",
            label: "Ambulance Co. 128",
            station: "Bay City · Michigan",
            group: "Ambulance companies",
            info: description["107-san-amb-128"],
            history: "The Michigan company served at El Paso and returned to federal service in July 1917. It reached Saint-Nazaire in February 1918.",
            stages: [
                {symbol: "MI.48.med.co.2", year: "1917", title: "Ambulance Company No. 2", sub: "Bay City · Michigan", ref: source[21]}
              ],
            ref: source[21]
          },
          {
            id: "107-hosp-fh-125",
            label: "Field Hospital 125",
            station: "107th Sanitary Train",
            group: "Field hospitals",
            info: description["107-hosp-fh-125"],
            stages: [
                {symbol: "@107-san", year: "1918", title: "107th Sanitary Train", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "107-hosp-fh-126",
            label: "Field Hospital 126",
            station: "107th Sanitary Train",
            group: "Field hospitals",
            info: description["107-hosp-fh-125"],
            stages: [
                {symbol: "@107-san", year: "1918", title: "107th Sanitary Train", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "107-hosp-fh-127",
            label: "Field Hospital 127",
            station: "107th Sanitary Train",
            group: "Field hospitals",
            info: description["107-hosp-fh-125"],
            stages: [
                {symbol: "@107-san", year: "1918", title: "107th Sanitary Train", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "107-hosp-fh-128",
            label: "Field Hospital 128",
            station: "107th Sanitary Train",
            group: "Field hospitals",
            info: description["107-hosp-fh-128"],
            stages: [
                {symbol: "@107-san", year: "1918", title: "107th Sanitary Train", sub: "Parent unit · 32nd Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        links: [
          [source[3], "Red Arrow history · Company origins, armories and commanders"],
          [source[4], "Army War College · Replacement duty and Alsace"],
          [source[5], "Michigan National Guard · Organization in 1917"],
          [source[1], "War Department · 32nd Division conversion table, 27 November 1917"],
          [source[2], "Army War College · Formation and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"],
          [source[22], "Army Medical Department · Sanitary train organization, chapter IV"],
          [source[23], "Army Medical Department · Medical units of the 32nd Division"]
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
          [source[2], "Army War College · Formation and movements"],
          [source[24], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
