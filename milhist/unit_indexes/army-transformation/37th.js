// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=243",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=245",
    /* 2 */ "https://www.worldwar1centennial.org/images/official-bulletin/pdf/18-01/2-197-january-02-1918-ww1-official-bulletin.pdf#page=16",
    /* 3 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=263",
    /* 4 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-OHIO-1938-Part-1-PDF-Book.pdf#page=115",
    /* 5 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/148th%20Infantry%20Regiment.pdf?ver=0X-nvUrAHcL8nFdeErRKLQ%3D%3D#page=4",
    /* 6 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-OHIO-1938-Part-1-PDF-Book.pdf#page=83",
    /* 7 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-OHIO-1938-Part-4-PDF-Book.pdf#page=115",
    /* 8 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=461",
    /* 9 */ "https://ong.ohio.gov/oharng/37th/",
    /* 10 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 11 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=247",
    /* 12 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 13 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=349",
    /* 14 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-OHIO-1938-Part-4-PDF-Book.pdf#page=116",
    /* 15 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=458",
    /* 16 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 17 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-OHIO-1938-Part-4-PDF-Book.pdf#page=118",
    /* 18 */ "https://www.ong.ohio.gov/oharng/units/145th_ar_1st-bn_co-b/historical-sketch.pdf",
    /* 19 */ "https://www.ong.ohio.gov/oharng/units/1192nd_eng_co/historical-sketch.pdf",
    /* 20 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=350",
    /* 21 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=459",
    /* 22 */ "https://www.ong.ohio.gov/oharng/units/174th_adar_1st-bn_btry-b/historical-sketch.pdf",
    /* 23 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=249",
    /* 24 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=460",
    /* 25 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 26 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-OHIO-1938-Part-4-PDF-Book.pdf#page=26",
    /* 27 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=462",
    /* 28 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=463",
    /* 29 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-OHIO-1938-Part-4-PDF-Book.pdf#page=54",
    /* 30 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-OHIO-1938-Part-1-PDF-Book.pdf#page=71",
    /* 31 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-OHIO-1938-Part-1-PDF-Book.pdf#page=73",
    /* 32 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-OHIO-1938-Part-1-PDF-Book.pdf#page=75",
    /* 33 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-OHIO-1938-Part-1-PDF-Book.pdf#page=77",
    /* 34 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-OHIO-1938-Part-1-PDF-Book.pdf#page=79",
    /* 35 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-OHIO-1938-Part-1-PDF-Book.pdf#page=81",
    /* 36 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-OHIO-1938-Part-1-PDF-Book.pdf#page=42",
    /* 37 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-OHIO-1938-Part-1-PDF-Book.pdf#page=65",
    /* 38 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-OHIO-1938-Part-1-PDF-Book.pdf#page=101",
    /* 39 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 40 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "145-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "145-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "145-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-145-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "134-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "134-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-134-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-136-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "112-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "134-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-112-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "112-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "112-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "112-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "112-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "112-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "112-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "112-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "112-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "112-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "112-san-amb-145": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "112-san-amb-148": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "112-hosp-fh-145": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "112-hosp-fh-148": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 37,
    name: "37th Division",
    subtitle: "Buckeye Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "73rd Infantry Brigade", ["145-inf", "146-inf", "135-mg"]],
        ["brigade-2", "74th Infantry Brigade", ["147-inf", "148-inf", "136-mg"]],
        ["artillery", "62nd Field Artillery Brigade", ["134-fa", "135-fa", "136-fa", "112-mortar"]],
        ["troop-title", "Division troops", ["134-mg", "112-eng", "112-sig"]],
        ["trains", "Division trains", ["112-mp", "112-ammo", "112-supply", "112-eng-train", "112-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "73rd Brigade", "74th Brigade", "62nd Artillery", "Division troops", "Trains"],
    notes: [
        "Ohio furnished the division at Camp Sheridan, Alabama. The Army’s initial allocation included West Virginia, whose Guard troops instead went to the 38th Division.",
        "The January 1918 bulletin repeats the number 145 in the 73rd Brigade. Ohio’s brigade history identifies the second regiment as the 146th. Postwar Ohio regiments sometimes reused a wartime number for a different combination of companies.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Army War College · Organization and movement"],
        [source[2], "War Department · National Guard reorganization, 2 January 1918"],
        [source[3], "U.S. Army · Interwar division headquarters"],
        [source[4], "Ohio Guard · 73rd Brigade and its two regiments"],
        [source[5], "Army lineage certificate · 148th Infantry, Annex 2"],
        [source[6], "Ohio Guard · Medical units"],
        [source[7], "Ohio Guard · Company histories"],
        [source[8], "Army lineage series · Ohio artillery"],
        [source[9], "Ohio Guard · 37th Infantry Brigade Combat Team"],
        [source[10], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/d37-division.svg",
    markers: {
      "hq": "../US%20Divisions/1918/37ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/37ID/units/brigade-1.png",
      "145-inf": "../US%20Divisions/1918/37ID/units/145-inf.png",
      "1-145-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20145%20IN%20RGT.png",
      "2-145-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20145%20IN%20RGT.png",
      "3-145-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20145%20IN%20RGT.png",
      "146-inf": "../US%20Divisions/1918/37ID/units/146-inf.png",
      "1-146-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20146%20IN%20RGT.png",
      "2-146-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20146%20IN%20RGT.png",
      "3-146-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20146%20IN%20RGT.png",
      "135-mg": "../US%20Divisions/1918/37ID/units/135-mg.png",
      "brigade-2": "../US%20Divisions/1918/37ID/units/brigade-2.png",
      "147-inf": "../US%20Divisions/1918/37ID/units/147-inf.png",
      "1-147-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20147%20IN%20RGT.png",
      "2-147-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20147%20IN%20RGT.png",
      "3-147-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20147%20IN%20RGT.png",
      "148-inf": "../US%20Divisions/1918/37ID/units/148-inf.png",
      "1-148-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20148%20IN%20RGT.png",
      "2-148-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20148%20IN%20RGT.png",
      "3-148-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20148%20IN%20RGT.png",
      "136-mg": "../US%20Divisions/1918/37ID/units/136-mg.png",
      "artillery": "../US%20Divisions/1918/37ID/units/artillery.png",
      "134-fa": "../US%20Divisions/1918/37ID/units/134-fa.png",
      "1-134-fa": "../US%20Divisions/1918/37ID/units/1-134-fa.png",
      "2-134-fa": "../US%20Divisions/1918/37ID/units/2-134-fa.png",
      "135-fa": "../US%20Divisions/1918/37ID/units/135-fa.png",
      "1-135-fa": "../US%20Divisions/1918/37ID/units/1-135-fa.png",
      "2-135-fa": "../US%20Divisions/1918/37ID/units/2-135-fa.png",
      "136-fa": "../US%20Divisions/1918/37ID/units/136-fa.png",
      "1-136-fa": "../US%20Divisions/1918/37ID/units/1-136-fa.png",
      "2-136-fa": "../US%20Divisions/1918/37ID/units/2-136-fa.png",
      "3-136-fa": "../US%20Divisions/1918/37ID/units/3-136-fa.png",
      "112-mortar": "../US%20Divisions/1918/37ID/units/112-mortar.png",
      "trains": "../US%20Divisions/1918/37ID/units/trains.png",
      "112-mp": "../US%20Divisions/1918/37ID/units/112-mp.png",
      "112-ammo": "../US%20Divisions/1918/37ID/units/112-ammo.png",
      "112-supply": "../US%20Divisions/1918/37ID/units/112-supply.png",
      "112-eng-train": "../US%20Divisions/1918/37ID/units/112-eng-train.png",
      "112-san": "../US%20Divisions/1918/37ID/units/112-san.png",
      "troop-title": "../US%20Divisions/1918/37ID/units/troop-title.png",
      "134-mg": "../US%20Divisions/1918/37ID/units/134-mg.png",
      "112-eng": "../US%20Divisions/1918/37ID/units/112-eng.png",
      "1-112-eng": "../US%20Divisions/1918/37ID/units/1-112-eng.png",
      "2-112-eng": "../US%20Divisions/1918/37ID/units/2-112-eng.png",
      "112-sig": "../US%20Divisions/1918/37ID/units/112-sig.png",
      "hq-troop": "../US%20Divisions/1918/37ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "37th Division",
        origin: "Ohio National Guard",
        stages: [
          {symbol: "OH.48.hq.div.37", year: "18 July 1917", title: "Ohio National Guard", sub: "37th Division headquarters", ref: source[9]},
          {symbol: "@hq", year: "1918", title: "37th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "OH.48.inf.div.37", year: "31 May 1923", title: "37th Division", sub: "Columbus · Ohio", ref: source[3]},
          {symbol: "OH.50.inf.bde.37", year: "Today", title: "37th Infantry Brigade Combat Team", sub: "Ohio National Guard", ref: source[9]}
        ],
        body: [
          ["Camp Sheridan", "The Ohio Guard began concentrating at Montgomery on 25 August. Brig. Gen. William R. Smith took command the next day. The brigades formed on 3 September, and the division adopted its new organization on 15 September."],
          ["Returning home", "The division headquarters returned through Newport News in March 1919. It demobilized on 23 June at Camp Sherman. The Ohio Guard later reestablished the headquarters at Columbus."],
          ["1918 order of battle", "The 37th Division fought in the Meuse-Argonne in September 1918 and at Ypres-Lys later that autumn. French artillery and tanks reinforced it in Belgium."]
        ],
        rows: [],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[11], "Army War College · Baccarat and Meuse-Argonne"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[9], "Ohio National Guard · 18 July 1917"],
          [source[3], "37th Division · 31 May 1923"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "Ohio Headquarters Troop",
        stages: [
          {symbol: "OH.48.hq.co", year: "1917", title: "Ohio Headquarters Troop", sub: "Ohio National Guard", ref: source[2]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "37th Division headquarters", ref: source[0]}
        ],
        body: [
          ["Headquarters duty", "Ohio’s headquarters troop served directly with the division staff. The Army records headquarters reaching Brest in June 1918. It lists the military police separately in the trains."]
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
                {symbol: "OH.48.hq.co", year: "1917", title: "Ohio Headquarters Troop", sub: "Ohio National Guard", ref: source[2]}
              ],
            ref: source[12]
          }
        ],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "73rd Infantry Brigade",
        origin: "Camp Sheridan · Alabama",
        stages: [
          {symbol: "OH.48.inf.bde.73", year: "3 Sept 1917", title: "73rd Infantry Brigade", sub: "Camp Sheridan · Alabama", ref: source[1]},
          {symbol: "@brigade-1", year: "1918", title: "73rd Infantry Brigade", sub: "37th Division", ref: source[0]},
          {symbol: "OH.48.inf.bde.73", year: "1 July 1921", title: "73rd Infantry Brigade", sub: "Cleveland · 145th and 148th Infantry", ref: source[13]}
        ],
        body: [
          ["Cleveland and Bucyrus", "Brig. Gen. John C. Speaks brought the 5th Ohio of Cleveland and the 8th Ohio of Bucyrus together. In June 1918 the brigade crossed to Brest with the division headquarters group."],
          ["1918 organization", "145th Infantry, 146th Infantry and the 135th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Ohio Guard · 73rd Infantry Brigade"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[13], "73rd Infantry Brigade · 1 July 1921"]
        ]
      },
      "145-inf": {
        name: "145th Infantry",
        origin: "5th Ohio Volunteers",
        stages: [
          {symbol: "OH.45.inf.reg.5", year: "1898", title: "5th Ohio Volunteers", sub: "War with Spain", ref: source[14]},
          {symbol: "OH.45.inf.reg.5", year: "14 July 1899", title: "5th Ohio Infantry", sub: "Cleveland · Ohio National Guard", ref: source[14]},
          {symbol: "@145-inf", year: "1918", title: "145th Infantry", sub: "73rd Infantry Brigade", ref: source[0]},
          {symbol: "OH.48.inf.reg.145", year: "1 July 1921", title: "145th Infantry", sub: "Postwar 3rd Ohio · Cleveland", ref: source[15]}
        ],
        body: [
          ["The Cleveland regiment", "The state reorganized its 5th Infantry after the Spanish-American War. It formed the 145th at Camp Sheridan. The regiment returned aboard Great Northern in March 1919 and demobilized at Camp Sherman on 22 April."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "145-inf-hq",
            label: "HQ Company",
            station: "145th Infantry",
            group: "Regimental companies",
            info: description["145-inf-hq"],
            stages: [
                {symbol: "@145-inf", year: "1918", title: "145th Infantry", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "145-inf-mg",
            label: "Machine Gun Company",
            station: "145th Infantry",
            group: "Regimental companies",
            info: description["145-inf-mg"],
            stages: [
                {symbol: "@145-inf", year: "1918", title: "145th Infantry", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "145-inf-supply",
            label: "Supply Company",
            station: "145th Infantry",
            group: "Regimental companies",
            info: description["145-inf-supply"],
            stages: [
                {symbol: "@145-inf", year: "1918", title: "145th Infantry", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-145-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@145-inf", year: "1918", title: "145th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@1-145-inf", year: "1918", title: "1st Battalion", sub: "145th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-145-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@145-inf", year: "1918", title: "145th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@1-145-inf", year: "1918", title: "1st Battalion", sub: "145th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-145-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@145-inf", year: "1918", title: "145th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@1-145-inf", year: "1918", title: "1st Battalion", sub: "145th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-145-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@145-inf", year: "1918", title: "145th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@1-145-inf", year: "1918", title: "1st Battalion", sub: "145th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-145-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@145-inf", year: "1918", title: "145th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@2-145-inf", year: "1918", title: "2nd Battalion", sub: "145th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-145-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@145-inf", year: "1918", title: "145th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@2-145-inf", year: "1918", title: "2nd Battalion", sub: "145th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-145-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@145-inf", year: "1918", title: "145th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@2-145-inf", year: "1918", title: "2nd Battalion", sub: "145th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-145-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@145-inf", year: "1918", title: "145th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@2-145-inf", year: "1918", title: "2nd Battalion", sub: "145th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-145-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@145-inf", year: "1918", title: "145th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@3-145-inf", year: "1918", title: "3rd Battalion", sub: "145th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-145-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@145-inf", year: "1918", title: "145th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@3-145-inf", year: "1918", title: "3rd Battalion", sub: "145th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-145-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@145-inf", year: "1918", title: "145th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@3-145-inf", year: "1918", title: "3rd Battalion", sub: "145th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-145-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@145-inf", year: "1918", title: "145th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@3-145-inf", year: "1918", title: "3rd Battalion", sub: "145th Infantry", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        related: ["146-inf", "135-mg"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Ohio Guard · Cleveland’s 5th Infantry"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"],
          [source[14], "5th Ohio Volunteers · 1898"],
          [source[15], "145th Infantry · 1 July 1921"]
        ]
      },
      "146-inf": {
        name: "146th Infantry",
        origin: "8th Ohio Infantry",
        stages: [
          {symbol: "OH.48.inf.reg.8", year: "1917", title: "8th Ohio Infantry", sub: "Bucyrus · Ohio National Guard", ref: source[4]},
          {symbol: "@146-inf", year: "1918", title: "146th Infantry", sub: "73rd Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["The second regiment of the 73rd", "Ohio’s brigade history identifies the 8th as the 146th. The division roster and the histories of its lettered companies confirm the designation. When Ohio rebuilt its Guard after the war, men and companies of the 146th entered several different units."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "146-inf-hq",
            label: "HQ Company",
            station: "146th Infantry",
            group: "Regimental companies",
            info: description["145-inf-hq"],
            stages: [
                {symbol: "@146-inf", year: "1918", title: "146th Infantry", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "146-inf-mg",
            label: "Machine Gun Company",
            station: "146th Infantry",
            group: "Regimental companies",
            info: description["145-inf-mg"],
            stages: [
                {symbol: "@146-inf", year: "1918", title: "146th Infantry", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "146-inf-supply",
            label: "Supply Company",
            station: "146th Infantry",
            group: "Regimental companies",
            info: description["145-inf-supply"],
            stages: [
                {symbol: "@146-inf", year: "1918", title: "146th Infantry", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-146-a",
            label: "Company A",
            station: "Ohio National Guard",
            group: "1st Battalion",
            info: description["1-145-a"],
            history: "Ohio traces Company A through nine months at El Paso. It left for France on 15 June 1918 and trained in the Bourmont area.",
            stages: [
                {symbol: "OH.48.inf.co", year: "1916–17", title: "Border service", sub: "El Paso · Ohio infantry", ref: source[17]}
              ],
            ref: source[17]
          },
          {
            id: "1-146-b",
            label: "Company B",
            station: "Akron · Ohio",
            group: "1st Battalion",
            info: description["1-145-a"],
            history: "Civil War veterans organized the Akron City Guard. Its men served in Cuba and on the Mexican border. The company became Company B of the 146th in September 1917.",
            stages: [
                {symbol: "OH.37.inf.co", year: "1875", title: "Akron City Guard", sub: "Akron · Ohio", ref: source[18]},
                {symbol: "OH.38.inf.co.B.8", year: "1878", title: "Company B", sub: "8th Ohio Infantry", ref: source[18]},
                {symbol: "OH.45.inf.co.B.8", year: "1898", title: "Company B", sub: "8th Ohio Volunteers · Cuba", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "1-146-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@146-inf", year: "1918", title: "146th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@1-146-inf", year: "1918", title: "1st Battalion", sub: "146th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-146-d",
            label: "Company D",
            station: "8th Ohio Infantry",
            group: "1st Battalion",
            info: description["1-145-a"],
            history: "The company came from the 8th Ohio with its letter unchanged. It served at Baccarat and in the Meuse-Argonne.",
            stages: [
                {symbol: "OH.48.inf.co.D.8", year: "1916–17", title: "Company D", sub: "8th Ohio Infantry · Border service", ref: source[7]}
              ],
            ref: source[7]
          },
          {
            id: "2-146-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@146-inf", year: "1918", title: "146th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@2-146-inf", year: "1918", title: "2nd Battalion", sub: "146th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-146-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@146-inf", year: "1918", title: "146th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@2-146-inf", year: "1918", title: "2nd Battalion", sub: "146th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-146-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@146-inf", year: "1918", title: "146th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@2-146-inf", year: "1918", title: "2nd Battalion", sub: "146th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-146-h",
            label: "Company H",
            station: "Capt. Emmett W. Eddy",
            group: "2nd Battalion",
            info: description["1-145-a"],
            history: "The unit went to the border in August 1916. Capt. Emmett W. Eddy led the company when Ohio recalled it. After the war it reorganized as Company F of the 145th.",
            stages: [
                {symbol: "OH.48.inf.co", year: "1916–17", title: "Ohio infantry", sub: "Mexican border service", ref: source[7]}
              ],
            ref: source[7]
          },
          {
            id: "3-146-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@146-inf", year: "1918", title: "146th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@3-146-inf", year: "1918", title: "3rd Battalion", sub: "146th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-146-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@146-inf", year: "1918", title: "146th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@3-146-inf", year: "1918", title: "3rd Battalion", sub: "146th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-146-l",
            label: "Company L",
            station: "Federal service · October 1917",
            group: "3rd Battalion",
            info: description["1-145-a"],
            history: "Ohio’s company history records the change to Company L on 25 October 1917 after earlier flood relief at Dayton and border service.",
            stages: [
                {symbol: "OH.48.inf.co", year: "1916", title: "Ohio infantry", sub: "Border muster · 19 June", ref: source[14]}
              ],
            ref: source[14]
          },
          {
            id: "3-146-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@146-inf", year: "1918", title: "146th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@3-146-inf", year: "1918", title: "3rd Battalion", sub: "146th Infantry", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        related: ["145-inf", "135-mg"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[18], "Ohio Guard · Akron City Guard"],
          [source[7], "Ohio Guard · Companies D and H"],
          [source[14], "Ohio Guard · Company L"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"],
          [source[4], "8th Ohio Infantry · 1917"]
        ]
      },
      "135-mg": {
        name: "135th Machine Gun Battalion",
        origin: "1st Battalion",
        stages: [
          {symbol: "OH.48.inf.bn.1.10", year: "1917", title: "1st Battalion", sub: "10th Ohio · Companies A through D", ref: source[2]},
          {symbol: "@135-mg", year: "1918", title: "135th Machine Gun Battalion", sub: "73rd Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Infantry to machine guns", "The four companies of the 10th Ohio’s 1st Battalion furnished the machine gun battalion of the 73rd Brigade. The Youngstown company history confirms the individual path of Company B."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "135-mg-a",
            label: "Company A",
            station: "135th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["145-inf-mg"],
            stages: [
                {symbol: "@135-mg", year: "1918", title: "135th Machine Gun Battalion", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "135-mg-b",
            label: "Company B",
            station: "Youngstown · Ohio",
            group: "Machine gun companies",
            info: description["145-inf-mg"],
            history: "The Iron Guards took the name Logan Rifles in 1887. Company B joined the 135th on 15 September 1917.",
            stages: [
                {symbol: "OH.37.inf.co", year: "1875", title: "Iron Guards", sub: "Youngstown · Ohio", ref: source[19]},
                {symbol: "OH.38.inf.co.H.5", year: "1887", title: "Logan Rifles", sub: "Company H · 5th Ohio", ref: source[19]},
                {symbol: "OH.48.inf.co.B.10", year: "3 Apr 1917", title: "Company B", sub: "10th Ohio Infantry", ref: source[19]}
              ],
            ref: source[19]
          },
          {
            id: "135-mg-c",
            label: "Company C",
            station: "135th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["145-inf-mg"],
            stages: [
                {symbol: "@135-mg", year: "1918", title: "135th Machine Gun Battalion", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "135-mg-d",
            label: "Company D",
            station: "135th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["145-inf-mg"],
            stages: [
                {symbol: "@135-mg", year: "1918", title: "135th Machine Gun Battalion", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        related: ["145-inf", "146-inf"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[19], "Ohio Guard · Youngstown’s Iron Guards"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "74th Infantry Brigade",
        origin: "Camp Sheridan · Alabama",
        stages: [
          {symbol: "OH.48.inf.bde.74", year: "3 Sept 1917", title: "74th Infantry Brigade", sub: "Camp Sheridan · Alabama", ref: source[1]},
          {symbol: "@brigade-2", year: "1918", title: "74th Infantry Brigade", sub: "37th Division", ref: source[0]},
          {symbol: "OH.48.inf.bde.74", year: "1 July 1921", title: "74th Infantry Brigade", sub: "Columbus · 147th and 166th Infantry", ref: source[20]}
        ],
        body: [
          ["Two Ohio regiments", "The 3rd and 6th Ohio furnished the principal organizations. The 1st, 2nd, 7th and 10th supplied additional detachments. On 22 June 1918 the brigade sailed with the engineers and signal battalion and reached Brest on 5 July."],
          ["1918 organization", "147th Infantry, 148th Infantry and the 136th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[20], "74th Infantry Brigade · 1 July 1921"]
        ]
      },
      "147-inf": {
        name: "147th Infantry",
        origin: "16th Ohio Infantry",
        stages: [
          {symbol: "OH.37.inf.reg.16", year: "1877", title: "16th Ohio Infantry", sub: "Toledo · Northwestern Ohio", ref: source[5]},
          {symbol: "OH.45.inf.reg.6", year: "1898", title: "6th Ohio Volunteers", sub: "Camp Bushnell · Federal muster", ref: source[5]},
          {symbol: "OH.45.inf.reg.6", year: "1899", title: "6th Ohio Infantry", sub: "Ohio National Guard", ref: source[5]},
          {symbol: "OH.48.inf.reg.147", year: "25 Oct 1917", title: "147th Infantry", sub: "Consolidated with the 1st Ohio", ref: source[5]},
          {symbol: "@147-inf", year: "1918", title: "147th Infantry", sub: "74th Infantry Brigade", ref: source[0]},
          {symbol: "OH.48.inf.reg.147", year: "1 July 1921", title: "147th Infantry", sub: "Cincinnati · Ohio", ref: source[15]}
        ],
        body: [
          ["Two Ohio lines", "The 6th Ohio became the 147th on 25 September 1917. A month later it combined with the 1st Ohio under the same number. After demobilization Ohio’s postwar 1st Infantry took the 147th designation."],
          ["A postwar split", "In 1919–20 some former 6th Ohio elements joined men of the former 2nd Ohio to form a new 2nd Infantry. That organization took the number 148 in 1921."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "147-inf-hq",
            label: "HQ Company",
            station: "147th Infantry",
            group: "Regimental companies",
            info: description["145-inf-hq"],
            stages: [
                {symbol: "OH.48.inf.reg.147", year: "25 Oct 1917", title: "147th Infantry", sub: "Consolidated with the 1st Ohio", ref: source[5]}
              ],
            ref: source[16]
          },
          {
            id: "147-inf-mg",
            label: "Machine Gun Company",
            station: "147th Infantry",
            group: "Regimental companies",
            info: description["145-inf-mg"],
            stages: [
                {symbol: "OH.48.inf.reg.147", year: "25 Oct 1917", title: "147th Infantry", sub: "Consolidated with the 1st Ohio", ref: source[5]}
              ],
            ref: source[16]
          },
          {
            id: "147-inf-supply",
            label: "Supply Company",
            station: "147th Infantry",
            group: "Regimental companies",
            info: description["145-inf-supply"],
            stages: [
                {symbol: "OH.48.inf.reg.147", year: "25 Oct 1917", title: "147th Infantry", sub: "Consolidated with the 1st Ohio", ref: source[5]}
              ],
            ref: source[16]
          },
          {
            id: "1-147-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "OH.48.inf.reg.147", year: "25 Oct 1917", title: "147th Infantry", sub: "Consolidated with the 1st Ohio", ref: source[5]},
                {symbol: "@1-147-inf", year: "1918", title: "1st Battalion", sub: "147th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-147-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "OH.48.inf.reg.147", year: "25 Oct 1917", title: "147th Infantry", sub: "Consolidated with the 1st Ohio", ref: source[5]},
                {symbol: "@1-147-inf", year: "1918", title: "1st Battalion", sub: "147th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-147-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "OH.48.inf.reg.147", year: "25 Oct 1917", title: "147th Infantry", sub: "Consolidated with the 1st Ohio", ref: source[5]},
                {symbol: "@1-147-inf", year: "1918", title: "1st Battalion", sub: "147th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-147-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "OH.48.inf.reg.147", year: "25 Oct 1917", title: "147th Infantry", sub: "Consolidated with the 1st Ohio", ref: source[5]},
                {symbol: "@1-147-inf", year: "1918", title: "1st Battalion", sub: "147th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-147-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "OH.48.inf.reg.147", year: "25 Oct 1917", title: "147th Infantry", sub: "Consolidated with the 1st Ohio", ref: source[5]},
                {symbol: "@2-147-inf", year: "1918", title: "2nd Battalion", sub: "147th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-147-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "OH.48.inf.reg.147", year: "25 Oct 1917", title: "147th Infantry", sub: "Consolidated with the 1st Ohio", ref: source[5]},
                {symbol: "@2-147-inf", year: "1918", title: "2nd Battalion", sub: "147th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-147-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "OH.48.inf.reg.147", year: "25 Oct 1917", title: "147th Infantry", sub: "Consolidated with the 1st Ohio", ref: source[5]},
                {symbol: "@2-147-inf", year: "1918", title: "2nd Battalion", sub: "147th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-147-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "OH.48.inf.reg.147", year: "25 Oct 1917", title: "147th Infantry", sub: "Consolidated with the 1st Ohio", ref: source[5]},
                {symbol: "@2-147-inf", year: "1918", title: "2nd Battalion", sub: "147th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-147-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "OH.48.inf.reg.147", year: "25 Oct 1917", title: "147th Infantry", sub: "Consolidated with the 1st Ohio", ref: source[5]},
                {symbol: "@3-147-inf", year: "1918", title: "3rd Battalion", sub: "147th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-147-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "OH.48.inf.reg.147", year: "25 Oct 1917", title: "147th Infantry", sub: "Consolidated with the 1st Ohio", ref: source[5]},
                {symbol: "@3-147-inf", year: "1918", title: "3rd Battalion", sub: "147th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-147-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "OH.48.inf.reg.147", year: "25 Oct 1917", title: "147th Infantry", sub: "Consolidated with the 1st Ohio", ref: source[5]},
                {symbol: "@3-147-inf", year: "1918", title: "3rd Battalion", sub: "147th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-147-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "OH.48.inf.reg.147", year: "25 Oct 1917", title: "147th Infantry", sub: "Consolidated with the 1st Ohio", ref: source[5]},
                {symbol: "@3-147-inf", year: "1918", title: "3rd Battalion", sub: "147th Infantry", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        related: ["148-inf", "136-mg"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[5], "Army lineage series · 6th Ohio in Annex 2"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"],
          [source[15], "147th Infantry · 1 July 1921"]
        ]
      },
      "148-inf": {
        name: "148th Infantry",
        origin: "3rd Ohio Infantry",
        stages: [
          {symbol: "OH.48.inf.reg.3", year: "1917", title: "3rd Ohio Infantry", sub: "Ohio National Guard", ref: source[2]},
          {symbol: "@148-inf", year: "1918", title: "148th Infantry", sub: "74th Infantry Brigade", ref: source[0]},
          {symbol: "OH.48.inf.reg.148", year: "1 July 1921", title: "148th Infantry", sub: "Postwar 2nd Ohio · Toledo", ref: source[21]}
        ],
        body: [
          ["The wartime 148th", "The War Department assigns the 3rd Ohio to the wartime 148th. Hamilton’s Company E illustrates this transfer. After the regiment demobilized at Camp Sherman, Ohio drew on former 2nd and 6th Infantry elements to rebuild the regiment at Toledo."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "148-inf-hq",
            label: "HQ Company",
            station: "148th Infantry",
            group: "Regimental companies",
            info: description["145-inf-hq"],
            stages: [
                {symbol: "@148-inf", year: "1918", title: "148th Infantry", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "148-inf-mg",
            label: "Machine Gun Company",
            station: "148th Infantry",
            group: "Regimental companies",
            info: description["145-inf-mg"],
            stages: [
                {symbol: "@148-inf", year: "1918", title: "148th Infantry", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "148-inf-supply",
            label: "Supply Company",
            station: "148th Infantry",
            group: "Regimental companies",
            info: description["145-inf-supply"],
            stages: [
                {symbol: "@148-inf", year: "1918", title: "148th Infantry", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-148-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@148-inf", year: "1918", title: "148th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@1-148-inf", year: "1918", title: "1st Battalion", sub: "148th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-148-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@148-inf", year: "1918", title: "148th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@1-148-inf", year: "1918", title: "1st Battalion", sub: "148th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-148-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@148-inf", year: "1918", title: "148th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@1-148-inf", year: "1918", title: "1st Battalion", sub: "148th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-148-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@148-inf", year: "1918", title: "148th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@1-148-inf", year: "1918", title: "1st Battalion", sub: "148th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-148-e",
            label: "Company E",
            station: "Hamilton · Ohio",
            group: "2nd Battalion",
            info: description["1-145-a"],
            history: "The company changed regiments in May 1910. It served on the Mexican border before becoming Company E of the 148th on 15 September 1917.",
            stages: [
                {symbol: "OH.46.inf.co.M.1", year: "March 1910", title: "Company M", sub: "1st Ohio Infantry · Hamilton", ref: source[22]},
                {symbol: "OH.46.inf.co.E.3", year: "May 1910", title: "Company E", sub: "3rd Ohio Infantry", ref: source[22]}
              ],
            ref: source[22]
          },
          {
            id: "2-148-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@148-inf", year: "1918", title: "148th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@2-148-inf", year: "1918", title: "2nd Battalion", sub: "148th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-148-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@148-inf", year: "1918", title: "148th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@2-148-inf", year: "1918", title: "2nd Battalion", sub: "148th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-148-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@148-inf", year: "1918", title: "148th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@2-148-inf", year: "1918", title: "2nd Battalion", sub: "148th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-148-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@148-inf", year: "1918", title: "148th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@3-148-inf", year: "1918", title: "3rd Battalion", sub: "148th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-148-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@148-inf", year: "1918", title: "148th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@3-148-inf", year: "1918", title: "3rd Battalion", sub: "148th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-148-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@148-inf", year: "1918", title: "148th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@3-148-inf", year: "1918", title: "3rd Battalion", sub: "148th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-148-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-145-a"],
            stages: [
                {symbol: "@148-inf", year: "1918", title: "148th Infantry", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@3-148-inf", year: "1918", title: "3rd Battalion", sub: "148th Infantry", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        related: ["147-inf", "136-mg"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[5], "Army lineage certificate · Postwar consolidation"],
          [source[22], "Ohio Guard · Hamilton company history"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"],
          [source[21], "148th Infantry · 1 July 1921"]
        ]
      },
      "136-mg": {
        name: "136th Machine Gun Battalion",
        origin: "3rd Battalion",
        stages: [
          {symbol: "OH.48.inf.bn.3.10", year: "1917", title: "3rd Battalion", sub: "10th Ohio · Companies I, K, L and M", ref: source[2]},
          {symbol: "@136-mg", year: "1918", title: "136th Machine Gun Battalion", sub: "74th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["The 74th Brigade’s machine guns", "The 10th Ohio’s 3rd Battalion furnished this unit. Its sister battalions supplied the division and the 73rd Brigade with machine gun troops."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "136-mg-a",
            label: "Company A",
            station: "136th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["145-inf-mg"],
            stages: [
                {symbol: "@136-mg", year: "1918", title: "136th Machine Gun Battalion", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "136-mg-b",
            label: "Company B",
            station: "136th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["145-inf-mg"],
            stages: [
                {symbol: "@136-mg", year: "1918", title: "136th Machine Gun Battalion", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "136-mg-c",
            label: "Company C",
            station: "136th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["145-inf-mg"],
            stages: [
                {symbol: "@136-mg", year: "1918", title: "136th Machine Gun Battalion", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "136-mg-d",
            label: "Company D",
            station: "136th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["145-inf-mg"],
            stages: [
                {symbol: "@136-mg", year: "1918", title: "136th Machine Gun Battalion", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        related: ["147-inf", "148-inf"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "62nd Field Artillery Brigade",
        origin: "Ohio Field Artillery",
        stages: [
          {symbol: "OH.48.art.unit", year: "3 Sept 1917", title: "Ohio Field Artillery", sub: "1st, 2nd and 3rd Regiments", ref: source[1]},
          {symbol: "@artillery", year: "1918", title: "62nd Field Artillery Brigade", sub: "37th Division", ref: source[0]}
        ],
        body: [
          ["A separate front", "The brigade trained at Camp de Souge with the ammunition train. It supported the 92nd Division at Marbache before its regiments took separate assignments in October."],
          ["1918 organization", "134th Field Artillery, 135th Field Artillery, 136th Field Artillery and the 112th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[11], "Army War College · Camp de Souge"],
          [source[23], "Army War College · Detached artillery"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"]
        ]
      },
      "134-fa": {
        name: "134th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "OH.26.art.unit", year: "6 July 1839", title: "Cleveland Grays", sub: "Gun section · Ohio militia", ref: source[24]},
          {symbol: "OH.33.art.reg.1", year: "1860", title: "1st Ohio Light Artillery", sub: "Col. James Barnett", ref: source[24]},
          {symbol: "OH.46.art.bn.1", year: "1911", title: "1st Battalion", sub: "Ohio Light Artillery", ref: source[8]},
          {symbol: "OH.48.art.reg.1", year: "4 May 1917", title: "1st Ohio Field Artillery", sub: "Expanded from the battalion", ref: source[8]},
          {symbol: "@134-fa", year: "1918", title: "134th Field Artillery", sub: "75 mm guns · 62nd Field Artillery Brigade", ref: source[0]},
          {symbol: "OH.48.art.reg.134", year: "1920", title: "134th Field Artillery", sub: "Ohio National Guard", ref: source[8]}
        ],
        body: [
          ["Cleveland artillery", "The gun section grew into the Cleveland Light Artillery in 1845. The 1st Regiment later served by batteries during the Civil War. On 15 September 1917 the Guard’s 1st Field Artillery became the 134th. It supported the 28th Division at Pannes in the last weeks of the war."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "134-fa-hq",
            label: "HQ Company",
            station: "134th Field Artillery",
            group: "Regimental companies",
            info: description["134-fa-hq"],
            stages: [
                {symbol: "@134-fa", year: "1918", title: "134th Field Artillery", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[25]
          },
          {
            id: "134-fa-supply",
            label: "Supply Company",
            station: "134th Field Artillery",
            group: "Regimental companies",
            info: description["134-fa-supply"],
            stages: [
                {symbol: "@134-fa", year: "1918", title: "134th Field Artillery", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[25]
          },
          {
            id: "1-134-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-134-fa-a"],
            stages: [
                {symbol: "@134-fa", year: "1918", title: "134th Field Artillery", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@1-134-fa", year: "1918", title: "1st Battalion", sub: "134th Field Artillery", ref: source[0]}
              ],
            ref: source[25]
          },
          {
            id: "1-134-fa-b",
            label: "Battery B",
            station: "Dayton muster · May 1917",
            group: "1st Battalion",
            info: description["1-134-fa-a"],
            history: "The battery kept its identity when Ohio disbanded the light artillery regiment in 1899. It changed from D to B in 1911.",
            stages: [
                {symbol: "OH.38.art.co.D.1", year: "1886", title: "Battery D", sub: "4th Battery of Toledo", ref: source[26]},
                {symbol: "OH.46.art.co.B.1", year: "1911", title: "Battery B", sub: "Ohio Light Artillery", ref: source[26]}
              ],
            ref: source[26]
          },
          {
            id: "1-134-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-134-fa-a"],
            stages: [
                {symbol: "@134-fa", year: "1918", title: "134th Field Artillery", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@1-134-fa", year: "1918", title: "1st Battalion", sub: "134th Field Artillery", ref: source[0]}
              ],
            ref: source[25]
          },
          {
            id: "2-134-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-134-fa-a"],
            stages: [
                {symbol: "@134-fa", year: "1918", title: "134th Field Artillery", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@2-134-fa", year: "1918", title: "2nd Battalion", sub: "134th Field Artillery", ref: source[0]}
              ],
            ref: source[25]
          },
          {
            id: "2-134-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-134-fa-a"],
            stages: [
                {symbol: "@134-fa", year: "1918", title: "134th Field Artillery", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@2-134-fa", year: "1918", title: "2nd Battalion", sub: "134th Field Artillery", ref: source[0]}
              ],
            ref: source[25]
          },
          {
            id: "2-134-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-134-fa-a"],
            stages: [
                {symbol: "@134-fa", year: "1918", title: "134th Field Artillery", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@2-134-fa", year: "1918", title: "2nd Battalion", sub: "134th Field Artillery", ref: source[0]}
              ],
            ref: source[25]
          }
        ],
        related: ["135-fa", "136-fa", "112-mortar"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[23], "Army War College · Pannes sector"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[25], "AEF organization tables · 1918"],
          [source[24], "Cleveland Grays · 6 July 1839"],
          [source[8], "1st Battalion · 1911"]
        ]
      },
      "135-fa": {
        name: "135th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "OH.38.cav.co.1", year: "1886", title: "1st Cleveland Troop", sub: "One cavalry branch", ref: source[27]},
          {symbol: "OH.46.cav.bn.1", year: "1910", title: "1st Cavalry Squadron", sub: "Cleveland · Ohio", ref: source[27]},
          {symbol: "OH.48.art.reg.2", year: "23 May 1917", title: "2nd Ohio Field Artillery", sub: "Cleveland · Ohio", ref: source[28]},
          {symbol: "@135-fa", year: "1918", title: "135th Field Artillery", sub: "75 mm guns · 62nd Field Artillery Brigade", ref: source[0]},
          {symbol: "OH.48.cav.reg.1", year: "1919–20", title: "1st Ohio Cavalry", sub: "Reorganized from both regiments", ref: source[28]}
        ],
        body: [
          ["A cavalry squadron divides", "The Ohio squadron expanded into two artillery regiments. The 2nd mustered at Cleveland in July. It became the 135th on 15 September. The regiment supported the 33rd Division in the Troyon sector from 28 October until the Armistice."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "135-fa-hq",
            label: "HQ Company",
            station: "135th Field Artillery",
            group: "Regimental companies",
            info: description["134-fa-hq"],
            stages: [
                {symbol: "@135-fa", year: "1918", title: "135th Field Artillery", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[25]
          },
          {
            id: "135-fa-supply",
            label: "Supply Company",
            station: "135th Field Artillery",
            group: "Regimental companies",
            info: description["134-fa-supply"],
            stages: [
                {symbol: "@135-fa", year: "1918", title: "135th Field Artillery", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[25]
          },
          {
            id: "1-135-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-134-fa-a"],
            stages: [
                {symbol: "@135-fa", year: "1918", title: "135th Field Artillery", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@1-135-fa", year: "1918", title: "1st Battalion", sub: "135th Field Artillery", ref: source[0]}
              ],
            ref: source[25]
          },
          {
            id: "1-135-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-134-fa-a"],
            stages: [
                {symbol: "@135-fa", year: "1918", title: "135th Field Artillery", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@1-135-fa", year: "1918", title: "1st Battalion", sub: "135th Field Artillery", ref: source[0]}
              ],
            ref: source[25]
          },
          {
            id: "1-135-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-134-fa-a"],
            stages: [
                {symbol: "@135-fa", year: "1918", title: "135th Field Artillery", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@1-135-fa", year: "1918", title: "1st Battalion", sub: "135th Field Artillery", ref: source[0]}
              ],
            ref: source[25]
          },
          {
            id: "2-135-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-134-fa-a"],
            stages: [
                {symbol: "@135-fa", year: "1918", title: "135th Field Artillery", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@2-135-fa", year: "1918", title: "2nd Battalion", sub: "135th Field Artillery", ref: source[0]}
              ],
            ref: source[25]
          },
          {
            id: "2-135-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-134-fa-a"],
            stages: [
                {symbol: "@135-fa", year: "1918", title: "135th Field Artillery", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@2-135-fa", year: "1918", title: "2nd Battalion", sub: "135th Field Artillery", ref: source[0]}
              ],
            ref: source[25]
          },
          {
            id: "2-135-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-134-fa-a"],
            stages: [
                {symbol: "@135-fa", year: "1918", title: "135th Field Artillery", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@2-135-fa", year: "1918", title: "2nd Battalion", sub: "135th Field Artillery", ref: source[0]}
              ],
            ref: source[25]
          }
        ],
        related: ["134-fa", "136-fa", "112-mortar"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[23], "Army War College · Final assignments"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[25], "AEF organization tables · 1918"],
          [source[27], "1st Cleveland Troop · 1886"],
          [source[28], "2nd Ohio Field Artillery · 23 May 1917"]
        ]
      },
      "136-fa": {
        name: "136th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "OH.38.cav.co.1", year: "1886", title: "1st Cleveland Troop", sub: "One cavalry branch", ref: source[27]},
          {symbol: "OH.46.cav.bn.1", year: "1910", title: "1st Cavalry Squadron", sub: "Cleveland · Ohio", ref: source[27]},
          {symbol: "OH.48.art.reg.3", year: "23 May 1917", title: "3rd Ohio Field Artillery", sub: "Youngstown · Ohio", ref: source[28]},
          {symbol: "@136-fa", year: "1918", title: "136th Field Artillery", sub: "155 mm howitzers · 62nd Field Artillery Brigade", ref: source[0]},
          {symbol: "OH.48.cav.reg.1", year: "1919–20", title: "1st Ohio Cavalry", sub: "Reorganized from both regiments", ref: source[28]}
        ],
        body: [
          ["A cavalry squadron divides", "The Ohio squadron expanded into two artillery regiments. The 3rd mustered at Youngstown in July. It became the 136th on 15 September. The regiment stayed at Marbache through 30 October, then served as corps artillery."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "136-fa-hq",
            label: "HQ Company",
            station: "136th Field Artillery",
            group: "Regimental companies",
            info: description["134-fa-hq"],
            stages: [
                {symbol: "@136-fa", year: "1918", title: "136th Field Artillery", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[25]
          },
          {
            id: "136-fa-supply",
            label: "Supply Company",
            station: "136th Field Artillery",
            group: "Regimental companies",
            info: description["134-fa-supply"],
            stages: [
                {symbol: "@136-fa", year: "1918", title: "136th Field Artillery", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[25]
          },
          {
            id: "1-136-fa-a",
            label: "Battery A",
            station: "Ohio Cavalry",
            group: "1st Battalion",
            info: description["1-136-fa-a"],
            history: "Troop B served near El Paso before its July 1917 recall and conversion to Battery A.",
            stages: [
                {symbol: "OH.48.cav.co.B.1", year: "1916", title: "Troop B", sub: "Ohio Cavalry · El Paso", ref: source[29]}
              ],
            ref: source[29]
          },
          {
            id: "1-136-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-136-fa-a"],
            stages: [
                {symbol: "@136-fa", year: "1918", title: "136th Field Artillery", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@1-136-fa", year: "1918", title: "1st Battalion", sub: "136th Field Artillery", ref: source[0]}
              ],
            ref: source[25]
          },
          {
            id: "2-136-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-136-fa-a"],
            stages: [
                {symbol: "@136-fa", year: "1918", title: "136th Field Artillery", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@2-136-fa", year: "1918", title: "2nd Battalion", sub: "136th Field Artillery", ref: source[0]}
              ],
            ref: source[25]
          },
          {
            id: "2-136-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-136-fa-a"],
            stages: [
                {symbol: "@136-fa", year: "1918", title: "136th Field Artillery", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@2-136-fa", year: "1918", title: "2nd Battalion", sub: "136th Field Artillery", ref: source[0]}
              ],
            ref: source[25]
          },
          {
            id: "3-136-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-136-fa-a"],
            stages: [
                {symbol: "@136-fa", year: "1918", title: "136th Field Artillery", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@3-136-fa", year: "1918", title: "3rd Battalion", sub: "136th Field Artillery", ref: source[0]}
              ],
            ref: source[25]
          },
          {
            id: "3-136-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-136-fa-a"],
            stages: [
                {symbol: "@136-fa", year: "1918", title: "136th Field Artillery", sub: "Parent unit · 37th Division", ref: source[0]},
                {symbol: "@3-136-fa", year: "1918", title: "3rd Battalion", sub: "136th Field Artillery", ref: source[0]}
              ],
            ref: source[25]
          }
        ],
        related: ["134-fa", "135-fa", "112-mortar"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[23], "Army War College · Final assignments"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[25], "AEF organization tables · 1918"],
          [source[27], "1st Cleveland Troop · 1886"],
          [source[28], "3rd Ohio Field Artillery · 23 May 1917"]
        ]
      },
      "112-mortar": {
        name: "112th Trench Mortar Battery",
        origin: "Company H",
        stages: [
          {symbol: "OH.48.inf.co.H.10", year: "1917", title: "Company H", sub: "10th Ohio Infantry", ref: source[2]},
          {symbol: "@112-mortar", year: "1918", title: "112th Trench Mortar Battery", sub: "62nd Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["A single infantry company", "Company H took the trench mortar assignment while the rest of its battalion supplied machine gun troops. The battery landed at Glasgow and crossed the Channel through Cherbourg."]
        ],
        caption: "",
        rows: [
          {
            id: "112-mortar-battery",
            label: "Mortar Battery",
            station: "62nd Field Artillery Brigade",
            group: "Wartime organization",
            info: description["112-mortar-battery"],
            stages: [
                {symbol: "OH.48.inf.co.H.10", year: "1917", title: "Company H", sub: "10th Ohio Infantry", ref: source[2]}
              ],
            ref: source[25]
          }
        ],
        related: ["134-fa", "135-fa", "136-fa"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[25], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "Ohio National Guard",
        stages: [
          {symbol: "OH.48.mixed.unit", year: "Sept 1917", title: "Ohio National Guard", sub: "Division troops · Camp Sheridan", ref: source[1]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "37th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Division assignments", "The divisional machine gun battalion served alongside the engineers and signal battalion. The latter two organizations sailed with the 74th Brigade on 22 June."]
        ],
        rows: [],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"]
        ]
      },
      "134-mg": {
        name: "134th Machine Gun Battalion",
        origin: "10th Ohio Infantry",
        stages: [
          {symbol: "OH.48.inf.reg.10", year: "1917", title: "10th Ohio Infantry", sub: "Headquarters, supply and machine gun elements", ref: source[2]},
          {symbol: "@134-mg", year: "1918", title: "134th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Division machine guns", "Companies E, F and G of the 10th joined the regiment’s headquarters, supply and machine gun elements. The War Department identifies the contributors collectively."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "134-mg-a",
            label: "Company A",
            station: "134th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["134-mg-a"],
            stages: [
                {symbol: "@134-mg", year: "1918", title: "134th Machine Gun Battalion", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "134-mg-b",
            label: "Company B",
            station: "134th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["134-mg-a"],
            stages: [
                {symbol: "@134-mg", year: "1918", title: "134th Machine Gun Battalion", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        related: ["112-eng", "112-sig"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "112-eng": {
        name: "112th Engineers",
        origin: "1st Ohio Engineers",
        stages: [
          {symbol: "OH.48.eng.reg.1", year: "1917", title: "1st Ohio Engineers", sub: "Ohio National Guard", ref: source[2]},
          {symbol: "@112-eng", year: "1918", title: "112th Engineers", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Cleveland companies", "The regiment included companies descended from the Cleveland Grays and the Scots Guard. Recruiting brought the engineer battalion up to regimental strength. It sailed with the engineer train and landed at Brest on 5 July."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-112-eng-a",
            label: "Company A",
            station: "Cleveland · Ohio",
            group: "1st Battalion",
            info: description["1-112-eng-a"],
            history: "Ohio traces the company tradition to the Cleveland Grays. The Grays entered the state engineer battalion in May 1898.",
            stages: [
                {symbol: "OH.26.inf.co.", year: "1837", title: "Cleveland Grays", sub: "Cleveland · Ohio", ref: source[30]},
                {symbol: "OH.48.eng.co.A.1", year: "1917", title: "Company A", sub: "Ohio Engineers", ref: source[30]}
              ],
            ref: source[30]
          },
          {
            id: "1-112-eng-b",
            label: "Company B",
            station: "Cleveland · Ohio",
            group: "1st Battalion",
            info: description["1-112-eng-a"],
            history: "The Cleveland company later took the name Cleveland Grays. Its history records Civil War service with the 1st Ohio Volunteers.",
            stages: [
                {symbol: "OH.26.inf.co.", year: "1837", title: "City Guards", sub: "Cleveland · Ohio", ref: source[31]},
                {symbol: "OH.48.eng.co.B.1", year: "1917", title: "Company B", sub: "Ohio Engineers", ref: source[31]}
              ],
            ref: source[31]
          },
          {
            id: "1-112-eng-c",
            label: "Company C",
            station: "Cleveland · Ohio",
            group: "1st Battalion",
            info: description["1-112-eng-a"],
            history: "Company C served in the 10th Ohio Volunteer Infantry during the Spanish-American War before resuming state service.",
            stages: [
                {symbol: "OH.45.eng.co.C", year: "1898", title: "Cleveland Grays", sub: "Cleveland · Ohio", ref: source[32]},
                {symbol: "OH.48.eng.co.C.1", year: "1917", title: "Company C", sub: "Ohio Engineers", ref: source[32]}
              ],
            ref: source[32]
          },
          {
            id: "2-112-eng-d",
            label: "Company D",
            station: "Cleveland · Ohio",
            group: "2nd Battalion",
            info: description["1-112-eng-a"],
            history: "The Cleveland Scots Guard joined Ohio’s engineer battalion on 26 May 1902. Company D helped establish Camp Sheridan.",
            stages: [
                {symbol: "OH.45.eng.co.D", year: "1902", title: "Scots Guard", sub: "Cleveland · Ohio", ref: source[33]},
                {symbol: "OH.48.eng.co.D.1", year: "1917", title: "Company D", sub: "Ohio Engineers", ref: source[33]}
              ],
            ref: source[33]
          },
          {
            id: "2-112-eng-e",
            label: "Company E",
            station: "Cleveland · Ohio",
            group: "2nd Battalion",
            info: description["1-112-eng-a"],
            history: "Capt. Ralph R. White commanded Company E at its federal muster.",
            stages: [
                {symbol: "OH.48.eng.co.E", year: "5 Aug 1917", title: "Company E", sub: "Cleveland · Ohio", ref: source[34]}
              ],
            ref: source[34]
          },
          {
            id: "2-112-eng-f",
            label: "Company F",
            station: "Cleveland · Ohio",
            group: "2nd Battalion",
            info: description["1-112-eng-a"],
            history: "Company F formed as part of the expansion to regimental strength. Its early training took place at Gordon Park in Cleveland.",
            stages: [
                {symbol: "OH.48.eng.co.F", year: "5 Aug 1917", title: "Company F", sub: "Cleveland · Ohio", ref: source[35]}
              ],
            ref: source[35]
          }
        ],
        related: ["112-eng-train"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[30], "Ohio Guard · Engineer company histories"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "112-sig": {
        name: "112th Field Signal Battalion",
        origin: "1st Field Battalion",
        stages: [
          {symbol: "OH.48.sig.bn.1", year: "1917", title: "1st Field Battalion", sub: "Ohio Signal Corps", ref: source[2]},
          {symbol: "@112-sig", year: "1918", title: "112th Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Signal service", "Ohio’s field battalion became the 112th. Its men sailed with the 74th Brigade and the engineers on 22 June 1918 and landed at Brest on 5 July."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "112-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["112-sig-a"],
            stages: [
                {symbol: "@112-sig", year: "1918", title: "112th Field Signal Battalion", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "112-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["112-sig-b"],
            stages: [
                {symbol: "@112-sig", year: "1918", title: "112th Field Signal Battalion", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "112-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["112-sig-c"],
            stages: [
                {symbol: "@112-sig", year: "1918", title: "112th Field Signal Battalion", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["134-mg", "112-eng"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "Ohio division trains",
        stages: [
          {symbol: "OH.48.trn.unit", year: "1917", title: "Ohio division trains", sub: "Transport and medical services", ref: source[2]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "37th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Separate ports", "The military police arrived in Liverpool, the supply train at Birkenhead and the sanitary train at Glasgow. The ammunition train went to artillery training near Bordeaux."]
        ],
        rows: [],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[11], "Army War College · Training in France"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"]
        ]
      },
      "112-mp": {
        name: "112th Train Headquarters and Military Police",
        origin: "Headquarters and Military Police",
        stages: [
          {symbol: "OH.48.mp.unit", year: "1917", title: "Headquarters and Military Police", sub: "Ohio National Guard", ref: source[2]},
          {symbol: "@112-mp", year: "1918", title: "112th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Train headquarters", "Ohio’s headquarters and military police element became the 112th. The Army’s embarkation record places the military police at Liverpool in July."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "112-mp-1",
            label: "1st MP Company",
            station: "112th Train Headquarters and Military Police",
            group: "Military police",
            info: description["112-mp-1"],
            stages: [
                {symbol: "@112-mp", year: "1918", title: "112th Train Headquarters and Military Police", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "112-mp-2",
            label: "2nd MP Company",
            station: "112th Train Headquarters and Military Police",
            group: "Military police",
            info: description["112-mp-1"],
            stages: [
                {symbol: "@112-mp", year: "1918", title: "112th Train Headquarters and Military Police", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "112-ammo": {
        name: "112th Ammunition Train",
        origin: "Ohio Ammunition Train",
        stages: [
          {symbol: "OH.48.ammo.unit", year: "1917", title: "Ohio Ammunition Train", sub: "Ohio National Guard", ref: source[2]},
          {symbol: "@112-ammo", year: "1918", title: "112th Ammunition Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Supporting the guns", "The ammunition train trained with the 62nd Field Artillery Brigade at Camp de Souge in July. The train supported the 92nd Division at Marbache in October."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "112-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["112-ammo-a"],
            stages: [
                {symbol: "@112-ammo", year: "1918", title: "112th Ammunition Train", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "112-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["112-ammo-a"],
            stages: [
                {symbol: "@112-ammo", year: "1918", title: "112th Ammunition Train", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "112-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["112-ammo-a"],
            stages: [
                {symbol: "@112-ammo", year: "1918", title: "112th Ammunition Train", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "112-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["112-ammo-a"],
            stages: [
                {symbol: "@112-ammo", year: "1918", title: "112th Ammunition Train", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "112-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["112-ammo-e"],
            stages: [
                {symbol: "@112-ammo", year: "1918", title: "112th Ammunition Train", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "112-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["112-ammo-e"],
            stages: [
                {symbol: "@112-ammo", year: "1918", title: "112th Ammunition Train", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "112-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["112-ammo-g"],
            stages: [
                {symbol: "@112-ammo", year: "1918", title: "112th Ammunition Train", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[11], "Army War College · Training in France"],
          [source[23], "Army War College · Marbache"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "112-supply": {
        name: "112th Supply Train",
        origin: "Ohio Supply Train",
        stages: [
          {symbol: "OH.48.sup.unit", year: "1917", title: "Ohio Supply Train", sub: "Ohio National Guard", ref: source[2]},
          {symbol: "@112-supply", year: "1918", title: "112th Supply Train", sub: "Division trains", ref: source[0]},
          {symbol: "OH.48.sup.unit.37", year: "14 Nov 1921", title: "Quartermaster Train", sub: "37th Division", ref: source[36]},
          {symbol: "OH.48.sup.reg.112", year: "1 Apr 1936", title: "112th Quartermaster Regiment", sub: "Ohio National Guard", ref: source[36]}
        ],
        body: [
          ["From supply to quartermaster service", "The supply train landed at Birkenhead and went through Le Havre. After the Army demobilized it in April 1919 the Ohio Guard rebuilt the organization as the division quartermaster train."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "112-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["112-supply-a"],
            stages: [
                {symbol: "@112-supply", year: "1918", title: "112th Supply Train", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "112-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["112-supply-a"],
            stages: [
                {symbol: "@112-supply", year: "1918", title: "112th Supply Train", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "112-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["112-supply-a"],
            stages: [
                {symbol: "@112-supply", year: "1918", title: "112th Supply Train", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "112-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["112-supply-a"],
            stages: [
                {symbol: "@112-supply", year: "1918", title: "112th Supply Train", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "112-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["112-supply-a"],
            stages: [
                {symbol: "@112-supply", year: "1918", title: "112th Supply Train", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "112-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["112-supply-a"],
            stages: [
                {symbol: "@112-supply", year: "1918", title: "112th Supply Train", sub: "Parent unit · 37th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"],
          [source[36], "Quartermaster Train · 14 Nov 1921"]
        ]
      },
      "112-eng-train": {
        name: "112th Engineer Train",
        origin: "Ohio Engineer Train",
        stages: [
          {symbol: "OH.48.eng.unit", year: "Spring 1917", title: "Ohio Engineer Train", sub: "Cleveland · Ohio", ref: source[37]},
          {symbol: "@112-eng-train", year: "1918", title: "112th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Two chains of command", "The train mustered on 5 August with 166 men. The commander of trains directed it on the march, while the division engineer took command in action."]
        ],
        caption: "",
        rows: [
          {
            id: "112-eng-train-train",
            label: "Engineer Train",
            station: "Cleveland · Ohio",
            group: "Wartime organization",
            info: description["112-eng-train-train"],
            history: "The train mobilized separately from the engineer regiment on 14 July and entered federal service on 5 August 1917.",
            stages: [
                {symbol: "OH.48.eng.unit", year: "Spring 1917", title: "Ohio Engineer Train", sub: "Cleveland · Ohio", ref: source[37]}
              ],
            ref: source[37]
          }
        ],
        related: ["112-eng"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"],
          [source[37], "Ohio Engineer Train · Spring 1917"]
        ]
      },
      "112-san": {
        name: "112th Sanitary Train",
        origin: "Ohio Sanitary Train",
        stages: [
          {symbol: "OH.48.med.unit", year: "1917", title: "Ohio Sanitary Train", sub: "Four ambulance and four hospital companies", ref: source[6]},
          {symbol: "@112-san", year: "1918", title: "112th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Ohio’s medical companies", "Ohio added two ambulance companies and a fourth field hospital in 1917. The first and fourth ambulance companies took numbers in reverse order. The medical units reached Glasgow on 10 July 1918 and joined the division near Bourmont."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 148 and Field Hospital 148 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "112-san-amb-145",
            label: "Ambulance Co. 145",
            station: "Ohio medical service",
            group: "Ambulance companies",
            info: description["112-san-amb-145"],
            history: "Ohio’s Ambulance Company No. 4 became Ambulance Company 145 at Camp Sheridan.",
            stages: [
                {symbol: "OH.48.med.co.4", year: "1917", title: "Ohio Ambulance Company 4", sub: "Camp Sheridan · Alabama", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "112-san-amb-146",
            label: "Ambulance Co. 146",
            station: "Ohio medical service",
            group: "Ambulance companies",
            info: description["112-san-amb-145"],
            history: "Ohio’s Ambulance Company No. 2 became Ambulance Company 146 at Camp Sheridan. The unit had served at Fort Bliss in 1916–17.",
            stages: [
                {symbol: "OH.45.med.co.2", year: "1904", title: "2nd Company of Instruction", sub: "Ohio medical service", ref: source[38]},
                {symbol: "OH.48.med.co.2", year: "1917", title: "Ohio Ambulance Company 2", sub: "Camp Sheridan · Alabama", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "112-san-amb-147",
            label: "Ambulance Co. 147",
            station: "Ohio medical service",
            group: "Ambulance companies",
            info: description["112-san-amb-145"],
            history: "Ohio’s Ambulance Company No. 3 became Ambulance Company 147 at Camp Sheridan.",
            stages: [
                {symbol: "OH.48.med.co.3", year: "1917", title: "Ohio Ambulance Company 3", sub: "Camp Sheridan · Alabama", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "112-san-amb-148",
            label: "Ambulance Co. 148",
            station: "Ohio medical service",
            group: "Ambulance companies",
            info: description["112-san-amb-148"],
            history: "Ohio’s Ambulance Company No. 1 became Ambulance Company 148 at Camp Sheridan.",
            stages: [
                {symbol: "OH.48.med.co.1", year: "1917", title: "Ohio Ambulance Company 1", sub: "Camp Sheridan · Alabama", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "112-hosp-fh-145",
            label: "Field Hospital 145",
            station: "Ohio medical service",
            group: "Field hospitals",
            info: description["112-hosp-fh-145"],
            history: "Ohio’s Field Hospital No. 1 became Field Hospital 145 at Camp Sheridan.",
            stages: [
                {symbol: "OH.48.med.co.1", year: "1917", title: "Ohio Field Hospital 1", sub: "Camp Sheridan · Alabama", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "112-hosp-fh-146",
            label: "Field Hospital 146",
            station: "Ohio medical service",
            group: "Field hospitals",
            info: description["112-hosp-fh-145"],
            history: "Ohio’s Field Hospital No. 2 became Field Hospital 146 at Camp Sheridan.",
            stages: [
                {symbol: "OH.48.med.co.2", year: "1917", title: "Ohio Field Hospital 2", sub: "Camp Sheridan · Alabama", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "112-hosp-fh-147",
            label: "Field Hospital 147",
            station: "Ohio medical service",
            group: "Field hospitals",
            info: description["112-hosp-fh-145"],
            history: "Ohio’s Field Hospital No. 3 became Field Hospital 147 at Camp Sheridan.",
            stages: [
                {symbol: "OH.48.med.co.3", year: "1917", title: "Ohio Field Hospital 3", sub: "Camp Sheridan · Alabama", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "112-hosp-fh-148",
            label: "Field Hospital 148",
            station: "Ohio medical service",
            group: "Field hospitals",
            info: description["112-hosp-fh-148"],
            history: "Ohio’s Field Hospital No. 4 became Field Hospital 148 at Camp Sheridan.",
            stages: [
                {symbol: "OH.48.med.co.4", year: "1917", title: "Ohio Field Hospital 4", sub: "Camp Sheridan · Alabama", ref: source[6]}
              ],
            ref: source[6]
          }
        ],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"],
          [source[6], "Ohio Sanitary Train · 1917"],
          [source[39], "Army Medical Department · Sanitary train organization, chapter IV"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[40]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[40]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[40]}
              ],
            ref: source[40]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[40], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
