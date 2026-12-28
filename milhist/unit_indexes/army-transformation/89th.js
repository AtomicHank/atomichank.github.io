// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=413",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=417",
    /* 2 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=419",
    /* 3 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=293",
    /* 4 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=294",
    /* 5 */ "https://www.army.mil/MedalOfHonor/citations16.html",
    /* 6 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=415",
    /* 7 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 8 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 9 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=416",
    /* 10 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=368",
    /* 11 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=507",
    /* 12 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 13 */ "https://www.kancoll.org/books/dienst/353-chap30.html",
    /* 14 */ "https://www.kancoll.org/books/dienst/353-chap31.html",
    /* 15 */ "https://www.kancoll.org/books/dienst/353-chap23.html",
    /* 16 */ "https://www.kancoll.org/books/dienst/353-chap13.html",
    /* 17 */ "https://www.kancoll.org/books/dienst/353-chap20.html",
    /* 18 */ "https://www.kancoll.org/books/dienst/353-meuse.html",
    /* 19 */ "https://www.cmohs.org/recipients/harold-a-furlong",
    /* 20 */ "https://www.kancoll.org/books/dienst/",
    /* 21 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=369",
    /* 22 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=508",
    /* 23 */ "https://www.kansasmemory.gov/item/305174",
    /* 24 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 25 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter16/",
    /* 26 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter31/",
    /* 27 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 28 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "353-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "353-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "353-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-353-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "340-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "340-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-340-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-342-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "314-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "340-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-314-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "314-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "314-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "314-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "314-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "314-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "314-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "314-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "314-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "314-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "314-san-amb-353": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "314-san-amb-356": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "314-hosp-fh-353": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "314-hosp-fh-356": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 89,
    name: "89th Division",
    subtitle: "Middle West Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "177th Infantry Brigade", ["353-inf", "354-inf", "341-mg"]],
        ["brigade-2", "178th Infantry Brigade", ["355-inf", "356-inf", "342-mg"]],
        ["artillery", "164th Field Artillery Brigade", ["340-fa", "341-fa", "342-fa", "314-mortar"]],
        ["troop-title", "Division troops", ["340-mg", "314-eng", "314-sig"]],
        ["trains", "Division trains", ["314-mp", "314-ammo", "314-supply", "314-eng-train", "314-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "177th Brigade", "178th Brigade", "164th Artillery", "Division troops", "Trains"],
    notes: [
        "Fort Riley supplied many of the new officers. The draft area included Arizona, Colorado, Kansas, Missouri, Nebraska, New Mexico and South Dakota. After transfers to other divisions the Army rebuilt the 89th in May 1918.",
        "The first cards show the National Army mobilization. The Organized Reserve cards show headquarters after demobilization. Reserve stations identify the later headquarters. Wartime recruits often came from other places.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Army War College · Field service"],
        [source[2], "Army War College · Operations and return"],
        [source[3], "Clay · Division headquarters after the war"],
        [source[4], "Clay · Organized Reserve stations, 1922 and 1939"],
        [source[5], "U.S. Army · World War I Medal of Honor citations"],
        [source[6], "Army War College · Formation and movements"],
        [source[7], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Divisions/1918/89ID/patch.png",
    markers: {
      "hq": "../US%20Divisions/1918/89ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/89ID/units/brigade-1.png",
      "353-inf": "../US%20Divisions/1918/89ID/units/353-inf.png",
      "1-353-inf": "../US%20Divisions/1918/89ID/units/1-353.png",
      "2-353-inf": "../US%20Divisions/1918/89ID/units/2-353.png",
      "3-353-inf": "../US%20Divisions/1918/89ID/units/3-353.png",
      "354-inf": "../US%20Divisions/1918/89ID/units/354-inf.png",
      "1-354-inf": "../US%20Divisions/1918/89ID/units/1-354.png",
      "2-354-inf": "../US%20Divisions/1918/89ID/units/2-354.png",
      "3-354-inf": "../US%20Divisions/1918/89ID/units/3-354.png",
      "341-mg": "../US%20Divisions/1918/89ID/units/341-mg.png",
      "brigade-2": "../US%20Divisions/1918/89ID/units/brigade-2.png",
      "355-inf": "../US%20Divisions/1918/89ID/units/355-inf.png",
      "1-355-inf": "../US%20Divisions/1918/89ID/units/1-355.png",
      "2-355-inf": "../US%20Divisions/1918/89ID/units/2-355.png",
      "3-355-inf": "../US%20Divisions/1918/89ID/units/3-355.png",
      "356-inf": "../US%20Divisions/1918/89ID/units/356-inf.png",
      "1-356-inf": "../US%20Divisions/1918/89ID/units/1-356.png",
      "2-356-inf": "../US%20Divisions/1918/89ID/units/2-356.png",
      "3-356-inf": "../US%20Divisions/1918/89ID/units/3-356.png",
      "342-mg": "../US%20Divisions/1918/89ID/units/342-mg.png",
      "artillery": "../US%20Divisions/1918/89ID/units/artillery.png",
      "340-fa": "../US%20Divisions/1918/89ID/units/340-fa.png",
      "1-340-fa": "../US%20Divisions/1918/89ID/units/1-340-fa.png",
      "2-340-fa": "../US%20Divisions/1918/89ID/units/2-340-fa.png",
      "341-fa": "../US%20Divisions/1918/89ID/units/341-fa.png",
      "1-341-fa": "../US%20Divisions/1918/89ID/units/1-341-fa.png",
      "2-341-fa": "../US%20Divisions/1918/89ID/units/2-341-fa.png",
      "342-fa": "../US%20Divisions/1918/89ID/units/342-fa.png",
      "1-342-fa": "../US%20Divisions/1918/89ID/units/1-342-fa.png",
      "2-342-fa": "../US%20Divisions/1918/89ID/units/2-342-fa.png",
      "3-342-fa": "../US%20Divisions/1918/89ID/units/3-342-fa.png",
      "314-mortar": "../US%20Divisions/1918/89ID/units/314-mortar.png",
      "trains": "../US%20Divisions/1918/89ID/units/trains.png",
      "314-mp": "../US%20Divisions/1918/89ID/units/314-mp.png",
      "314-ammo": "../US%20Divisions/1918/89ID/units/314-ammo.png",
      "314-supply": "../US%20Divisions/1918/89ID/units/314-supply.png",
      "314-eng-train": "../US%20Divisions/1918/89ID/units/314-eng-train.png",
      "314-san": "../US%20Divisions/1918/89ID/units/314-san.png",
      "troop-title": "../US%20Divisions/1918/89ID/units/troop-title.png",
      "340-mg": "../US%20Divisions/1918/89ID/units/340-mg.png",
      "314-eng": "../US%20Divisions/1918/89ID/units/314-eng.png",
      "1-314-eng": "../US%20Divisions/1918/89ID/units/1-314-eng.png",
      "2-314-eng": "../US%20Divisions/1918/89ID/units/2-314-eng.png",
      "314-sig": "../US%20Divisions/1918/89ID/units/314-sig.png",
      "hq-troop": "../US%20Divisions/1918/89ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "89th Division",
        origin: "National Army",
        stages: [
          {symbol: "US.48.inf.div.89", year: "5 Aug 1917", title: "National Army", sub: "War Department authorization", ref: source[6]},
          {symbol: "US.48.hq.div.89", year: "27 Aug 1917", title: "89th Division", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@hq", year: "1918", title: "89th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "US.48.hq.div.89", year: "2 Sept 1921", title: "89th Division", sub: "Omaha, NE · Organized Reserve", ref: source[3]}
        ],
        body: [
          ["Mobilization", "Leonard Wood took command at Camp Funston. Fort Riley supplied many of the new officers. The draft area included Arizona, Colorado, Kansas, Missouri, Nebraska, New Mexico and South Dakota. After transfers to other divisions the Army rebuilt the 89th in May 1918."],
          ["Demobilization and return to the reserve", "The Army demobilized division headquarters on 12 June 1919 at Camp Funston. It reconstituted the division in the Organized Reserve on 24 June 1921. The Army allotted the reserve division to Nebraska, Kansas and South Dakota."],
          ["1918 order of battle", "The 89th Division fought at Saint-Mihiel with artillery from the 30th Division and French units. Its own 164th Field Artillery Brigade joined I Corps on 15 September 1918."]
        ],
        rows: [],
        links: [
          [source[3], "Clay · Interwar division history"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "Camp Funston · Kansas",
        stages: [
          {symbol: "US.48.hq.co.HQ.89", year: "1917", title: "Headquarters Troop", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "89th Division headquarters", ref: source[0]}
        ],
        body: [
          ["Headquarters service", "Headquarters moved from Lagney to Lucey in August. It reached Flirey on 12 September during the Saint-Mihiel attack."]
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
                {symbol: "US.48.hq.co.HQ.89", year: "1917", title: "Headquarters Troop", sub: "Camp Funston · Kansas", ref: source[6]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[9], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "177th Infantry Brigade",
        origin: "Camp Funston · Kansas",
        stages: [
          {symbol: "US.48.inf.bde.177", year: "1917", title: "177th Infantry Brigade", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@brigade-1", year: "1918", title: "177th Infantry Brigade", sub: "89th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.177", year: "1922", title: "177th Brigade", sub: "La Harpe, KS · Organized Reserve", ref: source[10]}
        ],
        body: [
          ["Saint-Mihiel", "The 340th Field Artillery returned on 15 September to support this brigade in the final phase of the attack."],
          ["1918 organization", "353rd Infantry, 354th Infantry and the 341st Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[10], "177th Brigade · 1922"]
        ]
      },
      "353-inf": {
        name: "353rd Infantry",
        origin: "Camp Funston · Kansas",
        stages: [
          {symbol: "US.48.inf.reg.353", year: "1917", title: "353rd Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@353-inf", year: "1918", title: "353rd Infantry", sub: "177th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.353", year: "1921", title: "353rd Infantry", sub: "Winfield, KS · Organized Reserve", ref: source[11]}
        ],
        body: [
          ["Bois de Bantheville", "Company M fought through machine gun fire on 1 November. Its Lieutenant Harold Furlong received the Medal of Honor for his actions that day."],
          ["Reserve battalions", "The Army reconstituted the regiment in the Organized Reserve in 1921. Regimental headquarters opened in Winfield. In numerical order the three battalion headquarters were in Pittsburg, Wichita and Fort Dodge."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "353-inf-hq",
            label: "HQ Company",
            station: "353rd Infantry",
            group: "Regimental companies",
            info: description["353-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.353", year: "1917", title: "353rd Infantry", sub: "Camp Funston · Kansas", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "353-inf-mg",
            label: "Machine Gun Company",
            station: "Manois · France",
            group: "Regimental companies",
            info: description["353-inf-mg"],
            history: "The regimental machine gun company left Camp Funston by rail on 25 May 1918 and reached Manois on 24 June. It later supported the 3rd Battalion at Bantheville Woods.",
            stages: [
                {symbol: "US.48.inf.reg.353", year: "1917", title: "353rd Infantry", sub: "Camp Funston · Kansas", ref: source[6]}
              ],
            ref: source[13]
          },
          {
            id: "353-inf-supply",
            label: "Supply Company",
            station: "Bouillonville · France",
            group: "Regimental companies",
            info: description["353-inf-supply"],
            history: "The supply company assembled its train at Bouillonville and used the town as its base during the Saint-Mihiel operation.",
            stages: [
                {symbol: "US.48.inf.reg.353", year: "1917", title: "353rd Infantry", sub: "Camp Funston · Kansas", ref: source[6]}
              ],
            ref: source[14]
          },
          {
            id: "1-353-a",
            label: "Company A",
            station: "Stenay · France",
            group: "1st Battalion",
            info: description["1-353-a"],
            history: "The company crossed the Meuse on 11 November 1918. Before the armistice took effect at 11 a.m., its outposts held the high ground above Stenay.",
            stages: [
                {symbol: "US.48.inf.reg.353", year: "1917", title: "353rd Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@1-353-inf", year: "1918", title: "1st Battalion", sub: "353rd Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-353-b",
            label: "Company B",
            station: "Mort Mare Woods",
            group: "1st Battalion",
            info: description["1-353-a"],
            history: "At Saint-Mihiel the 1st Battalion assigned Company B and two neighboring companies to protect the left flank and clear Mort Mare Woods.",
            stages: [
                {symbol: "US.48.inf.reg.353", year: "1917", title: "353rd Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@1-353-inf", year: "1918", title: "1st Battalion", sub: "353rd Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-353-c",
            label: "Company C",
            station: "Mort Mare Woods",
            group: "1st Battalion",
            info: description["1-353-a"],
            history: "At Saint-Mihiel the 1st Battalion assigned Company C and two neighboring companies to protect the left flank and clear Mort Mare Woods.",
            stages: [
                {symbol: "US.48.inf.reg.353", year: "1917", title: "353rd Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@1-353-inf", year: "1918", title: "1st Battalion", sub: "353rd Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-353-d",
            label: "Company D",
            station: "Mort Mare Woods",
            group: "1st Battalion",
            info: description["1-353-a"],
            history: "At Saint-Mihiel the 1st Battalion assigned Company D and two neighboring companies to protect the left flank and clear Mort Mare Woods.",
            stages: [
                {symbol: "US.48.inf.reg.353", year: "1917", title: "353rd Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@1-353-inf", year: "1918", title: "1st Battalion", sub: "353rd Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-353-e",
            label: "Company E",
            station: "Saint-Mihiel",
            group: "2nd Battalion",
            info: description["1-353-a"],
            history: "Company E formed part of the 2nd Battalion’s first assault wave on 12 September 1918. Companies G and H followed in support.",
            stages: [
                {symbol: "US.48.inf.reg.353", year: "1917", title: "353rd Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@2-353-inf", year: "1918", title: "2nd Battalion", sub: "353rd Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-353-f",
            label: "Company F",
            station: "Saint-Mihiel",
            group: "2nd Battalion",
            info: description["1-353-a"],
            history: "Company F formed part of the 2nd Battalion’s first assault wave on 12 September 1918. Companies G and H followed in support.",
            stages: [
                {symbol: "US.48.inf.reg.353", year: "1917", title: "353rd Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@2-353-inf", year: "1918", title: "2nd Battalion", sub: "353rd Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-353-g",
            label: "Company G",
            station: "Bantheville Woods",
            group: "2nd Battalion",
            info: description["1-353-a"],
            history: "The regiment temporarily attached Company G to the 3rd Battalion after the 1st Battalion reached the edge of Bantheville Woods.",
            stages: [
                {symbol: "US.48.inf.reg.353", year: "1917", title: "353rd Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@2-353-inf", year: "1918", title: "2nd Battalion", sub: "353rd Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-353-h",
            label: "Company H",
            station: "Bantheville Woods",
            group: "2nd Battalion",
            info: description["1-353-a"],
            history: "The regiment temporarily attached Company H to the 3rd Battalion after the 1st Battalion reached the edge of Bantheville Woods.",
            stages: [
                {symbol: "US.48.inf.reg.353", year: "1917", title: "353rd Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@2-353-inf", year: "1918", title: "2nd Battalion", sub: "353rd Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-353-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.353", year: "1917", title: "353rd Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@3-353-inf", year: "1918", title: "3rd Battalion", sub: "353rd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-353-k",
            label: "Company K",
            station: "Barricourt Woods",
            group: "3rd Battalion",
            info: description["1-353-a"],
            history: "On 1 November 1918 an artillery barrage halted Companies K and L for twenty minutes near the woods of Barricourt and Andevanne.",
            stages: [
                {symbol: "US.48.inf.reg.353", year: "1917", title: "353rd Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@3-353-inf", year: "1918", title: "3rd Battalion", sub: "353rd Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "3-353-l",
            label: "Company L",
            station: "Barricourt Woods",
            group: "3rd Battalion",
            info: description["1-353-a"],
            history: "On 1 November 1918 an artillery barrage halted Companies K and L for twenty minutes near the woods of Barricourt and Andevanne.",
            stages: [
                {symbol: "US.48.inf.reg.353", year: "1917", title: "353rd Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@3-353-inf", year: "1918", title: "3rd Battalion", sub: "353rd Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "3-353-m",
            label: "Company M",
            station: "Bois de Bantheville",
            group: "3rd Battalion",
            info: description["1-353-a"],
            history: "Lieutenant Harold Furlong fought here with Company M during the attack on 1 November.",
            stages: [
                {symbol: "US.48.inf.reg.353", year: "1917", title: "353rd Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@3-353-inf", year: "1918", title: "3rd Battalion", sub: "353rd Infantry", ref: source[0]}
              ],
            ref: source[19]
          }
        ],
        related: ["354-inf", "341-mg"],
        links: [
          [source[19], "Medal of Honor Society · Harold Furlong"],
          [source[11], "Clay · Regimental and battalion stations"],
          [source[20], "Dienst · History of the 353rd Infantry"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "354-inf": {
        name: "354th Infantry",
        origin: "Camp Funston · Kansas",
        stages: [
          {symbol: "US.48.inf.reg.354", year: "1917", title: "354th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@354-inf", year: "1918", title: "354th Infantry", sub: "177th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.354", year: "1921", title: "354th Infantry", sub: "Manhattan, KS · Organized Reserve", ref: source[11]}
        ],
        body: [
          ["177th Brigade", "The regiment shared a brigade with the 353rd. At Saint-Mihiel the brigade received support from the returning 340th Field Artillery on 15 September."],
          ["Reserve battalions", "The Army reconstituted the regiment in the Organized Reserve in 1921. Regimental headquarters opened in Manhattan. In numerical order the three battalion headquarters were in Olathe, Leavenworth and Salina."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "354-inf-hq",
            label: "HQ Company",
            station: "354th Infantry",
            group: "Regimental companies",
            info: description["353-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.354", year: "1917", title: "354th Infantry", sub: "Camp Funston · Kansas", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "354-inf-mg",
            label: "Machine Gun Company",
            station: "354th Infantry",
            group: "Regimental companies",
            info: description["353-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.354", year: "1917", title: "354th Infantry", sub: "Camp Funston · Kansas", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "354-inf-supply",
            label: "Supply Company",
            station: "354th Infantry",
            group: "Regimental companies",
            info: description["353-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.354", year: "1917", title: "354th Infantry", sub: "Camp Funston · Kansas", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "1-354-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.354", year: "1917", title: "354th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@1-354-inf", year: "1918", title: "1st Battalion", sub: "354th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-354-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.354", year: "1917", title: "354th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@1-354-inf", year: "1918", title: "1st Battalion", sub: "354th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-354-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.354", year: "1917", title: "354th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@1-354-inf", year: "1918", title: "1st Battalion", sub: "354th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-354-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.354", year: "1917", title: "354th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@1-354-inf", year: "1918", title: "1st Battalion", sub: "354th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-354-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.354", year: "1917", title: "354th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@2-354-inf", year: "1918", title: "2nd Battalion", sub: "354th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-354-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.354", year: "1917", title: "354th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@2-354-inf", year: "1918", title: "2nd Battalion", sub: "354th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-354-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.354", year: "1917", title: "354th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@2-354-inf", year: "1918", title: "2nd Battalion", sub: "354th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-354-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.354", year: "1917", title: "354th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@2-354-inf", year: "1918", title: "2nd Battalion", sub: "354th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-354-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.354", year: "1917", title: "354th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@3-354-inf", year: "1918", title: "3rd Battalion", sub: "354th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-354-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.354", year: "1917", title: "354th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@3-354-inf", year: "1918", title: "3rd Battalion", sub: "354th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-354-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.354", year: "1917", title: "354th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@3-354-inf", year: "1918", title: "3rd Battalion", sub: "354th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-354-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.354", year: "1917", title: "354th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@3-354-inf", year: "1918", title: "3rd Battalion", sub: "354th Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["353-inf", "341-mg"],
        links: [
          [source[1], "Army War College · Service record"],
          [source[11], "Clay · Regimental and battalion stations"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "341-mg": {
        name: "341st Machine Gun Battalion",
        origin: "Camp Funston · Kansas",
        stages: [
          {symbol: "US.48.mg.bn.341", year: "1917", title: "341st Machine Gun Battalion", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@341-mg", year: "1918", title: "341st Machine Gun Battalion", sub: "177th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["177th Brigade", "The battalion provided the 177th Brigade with four companies of machine guns in addition to the machine gun companies in the 353rd and 354th."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "341-mg-a",
            label: "Company A",
            station: "341st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["353-inf-mg"],
            stages: [
                {symbol: "@341-mg", year: "1918", title: "341st Machine Gun Battalion", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "341-mg-b",
            label: "Company B",
            station: "341st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["353-inf-mg"],
            stages: [
                {symbol: "@341-mg", year: "1918", title: "341st Machine Gun Battalion", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "341-mg-c",
            label: "Company C",
            station: "Meuse-Argonne",
            group: "Machine gun companies",
            info: description["353-inf-mg"],
            history: "The 353rd Infantry assigned Company C of the 341st to accompany its 2nd Battalion. The regiment’s own machine gun company supported the 3rd Battalion.",
            stages: [
                {symbol: "@341-mg", year: "1918", title: "341st Machine Gun Battalion", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "341-mg-d",
            label: "Company D",
            station: "341st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["353-inf-mg"],
            stages: [
                {symbol: "@341-mg", year: "1918", title: "341st Machine Gun Battalion", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["353-inf", "354-inf"],
        links: [
          [source[0], "Army War College · Service record"],
          [source[20], "Dienst · History of the 353rd Infantry"],
          [source[6], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "178th Infantry Brigade",
        origin: "Camp Funston · Kansas",
        stages: [
          {symbol: "US.48.inf.bde.178", year: "1917", title: "178th Infantry Brigade", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@brigade-2", year: "1918", title: "178th Infantry Brigade", sub: "89th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.178", year: "1922", title: "178th Brigade", sub: "Omaha, NE · Organized Reserve", ref: source[21]}
        ],
        body: [
          ["Return from Germany", "After occupation duty, brigade headquarters demobilized at Camp Taylor on 8 June 1919."],
          ["1918 organization", "355th Infantry, 356th Infantry and the 342nd Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[2], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[21], "178th Brigade · 1922"]
        ]
      },
      "355-inf": {
        name: "355th Infantry",
        origin: "Camp Funston · Kansas",
        stages: [
          {symbol: "US.48.inf.reg.355", year: "1917", title: "355th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@355-inf", year: "1918", title: "355th Infantry", sub: "178th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.355", year: "1921", title: "355th Infantry", sub: "Omaha, NE · Organized Reserve", ref: source[22]}
        ],
        body: [
          ["178th Brigade", "A wartime panorama in the Kansas Historical Society collection preserves a view of the first platoon of Company M."],
          ["Reserve battalions", "The Army reconstituted the regiment in the Organized Reserve in 1921. Regimental headquarters opened in Omaha. In numerical order the three battalion headquarters were in Omaha, Lincoln and Hastings."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "355-inf-hq",
            label: "HQ Company",
            station: "355th Infantry",
            group: "Regimental companies",
            info: description["353-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.355", year: "1917", title: "355th Infantry", sub: "Camp Funston · Kansas", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "355-inf-mg",
            label: "Machine Gun Company",
            station: "355th Infantry",
            group: "Regimental companies",
            info: description["353-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.355", year: "1917", title: "355th Infantry", sub: "Camp Funston · Kansas", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "355-inf-supply",
            label: "Supply Company",
            station: "355th Infantry",
            group: "Regimental companies",
            info: description["353-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.355", year: "1917", title: "355th Infantry", sub: "Camp Funston · Kansas", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "1-355-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.355", year: "1917", title: "355th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@1-355-inf", year: "1918", title: "1st Battalion", sub: "355th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-355-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.355", year: "1917", title: "355th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@1-355-inf", year: "1918", title: "1st Battalion", sub: "355th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-355-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.355", year: "1917", title: "355th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@1-355-inf", year: "1918", title: "1st Battalion", sub: "355th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-355-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.355", year: "1917", title: "355th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@1-355-inf", year: "1918", title: "1st Battalion", sub: "355th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-355-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.355", year: "1917", title: "355th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@2-355-inf", year: "1918", title: "2nd Battalion", sub: "355th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-355-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.355", year: "1917", title: "355th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@2-355-inf", year: "1918", title: "2nd Battalion", sub: "355th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-355-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.355", year: "1917", title: "355th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@2-355-inf", year: "1918", title: "2nd Battalion", sub: "355th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-355-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.355", year: "1917", title: "355th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@2-355-inf", year: "1918", title: "2nd Battalion", sub: "355th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-355-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.355", year: "1917", title: "355th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@3-355-inf", year: "1918", title: "3rd Battalion", sub: "355th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-355-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.355", year: "1917", title: "355th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@3-355-inf", year: "1918", title: "3rd Battalion", sub: "355th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-355-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.355", year: "1917", title: "355th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@3-355-inf", year: "1918", title: "3rd Battalion", sub: "355th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-355-m",
            label: "Company M",
            station: "1st Platoon photograph",
            group: "3rd Battalion",
            info: description["1-353-a"],
            history: "The Kansas Historical Society preserves a panorama of the company’s first platoon.",
            stages: [
                {symbol: "US.48.inf.reg.355", year: "1917", title: "355th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@3-355-inf", year: "1918", title: "3rd Battalion", sub: "355th Infantry", ref: source[0]}
              ],
            ref: source[23]
          }
        ],
        related: ["356-inf", "342-mg"],
        links: [
          [source[23], "Kansas Historical Society · 1st Platoon, Company M"],
          [source[22], "Clay · Regimental and battalion stations"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "356-inf": {
        name: "356th Infantry",
        origin: "Camp Funston · Kansas",
        stages: [
          {symbol: "US.48.inf.reg.356", year: "1917", title: "356th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@356-inf", year: "1918", title: "356th Infantry", sub: "178th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.356", year: "1921", title: "356th Infantry", sub: "Watertown, SD · Organized Reserve", ref: source[22]}
        ],
        body: [
          ["Meuse crossing", "Two men from different companies, David Barkley and M. Waldo Hatler, received the Medal of Honor for reconnaissance across the Meuse near Pouilly in November."],
          ["Reserve battalions", "The Army reconstituted the regiment in the Organized Reserve in 1921. Regimental headquarters opened in Watertown. In numerical order the three battalion headquarters were in Webster, Sioux Falls and Rapid City."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "356-inf-hq",
            label: "HQ Company",
            station: "356th Infantry",
            group: "Regimental companies",
            info: description["353-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.356", year: "1917", title: "356th Infantry", sub: "Camp Funston · Kansas", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "356-inf-mg",
            label: "Machine Gun Company",
            station: "356th Infantry",
            group: "Regimental companies",
            info: description["353-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.356", year: "1917", title: "356th Infantry", sub: "Camp Funston · Kansas", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "356-inf-supply",
            label: "Supply Company",
            station: "356th Infantry",
            group: "Regimental companies",
            info: description["353-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.356", year: "1917", title: "356th Infantry", sub: "Camp Funston · Kansas", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "1-356-a",
            label: "Company A",
            station: "Pouilly · November",
            group: "1st Battalion",
            info: description["1-353-a"],
            history: "David Barkley served in this company during a reconnaissance crossing of the Meuse near Pouilly.",
            stages: [
                {symbol: "US.48.inf.reg.356", year: "1917", title: "356th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@1-356-inf", year: "1918", title: "1st Battalion", sub: "356th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "1-356-b",
            label: "Company B",
            station: "Pouilly · November",
            group: "1st Battalion",
            info: description["1-353-a"],
            history: "M. Waldo Hatler served in this company during a reconnaissance crossing of the Meuse near Pouilly.",
            stages: [
                {symbol: "US.48.inf.reg.356", year: "1917", title: "356th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@1-356-inf", year: "1918", title: "1st Battalion", sub: "356th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "1-356-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.356", year: "1917", title: "356th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@1-356-inf", year: "1918", title: "1st Battalion", sub: "356th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-356-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.356", year: "1917", title: "356th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@1-356-inf", year: "1918", title: "1st Battalion", sub: "356th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-356-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.356", year: "1917", title: "356th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@2-356-inf", year: "1918", title: "2nd Battalion", sub: "356th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-356-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.356", year: "1917", title: "356th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@2-356-inf", year: "1918", title: "2nd Battalion", sub: "356th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-356-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.356", year: "1917", title: "356th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@2-356-inf", year: "1918", title: "2nd Battalion", sub: "356th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-356-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.356", year: "1917", title: "356th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@2-356-inf", year: "1918", title: "2nd Battalion", sub: "356th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-356-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.356", year: "1917", title: "356th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@3-356-inf", year: "1918", title: "3rd Battalion", sub: "356th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-356-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.356", year: "1917", title: "356th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@3-356-inf", year: "1918", title: "3rd Battalion", sub: "356th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-356-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.356", year: "1917", title: "356th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@3-356-inf", year: "1918", title: "3rd Battalion", sub: "356th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-356-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-353-a"],
            stages: [
                {symbol: "US.48.inf.reg.356", year: "1917", title: "356th Infantry", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@3-356-inf", year: "1918", title: "3rd Battalion", sub: "356th Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["355-inf", "342-mg"],
        links: [
          [source[5], "U.S. Army · Medal of Honor citations"],
          [source[22], "Clay · Regimental and battalion stations"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "342-mg": {
        name: "342nd Machine Gun Battalion",
        origin: "Camp Funston · Kansas",
        stages: [
          {symbol: "US.48.mg.bn.342", year: "1917", title: "342nd Machine Gun Battalion", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@342-mg", year: "1918", title: "342nd Machine Gun Battalion", sub: "178th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["178th Brigade", "The battalion served with the 355th and 356th. Brigade headquarters returned to Camp Taylor in June 1919."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "342-mg-a",
            label: "Company A",
            station: "342nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["353-inf-mg"],
            stages: [
                {symbol: "@342-mg", year: "1918", title: "342nd Machine Gun Battalion", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "342-mg-b",
            label: "Company B",
            station: "342nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["353-inf-mg"],
            stages: [
                {symbol: "@342-mg", year: "1918", title: "342nd Machine Gun Battalion", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "342-mg-c",
            label: "Company C",
            station: "342nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["353-inf-mg"],
            stages: [
                {symbol: "@342-mg", year: "1918", title: "342nd Machine Gun Battalion", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "342-mg-d",
            label: "Company D",
            station: "342nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["353-inf-mg"],
            stages: [
                {symbol: "@342-mg", year: "1918", title: "342nd Machine Gun Battalion", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["355-inf", "356-inf"],
        links: [
          [source[2], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "164th Field Artillery Brigade",
        origin: "Camp Funston · Kansas",
        stages: [
          {symbol: "US.48.art.bde.164", year: "1917", title: "164th Field Artillery Brigade", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@artillery", year: "1918", title: "164th Field Artillery Brigade", sub: "89th Division", ref: source[0]},
          {symbol: "US.48.art.bde.164", year: "1922", title: "164th Field Artillery Brigade", sub: "Topeka, KS · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["Detached service", "The brigade trained at Camp de Souge. It later supported the 37th and 28th Divisions on the Pannes and Thiaucourt fronts before returning to the 89th on 2 December."],
          ["1918 organization", "340th Field Artillery, 341st Field Artillery, 342nd Field Artillery and the 314th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[2], "Army War College · Service record"],
          [source[1], "Army War College · Artillery training"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[4], "164th Field Artillery Brigade · 1922"]
        ]
      },
      "340-fa": {
        name: "340th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.reg.340", year: "1917", title: "340th Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@340-fa", year: "1918", title: "340th Field Artillery", sub: "75 mm guns · 164th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.340", year: "1922", title: "340th Field Artillery", sub: "Topeka, KS · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["Support for the 177th", "The regiment rejoined the division on 15 September to support the 177th Infantry Brigade during the last days of the Saint-Mihiel operation."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "340-fa-hq",
            label: "HQ Company",
            station: "340th Field Artillery",
            group: "Regimental companies",
            info: description["340-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.340", year: "1917", title: "340th Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]}
              ],
            ref: source[24]
          },
          {
            id: "340-fa-supply",
            label: "Supply Company",
            station: "340th Field Artillery",
            group: "Regimental companies",
            info: description["340-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.340", year: "1917", title: "340th Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]}
              ],
            ref: source[24]
          },
          {
            id: "1-340-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-340-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.340", year: "1917", title: "340th Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@1-340-fa", year: "1918", title: "1st Battalion", sub: "340th Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "1-340-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-340-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.340", year: "1917", title: "340th Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@1-340-fa", year: "1918", title: "1st Battalion", sub: "340th Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "1-340-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-340-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.340", year: "1917", title: "340th Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@1-340-fa", year: "1918", title: "1st Battalion", sub: "340th Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "2-340-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-340-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.340", year: "1917", title: "340th Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@2-340-fa", year: "1918", title: "2nd Battalion", sub: "340th Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "2-340-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-340-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.340", year: "1917", title: "340th Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@2-340-fa", year: "1918", title: "2nd Battalion", sub: "340th Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "2-340-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-340-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.340", year: "1917", title: "340th Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@2-340-fa", year: "1918", title: "2nd Battalion", sub: "340th Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          }
        ],
        related: ["341-fa", "342-fa", "314-mortar"],
        links: [
          [source[1], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[24], "AEF organization tables · 1918"],
          [source[4], "340th Field Artillery · 1922"]
        ]
      },
      "341-fa": {
        name: "341st Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.reg.341", year: "1917", title: "341st Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@341-fa", year: "1918", title: "341st Field Artillery", sub: "75 mm guns · 164th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.341", year: "1922", title: "341st Field Artillery", sub: "Omaha, NE · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["Second light regiment", "The 341st trained at Camp de Souge. The 340th returned first at Saint-Mihiel and the rest of the brigade rejoined the 89th on 19 September."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "341-fa-hq",
            label: "HQ Company",
            station: "341st Field Artillery",
            group: "Regimental companies",
            info: description["340-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.341", year: "1917", title: "341st Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]}
              ],
            ref: source[24]
          },
          {
            id: "341-fa-supply",
            label: "Supply Company",
            station: "341st Field Artillery",
            group: "Regimental companies",
            info: description["340-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.341", year: "1917", title: "341st Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]}
              ],
            ref: source[24]
          },
          {
            id: "1-341-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-340-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.341", year: "1917", title: "341st Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@1-341-fa", year: "1918", title: "1st Battalion", sub: "341st Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "1-341-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-340-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.341", year: "1917", title: "341st Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@1-341-fa", year: "1918", title: "1st Battalion", sub: "341st Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "1-341-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-340-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.341", year: "1917", title: "341st Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@1-341-fa", year: "1918", title: "1st Battalion", sub: "341st Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "2-341-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-340-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.341", year: "1917", title: "341st Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@2-341-fa", year: "1918", title: "2nd Battalion", sub: "341st Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "2-341-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-340-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.341", year: "1917", title: "341st Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@2-341-fa", year: "1918", title: "2nd Battalion", sub: "341st Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "2-341-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-340-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.341", year: "1917", title: "341st Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@2-341-fa", year: "1918", title: "2nd Battalion", sub: "341st Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          }
        ],
        related: ["340-fa", "342-fa", "314-mortar"],
        links: [
          [source[1], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[24], "AEF organization tables · 1918"],
          [source[4], "341st Field Artillery · 1922"]
        ]
      },
      "342-fa": {
        name: "342nd Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "US.48.art.reg.342", year: "1917", title: "342nd Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@342-fa", year: "1918", title: "342nd Field Artillery", sub: "155 mm howitzers · 164th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.342", year: "1922", title: "342nd Field Artillery", sub: "Lincoln, NE · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["Heavy artillery", "The brigade took the 342nd to Camp de Souge in August. The regiment supplied the heavy batteries in a brigade that later served two other divisions."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "342-fa-hq",
            label: "HQ Company",
            station: "342nd Field Artillery",
            group: "Regimental companies",
            info: description["340-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.342", year: "1917", title: "342nd Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]}
              ],
            ref: source[24]
          },
          {
            id: "342-fa-supply",
            label: "Supply Company",
            station: "342nd Field Artillery",
            group: "Regimental companies",
            info: description["340-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.342", year: "1917", title: "342nd Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]}
              ],
            ref: source[24]
          },
          {
            id: "1-342-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-342-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.342", year: "1917", title: "342nd Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@1-342-fa", year: "1918", title: "1st Battalion", sub: "342nd Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "1-342-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-342-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.342", year: "1917", title: "342nd Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@1-342-fa", year: "1918", title: "1st Battalion", sub: "342nd Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "2-342-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-342-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.342", year: "1917", title: "342nd Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@2-342-fa", year: "1918", title: "2nd Battalion", sub: "342nd Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "2-342-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-342-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.342", year: "1917", title: "342nd Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@2-342-fa", year: "1918", title: "2nd Battalion", sub: "342nd Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "3-342-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-342-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.342", year: "1917", title: "342nd Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@3-342-fa", year: "1918", title: "3rd Battalion", sub: "342nd Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          },
          {
            id: "3-342-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-342-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.342", year: "1917", title: "342nd Field Artillery", sub: "Camp Funston · Kansas", ref: source[6]},
                {symbol: "@3-342-fa", year: "1918", title: "3rd Battalion", sub: "342nd Field Artillery", ref: source[0]}
              ],
            ref: source[24]
          }
        ],
        related: ["340-fa", "341-fa", "314-mortar"],
        links: [
          [source[1], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[24], "AEF organization tables · 1918"],
          [source[4], "342nd Field Artillery · 1922"]
        ]
      },
      "314-mortar": {
        name: "314th Trench Mortar Battery",
        origin: "Camp Funston · Kansas",
        stages: [
          {symbol: "US.48.art.co.314", year: "1917", title: "314th Trench Mortar Battery", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@314-mortar", year: "1918", title: "314th Trench Mortar Battery", sub: "164th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Return through Saint-Nazaire", "The mortar battery left for the United States on 28 February 1919. The main body of the division remained in Europe until May."]
        ],
        caption: "",
        rows: [
          {
            id: "314-mortar-battery",
            label: "Mortar Battery",
            station: "164th Field Artillery Brigade",
            group: "Wartime organization",
            info: description["314-mortar-battery"],
            stages: [
                {symbol: "US.48.art.co.314", year: "1917", title: "314th Trench Mortar Battery", sub: "Camp Funston · Kansas", ref: source[6]}
              ],
            ref: source[24]
          }
        ],
        related: ["340-fa", "341-fa", "342-fa"],
        links: [
          [source[2], "Army War College · Service record"],
          [source[1], "Army War College · Artillery training"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[24], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "89th Division headquarters",
        stages: [
          {symbol: "US.48.hq.div.89", year: "1917", title: "89th Division headquarters", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "89th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Division troops", "The 340th Machine Gun Battalion, 314th Engineers and 314th Field Signal Battalion served directly under the division. The engineer train traveled with the regiment on the return voyage."]
        ],
        rows: [],
        links: [
          [source[2], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"]
        ]
      },
      "340-mg": {
        name: "340th Machine Gun Battalion",
        origin: "Camp Funston · Kansas",
        stages: [
          {symbol: "US.48.mg.bn.340", year: "1917", title: "340th Machine Gun Battalion", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@340-mg", year: "1918", title: "340th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Division machine guns", "The 340th belonged to the division commander. The 341st and 342nd served with the two infantry brigades."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "340-mg-a",
            label: "Company A",
            station: "340th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["340-mg-a"],
            stages: [
                {symbol: "@340-mg", year: "1918", title: "340th Machine Gun Battalion", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "340-mg-b",
            label: "Company B",
            station: "340th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["340-mg-a"],
            stages: [
                {symbol: "@340-mg", year: "1918", title: "340th Machine Gun Battalion", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["314-eng", "314-sig"],
        links: [
          [source[0], "Army War College · Service record"],
          [source[6], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "314-eng": {
        name: "314th Engineers",
        origin: "Camp Funston · Kansas",
        stages: [
          {symbol: "US.48.eng.reg.314", year: "1917", title: "314th Engineers", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@314-eng", year: "1918", title: "314th Engineers", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.eng.reg.314", year: "1922", title: "314th Engineers", sub: "Lawrence, KS · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["Regiment and train", "The engineers and their train sailed together from Saint-Nazaire on 13 May 1919. The main body of the division had begun moving to Brest eight days earlier."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-314-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-314-eng-a"],
            stages: [
                {symbol: "@314-eng", year: "1918", title: "314th Engineers", sub: "Parent unit · 89th Division", ref: source[0]},
                {symbol: "@1-314-eng", year: "1918", title: "1st Battalion", sub: "314th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-314-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-314-eng-a"],
            stages: [
                {symbol: "@314-eng", year: "1918", title: "314th Engineers", sub: "Parent unit · 89th Division", ref: source[0]},
                {symbol: "@1-314-eng", year: "1918", title: "1st Battalion", sub: "314th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-314-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-314-eng-a"],
            stages: [
                {symbol: "@314-eng", year: "1918", title: "314th Engineers", sub: "Parent unit · 89th Division", ref: source[0]},
                {symbol: "@1-314-eng", year: "1918", title: "1st Battalion", sub: "314th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-314-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-314-eng-a"],
            stages: [
                {symbol: "@314-eng", year: "1918", title: "314th Engineers", sub: "Parent unit · 89th Division", ref: source[0]},
                {symbol: "@2-314-eng", year: "1918", title: "2nd Battalion", sub: "314th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-314-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-314-eng-a"],
            stages: [
                {symbol: "@314-eng", year: "1918", title: "314th Engineers", sub: "Parent unit · 89th Division", ref: source[0]},
                {symbol: "@2-314-eng", year: "1918", title: "2nd Battalion", sub: "314th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-314-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-314-eng-a"],
            stages: [
                {symbol: "@314-eng", year: "1918", title: "314th Engineers", sub: "Parent unit · 89th Division", ref: source[0]},
                {symbol: "@2-314-eng", year: "1918", title: "2nd Battalion", sub: "314th Engineers", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["314-eng-train"],
        links: [
          [source[2], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"],
          [source[4], "314th Engineers · 1922"]
        ]
      },
      "314-sig": {
        name: "314th Field Signal Battalion",
        origin: "Camp Funston · Kansas",
        stages: [
          {symbol: "US.48.sig.bn.314", year: "1917", title: "314th Field Signal Battalion", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@314-sig", year: "1918", title: "314th Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Field communications", "The signal battalion served the division as headquarters shifted from the Lucey sector to Saint-Mihiel. Its radio and wire companies worked alongside the outpost company."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "314-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["314-sig-a"],
            stages: [
                {symbol: "@314-sig", year: "1918", title: "314th Field Signal Battalion", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "314-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["314-sig-b"],
            stages: [
                {symbol: "@314-sig", year: "1918", title: "314th Field Signal Battalion", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "314-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["314-sig-c"],
            stages: [
                {symbol: "@314-sig", year: "1918", title: "314th Field Signal Battalion", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["340-mg", "314-eng"],
        links: [
          [source[9], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "Camp Funston · Kansas",
        stages: [
          {symbol: "US.48.trn.unit.89", year: "1917", title: "Division trains", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "89th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Transport and support", "The supply train joined the infantry in July. The ammunition train trained with the artillery near Bordeaux and the engineer train later sailed home with the engineers."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"]
        ]
      },
      "314-mp": {
        name: "314th Train Headquarters and Military Police",
        origin: "Train HQ and military police",
        stages: [
          {symbol: "US.48.mp.unit.314", year: "1917", title: "Train HQ and military police", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@314-mp", year: "1918", title: "314th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Route control", "The train headquarters and military police crossed with the trains in June. Later occupation duties in the Trier area included railway and frontier security."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "314-mp-1",
            label: "1st MP Company",
            station: "314th Train Headquarters and Military Police",
            group: "Military police",
            info: description["314-mp-1"],
            stages: [
                {symbol: "@314-mp", year: "1918", title: "314th Train Headquarters and Military Police", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "314-mp-2",
            label: "2nd MP Company",
            station: "314th Train Headquarters and Military Police",
            group: "Military police",
            info: description["314-mp-1"],
            stages: [
                {symbol: "@314-mp", year: "1918", title: "314th Train Headquarters and Military Police", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[2], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "314-ammo": {
        name: "314th Ammunition Train",
        origin: "Camp Funston · Kansas",
        stages: [
          {symbol: "US.48.ammo.unit.314", year: "1917", title: "314th Ammunition Train", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@314-ammo", year: "1918", title: "314th Ammunition Train", sub: "Division trains", ref: source[0]},
          {symbol: "US.48.ammo.unit.314", year: "1922", title: "314th Ammunition Train", sub: "Topeka, KS · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["Ammunition columns", "The train moved with the 164th Field Artillery Brigade near Sainte-Hélène in July. Both began training at Camp de Souge on 3 August."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "314-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["314-ammo-a"],
            stages: [
                {symbol: "@314-ammo", year: "1918", title: "314th Ammunition Train", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "314-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["314-ammo-a"],
            stages: [
                {symbol: "@314-ammo", year: "1918", title: "314th Ammunition Train", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "314-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["314-ammo-a"],
            stages: [
                {symbol: "@314-ammo", year: "1918", title: "314th Ammunition Train", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "314-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["314-ammo-a"],
            stages: [
                {symbol: "@314-ammo", year: "1918", title: "314th Ammunition Train", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "314-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["314-ammo-e"],
            stages: [
                {symbol: "@314-ammo", year: "1918", title: "314th Ammunition Train", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "314-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["314-ammo-e"],
            stages: [
                {symbol: "@314-ammo", year: "1918", title: "314th Ammunition Train", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "314-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["314-ammo-g"],
            stages: [
                {symbol: "@314-ammo", year: "1918", title: "314th Ammunition Train", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[1], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"],
          [source[4], "314th Ammunition Train · 1922"]
        ]
      },
      "314-supply": {
        name: "314th Supply Train",
        origin: "Camp Funston · Kansas",
        stages: [
          {symbol: "US.48.sup.unit.314", year: "1917", title: "314th Supply Train", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@314-supply", year: "1918", title: "314th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Supply columns", "The supply train stayed behind when the division moved to the Rimaucourt training area on 21 June. It rejoined on 29 July."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "314-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["314-supply-a"],
            stages: [
                {symbol: "@314-supply", year: "1918", title: "314th Supply Train", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "314-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["314-supply-a"],
            stages: [
                {symbol: "@314-supply", year: "1918", title: "314th Supply Train", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "314-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["314-supply-a"],
            stages: [
                {symbol: "@314-supply", year: "1918", title: "314th Supply Train", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "314-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["314-supply-a"],
            stages: [
                {symbol: "@314-supply", year: "1918", title: "314th Supply Train", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "314-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["314-supply-a"],
            stages: [
                {symbol: "@314-supply", year: "1918", title: "314th Supply Train", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "314-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["314-supply-a"],
            stages: [
                {symbol: "@314-supply", year: "1918", title: "314th Supply Train", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[1], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "314-eng-train": {
        name: "314th Engineer Train",
        origin: "314th Engineers",
        stages: [
          {symbol: "US.48.eng.unit.314", year: "1917", title: "314th Engineer Train", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@314-eng-train", year: "1918", title: "314th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Engineer transport", "The train returned through Saint-Nazaire on 13 May 1919 with its engineer regiment while other elements used Brest."]
        ],
        caption: "",
        rows: [
          {
            id: "314-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["314-eng-train-train"],
            stages: [
                {symbol: "US.48.eng.unit.314", year: "1917", title: "314th Engineer Train", sub: "Camp Funston · Kansas", ref: source[6]}
              ],
            ref: source[8]
          }
        ],
        related: ["314-eng"],
        links: [
          [source[2], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "314-san": {
        name: "314th Sanitary Train",
        origin: "Camp Funston · Kansas",
        stages: [
          {symbol: "US.48.med.unit.314", year: "1917", title: "314th Sanitary Train", sub: "Camp Funston · Kansas", ref: source[6]},
          {symbol: "@314-san", year: "1918", title: "314th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Medical service", "The Army numbered the medical units 353 through 356. Its medical history identifies the last ambulance company as the wagon unit."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 356 used animal transport. Field Hospital 356 illustrates the matching wagon unit. Its transport assignment is an estimate."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "314-san-amb-353",
            label: "Ambulance Co. 353",
            station: "Bouillonville · France",
            group: "Ambulance companies",
            info: description["314-san-amb-353"],
            history: "On 13 September 1918 four ambulances reached the regimental surgeons. Company headquarters opened a dressing station in a former German hospital that day.",
            stages: [
                {symbol: "@314-san", year: "1918", title: "314th Sanitary Train", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[25]
          },
          {
            id: "314-san-amb-354",
            label: "Ambulance Co. 354",
            station: "Laneuville · France",
            group: "Ambulance companies",
            info: description["314-san-amb-353"],
            history: "The company sent ambulances to Remonville on 2 November. It opened its final dressing station at Laneuville on 11 November 1918.",
            stages: [
                {symbol: "@314-san", year: "1918", title: "314th Sanitary Train", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[26]
          },
          {
            id: "314-san-amb-355",
            label: "Ambulance Co. 355",
            station: "Beaufort · France",
            group: "Ambulance companies",
            info: description["314-san-amb-353"],
            history: "On 6 November the company moved its dressing station to Beaufort and set up headquarters at Barricourt. The dressing station moved to Gaudron Ferme on 10 November.",
            stages: [
                {symbol: "@314-san", year: "1918", title: "314th Sanitary Train", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[26]
          },
          {
            id: "314-san-amb-356",
            label: "Ambulance Co. 356",
            station: "Bantheville · France",
            group: "Ambulance companies",
            info: description["314-san-amb-356"],
            history: "The company took seven horse-drawn ambulances forward from La Grange-aux-Bois Ferme on 1 November. The crews collected casualties along the Remonville–Bantheville road.",
            stages: [
                {symbol: "@314-san", year: "1918", title: "314th Sanitary Train", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[26]
          },
          {
            id: "314-hosp-fh-353",
            label: "Field Hospital 353",
            station: "Bernecourt · France",
            group: "Field hospitals",
            info: description["314-hosp-fh-353"],
            history: "During the Saint-Mihiel operation this surgical hospital left Andilly for Bernecourt. It moved to Flirey for one day before returning to Bernecourt.",
            stages: [
                {symbol: "@314-san", year: "1918", title: "314th Sanitary Train", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[25]
          },
          {
            id: "314-hosp-fh-354",
            label: "Field Hospital 354",
            station: "Euvezin · France",
            group: "Field hospitals",
            info: description["314-hosp-fh-353"],
            history: "On 14 September the hospital used a church at Euvezin as a ward for about 60 patients. That afternoon it opened a triage station east of the village.",
            stages: [
                {symbol: "@314-san", year: "1918", title: "314th Sanitary Train", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[25]
          },
          {
            id: "314-hosp-fh-355",
            label: "Field Hospital 355",
            station: "Royaumeix · France",
            group: "Field hospitals",
            info: description["314-hosp-fh-353"],
            history: "The divisional gas hospital near Royaumeix handled triage through 15 September. It sent most patients on to Evacuation Hospital 1 or to the base hospitals at Toul.",
            stages: [
                {symbol: "@314-san", year: "1918", title: "314th Sanitary Train", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[25]
          },
          {
            id: "314-hosp-fh-356",
            label: "Field Hospital 356",
            station: "Bernecourt · France",
            group: "Field hospitals",
            info: description["314-hosp-fh-356"],
            history: "The hospital moved from Andilly to Bernecourt on 12 September. It took over division triage on 19 September and averaged 119 cases per day for the rest of its stay.",
            stages: [
                {symbol: "@314-san", year: "1918", title: "314th Sanitary Train", sub: "Parent unit · 89th Division", ref: source[0]}
              ],
            ref: source[25]
          }
        ],
        links: [
          [source[0], "Army War College · Service record"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"],
          [source[27], "Army Medical Department · Sanitary train organization, chapter IV"],
          [source[26], "Army Medical Department · Medical units of the 89th Division"]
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
          [source[6], "Army War College · Formation and movements"],
          [source[28], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
