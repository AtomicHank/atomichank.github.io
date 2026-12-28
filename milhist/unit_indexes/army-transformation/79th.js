// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=331",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=335",
    /* 2 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=339",
    /* 3 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=277",
    /* 4 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=278",
    /* 5 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=361",
    /* 6 */ "https://achh.army.mil/history/book-wwi-fieldoperations-combatdivs/",
    /* 7 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter22/",
    /* 8 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=333",
    /* 9 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 10 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 11 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=487",
    /* 12 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 13 */ "https://www.youtube.com/watch?v=5tx7C9MAneU",
    /* 14 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=488",
    /* 15 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=489",
    /* 16 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 17 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=337",
    /* 18 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=279",
    /* 19 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 20 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "313-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "313-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "313-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-313-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "310-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "310-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-310-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-312-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "304-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "310-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-304-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "304-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "304-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "304-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "304-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "304-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "304-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "304-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "304-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "304-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "304-san-amb-313": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "304-san-amb-316": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "304-hosp-fh-313": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "304-hosp-fh-316": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 79,
    name: "79th Division",
    subtitle: "Lorraine Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "157th Infantry Brigade", ["313-inf", "314-inf", "311-mg"]],
        ["brigade-2", "158th Infantry Brigade", ["315-inf", "316-inf", "312-mg"]],
        ["artillery", "154th Field Artillery Brigade", ["310-fa", "311-fa", "312-fa", "304-mortar"]],
        ["troop-title", "Division troops", ["310-mg", "304-eng", "304-sig"]],
        ["trains", "Division trains", ["304-mp", "304-ammo", "304-supply", "304-eng-train", "304-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "157th Brigade", "158th Brigade", "154th Artillery", "Division troops", "Trains"],
    notes: [
        "The 79th fought with artillery from other formations. Its own brigade and ammunition train rejoined on 11 January 1919.",
        "The Army raised this National Army division from cadres and drafts. States in the recruiting plan describe the sources of personnel. The later station cards show Organized Reserve headquarters after demobilization.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Army War College · Operations in France"],
        [source[2], "Army War College · Return and demobilization"],
        [source[3], "Steven E. Clay · Division headquarters"],
        [source[4], "Army order of battle · Organized Reserve stations"],
        [source[5], "Army order of battle · Infantry brigades"],
        [source[6], "Army Medical Department · Division medical services"],
        [source[7], "Army Medical Department · Meuse-Argonne operations"],
        [source[8], "Army War College · Formation and movements"],
        [source[9], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Divisions/1918/79ID/patch.png",
    markers: {
      "hq": "../US%20Divisions/1918/79ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/79ID/units/brigade-1.png",
      "313-inf": "../US%20Divisions/1918/79ID/units/313-inf.png",
      "1-313-inf": "../US%20Divisions/1918/79ID/units/1-313.png",
      "2-313-inf": "../US%20Divisions/1918/79ID/units/2-313.png",
      "3-313-inf": "../US%20Divisions/1918/79ID/units/3-313.png",
      "314-inf": "../US%20Divisions/1918/79ID/units/314-inf.png",
      "1-314-inf": "../US%20Divisions/1918/79ID/units/1-314.png",
      "2-314-inf": "../US%20Divisions/1918/79ID/units/2-314.png",
      "3-314-inf": "../US%20Divisions/1918/79ID/units/3-314.png",
      "311-mg": "../US%20Divisions/1918/79ID/units/311-mg.png",
      "brigade-2": "../US%20Divisions/1918/79ID/units/brigade-2.png",
      "315-inf": "../US%20Divisions/1918/79ID/units/315-inf.png",
      "1-315-inf": "../US%20Divisions/1918/79ID/units/1-315.png",
      "2-315-inf": "../US%20Divisions/1918/79ID/units/2-315.png",
      "3-315-inf": "../US%20Divisions/1918/79ID/units/3-315.png",
      "316-inf": "../US%20Divisions/1918/79ID/units/316-inf.png",
      "1-316-inf": "../US%20Divisions/1918/79ID/units/1-316.png",
      "2-316-inf": "../US%20Divisions/1918/79ID/units/2-316.png",
      "3-316-inf": "../US%20Divisions/1918/79ID/units/3-316.png",
      "312-mg": "../US%20Divisions/1918/79ID/units/312-mg.png",
      "artillery": "../US%20Divisions/1918/79ID/units/artillery.png",
      "310-fa": "../US%20Divisions/1918/79ID/units/310-fa.png",
      "1-310-fa": "../US%20Divisions/1918/79ID/units/1-310-fa.png",
      "2-310-fa": "../US%20Divisions/1918/79ID/units/2-310-fa.png",
      "311-fa": "../US%20Divisions/1918/79ID/units/311-fa.png",
      "1-311-fa": "../US%20Divisions/1918/79ID/units/1-311-fa.png",
      "2-311-fa": "../US%20Divisions/1918/79ID/units/2-311-fa.png",
      "312-fa": "../US%20Divisions/1918/79ID/units/312-fa.png",
      "1-312-fa": "../US%20Divisions/1918/79ID/units/1-312-fa.png",
      "2-312-fa": "../US%20Divisions/1918/79ID/units/2-312-fa.png",
      "3-312-fa": "../US%20Divisions/1918/79ID/units/3-312-fa.png",
      "304-mortar": "../US%20Divisions/1918/79ID/units/304-mortar.png",
      "trains": "../US%20Divisions/1918/79ID/units/trains.png",
      "304-mp": "../US%20Divisions/1918/79ID/units/304-mp.png",
      "304-ammo": "../US%20Divisions/1918/79ID/units/304-ammo.png",
      "304-supply": "../US%20Divisions/1918/79ID/units/304-supply.png",
      "304-eng-train": "../US%20Divisions/1918/79ID/units/304-eng-train.png",
      "304-san": "../US%20Divisions/1918/79ID/units/304-san.png",
      "troop-title": "../US%20Divisions/1918/79ID/units/troop-title.png",
      "310-mg": "../US%20Divisions/1918/79ID/units/310-mg.png",
      "304-eng": "../US%20Divisions/1918/79ID/units/304-eng.png",
      "1-304-eng": "../US%20Divisions/1918/79ID/units/1-304-eng.png",
      "2-304-eng": "../US%20Divisions/1918/79ID/units/2-304-eng.png",
      "304-sig": "../US%20Divisions/1918/79ID/units/304-sig.png",
      "hq-troop": "../US%20Divisions/1918/79ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "79th Division",
        origin: "National Army",
        stages: [
          {symbol: "US.48.inf.unit", year: "5 Aug 1917", title: "National Army", sub: "Maryland, Pennsylvania and Washington, D.C.", ref: source[8]},
          {symbol: "US.48.inf.div.79", year: "Aug 1917", title: "79th Division", sub: "Camp Meade · Maryland", ref: source[8]},
          {symbol: "@hq", year: "1918", title: "79th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "US.48.hq.div.79", year: "29 Sept 1921", title: "79th Division", sub: "Philadelphia, PA · Organized Reserve", ref: source[3]}
        ],
        body: [
          ["Organizing at Camp Meade", "Maj. Gen. Joseph E. Kuhn took command on 25 August. About 17,000 selectees arrived from 19 to 24 September. Over 80,000 men passed through the division as transfers and later drafts changed its composition."],
          ["Service in France", "The division entered the Avocourt sector in September and captured Montfaucon on 27 September. It held the Troyon sector before returning to the Meuse-Argonne fighting east of the Meuse."],
          ["Organized Reserve", "The Army reconstituted the division on 24 June 1921. Its headquarters opened in Philadelphia. The staff worked at the Schuylkill Arsenal."],
          ["1918 order of battle", "French tank battalions and American artillery supported the 79th Division in the opening days of the Meuse-Argonne offensive."]
        ],
        rows: [],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[3], "79th Division · 29 Sept 1921"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "79th Division",
        stages: [
          {symbol: "US.48.inf.div.79", year: "5 Aug 1917", title: "79th Division", sub: "Camp Meade · Maryland", ref: source[8]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "79th Division headquarters", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The troop supported the division staff in France. Headquarters traveled by way of Brest and Mussy-sur-Seine to the Prauthoy training area."]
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
                {symbol: "US.48.inf.div.79", year: "5 Aug 1917", title: "79th Division", sub: "Camp Meade · Maryland", ref: source[8]}
              ],
            ref: source[10]
          }
        ],
        links: [
          [source[8], "Army War College · Headquarters Troop"],
          [source[0], "Army War College · Assigned units"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "157th Infantry Brigade",
        origin: "79th Division",
        stages: [
          {symbol: "US.48.inf.div.79", year: "5 Aug 1917", title: "79th Division", sub: "Camp Meade · Maryland", ref: source[8]},
          {symbol: "@brigade-1", year: "1918", title: "157th Infantry Brigade", sub: "79th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.157", year: "3 Dec 1921", title: "157th Infantry Brigade", sub: "Wilkes-Barre, PA · 79th Division", ref: source[5]}
        ],
        body: [
          ["Wartime service", "On 23 September troops from the 37th Division relieved the brigade in the western part of the Avocourt sector. The 157th then joined the advance toward Montfaucon."],
          ["1918 organization", "313th Infantry, 314th Infantry and the 311th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · 157th Infantry Brigade"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[5], "157th Infantry Brigade · 3 Dec 1921"]
        ]
      },
      "313-inf": {
        name: "313th Infantry",
        origin: "Camp Meade · Maryland",
        stages: [
          {symbol: "US.48.inf.reg.313", year: "1917", title: "313th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
          {symbol: "@313-inf", year: "1918", title: "313th Infantry", sub: "157th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.313", year: "31 Oct 1921", title: "313th Infantry", sub: "Wilkes-Barre, PA · 79th Division", ref: source[11]}
        ],
        body: [
          ["Wartime service", "The 313th fought at Montfaucon during the opening of the Meuse-Argonne offensive. It returned through Newport News on 27 May 1919."],
          ["Organized Reserve", "The three battalion headquarters opened in Scranton, Towanda and Williamsport."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "313-inf-hq",
            label: "HQ Company",
            station: "313th Infantry",
            group: "Regimental companies",
            info: description["313-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.313", year: "1917", title: "313th Infantry", sub: "Camp Meade · Maryland", ref: source[8]}
              ],
            ref: source[12]
          },
          {
            id: "313-inf-mg",
            label: "Machine Gun Company",
            station: "313th Infantry",
            group: "Regimental companies",
            info: description["313-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.313", year: "1917", title: "313th Infantry", sub: "Camp Meade · Maryland", ref: source[8]}
              ],
            ref: source[12]
          },
          {
            id: "313-inf-supply",
            label: "Supply Company",
            station: "313th Infantry",
            group: "Regimental companies",
            info: description["313-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.313", year: "1917", title: "313th Infantry", sub: "Camp Meade · Maryland", ref: source[8]}
              ],
            ref: source[12]
          },
          {
            id: "1-313-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.313", year: "1917", title: "313th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@1-313-inf", year: "1918", title: "1st Battalion", sub: "313th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-313-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.313", year: "1917", title: "313th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@1-313-inf", year: "1918", title: "1st Battalion", sub: "313th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-313-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.313", year: "1917", title: "313th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@1-313-inf", year: "1918", title: "1st Battalion", sub: "313th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-313-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.313", year: "1917", title: "313th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@1-313-inf", year: "1918", title: "1st Battalion", sub: "313th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-313-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.313", year: "1917", title: "313th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@2-313-inf", year: "1918", title: "2nd Battalion", sub: "313th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-313-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.313", year: "1917", title: "313th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@2-313-inf", year: "1918", title: "2nd Battalion", sub: "313th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-313-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.313", year: "1917", title: "313th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@2-313-inf", year: "1918", title: "2nd Battalion", sub: "313th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-313-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.313", year: "1917", title: "313th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@2-313-inf", year: "1918", title: "2nd Battalion", sub: "313th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-313-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.313", year: "1917", title: "313th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@3-313-inf", year: "1918", title: "3rd Battalion", sub: "313th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-313-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.313", year: "1917", title: "313th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@3-313-inf", year: "1918", title: "3rd Battalion", sub: "313th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-313-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.313", year: "1917", title: "313th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@3-313-inf", year: "1918", title: "3rd Battalion", sub: "313th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-313-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.313", year: "1917", title: "313th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@3-313-inf", year: "1918", title: "3rd Battalion", sub: "313th Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["314-inf", "311-mg"],
        links: [
          [source[11], "Steven E. Clay · 313th Infantry"],
          [source[1], "Army War College · Operations"],
          [source[0], "Army War College · Regiment and brigade movements"],
          [source[13], "American Battle Monuments Commission · Montfaucon"],
          [source[8], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "314-inf": {
        name: "314th Infantry",
        origin: "Camp Meade · Maryland",
        stages: [
          {symbol: "US.48.inf.reg.314", year: "1917", title: "314th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
          {symbol: "@314-inf", year: "1918", title: "314th Infantry", sub: "157th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.314", year: "22 Oct 1921", title: "314th Infantry", sub: "Reading, PA · 79th Division", ref: source[14]}
        ],
        body: [
          ["Wartime service", "The Army detached the regiment, except its first two battalions, to the Montmédy–Stenay area from 10 December 1918 to 1 February 1919."],
          ["Organized Reserve", "The three battalion headquarters opened in Allentown, Reading and Harrisburg."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "314-inf-hq",
            label: "HQ Company",
            station: "314th Infantry",
            group: "Regimental companies",
            info: description["313-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.314", year: "1917", title: "314th Infantry", sub: "Camp Meade · Maryland", ref: source[8]}
              ],
            ref: source[12]
          },
          {
            id: "314-inf-mg",
            label: "Machine Gun Company",
            station: "314th Infantry",
            group: "Regimental companies",
            info: description["313-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.314", year: "1917", title: "314th Infantry", sub: "Camp Meade · Maryland", ref: source[8]}
              ],
            ref: source[12]
          },
          {
            id: "314-inf-supply",
            label: "Supply Company",
            station: "314th Infantry",
            group: "Regimental companies",
            info: description["313-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.314", year: "1917", title: "314th Infantry", sub: "Camp Meade · Maryland", ref: source[8]}
              ],
            ref: source[12]
          },
          {
            id: "1-314-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.314", year: "1917", title: "314th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@1-314-inf", year: "1918", title: "1st Battalion", sub: "314th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-314-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.314", year: "1917", title: "314th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@1-314-inf", year: "1918", title: "1st Battalion", sub: "314th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-314-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.314", year: "1917", title: "314th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@1-314-inf", year: "1918", title: "1st Battalion", sub: "314th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-314-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.314", year: "1917", title: "314th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@1-314-inf", year: "1918", title: "1st Battalion", sub: "314th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-314-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.314", year: "1917", title: "314th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@2-314-inf", year: "1918", title: "2nd Battalion", sub: "314th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-314-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.314", year: "1917", title: "314th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@2-314-inf", year: "1918", title: "2nd Battalion", sub: "314th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-314-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.314", year: "1917", title: "314th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@2-314-inf", year: "1918", title: "2nd Battalion", sub: "314th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-314-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.314", year: "1917", title: "314th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@2-314-inf", year: "1918", title: "2nd Battalion", sub: "314th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-314-i",
            label: "Company I",
            station: "Montmédy–Stenay",
            group: "3rd Battalion",
            info: description["1-313-a"],
            history: "The 3rd Battalion belonged to the detachment that guarded matériel and maintained order after the armistice.",
            stages: [
                {symbol: "US.48.inf.reg.314", year: "1917", title: "314th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@3-314-inf", year: "1918", title: "3rd Battalion", sub: "314th Infantry", ref: source[0]}
              ],
            ref: source[0]
          },
          {
            id: "3-314-k",
            label: "Company K",
            station: "Montmédy–Stenay",
            group: "3rd Battalion",
            info: description["1-313-a"],
            history: "The 3rd Battalion belonged to the detachment that guarded matériel and maintained order after the armistice.",
            stages: [
                {symbol: "US.48.inf.reg.314", year: "1917", title: "314th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@3-314-inf", year: "1918", title: "3rd Battalion", sub: "314th Infantry", ref: source[0]}
              ],
            ref: source[0]
          },
          {
            id: "3-314-l",
            label: "Company L",
            station: "Montmédy–Stenay",
            group: "3rd Battalion",
            info: description["1-313-a"],
            history: "The 3rd Battalion belonged to the detachment that guarded matériel and maintained order after the armistice.",
            stages: [
                {symbol: "US.48.inf.reg.314", year: "1917", title: "314th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@3-314-inf", year: "1918", title: "3rd Battalion", sub: "314th Infantry", ref: source[0]}
              ],
            ref: source[0]
          },
          {
            id: "3-314-m",
            label: "Company M",
            station: "Montmédy–Stenay",
            group: "3rd Battalion",
            info: description["1-313-a"],
            history: "The 3rd Battalion belonged to the detachment that guarded matériel and maintained order after the armistice.",
            stages: [
                {symbol: "US.48.inf.reg.314", year: "1917", title: "314th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@3-314-inf", year: "1918", title: "3rd Battalion", sub: "314th Infantry", ref: source[0]}
              ],
            ref: source[0]
          }
        ],
        related: ["313-inf", "311-mg"],
        links: [
          [source[14], "Steven E. Clay · 314th Infantry"],
          [source[1], "Army War College · Operations"],
          [source[0], "Army War College · Regiment and brigade movements"],
          [source[8], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "311-mg": {
        name: "311th Machine Gun Battalion",
        origin: "157th Infantry Brigade",
        stages: [
          {symbol: "@brigade-1", year: "1917–18", title: "157th Infantry Brigade", sub: "79th Division", ref: source[0]},
          {symbol: "@311-mg", year: "1918", title: "311th Machine Gun Battalion", sub: "157th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The 311th was the machine gun battalion of the 157th Brigade. The brigade held the left half of the Avocourt sector until the relief on 23 September."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "311-mg-a",
            label: "Company A",
            station: "311th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["313-inf-mg"],
            stages: [
                {symbol: "@311-mg", year: "1918", title: "311th Machine Gun Battalion", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "311-mg-b",
            label: "Company B",
            station: "311th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["313-inf-mg"],
            stages: [
                {symbol: "@311-mg", year: "1918", title: "311th Machine Gun Battalion", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "311-mg-c",
            label: "Company C",
            station: "311th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["313-inf-mg"],
            stages: [
                {symbol: "@311-mg", year: "1918", title: "311th Machine Gun Battalion", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "311-mg-d",
            label: "Company D",
            station: "311th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["313-inf-mg"],
            stages: [
                {symbol: "@311-mg", year: "1918", title: "311th Machine Gun Battalion", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["313-inf", "314-inf"],
        links: [
          [source[1], "Army War College · 311th Machine Gun Battalion"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "158th Infantry Brigade",
        origin: "79th Division",
        stages: [
          {symbol: "US.48.inf.div.79", year: "5 Aug 1917", title: "79th Division", sub: "Camp Meade · Maryland", ref: source[8]},
          {symbol: "@brigade-2", year: "1918", title: "158th Infantry Brigade", sub: "79th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.158", year: "27 Oct 1921", title: "158th Infantry Brigade", sub: "Philadelphia, PA · 79th Division", ref: source[5]}
        ],
        body: [
          ["Wartime service", "The 158th fought in the division’s opening Meuse-Argonne attack. Its headquarters later returned aboard Aeolus and demobilized at Camp Dix on 6 June 1919."],
          ["1918 organization", "315th Infantry, 316th Infantry and the 312th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · 158th Infantry Brigade"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[5], "158th Infantry Brigade · 27 Oct 1921"]
        ]
      },
      "315-inf": {
        name: "315th Infantry",
        origin: "Camp Meade · Maryland",
        stages: [
          {symbol: "US.48.inf.reg.315", year: "1917", title: "315th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
          {symbol: "@315-inf", year: "1918", title: "315th Infantry", sub: "158th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.315", year: "22 Oct 1921", title: "315th Infantry", sub: "Philadelphia, PA · 79th Division", ref: source[14]}
        ],
        body: [
          ["Wartime service", "The 315th served with the 158th Brigade. It returned to Newport News aboard Maui on 27 May 1919 and demobilized at Camp Meade on 31 May."],
          ["Organized Reserve", "The entire regiment organized in Philadelphia. Reservists later trained with regulars at Fort Meade and Fort Howard."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "315-inf-hq",
            label: "HQ Company",
            station: "315th Infantry",
            group: "Regimental companies",
            info: description["313-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.315", year: "1917", title: "315th Infantry", sub: "Camp Meade · Maryland", ref: source[8]}
              ],
            ref: source[12]
          },
          {
            id: "315-inf-mg",
            label: "Machine Gun Company",
            station: "315th Infantry",
            group: "Regimental companies",
            info: description["313-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.315", year: "1917", title: "315th Infantry", sub: "Camp Meade · Maryland", ref: source[8]}
              ],
            ref: source[12]
          },
          {
            id: "315-inf-supply",
            label: "Supply Company",
            station: "315th Infantry",
            group: "Regimental companies",
            info: description["313-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.315", year: "1917", title: "315th Infantry", sub: "Camp Meade · Maryland", ref: source[8]}
              ],
            ref: source[12]
          },
          {
            id: "1-315-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.315", year: "1917", title: "315th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@1-315-inf", year: "1918", title: "1st Battalion", sub: "315th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-315-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.315", year: "1917", title: "315th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@1-315-inf", year: "1918", title: "1st Battalion", sub: "315th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-315-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.315", year: "1917", title: "315th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@1-315-inf", year: "1918", title: "1st Battalion", sub: "315th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-315-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.315", year: "1917", title: "315th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@1-315-inf", year: "1918", title: "1st Battalion", sub: "315th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-315-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.315", year: "1917", title: "315th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@2-315-inf", year: "1918", title: "2nd Battalion", sub: "315th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-315-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.315", year: "1917", title: "315th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@2-315-inf", year: "1918", title: "2nd Battalion", sub: "315th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-315-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.315", year: "1917", title: "315th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@2-315-inf", year: "1918", title: "2nd Battalion", sub: "315th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-315-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.315", year: "1917", title: "315th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@2-315-inf", year: "1918", title: "2nd Battalion", sub: "315th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-315-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.315", year: "1917", title: "315th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@3-315-inf", year: "1918", title: "3rd Battalion", sub: "315th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-315-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.315", year: "1917", title: "315th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@3-315-inf", year: "1918", title: "3rd Battalion", sub: "315th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-315-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.315", year: "1917", title: "315th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@3-315-inf", year: "1918", title: "3rd Battalion", sub: "315th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-315-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.315", year: "1917", title: "315th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@3-315-inf", year: "1918", title: "3rd Battalion", sub: "315th Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["316-inf", "312-mg"],
        links: [
          [source[14], "Steven E. Clay · 315th Infantry"],
          [source[1], "Army War College · Operations"],
          [source[0], "Army War College · Regiment and brigade movements"],
          [source[8], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "316-inf": {
        name: "316th Infantry",
        origin: "Camp Meade · Maryland",
        stages: [
          {symbol: "US.48.inf.reg.316", year: "1917", title: "316th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
          {symbol: "@316-inf", year: "1918", title: "316th Infantry", sub: "158th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.316", year: "12 Oct 1921", title: "316th Infantry", sub: "Lancaster, PA · 79th Division", ref: source[15]}
        ],
        body: [
          ["Wartime service", "The 316th returned from France aboard Antigone with 157th Brigade headquarters, although it belonged to the 158th. The regiment demobilized at Camp Meade on 9 June 1919."],
          ["Organized Reserve", "The three battalion headquarters opened in Norristown, Coatesville and York. Regimental headquarters occupied the Woolworth Building in Lancaster."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "316-inf-hq",
            label: "HQ Company",
            station: "316th Infantry",
            group: "Regimental companies",
            info: description["313-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.316", year: "1917", title: "316th Infantry", sub: "Camp Meade · Maryland", ref: source[8]}
              ],
            ref: source[12]
          },
          {
            id: "316-inf-mg",
            label: "Machine Gun Company",
            station: "316th Infantry",
            group: "Regimental companies",
            info: description["313-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.316", year: "1917", title: "316th Infantry", sub: "Camp Meade · Maryland", ref: source[8]}
              ],
            ref: source[12]
          },
          {
            id: "316-inf-supply",
            label: "Supply Company",
            station: "316th Infantry",
            group: "Regimental companies",
            info: description["313-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.316", year: "1917", title: "316th Infantry", sub: "Camp Meade · Maryland", ref: source[8]}
              ],
            ref: source[12]
          },
          {
            id: "1-316-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.316", year: "1917", title: "316th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@1-316-inf", year: "1918", title: "1st Battalion", sub: "316th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-316-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.316", year: "1917", title: "316th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@1-316-inf", year: "1918", title: "1st Battalion", sub: "316th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-316-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.316", year: "1917", title: "316th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@1-316-inf", year: "1918", title: "1st Battalion", sub: "316th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-316-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.316", year: "1917", title: "316th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@1-316-inf", year: "1918", title: "1st Battalion", sub: "316th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-316-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.316", year: "1917", title: "316th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@2-316-inf", year: "1918", title: "2nd Battalion", sub: "316th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-316-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.316", year: "1917", title: "316th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@2-316-inf", year: "1918", title: "2nd Battalion", sub: "316th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-316-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.316", year: "1917", title: "316th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@2-316-inf", year: "1918", title: "2nd Battalion", sub: "316th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-316-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.316", year: "1917", title: "316th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@2-316-inf", year: "1918", title: "2nd Battalion", sub: "316th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-316-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.316", year: "1917", title: "316th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@3-316-inf", year: "1918", title: "3rd Battalion", sub: "316th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-316-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.316", year: "1917", title: "316th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@3-316-inf", year: "1918", title: "3rd Battalion", sub: "316th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-316-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.316", year: "1917", title: "316th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@3-316-inf", year: "1918", title: "3rd Battalion", sub: "316th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-316-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-313-a"],
            stages: [
                {symbol: "US.48.inf.reg.316", year: "1917", title: "316th Infantry", sub: "Camp Meade · Maryland", ref: source[8]},
                {symbol: "@3-316-inf", year: "1918", title: "3rd Battalion", sub: "316th Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["315-inf", "312-mg"],
        links: [
          [source[15], "Steven E. Clay · 316th Infantry"],
          [source[1], "Army War College · Operations"],
          [source[0], "Army War College · Regiment and brigade movements"],
          [source[8], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "312-mg": {
        name: "312th Machine Gun Battalion",
        origin: "158th Infantry Brigade",
        stages: [
          {symbol: "@brigade-2", year: "1917–18", title: "158th Infantry Brigade", sub: "79th Division", ref: source[0]},
          {symbol: "@312-mg", year: "1918", title: "312th Machine Gun Battalion", sub: "158th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The 312th supplied machine guns for the 158th Brigade. After the first advance on Montfaucon the 3rd Division relieved the 79th on 30 September."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "312-mg-a",
            label: "Company A",
            station: "312th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["313-inf-mg"],
            stages: [
                {symbol: "@312-mg", year: "1918", title: "312th Machine Gun Battalion", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "312-mg-b",
            label: "Company B",
            station: "312th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["313-inf-mg"],
            stages: [
                {symbol: "@312-mg", year: "1918", title: "312th Machine Gun Battalion", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "312-mg-c",
            label: "Company C",
            station: "312th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["313-inf-mg"],
            stages: [
                {symbol: "@312-mg", year: "1918", title: "312th Machine Gun Battalion", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "312-mg-d",
            label: "Company D",
            station: "312th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["313-inf-mg"],
            stages: [
                {symbol: "@312-mg", year: "1918", title: "312th Machine Gun Battalion", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["315-inf", "316-inf"],
        links: [
          [source[1], "Army War College · 312th Machine Gun Battalion"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "154th Field Artillery Brigade",
        origin: "79th Division",
        stages: [
          {symbol: "US.48.inf.div.79", year: "5 Aug 1917", title: "79th Division", sub: "Camp Meade · Maryland", ref: source[8]},
          {symbol: "@artillery", year: "1918", title: "154th Field Artillery Brigade", sub: "79th Division", ref: source[0]},
          {symbol: "US.48.art.bde.154", year: "1939", title: "154th Field Artillery Brigade", sub: "Philadelphia, PA · 79th Division", ref: source[4]}
        ],
        body: [
          ["Wartime service", "The brigade trained at Montmorillon and La Courtine. Other formations provided the guns for the drive on Montfaucon while the brigade was away."],
          ["1918 organization", "310th Field Artillery, 311th Field Artillery, 312th Field Artillery and the 304th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · 154th Field Artillery Brigade"],
          [source[4], "Army order of battle · 1939 station"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"]
        ]
      },
      "310-fa": {
        name: "310th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "@artillery", year: "1917–18", title: "154th Field Artillery Brigade", sub: "79th Division", ref: source[0]},
          {symbol: "@310-fa", year: "1918", title: "310th Field Artillery", sub: "75 mm guns · 154th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.310", year: "1939", title: "310th Field Artillery", sub: "Philadelphia, PA · 79th Division", ref: source[4]}
        ],
        body: [
          ["Wartime service", "The 310th trained with the detached brigade and sailed for home on 13 May 1919, five days before division headquarters."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "310-fa-hq",
            label: "HQ Company",
            station: "310th Field Artillery",
            group: "Regimental companies",
            info: description["310-fa-hq"],
            stages: [
                {symbol: "@310-fa", year: "1918", title: "310th Field Artillery", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "310-fa-supply",
            label: "Supply Company",
            station: "310th Field Artillery",
            group: "Regimental companies",
            info: description["310-fa-supply"],
            stages: [
                {symbol: "@310-fa", year: "1918", title: "310th Field Artillery", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-310-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-310-fa-a"],
            stages: [
                {symbol: "@310-fa", year: "1918", title: "310th Field Artillery", sub: "Parent unit · 79th Division", ref: source[0]},
                {symbol: "@1-310-fa", year: "1918", title: "1st Battalion", sub: "310th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-310-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-310-fa-a"],
            stages: [
                {symbol: "@310-fa", year: "1918", title: "310th Field Artillery", sub: "Parent unit · 79th Division", ref: source[0]},
                {symbol: "@1-310-fa", year: "1918", title: "1st Battalion", sub: "310th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-310-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-310-fa-a"],
            stages: [
                {symbol: "@310-fa", year: "1918", title: "310th Field Artillery", sub: "Parent unit · 79th Division", ref: source[0]},
                {symbol: "@1-310-fa", year: "1918", title: "1st Battalion", sub: "310th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-310-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-310-fa-a"],
            stages: [
                {symbol: "@310-fa", year: "1918", title: "310th Field Artillery", sub: "Parent unit · 79th Division", ref: source[0]},
                {symbol: "@2-310-fa", year: "1918", title: "2nd Battalion", sub: "310th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-310-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-310-fa-a"],
            stages: [
                {symbol: "@310-fa", year: "1918", title: "310th Field Artillery", sub: "Parent unit · 79th Division", ref: source[0]},
                {symbol: "@2-310-fa", year: "1918", title: "2nd Battalion", sub: "310th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-310-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-310-fa-a"],
            stages: [
                {symbol: "@310-fa", year: "1918", title: "310th Field Artillery", sub: "Parent unit · 79th Division", ref: source[0]},
                {symbol: "@2-310-fa", year: "1918", title: "2nd Battalion", sub: "310th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        related: ["311-fa", "312-fa", "304-mortar"],
        links: [
          [source[2], "Army War College · 310th Field Artillery"],
          [source[4], "Army order of battle · 1939 station"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "311-fa": {
        name: "311th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "@artillery", year: "1917–18", title: "154th Field Artillery Brigade", sub: "79th Division", ref: source[0]},
          {symbol: "@311-fa", year: "1918", title: "311th Field Artillery", sub: "75 mm guns · 154th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.311", year: "1939", title: "311th Field Artillery", sub: "Philadelphia, PA · 79th Division", ref: source[4]}
        ],
        body: [
          ["Wartime service", "Battery A traveled separately from the main artillery party that reached British ports on 31 July. The brigade went on to train at Montmorillon and La Courtine."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "311-fa-hq",
            label: "HQ Company",
            station: "311th Field Artillery",
            group: "Regimental companies",
            info: description["310-fa-hq"],
            stages: [
                {symbol: "@311-fa", year: "1918", title: "311th Field Artillery", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "311-fa-supply",
            label: "Supply Company",
            station: "311th Field Artillery",
            group: "Regimental companies",
            info: description["310-fa-supply"],
            stages: [
                {symbol: "@311-fa", year: "1918", title: "311th Field Artillery", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-311-fa-a",
            label: "Battery A",
            station: "Separate crossing",
            group: "1st Battalion",
            info: description["1-310-fa-a"],
            history: "The Army’s movement record excludes Battery A from the artillery party that landed in Britain on 31 July 1918.",
            stages: [
                {symbol: "@311-fa", year: "1918", title: "311th Field Artillery", sub: "Parent unit · 79th Division", ref: source[0]},
                {symbol: "@1-311-fa", year: "1918", title: "1st Battalion", sub: "311th Field Artillery", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-311-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-310-fa-a"],
            stages: [
                {symbol: "@311-fa", year: "1918", title: "311th Field Artillery", sub: "Parent unit · 79th Division", ref: source[0]},
                {symbol: "@1-311-fa", year: "1918", title: "1st Battalion", sub: "311th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-311-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-310-fa-a"],
            stages: [
                {symbol: "@311-fa", year: "1918", title: "311th Field Artillery", sub: "Parent unit · 79th Division", ref: source[0]},
                {symbol: "@1-311-fa", year: "1918", title: "1st Battalion", sub: "311th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-311-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-310-fa-a"],
            stages: [
                {symbol: "@311-fa", year: "1918", title: "311th Field Artillery", sub: "Parent unit · 79th Division", ref: source[0]},
                {symbol: "@2-311-fa", year: "1918", title: "2nd Battalion", sub: "311th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-311-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-310-fa-a"],
            stages: [
                {symbol: "@311-fa", year: "1918", title: "311th Field Artillery", sub: "Parent unit · 79th Division", ref: source[0]},
                {symbol: "@2-311-fa", year: "1918", title: "2nd Battalion", sub: "311th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-311-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-310-fa-a"],
            stages: [
                {symbol: "@311-fa", year: "1918", title: "311th Field Artillery", sub: "Parent unit · 79th Division", ref: source[0]},
                {symbol: "@2-311-fa", year: "1918", title: "2nd Battalion", sub: "311th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        related: ["310-fa", "312-fa", "304-mortar"],
        links: [
          [source[8], "Army War College · 311th Field Artillery"],
          [source[4], "Army order of battle · 1939 station"],
          [source[0], "Army War College · Assigned units"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "312-fa": {
        name: "312th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "@artillery", year: "1917–18", title: "154th Field Artillery Brigade", sub: "79th Division", ref: source[0]},
          {symbol: "@312-fa", year: "1918", title: "312th Field Artillery", sub: "155 mm howitzers · 154th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.312", year: "1939", title: "312th Field Artillery", sub: "Philadelphia, PA · 79th Division", ref: source[4]}
        ],
        body: [
          ["Wartime service", "The 312th was the heavy regiment. After the armistice its brigade trained near Châteauvillain and Rimaucourt before it rejoined the 79th in January."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "312-fa-hq",
            label: "HQ Company",
            station: "312th Field Artillery",
            group: "Regimental companies",
            info: description["310-fa-hq"],
            stages: [
                {symbol: "@312-fa", year: "1918", title: "312th Field Artillery", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "312-fa-supply",
            label: "Supply Company",
            station: "312th Field Artillery",
            group: "Regimental companies",
            info: description["310-fa-supply"],
            stages: [
                {symbol: "@312-fa", year: "1918", title: "312th Field Artillery", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-312-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-312-fa-a"],
            stages: [
                {symbol: "@312-fa", year: "1918", title: "312th Field Artillery", sub: "Parent unit · 79th Division", ref: source[0]},
                {symbol: "@1-312-fa", year: "1918", title: "1st Battalion", sub: "312th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-312-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-312-fa-a"],
            stages: [
                {symbol: "@312-fa", year: "1918", title: "312th Field Artillery", sub: "Parent unit · 79th Division", ref: source[0]},
                {symbol: "@1-312-fa", year: "1918", title: "1st Battalion", sub: "312th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-312-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-312-fa-a"],
            stages: [
                {symbol: "@312-fa", year: "1918", title: "312th Field Artillery", sub: "Parent unit · 79th Division", ref: source[0]},
                {symbol: "@2-312-fa", year: "1918", title: "2nd Battalion", sub: "312th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-312-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-312-fa-a"],
            stages: [
                {symbol: "@312-fa", year: "1918", title: "312th Field Artillery", sub: "Parent unit · 79th Division", ref: source[0]},
                {symbol: "@2-312-fa", year: "1918", title: "2nd Battalion", sub: "312th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-312-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-312-fa-a"],
            stages: [
                {symbol: "@312-fa", year: "1918", title: "312th Field Artillery", sub: "Parent unit · 79th Division", ref: source[0]},
                {symbol: "@3-312-fa", year: "1918", title: "3rd Battalion", sub: "312th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-312-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-312-fa-a"],
            stages: [
                {symbol: "@312-fa", year: "1918", title: "312th Field Artillery", sub: "Parent unit · 79th Division", ref: source[0]},
                {symbol: "@3-312-fa", year: "1918", title: "3rd Battalion", sub: "312th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        related: ["310-fa", "311-fa", "304-mortar"],
        links: [
          [source[17], "Army War College · 312th Field Artillery"],
          [source[4], "Army order of battle · 1939 station"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "304-mortar": {
        name: "304th Trench Mortar Battery",
        origin: "154th Field Artillery Brigade",
        stages: [
          {symbol: "@artillery", year: "1917–18", title: "154th Field Artillery Brigade", sub: "79th Division", ref: source[0]},
          {symbol: "@304-mortar", year: "1918", title: "304th Trench Mortar Battery", sub: "154th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The battery sailed from Saint-Nazaire on 14 March 1919. The rest of the brigade moved to that port on 19 April."]
        ],
        caption: "",
        rows: [
          {
            id: "304-mortar-battery",
            label: "Mortar Battery",
            station: "154th Field Artillery Brigade",
            group: "Wartime organization",
            info: description["304-mortar-battery"],
            stages: [
                {symbol: "@artillery", year: "1917–18", title: "154th Field Artillery Brigade", sub: "79th Division", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        related: ["310-fa", "311-fa", "312-fa"],
        links: [
          [source[17], "Army War College · 304th Trench Mortar Battery"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "79th Division",
        stages: [
          {symbol: "US.48.inf.div.79", year: "5 Aug 1917", title: "79th Division", sub: "Camp Meade · Maryland", ref: source[8]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "79th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The divisional troops passed through Mussy-sur-Seine with headquarters and the 157th Brigade on the way to Prauthoy. The engineers later served briefly with the 3rd Division."]
        ],
        rows: [],
        links: [
          [source[8], "Army War College · Division troops"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "310-mg": {
        name: "310th Machine Gun Battalion",
        origin: "Division troops",
        stages: [
          {symbol: "@troop-title", year: "1917–18", title: "Division troops", sub: "79th Division", ref: source[0]},
          {symbol: "@310-mg", year: "1918", title: "310th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The 310th served directly under division headquarters. It belonged to the divisional troops that passed through Mussy-sur-Seine on the way to Prauthoy."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "310-mg-a",
            label: "Company A",
            station: "310th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["310-mg-a"],
            stages: [
                {symbol: "@310-mg", year: "1918", title: "310th Machine Gun Battalion", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "310-mg-b",
            label: "Company B",
            station: "310th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["310-mg-a"],
            stages: [
                {symbol: "@310-mg", year: "1918", title: "310th Machine Gun Battalion", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["304-eng", "304-sig"],
        links: [
          [source[8], "Army War College · 310th Machine Gun Battalion"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "304-eng": {
        name: "304th Engineers",
        origin: "Division troops",
        stages: [
          {symbol: "@troop-title", year: "1917–18", title: "Division troops", sub: "79th Division", ref: source[0]},
          {symbol: "@304-eng", year: "1918", title: "304th Engineers", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.eng.reg.304", year: "1939", title: "304th Engineers", sub: "Philadelphia, PA · 79th Division", ref: source[18]}
        ],
        body: [
          ["Wartime service", "The 304th served with the 3rd Division from 3 to 7 October during the Meuse-Argonne offensive, just after that division relieved the 79th."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-304-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-304-eng-a"],
            stages: [
                {symbol: "@304-eng", year: "1918", title: "304th Engineers", sub: "Parent unit · 79th Division", ref: source[0]},
                {symbol: "@1-304-eng", year: "1918", title: "1st Battalion", sub: "304th Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-304-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-304-eng-a"],
            stages: [
                {symbol: "@304-eng", year: "1918", title: "304th Engineers", sub: "Parent unit · 79th Division", ref: source[0]},
                {symbol: "@1-304-eng", year: "1918", title: "1st Battalion", sub: "304th Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-304-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-304-eng-a"],
            stages: [
                {symbol: "@304-eng", year: "1918", title: "304th Engineers", sub: "Parent unit · 79th Division", ref: source[0]},
                {symbol: "@1-304-eng", year: "1918", title: "1st Battalion", sub: "304th Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-304-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-304-eng-a"],
            stages: [
                {symbol: "@304-eng", year: "1918", title: "304th Engineers", sub: "Parent unit · 79th Division", ref: source[0]},
                {symbol: "@2-304-eng", year: "1918", title: "2nd Battalion", sub: "304th Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-304-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-304-eng-a"],
            stages: [
                {symbol: "@304-eng", year: "1918", title: "304th Engineers", sub: "Parent unit · 79th Division", ref: source[0]},
                {symbol: "@2-304-eng", year: "1918", title: "2nd Battalion", sub: "304th Engineers", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-304-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-304-eng-a"],
            stages: [
                {symbol: "@304-eng", year: "1918", title: "304th Engineers", sub: "Parent unit · 79th Division", ref: source[0]},
                {symbol: "@2-304-eng", year: "1918", title: "2nd Battalion", sub: "304th Engineers", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["304-eng-train"],
        links: [
          [source[0], "Army War College · 304th Engineers"],
          [source[18], "Army order of battle · 1939 station"],
          [source[8], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "304-sig": {
        name: "304th Field Signal Battalion",
        origin: "Division troops",
        stages: [
          {symbol: "@troop-title", year: "1917–18", title: "Division troops", sub: "79th Division", ref: source[0]},
          {symbol: "@304-sig", year: "1918", title: "304th Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The signal battalion supported division communications. In late October the division moved from the Troyon sector to the Grand Montagne front."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "304-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["304-sig-a"],
            stages: [
                {symbol: "@304-sig", year: "1918", title: "304th Field Signal Battalion", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "304-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["304-sig-b"],
            stages: [
                {symbol: "@304-sig", year: "1918", title: "304th Field Signal Battalion", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "304-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["304-sig-c"],
            stages: [
                {symbol: "@304-sig", year: "1918", title: "304th Field Signal Battalion", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["310-mg", "304-eng"],
        links: [
          [source[17], "Army War College · 304th Field Signal Battalion"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "79th Division",
        stages: [
          {symbol: "US.48.inf.div.79", year: "5 Aug 1917", title: "79th Division", sub: "Camp Meade · Maryland", ref: source[8]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "79th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The supply and ammunition trains sailed separately from most troops. The supply train returned in August. The ammunition train stayed with the artillery until January."]
        ],
        rows: [],
        links: [
          [source[8], "Army War College · Division trains"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "304-mp": {
        name: "304th Train Headquarters and Military Police",
        origin: "Division trains",
        stages: [
          {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "79th Division", ref: source[0]},
          {symbol: "@304-mp", year: "1918", title: "304th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The staff and military police remained part of the trains while the artillery and ammunition train were away. The division moved to the Souilly area in December."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "304-mp-1",
            label: "1st MP Company",
            station: "304th Train Headquarters and Military Police",
            group: "Military police",
            info: description["304-mp-1"],
            stages: [
                {symbol: "@304-mp", year: "1918", title: "304th Train Headquarters and Military Police", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "304-mp-2",
            label: "2nd MP Company",
            station: "304th Train Headquarters and Military Police",
            group: "Military police",
            info: description["304-mp-1"],
            stages: [
                {symbol: "@304-mp", year: "1918", title: "304th Train Headquarters and Military Police", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        links: [
          [source[17], "Army War College · 304th Train Headquarters and Military Police"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "304-ammo": {
        name: "304th Ammunition Train",
        origin: "Division trains",
        stages: [
          {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "79th Division", ref: source[0]},
          {symbol: "@304-ammo", year: "1918", title: "304th Ammunition Train", sub: "Division trains", ref: source[0]},
          {symbol: "US.48.ammo.unit.304", year: "1939", title: "304th Ammunition Train", sub: "Philadelphia, PA · 79th Division", ref: source[4]}
        ],
        body: [
          ["Wartime service", "The train stayed with the artillery at La Courtine through the armistice. It rejoined the 79th on 11 January 1919."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "304-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["304-ammo-a"],
            stages: [
                {symbol: "@304-ammo", year: "1918", title: "304th Ammunition Train", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "304-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["304-ammo-a"],
            stages: [
                {symbol: "@304-ammo", year: "1918", title: "304th Ammunition Train", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "304-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["304-ammo-a"],
            stages: [
                {symbol: "@304-ammo", year: "1918", title: "304th Ammunition Train", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "304-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["304-ammo-a"],
            stages: [
                {symbol: "@304-ammo", year: "1918", title: "304th Ammunition Train", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "304-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["304-ammo-e"],
            stages: [
                {symbol: "@304-ammo", year: "1918", title: "304th Ammunition Train", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "304-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["304-ammo-e"],
            stages: [
                {symbol: "@304-ammo", year: "1918", title: "304th Ammunition Train", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "304-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["304-ammo-g"],
            stages: [
                {symbol: "@304-ammo", year: "1918", title: "304th Ammunition Train", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        links: [
          [source[17], "Army War College · 304th Ammunition Train"],
          [source[4], "Army order of battle · 1939 station"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "304-supply": {
        name: "304th Supply Train",
        origin: "Division trains",
        stages: [
          {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "79th Division", ref: source[0]},
          {symbol: "@304-supply", year: "1918", title: "304th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The supply train landed in Britain with the later transport group and rejoined the division in France on 11 August."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "304-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["304-supply-a"],
            stages: [
                {symbol: "@304-supply", year: "1918", title: "304th Supply Train", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "304-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["304-supply-a"],
            stages: [
                {symbol: "@304-supply", year: "1918", title: "304th Supply Train", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "304-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["304-supply-a"],
            stages: [
                {symbol: "@304-supply", year: "1918", title: "304th Supply Train", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "304-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["304-supply-a"],
            stages: [
                {symbol: "@304-supply", year: "1918", title: "304th Supply Train", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "304-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["304-supply-a"],
            stages: [
                {symbol: "@304-supply", year: "1918", title: "304th Supply Train", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "304-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["304-supply-a"],
            stages: [
                {symbol: "@304-supply", year: "1918", title: "304th Supply Train", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        links: [
          [source[1], "Army War College · 304th Supply Train"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "304-eng-train": {
        name: "304th Engineer Train",
        origin: "Division trains",
        stages: [
          {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "79th Division", ref: source[0]},
          {symbol: "@304-eng-train", year: "1918", title: "304th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The train carried equipment for the engineers. The Army’s October detachment entry names the 304th Engineers alone, so the train retains its division assignment here."]
        ],
        caption: "",
        rows: [
          {
            id: "304-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["304-eng-train-train"],
            stages: [
                {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "79th Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["304-eng"],
        links: [
          [source[0], "Army War College · 304th Engineer Train"],
          [source[8], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "304-san": {
        name: "304th Sanitary Train",
        origin: "Division trains",
        stages: [
          {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "79th Division", ref: source[0]},
          {symbol: "@304-san", year: "1918", title: "304th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The train sent litter bearers to support the infantry ahead of the Meuse-Argonne offensive. The hospitals divided the work of triage, treatment and evacuation."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 316 used animal transport. Field Hospital 316 illustrates the matching wagon unit. Its transport assignment is an estimate."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "304-san-amb-313",
            label: "Ambulance Co. 313",
            station: "Gédéon",
            group: "Ambulance companies",
            info: description["304-san-amb-313"],
            history: "Ambulance Company 313 received orders to move to Camp A at Gédéon on 1 October.",
            stages: [
                {symbol: "@304-san", year: "1918", title: "304th Sanitary Train", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "304-san-amb-314",
            label: "Ambulance Co. 314",
            station: "Gédéon",
            group: "Ambulance companies",
            info: description["304-san-amb-313"],
            history: "Ambulance Company 314 received orders to move to Camp A at Gédéon on 1 October.",
            stages: [
                {symbol: "@304-san", year: "1918", title: "304th Sanitary Train", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "304-san-amb-315",
            label: "Ambulance Co. 315",
            station: "Gédéon",
            group: "Ambulance companies",
            info: description["304-san-amb-313"],
            history: "Ambulance Company 315 received orders to move to Camp A at Gédéon on 1 October.",
            stages: [
                {symbol: "@304-san", year: "1918", title: "304th Sanitary Train", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "304-san-amb-316",
            label: "Ambulance Co. 316",
            station: "Gédéon",
            group: "Ambulance companies",
            info: description["304-san-amb-316"],
            history: "Ambulance Company 316 received orders to move to Camp A at Gédéon on 1 October.",
            stages: [
                {symbol: "@304-san", year: "1918", title: "304th Sanitary Train", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "304-hosp-fh-313",
            label: "Field Hospital 313",
            station: "Gédéon",
            group: "Field hospitals",
            info: description["304-hosp-fh-313"],
            history: "Field Hospital 313 received orders to move to Camp A at Gédéon on 1 October.",
            stages: [
                {symbol: "@304-san", year: "1918", title: "304th Sanitary Train", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "304-hosp-fh-314",
            label: "Field Hospital 314",
            station: "Les Clairs Chênes",
            group: "Field hospitals",
            info: description["304-hosp-fh-313"],
            history: "Field Hospital 314 continued treatment at Les Clairs Chênes on 1 October.",
            stages: [
                {symbol: "@304-san", year: "1918", title: "304th Sanitary Train", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "304-hosp-fh-315",
            label: "Field Hospital 315",
            station: "Les Clairs Chênes",
            group: "Field hospitals",
            info: description["304-hosp-fh-313"],
            history: "Field Hospital 315 conducted triage at Les Clairs Chênes on 1 October.",
            stages: [
                {symbol: "@304-san", year: "1918", title: "304th Sanitary Train", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "304-hosp-fh-316",
            label: "Field Hospital 316",
            station: "Gédéon",
            group: "Field hospitals",
            info: description["304-hosp-fh-316"],
            history: "Field Hospital 316 received orders to move to Camp A at Gédéon on 1 October.",
            stages: [
                {symbol: "@304-san", year: "1918", title: "304th Sanitary Train", sub: "Parent unit · 79th Division", ref: source[0]}
              ],
            ref: source[7]
          }
        ],
        links: [
          [source[1], "Army War College · 304th Sanitary Train"],
          [source[7], "Army Medical Department · Evacuation in the Argonne"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"],
          [source[19], "Army Medical Department · Sanitary train organization, chapter IV"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[20]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[20]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[20]}
              ],
            ref: source[20]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[8], "Army War College · Formation and movements"],
          [source[20], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
