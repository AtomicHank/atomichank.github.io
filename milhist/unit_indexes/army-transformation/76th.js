// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=301",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=305",
    /* 2 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=307",
    /* 3 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=272",
    /* 4 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=273",
    /* 5 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=358",
    /* 6 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=303",
    /* 7 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 8 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 9 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=481",
    /* 10 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 11 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=482",
    /* 12 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=303",
    /* 13 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=483",
    /* 14 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=299",
    /* 15 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 16 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=274",
    /* 17 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 18 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "301-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "301-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "301-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-301-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "301-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "301-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-301-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-302-fa-a": "Battery headquarters, special details, two firing platoons with two 4.7-inch guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-303-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "301-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "301-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-301-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "301-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "301-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "301-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "301-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "301-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "301-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "301-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "301-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "301-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "301-san-amb-301": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "301-san-amb-304": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "301-hosp-fh-301": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "301-hosp-fh-304": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 76,
    name: "76th Division",
    subtitle: "Onaway · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "151st Infantry Brigade", ["301-inf", "302-inf", "302-mg"]],
        ["brigade-2", "152nd Infantry Brigade", ["303-inf", "304-inf", "303-mg"]],
        ["artillery", "151st Field Artillery Brigade", ["301-fa", "302-fa", "303-fa", "301-mortar"]],
        ["troop-title", "Division troops", ["301-mg", "301-eng", "301-sig"]],
        ["trains", "Division trains", ["301-mp", "301-ammo", "301-supply", "301-eng-train", "301-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "151st Brigade", "152nd Brigade", "151st Artillery", "Division troops", "Trains"],
    notes: [
        "The 76th dispersed its men among other formations. The chart preserves the original assignments, including units that never returned from detached duty.",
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
        [source[6], "Army War College · Formation and movements"],
        [source[7], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/d76-division.svg",
    markers: {
      "hq": "../US%20Divisions/1918/76ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/76ID/units/brigade-1.png",
      "301-inf": "../US%20Divisions/1918/76ID/units/301-inf.png",
      "1-301-inf": "../US%20Divisions/1918/76ID/units/1-301.png",
      "2-301-inf": "../US%20Divisions/1918/76ID/units/2-301.png",
      "3-301-inf": "../US%20Divisions/1918/76ID/units/3-301.png",
      "302-inf": "../US%20Divisions/1918/76ID/units/302-inf.png",
      "1-302-inf": "../US%20Divisions/1918/76ID/units/1-302.png",
      "2-302-inf": "../US%20Divisions/1918/76ID/units/2-302.png",
      "3-302-inf": "../US%20Divisions/1918/76ID/units/3-302.png",
      "302-mg": "../US%20Divisions/1918/76ID/units/302-mg.png",
      "brigade-2": "../US%20Divisions/1918/76ID/units/brigade-2.png",
      "303-inf": "../US%20Divisions/1918/76ID/units/303-inf.png",
      "1-303-inf": "../US%20Divisions/1918/76ID/units/1-303.png",
      "2-303-inf": "../US%20Divisions/1918/76ID/units/2-303.png",
      "3-303-inf": "../US%20Divisions/1918/76ID/units/3-303.png",
      "304-inf": "../US%20Divisions/1918/76ID/units/304-inf.png",
      "1-304-inf": "../US%20Divisions/1918/76ID/units/1-304.png",
      "2-304-inf": "../US%20Divisions/1918/76ID/units/2-304.png",
      "3-304-inf": "../US%20Divisions/1918/76ID/units/3-304.png",
      "303-mg": "../US%20Divisions/1918/76ID/units/303-mg.png",
      "artillery": "../US%20Divisions/1918/76ID/units/artillery.png",
      "301-fa": "../US%20Divisions/1918/76ID/units/301-fa.png",
      "1-301-fa": "../US%20Divisions/1918/76ID/units/1-301-fa.png",
      "2-301-fa": "../US%20Divisions/1918/76ID/units/2-301-fa.png",
      "302-fa": "../US%20Divisions/1918/76ID/units/302-fa.png",
      "1-302-fa": "../US%20Divisions/1918/76ID/units/1-302-fa.png",
      "2-302-fa": "../US%20Divisions/1918/76ID/units/2-302-fa.png",
      "3-302-fa": "../US%20Divisions/1918/76ID/units/3-302-fa.png",
      "303-fa": "../US%20Divisions/1918/76ID/units/303-fa.png",
      "1-303-fa": "../US%20Divisions/1918/76ID/units/1-303-fa.png",
      "2-303-fa": "../US%20Divisions/1918/76ID/units/2-303-fa.png",
      "3-303-fa": "../US%20Divisions/1918/76ID/units/3-303-fa.png",
      "301-mortar": "../US%20Divisions/1918/76ID/units/301-mortar.png",
      "trains": "../US%20Divisions/1918/76ID/units/trains.png",
      "301-mp": "../US%20Divisions/1918/76ID/units/301-mp.png",
      "301-ammo": "../US%20Divisions/1918/76ID/units/301-ammo.png",
      "301-supply": "../US%20Divisions/1918/76ID/units/301-supply.png",
      "301-eng-train": "../US%20Divisions/1918/76ID/units/301-eng-train.png",
      "301-san": "../US%20Divisions/1918/76ID/units/301-san.png",
      "troop-title": "../US%20Divisions/1918/76ID/units/troop-title.png",
      "301-mg": "../US%20Divisions/1918/76ID/units/301-mg.png",
      "301-eng": "../US%20Divisions/1918/76ID/units/301-eng.png",
      "1-301-eng": "../US%20Divisions/1918/76ID/units/1-301-eng.png",
      "2-301-eng": "../US%20Divisions/1918/76ID/units/2-301-eng.png",
      "301-sig": "../US%20Divisions/1918/76ID/units/301-sig.png",
      "hq-troop": "../US%20Divisions/1918/76ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "76th Division",
        origin: "National Army",
        stages: [
          {symbol: "US.48.inf.unit", year: "5 Aug 1917", title: "National Army", sub: "New England and New York", ref: source[6]},
          {symbol: "US.48.inf.div.76", year: "Aug 1917", title: "76th Division", sub: "Camp Devens · Massachusetts", ref: source[6]},
          {symbol: "@hq", year: "1918", title: "76th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "US.48.hq.div.76", year: "1 Sept 1921", title: "76th Division", sub: "Hartford, CT · Organized Reserve", ref: source[3]}
        ],
        body: [
          ["Organizing at Camp Devens", "Maj. Gen. Harry F. Hodges took command at Camp Devens on 25 August. Two thousand selectees arrived in early September. Transfers left the division below half strength in March 1918. The April and June drafts helped fill its ranks."],
          ["Service in France", "The Army designated the 76th a depot division while its troops crossed the Atlantic. The 3rd Depot Division trained and forwarded 19,971 replacements before closing on 7 November. The 76th absorbed its remaining staff."],
          ["Organized Reserve", "The Army reconstituted the division on 24 June 1921. Its headquarters opened in Hartford. The new recruiting area covered Connecticut and Rhode Island."],
          ["1918 order of battle", "The 301st Engineers and their train left the 76th Division to serve with IV Corps at Saint-Mihiel. They went on to serve in Germany with the Army of Occupation."]
        ],
        rows: [],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[3], "76th Division · 1 Sept 1921"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "76th Division",
        stages: [
          {symbol: "US.48.inf.div.76", year: "5 Aug 1917", title: "76th Division", sub: "Camp Devens · Massachusetts", ref: source[6]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "76th Division headquarters", ref: source[0]}
        ],
        body: [
          ["Wartime service", "Headquarters Troop sailed from Saint-Nazaire with division headquarters on 27 November 1918. The two had escaped the October order to reduce most units to small record detachments."]
        ],
        caption: "",
        rows: [
          {
            id: "hq-troop-troop",
            label: "HQ Troop",
            station: "Saint-Nazaire",
            group: "Wartime organization",
            info: description["hq-troop-troop"],
            history: "The troop embarked with headquarters on 27 November 1918.",
            stages: [
                {symbol: "US.48.inf.div.76", year: "5 Aug 1917", title: "76th Division", sub: "Camp Devens · Massachusetts", ref: source[6]}
              ],
            ref: source[2]
          }
        ],
        links: [
          [source[2], "Army War College · Headquarters Troop"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "151st Infantry Brigade",
        origin: "76th Division",
        stages: [
          {symbol: "US.48.inf.div.76", year: "5 Aug 1917", title: "76th Division", sub: "Camp Devens · Massachusetts", ref: source[6]},
          {symbol: "@brigade-1", year: "1918", title: "151st Infantry Brigade", sub: "76th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.151", year: "27 Feb 1923", title: "151st Infantry Brigade", sub: "New Haven, CT · 76th Division", ref: source[5]}
        ],
        body: [
          ["Wartime service", "The brigade sailed on 5–6 July. Its regiments separated in France. The 301st took a training district while the 302nd went to the Bordeaux area."],
          ["New assignment", "The 1939 reserve roster groups the 417th and 418th Infantry under this brigade."],
          ["1918 organization", "301st Infantry, 302nd Infantry and the 302nd Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · 151st Infantry Brigade"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[5], "151st Infantry Brigade · 27 Feb 1923"]
        ]
      },
      "301-inf": {
        name: "301st Infantry",
        origin: "Camp Devens · Massachusetts",
        stages: [
          {symbol: "US.48.inf.reg.301", year: "1917", title: "301st Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
          {symbol: "@301-inf", year: "1918", title: "301st Infantry", sub: "151st Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.301", year: "10 Oct 1921", title: "301st Infantry", sub: "Boston, MA · 94th Division", ref: source[9]}
        ],
        body: [
          ["Wartime service", "The regiment ran the first of the five training districts near Saint-Amand-Montrond."],
          ["Organized Reserve", "Most of the regiment assembled in Boston. Reserve officers met at the South Armory or the Custom House Tower."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "301-inf-hq",
            label: "HQ Company",
            station: "301st Infantry",
            group: "Regimental companies",
            info: description["301-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.301", year: "1917", title: "301st Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]}
              ],
            ref: source[10]
          },
          {
            id: "301-inf-mg",
            label: "Machine Gun Company",
            station: "301st Infantry",
            group: "Regimental companies",
            info: description["301-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.301", year: "1917", title: "301st Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]}
              ],
            ref: source[10]
          },
          {
            id: "301-inf-supply",
            label: "Supply Company",
            station: "301st Infantry",
            group: "Regimental companies",
            info: description["301-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.301", year: "1917", title: "301st Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]}
              ],
            ref: source[10]
          },
          {
            id: "1-301-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.301", year: "1917", title: "301st Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@1-301-inf", year: "1918", title: "1st Battalion", sub: "301st Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-301-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.301", year: "1917", title: "301st Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@1-301-inf", year: "1918", title: "1st Battalion", sub: "301st Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-301-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.301", year: "1917", title: "301st Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@1-301-inf", year: "1918", title: "1st Battalion", sub: "301st Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-301-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.301", year: "1917", title: "301st Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@1-301-inf", year: "1918", title: "1st Battalion", sub: "301st Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-301-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.301", year: "1917", title: "301st Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@2-301-inf", year: "1918", title: "2nd Battalion", sub: "301st Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-301-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.301", year: "1917", title: "301st Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@2-301-inf", year: "1918", title: "2nd Battalion", sub: "301st Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-301-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.301", year: "1917", title: "301st Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@2-301-inf", year: "1918", title: "2nd Battalion", sub: "301st Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-301-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.301", year: "1917", title: "301st Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@2-301-inf", year: "1918", title: "2nd Battalion", sub: "301st Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-301-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.301", year: "1917", title: "301st Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@3-301-inf", year: "1918", title: "3rd Battalion", sub: "301st Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-301-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.301", year: "1917", title: "301st Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@3-301-inf", year: "1918", title: "3rd Battalion", sub: "301st Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-301-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.301", year: "1917", title: "301st Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@3-301-inf", year: "1918", title: "3rd Battalion", sub: "301st Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-301-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.301", year: "1917", title: "301st Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@3-301-inf", year: "1918", title: "3rd Battalion", sub: "301st Infantry", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["302-inf", "302-mg"],
        links: [
          [source[9], "Steven E. Clay · 301st Infantry"],
          [source[1], "Army War College · Operations"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "302-inf": {
        name: "302nd Infantry",
        origin: "Camp Devens · Massachusetts",
        stages: [
          {symbol: "US.48.inf.reg.302", year: "1917", title: "302nd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
          {symbol: "@302-inf", year: "1918", title: "302nd Infantry", sub: "151st Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.302", year: "19 Oct 1921", title: "302nd Infantry", sub: "Boston, MA · 94th Division", ref: source[11]},
          {symbol: "US.48.inf.reg.302", year: "Jan 1923", title: "302nd Infantry", sub: "Brockton, MA · 94th Division", ref: source[11]}
        ],
        body: [
          ["Wartime service", "The 302nd left Le Havre for the Bordeaux area on 17 July. It returned to the division on 8 October."],
          ["Organized Reserve", "The three battalion headquarters opened in Brookline, Brockton and Fall River. Regimental headquarters moved to Brockton in January 1923."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "302-inf-hq",
            label: "HQ Company",
            station: "302nd Infantry",
            group: "Regimental companies",
            info: description["301-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.302", year: "1917", title: "302nd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]}
              ],
            ref: source[10]
          },
          {
            id: "302-inf-mg",
            label: "Machine Gun Company",
            station: "302nd Infantry",
            group: "Regimental companies",
            info: description["301-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.302", year: "1917", title: "302nd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]}
              ],
            ref: source[10]
          },
          {
            id: "302-inf-supply",
            label: "Supply Company",
            station: "302nd Infantry",
            group: "Regimental companies",
            info: description["301-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.302", year: "1917", title: "302nd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]}
              ],
            ref: source[10]
          },
          {
            id: "1-302-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.302", year: "1917", title: "302nd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@1-302-inf", year: "1918", title: "1st Battalion", sub: "302nd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-302-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.302", year: "1917", title: "302nd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@1-302-inf", year: "1918", title: "1st Battalion", sub: "302nd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-302-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.302", year: "1917", title: "302nd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@1-302-inf", year: "1918", title: "1st Battalion", sub: "302nd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-302-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.302", year: "1917", title: "302nd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@1-302-inf", year: "1918", title: "1st Battalion", sub: "302nd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-302-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.302", year: "1917", title: "302nd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@2-302-inf", year: "1918", title: "2nd Battalion", sub: "302nd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-302-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.302", year: "1917", title: "302nd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@2-302-inf", year: "1918", title: "2nd Battalion", sub: "302nd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-302-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.302", year: "1917", title: "302nd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@2-302-inf", year: "1918", title: "2nd Battalion", sub: "302nd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-302-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.302", year: "1917", title: "302nd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@2-302-inf", year: "1918", title: "2nd Battalion", sub: "302nd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-302-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.302", year: "1917", title: "302nd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@3-302-inf", year: "1918", title: "3rd Battalion", sub: "302nd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-302-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.302", year: "1917", title: "302nd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@3-302-inf", year: "1918", title: "3rd Battalion", sub: "302nd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-302-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.302", year: "1917", title: "302nd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@3-302-inf", year: "1918", title: "3rd Battalion", sub: "302nd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-302-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.302", year: "1917", title: "302nd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@3-302-inf", year: "1918", title: "3rd Battalion", sub: "302nd Infantry", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["301-inf", "302-mg"],
        links: [
          [source[11], "Steven E. Clay · 302nd Infantry"],
          [source[1], "Army War College · Operations"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "302-mg": {
        name: "302nd Machine Gun Battalion",
        origin: "151st Infantry Brigade",
        stages: [
          {symbol: "@brigade-1", year: "1917–18", title: "151st Infantry Brigade", sub: "76th Division", ref: source[0]},
          {symbol: "@302-mg", year: "1918", title: "302nd Machine Gun Battalion", sub: "151st Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The 302nd belonged to the 151st Brigade. Its parent brigade went to Saint-Aignan–Noyers as the depot closed. The separate machine gun training district belonged to the 301st."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "302-mg-a",
            label: "Company A",
            station: "302nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["301-inf-mg"],
            stages: [
                {symbol: "@302-mg", year: "1918", title: "302nd Machine Gun Battalion", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "302-mg-b",
            label: "Company B",
            station: "302nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["301-inf-mg"],
            stages: [
                {symbol: "@302-mg", year: "1918", title: "302nd Machine Gun Battalion", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "302-mg-c",
            label: "Company C",
            station: "302nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["301-inf-mg"],
            stages: [
                {symbol: "@302-mg", year: "1918", title: "302nd Machine Gun Battalion", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "302-mg-d",
            label: "Company D",
            station: "302nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["301-inf-mg"],
            stages: [
                {symbol: "@302-mg", year: "1918", title: "302nd Machine Gun Battalion", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["301-inf", "302-inf"],
        links: [
          [source[1], "Army War College · 302nd Machine Gun Battalion"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "152nd Infantry Brigade",
        origin: "76th Division",
        stages: [
          {symbol: "US.48.inf.div.76", year: "5 Aug 1917", title: "76th Division", sub: "Camp Devens · Massachusetts", ref: source[6]},
          {symbol: "@brigade-2", year: "1918", title: "152nd Infantry Brigade", sub: "76th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.152", year: "Aug 1922", title: "152nd Infantry Brigade", sub: "Hartford, CT · 76th Division", ref: source[5]}
        ],
        body: [
          ["Wartime service", "Both infantry regiments ran training districts. On 7 November the brigade moved to the 41st Division’s depot at Saint-Aignan–Noyers."],
          ["New assignment", "The 1939 reserve roster groups the 304th and 385th Infantry under this brigade."],
          ["1918 organization", "303rd Infantry, 304th Infantry and the 303rd Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · 152nd Infantry Brigade"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[5], "152nd Infantry Brigade · Aug 1922"]
        ]
      },
      "303-inf": {
        name: "303rd Infantry",
        origin: "Camp Devens · Massachusetts",
        stages: [
          {symbol: "US.48.inf.reg.303", year: "1917", title: "303rd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
          {symbol: "@303-inf", year: "1918", title: "303rd Infantry", sub: "152nd Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.303", year: "1939", title: "303rd Infantry", sub: "Lewiston, ME · 97th Division", ref: source[12]}
        ],
        body: [
          ["Wartime service", "The 303rd took charge of the second district when the division opened its replacement depot."],
          ["Organized Reserve", "The three battalion headquarters opened in Farmington, Auburn and Portland."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "303-inf-hq",
            label: "HQ Company",
            station: "303rd Infantry",
            group: "Regimental companies",
            info: description["301-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.303", year: "1917", title: "303rd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]}
              ],
            ref: source[10]
          },
          {
            id: "303-inf-mg",
            label: "Machine Gun Company",
            station: "303rd Infantry",
            group: "Regimental companies",
            info: description["301-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.303", year: "1917", title: "303rd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]}
              ],
            ref: source[10]
          },
          {
            id: "303-inf-supply",
            label: "Supply Company",
            station: "303rd Infantry",
            group: "Regimental companies",
            info: description["301-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.303", year: "1917", title: "303rd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]}
              ],
            ref: source[10]
          },
          {
            id: "1-303-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.303", year: "1917", title: "303rd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@1-303-inf", year: "1918", title: "1st Battalion", sub: "303rd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-303-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.303", year: "1917", title: "303rd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@1-303-inf", year: "1918", title: "1st Battalion", sub: "303rd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-303-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.303", year: "1917", title: "303rd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@1-303-inf", year: "1918", title: "1st Battalion", sub: "303rd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-303-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.303", year: "1917", title: "303rd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@1-303-inf", year: "1918", title: "1st Battalion", sub: "303rd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-303-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.303", year: "1917", title: "303rd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@2-303-inf", year: "1918", title: "2nd Battalion", sub: "303rd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-303-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.303", year: "1917", title: "303rd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@2-303-inf", year: "1918", title: "2nd Battalion", sub: "303rd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-303-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.303", year: "1917", title: "303rd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@2-303-inf", year: "1918", title: "2nd Battalion", sub: "303rd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-303-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.303", year: "1917", title: "303rd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@2-303-inf", year: "1918", title: "2nd Battalion", sub: "303rd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-303-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.303", year: "1917", title: "303rd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@3-303-inf", year: "1918", title: "3rd Battalion", sub: "303rd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-303-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.303", year: "1917", title: "303rd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@3-303-inf", year: "1918", title: "3rd Battalion", sub: "303rd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-303-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.303", year: "1917", title: "303rd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@3-303-inf", year: "1918", title: "3rd Battalion", sub: "303rd Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-303-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.303", year: "1917", title: "303rd Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@3-303-inf", year: "1918", title: "3rd Battalion", sub: "303rd Infantry", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["304-inf", "303-mg"],
        links: [
          [source[11], "Steven E. Clay · 303rd Infantry"],
          [source[1], "Army War College · Operations"],
          [source[12], "Army order of battle · 97th Division"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "304-inf": {
        name: "304th Infantry",
        origin: "Camp Devens · Massachusetts",
        stages: [
          {symbol: "US.48.inf.reg.304", year: "1917", title: "304th Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
          {symbol: "@304-inf", year: "1918", title: "304th Infantry", sub: "152nd Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.304", year: "23 Dec 1921", title: "304th Infantry", sub: "Hartford, CT · 76th Division", ref: source[13]}
        ],
        body: [
          ["Wartime service", "The 304th managed the third training district. It was the only one of the four wartime infantry regiments on the division’s 1939 roster."],
          ["Organized Reserve", "The three battalion headquarters opened in Manchester, Hartford and Torrington."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "304-inf-hq",
            label: "HQ Company",
            station: "304th Infantry",
            group: "Regimental companies",
            info: description["301-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.304", year: "1917", title: "304th Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]}
              ],
            ref: source[10]
          },
          {
            id: "304-inf-mg",
            label: "Machine Gun Company",
            station: "304th Infantry",
            group: "Regimental companies",
            info: description["301-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.304", year: "1917", title: "304th Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]}
              ],
            ref: source[10]
          },
          {
            id: "304-inf-supply",
            label: "Supply Company",
            station: "304th Infantry",
            group: "Regimental companies",
            info: description["301-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.304", year: "1917", title: "304th Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]}
              ],
            ref: source[10]
          },
          {
            id: "1-304-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.304", year: "1917", title: "304th Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@1-304-inf", year: "1918", title: "1st Battalion", sub: "304th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-304-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.304", year: "1917", title: "304th Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@1-304-inf", year: "1918", title: "1st Battalion", sub: "304th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-304-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.304", year: "1917", title: "304th Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@1-304-inf", year: "1918", title: "1st Battalion", sub: "304th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-304-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.304", year: "1917", title: "304th Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@1-304-inf", year: "1918", title: "1st Battalion", sub: "304th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-304-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.304", year: "1917", title: "304th Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@2-304-inf", year: "1918", title: "2nd Battalion", sub: "304th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-304-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.304", year: "1917", title: "304th Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@2-304-inf", year: "1918", title: "2nd Battalion", sub: "304th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-304-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.304", year: "1917", title: "304th Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@2-304-inf", year: "1918", title: "2nd Battalion", sub: "304th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-304-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.304", year: "1917", title: "304th Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@2-304-inf", year: "1918", title: "2nd Battalion", sub: "304th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-304-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.304", year: "1917", title: "304th Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@3-304-inf", year: "1918", title: "3rd Battalion", sub: "304th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-304-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.304", year: "1917", title: "304th Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@3-304-inf", year: "1918", title: "3rd Battalion", sub: "304th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-304-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.304", year: "1917", title: "304th Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@3-304-inf", year: "1918", title: "3rd Battalion", sub: "304th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "3-304-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-301-a"],
            stages: [
                {symbol: "US.48.inf.reg.304", year: "1917", title: "304th Infantry", sub: "Camp Devens · Massachusetts", ref: source[6]},
                {symbol: "@3-304-inf", year: "1918", title: "3rd Battalion", sub: "304th Infantry", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["303-inf", "303-mg"],
        links: [
          [source[13], "Steven E. Clay · 304th Infantry"],
          [source[1], "Army War College · Operations"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "303-mg": {
        name: "303rd Machine Gun Battalion",
        origin: "152nd Infantry Brigade",
        stages: [
          {symbol: "@brigade-2", year: "1917–18", title: "152nd Infantry Brigade", sub: "76th Division", ref: source[0]},
          {symbol: "@303-mg", year: "1918", title: "303rd Machine Gun Battalion", sub: "152nd Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The 303rd provided machine guns for the 152nd Brigade. The division reduced most of its troops to training cadres in August and sent the brigade to the 1st Depot Division in November."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "303-mg-a",
            label: "Company A",
            station: "303rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["301-inf-mg"],
            stages: [
                {symbol: "@303-mg", year: "1918", title: "303rd Machine Gun Battalion", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "303-mg-b",
            label: "Company B",
            station: "303rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["301-inf-mg"],
            stages: [
                {symbol: "@303-mg", year: "1918", title: "303rd Machine Gun Battalion", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "303-mg-c",
            label: "Company C",
            station: "303rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["301-inf-mg"],
            stages: [
                {symbol: "@303-mg", year: "1918", title: "303rd Machine Gun Battalion", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "303-mg-d",
            label: "Company D",
            station: "303rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["301-inf-mg"],
            stages: [
                {symbol: "@303-mg", year: "1918", title: "303rd Machine Gun Battalion", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["303-inf", "304-inf"],
        links: [
          [source[1], "Army War College · 303rd Machine Gun Battalion"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "151st Field Artillery Brigade",
        origin: "76th Division",
        stages: [
          {symbol: "US.48.inf.div.76", year: "5 Aug 1917", title: "76th Division", sub: "Camp Devens · Massachusetts", ref: source[6]},
          {symbol: "@artillery", year: "1918", title: "151st Field Artillery Brigade", sub: "76th Division", ref: source[0]},
          {symbol: "US.48.art.bde.151", year: "1939", title: "151st Field Artillery Brigade", sub: "New Haven, CT · 76th Division", ref: source[4]}
        ],
        body: [
          ["Wartime service", "The brigade trained at two sites in France. Without the 301st Field Artillery, it supported French corps in the Saint-Mihiel sector in November and later served with IX Corps."],
          ["1918 organization", "301st Field Artillery, 302nd Field Artillery, 303rd Field Artillery and the 301st Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · 151st Field Artillery Brigade"],
          [source[4], "Army order of battle · 1939 station"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"]
        ]
      },
      "301-fa": {
        name: "301st Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "@artillery", year: "1917–18", title: "151st Field Artillery Brigade", sub: "76th Division", ref: source[0]},
          {symbol: "@301-fa", year: "1918", title: "301st Field Artillery", sub: "75 mm guns · 151st Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.301", year: "1939", title: "301st Field Artillery", sub: "Boston, MA · 94th Division", ref: source[14]}
        ],
        body: [
          ["Wartime service", "The regiment trained at Camp de Souge. It left the brigade for the Services of Supply in November and sailed from Brest on 28 December."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "301-fa-hq",
            label: "HQ Company",
            station: "301st Field Artillery",
            group: "Regimental companies",
            info: description["301-fa-hq"],
            stages: [
                {symbol: "@301-fa", year: "1918", title: "301st Field Artillery", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "301-fa-supply",
            label: "Supply Company",
            station: "301st Field Artillery",
            group: "Regimental companies",
            info: description["301-fa-supply"],
            stages: [
                {symbol: "@301-fa", year: "1918", title: "301st Field Artillery", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-301-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-301-fa-a"],
            stages: [
                {symbol: "@301-fa", year: "1918", title: "301st Field Artillery", sub: "Parent unit · 76th Division", ref: source[0]},
                {symbol: "@1-301-fa", year: "1918", title: "1st Battalion", sub: "301st Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-301-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-301-fa-a"],
            stages: [
                {symbol: "@301-fa", year: "1918", title: "301st Field Artillery", sub: "Parent unit · 76th Division", ref: source[0]},
                {symbol: "@1-301-fa", year: "1918", title: "1st Battalion", sub: "301st Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-301-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-301-fa-a"],
            stages: [
                {symbol: "@301-fa", year: "1918", title: "301st Field Artillery", sub: "Parent unit · 76th Division", ref: source[0]},
                {symbol: "@1-301-fa", year: "1918", title: "1st Battalion", sub: "301st Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-301-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-301-fa-a"],
            stages: [
                {symbol: "@301-fa", year: "1918", title: "301st Field Artillery", sub: "Parent unit · 76th Division", ref: source[0]},
                {symbol: "@2-301-fa", year: "1918", title: "2nd Battalion", sub: "301st Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-301-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-301-fa-a"],
            stages: [
                {symbol: "@301-fa", year: "1918", title: "301st Field Artillery", sub: "Parent unit · 76th Division", ref: source[0]},
                {symbol: "@2-301-fa", year: "1918", title: "2nd Battalion", sub: "301st Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-301-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-301-fa-a"],
            stages: [
                {symbol: "@301-fa", year: "1918", title: "301st Field Artillery", sub: "Parent unit · 76th Division", ref: source[0]},
                {symbol: "@2-301-fa", year: "1918", title: "2nd Battalion", sub: "301st Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["302-fa", "303-fa", "301-mortar"],
        links: [
          [source[0], "Army War College · 301st Field Artillery"],
          [source[14], "Army order of battle · 1939 station"],
          [source[2], "Army War College · Demobilization"],
          [source[6], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"]
        ]
      },
      "302-fa": {
        name: "302nd Field Artillery",
        origin: "4.7-inch guns",
        stages: [
          {symbol: "@artillery", year: "1917–18", title: "151st Field Artillery Brigade", sub: "76th Division", ref: source[0]},
          {symbol: "@302-fa", year: "1918", title: "302nd Field Artillery", sub: "4.7-inch guns · 151st Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.302", year: "1939", title: "302nd Field Artillery", sub: "Providence, RI · 76th Division", ref: source[4]}
        ],
        body: [
          ["Wartime service", "After training at Camp de Souge, the 302nd joined the brigade’s corps artillery assignment in the Saint-Mihiel sector in November."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 4.7-inch guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "302-fa-hq",
            label: "HQ Company",
            station: "302nd Field Artillery",
            group: "Regimental companies",
            info: description["301-fa-hq"],
            stages: [
                {symbol: "@302-fa", year: "1918", title: "302nd Field Artillery", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "302-fa-supply",
            label: "Supply Company",
            station: "302nd Field Artillery",
            group: "Regimental companies",
            info: description["301-fa-supply"],
            stages: [
                {symbol: "@302-fa", year: "1918", title: "302nd Field Artillery", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-302-fa-a",
            label: "Battery A",
            station: "4.7-inch guns",
            group: "1st Battalion",
            info: description["1-302-fa-a"],
            stages: [
                {symbol: "@302-fa", year: "1918", title: "302nd Field Artillery", sub: "Parent unit · 76th Division", ref: source[0]},
                {symbol: "@1-302-fa", year: "1918", title: "1st Battalion", sub: "302nd Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-302-fa-b",
            label: "Battery B",
            station: "4.7-inch guns",
            group: "1st Battalion",
            info: description["1-302-fa-a"],
            stages: [
                {symbol: "@302-fa", year: "1918", title: "302nd Field Artillery", sub: "Parent unit · 76th Division", ref: source[0]},
                {symbol: "@1-302-fa", year: "1918", title: "1st Battalion", sub: "302nd Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-302-fa-c",
            label: "Battery C",
            station: "4.7-inch guns",
            group: "2nd Battalion",
            info: description["1-302-fa-a"],
            stages: [
                {symbol: "@302-fa", year: "1918", title: "302nd Field Artillery", sub: "Parent unit · 76th Division", ref: source[0]},
                {symbol: "@2-302-fa", year: "1918", title: "2nd Battalion", sub: "302nd Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-302-fa-d",
            label: "Battery D",
            station: "4.7-inch guns",
            group: "2nd Battalion",
            info: description["1-302-fa-a"],
            stages: [
                {symbol: "@302-fa", year: "1918", title: "302nd Field Artillery", sub: "Parent unit · 76th Division", ref: source[0]},
                {symbol: "@2-302-fa", year: "1918", title: "2nd Battalion", sub: "302nd Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-302-fa-e",
            label: "Battery E",
            station: "4.7-inch guns",
            group: "3rd Battalion",
            info: description["1-302-fa-a"],
            stages: [
                {symbol: "@302-fa", year: "1918", title: "302nd Field Artillery", sub: "Parent unit · 76th Division", ref: source[0]},
                {symbol: "@3-302-fa", year: "1918", title: "3rd Battalion", sub: "302nd Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-302-fa-f",
            label: "Battery F",
            station: "4.7-inch guns",
            group: "3rd Battalion",
            info: description["1-302-fa-a"],
            stages: [
                {symbol: "@302-fa", year: "1918", title: "302nd Field Artillery", sub: "Parent unit · 76th Division", ref: source[0]},
                {symbol: "@3-302-fa", year: "1918", title: "3rd Battalion", sub: "302nd Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["301-fa", "303-fa", "301-mortar"],
        links: [
          [source[1], "Army War College · 302nd Field Artillery"],
          [source[4], "Army order of battle · 1939 station"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"]
        ]
      },
      "303-fa": {
        name: "303rd Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "@artillery", year: "1917–18", title: "151st Field Artillery Brigade", sub: "76th Division", ref: source[0]},
          {symbol: "@303-fa", year: "1918", title: "303rd Field Artillery", sub: "155 mm howitzers · 151st Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.303", year: "1939", title: "303rd Field Artillery", sub: "Portland, ME · 97th Division", ref: source[12]}
        ],
        body: [
          ["Wartime service", "The howitzer regiment trained separately at Clermont-Ferrand from 5 August to 1 November. It then joined the brigade’s work with French corps."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "303-fa-hq",
            label: "HQ Company",
            station: "303rd Field Artillery",
            group: "Regimental companies",
            info: description["301-fa-hq"],
            stages: [
                {symbol: "@303-fa", year: "1918", title: "303rd Field Artillery", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "303-fa-supply",
            label: "Supply Company",
            station: "303rd Field Artillery",
            group: "Regimental companies",
            info: description["301-fa-supply"],
            stages: [
                {symbol: "@303-fa", year: "1918", title: "303rd Field Artillery", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-303-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-303-fa-a"],
            stages: [
                {symbol: "@303-fa", year: "1918", title: "303rd Field Artillery", sub: "Parent unit · 76th Division", ref: source[0]},
                {symbol: "@1-303-fa", year: "1918", title: "1st Battalion", sub: "303rd Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-303-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-303-fa-a"],
            stages: [
                {symbol: "@303-fa", year: "1918", title: "303rd Field Artillery", sub: "Parent unit · 76th Division", ref: source[0]},
                {symbol: "@1-303-fa", year: "1918", title: "1st Battalion", sub: "303rd Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-303-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-303-fa-a"],
            stages: [
                {symbol: "@303-fa", year: "1918", title: "303rd Field Artillery", sub: "Parent unit · 76th Division", ref: source[0]},
                {symbol: "@2-303-fa", year: "1918", title: "2nd Battalion", sub: "303rd Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-303-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-303-fa-a"],
            stages: [
                {symbol: "@303-fa", year: "1918", title: "303rd Field Artillery", sub: "Parent unit · 76th Division", ref: source[0]},
                {symbol: "@2-303-fa", year: "1918", title: "2nd Battalion", sub: "303rd Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-303-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-303-fa-a"],
            stages: [
                {symbol: "@303-fa", year: "1918", title: "303rd Field Artillery", sub: "Parent unit · 76th Division", ref: source[0]},
                {symbol: "@3-303-fa", year: "1918", title: "3rd Battalion", sub: "303rd Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-303-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-303-fa-a"],
            stages: [
                {symbol: "@303-fa", year: "1918", title: "303rd Field Artillery", sub: "Parent unit · 76th Division", ref: source[0]},
                {symbol: "@3-303-fa", year: "1918", title: "3rd Battalion", sub: "303rd Field Artillery", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["301-fa", "302-fa", "301-mortar"],
        links: [
          [source[0], "Army War College · 303rd Field Artillery"],
          [source[12], "Army order of battle · 1939 station"],
          [source[6], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"]
        ]
      },
      "301-mortar": {
        name: "301st Trench Mortar Battery",
        origin: "151st Field Artillery Brigade",
        stages: [
          {symbol: "@artillery", year: "1917–18", title: "151st Field Artillery Brigade", sub: "76th Division", ref: source[0]},
          {symbol: "@301-mortar", year: "1918", title: "301st Trench Mortar Battery", sub: "151st Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The battery belonged to the 151st Field Artillery Brigade. The brigade’s remaining units sailed from Bordeaux in April 1919 after the 301st Field Artillery had already gone home."]
        ],
        caption: "",
        rows: [
          {
            id: "301-mortar-battery",
            label: "Mortar Battery",
            station: "151st Field Artillery Brigade",
            group: "Wartime organization",
            info: description["301-mortar-battery"],
            stages: [
                {symbol: "@artillery", year: "1917–18", title: "151st Field Artillery Brigade", sub: "76th Division", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["301-fa", "302-fa", "303-fa"],
        links: [
          [source[2], "Army War College · 301st Trench Mortar Battery"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "76th Division",
        stages: [
          {symbol: "US.48.inf.div.76", year: "5 Aug 1917", title: "76th Division", sub: "Camp Devens · Massachusetts", ref: source[6]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "76th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The division gave several of these units training districts. The engineers and signal troops then left to serve at corps level."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Division troops"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"]
        ]
      },
      "301-mg": {
        name: "301st Machine Gun Battalion",
        origin: "Division troops",
        stages: [
          {symbol: "@troop-title", year: "1917–18", title: "Division troops", sub: "76th Division", ref: source[0]},
          {symbol: "@301-mg", year: "1918", title: "301st Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The division assigned its machine gun battalion the fourth training district. On 7 November the battalion moved to Saint-Aignan–Noyers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "301-mg-a",
            label: "Company A",
            station: "301st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["301-mg-a"],
            stages: [
                {symbol: "@301-mg", year: "1918", title: "301st Machine Gun Battalion", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "301-mg-b",
            label: "Company B",
            station: "301st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["301-mg-a"],
            stages: [
                {symbol: "@301-mg", year: "1918", title: "301st Machine Gun Battalion", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[10]
          }
        ],
        related: ["301-eng", "301-sig"],
        links: [
          [source[1], "Army War College · 301st Machine Gun Battalion"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[10], "AEF organization tables · 1918"]
        ]
      },
      "301-eng": {
        name: "301st Engineers",
        origin: "Division troops",
        stages: [
          {symbol: "@troop-title", year: "1917–18", title: "Division troops", sub: "76th Division", ref: source[0]},
          {symbol: "@301-eng", year: "1918", title: "301st Engineers", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.eng.reg.301", year: "1939", title: "301st Engineers", sub: "New Haven, CT · 76th Division", ref: source[16]}
        ],
        body: [
          ["Wartime service", "The engineers took the fifth training district before joining IV Corps at Toul on 9 September. They supported the Saint-Mihiel offensive and later served near Coblenz in Germany."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-301-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-301-eng-a"],
            stages: [
                {symbol: "@301-eng", year: "1918", title: "301st Engineers", sub: "Parent unit · 76th Division", ref: source[0]},
                {symbol: "@1-301-eng", year: "1918", title: "1st Battalion", sub: "301st Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-301-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-301-eng-a"],
            stages: [
                {symbol: "@301-eng", year: "1918", title: "301st Engineers", sub: "Parent unit · 76th Division", ref: source[0]},
                {symbol: "@1-301-eng", year: "1918", title: "1st Battalion", sub: "301st Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-301-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-301-eng-a"],
            stages: [
                {symbol: "@301-eng", year: "1918", title: "301st Engineers", sub: "Parent unit · 76th Division", ref: source[0]},
                {symbol: "@1-301-eng", year: "1918", title: "1st Battalion", sub: "301st Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-301-eng-d",
            label: "Company D",
            station: "VI Corps · Lorraine",
            group: "2nd Battalion",
            info: description["1-301-eng-a"],
            history: "The Army detached the 2nd Battalion to VI Corps from 22 September to 7 October and again for defensive service from 23 October through the armistice.",
            stages: [
                {symbol: "@301-eng", year: "1918", title: "301st Engineers", sub: "Parent unit · 76th Division", ref: source[0]},
                {symbol: "@2-301-eng", year: "1918", title: "2nd Battalion", sub: "301st Engineers", ref: source[0]}
              ],
            ref: source[0]
          },
          {
            id: "2-301-eng-e",
            label: "Company E",
            station: "VI Corps · Lorraine",
            group: "2nd Battalion",
            info: description["1-301-eng-a"],
            history: "The Army detached the 2nd Battalion to VI Corps from 22 September to 7 October and again for defensive service from 23 October through the armistice.",
            stages: [
                {symbol: "@301-eng", year: "1918", title: "301st Engineers", sub: "Parent unit · 76th Division", ref: source[0]},
                {symbol: "@2-301-eng", year: "1918", title: "2nd Battalion", sub: "301st Engineers", ref: source[0]}
              ],
            ref: source[0]
          },
          {
            id: "2-301-eng-f",
            label: "Company F",
            station: "VI Corps · Lorraine",
            group: "2nd Battalion",
            info: description["1-301-eng-a"],
            history: "The Army detached the 2nd Battalion to VI Corps from 22 September to 7 October and again for defensive service from 23 October through the armistice.",
            stages: [
                {symbol: "@301-eng", year: "1918", title: "301st Engineers", sub: "Parent unit · 76th Division", ref: source[0]},
                {symbol: "@2-301-eng", year: "1918", title: "2nd Battalion", sub: "301st Engineers", ref: source[0]}
              ],
            ref: source[0]
          }
        ],
        related: ["301-eng-train"],
        links: [
          [source[2], "Army War College · 301st Engineers"],
          [source[16], "Army order of battle · 1939 station"],
          [source[0], "Army War College · Engineer detachments"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "301-sig": {
        name: "301st Field Signal Battalion",
        origin: "Division troops",
        stages: [
          {symbol: "@troop-title", year: "1917–18", title: "Division troops", sub: "76th Division", ref: source[0]},
          {symbol: "@301-sig", year: "1918", title: "301st Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The battalion left Saint-Geosmes on 24 September for the Marbache sector. It continued with VI Corps in Lorraine and Luxembourg."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "301-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["301-sig-a"],
            stages: [
                {symbol: "@301-sig", year: "1918", title: "301st Field Signal Battalion", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "301-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["301-sig-b"],
            stages: [
                {symbol: "@301-sig", year: "1918", title: "301st Field Signal Battalion", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "301-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["301-sig-c"],
            stages: [
                {symbol: "@301-sig", year: "1918", title: "301st Field Signal Battalion", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["301-mg", "301-eng"],
        links: [
          [source[2], "Army War College · 301st Field Signal Battalion"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "76th Division",
        stages: [
          {symbol: "US.48.inf.div.76", year: "5 Aug 1917", title: "76th Division", sub: "Camp Devens · Massachusetts", ref: source[6]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "76th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Wartime service", "After the depot closed, the trains split among the Services of Supply, corps troops and the records detachment."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Division trains"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"]
        ]
      },
      "301-mp": {
        name: "301st Train Headquarters and Military Police",
        origin: "Division trains",
        stages: [
          {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "76th Division", ref: source[0]},
          {symbol: "@301-mp", year: "1918", title: "301st Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Wartime service", "On 7 November the train staff and military police moved to Saint-Aignan–Noyers. There the Army reduced the incoming units to a small group that kept their records."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "301-mp-1",
            label: "1st MP Company",
            station: "301st Train Headquarters and Military Police",
            group: "Military police",
            info: description["301-mp-1"],
            stages: [
                {symbol: "@301-mp", year: "1918", title: "301st Train Headquarters and Military Police", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "301-mp-2",
            label: "2nd MP Company",
            station: "301st Train Headquarters and Military Police",
            group: "Military police",
            info: description["301-mp-1"],
            stages: [
                {symbol: "@301-mp", year: "1918", title: "301st Train Headquarters and Military Police", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[1], "Army War College · 301st Train Headquarters and Military Police"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "301-ammo": {
        name: "301st Ammunition Train",
        origin: "Division trains",
        stages: [
          {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "76th Division", ref: source[0]},
          {symbol: "@301-ammo", year: "1918", title: "301st Ammunition Train", sub: "Division trains", ref: source[0]},
          {symbol: "US.48.ammo.unit.301", year: "1939", title: "301st Ammunition Train", sub: "Hartford, CT · 76th Division", ref: source[4]}
        ],
        body: [
          ["Wartime service", "The ammunition train trained at Camp de Souge with the artillery. The Army’s detachment table also lists it with corps artillery in November."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "301-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["301-ammo-a"],
            stages: [
                {symbol: "@301-ammo", year: "1918", title: "301st Ammunition Train", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "301-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["301-ammo-a"],
            stages: [
                {symbol: "@301-ammo", year: "1918", title: "301st Ammunition Train", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "301-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["301-ammo-a"],
            stages: [
                {symbol: "@301-ammo", year: "1918", title: "301st Ammunition Train", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "301-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["301-ammo-a"],
            stages: [
                {symbol: "@301-ammo", year: "1918", title: "301st Ammunition Train", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "301-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["301-ammo-e"],
            stages: [
                {symbol: "@301-ammo", year: "1918", title: "301st Ammunition Train", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "301-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["301-ammo-e"],
            stages: [
                {symbol: "@301-ammo", year: "1918", title: "301st Ammunition Train", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "301-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["301-ammo-g"],
            stages: [
                {symbol: "@301-ammo", year: "1918", title: "301st Ammunition Train", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[0], "Army War College · 301st Ammunition Train"],
          [source[4], "Army order of battle · 1939 station"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "301-supply": {
        name: "301st Supply Train",
        origin: "Division trains",
        stages: [
          {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "76th Division", ref: source[0]},
          {symbol: "@301-supply", year: "1918", title: "301st Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The train reached Le Havre on 20 November for convoy work. Half sailed from there in May 1919. The others left Saint-Nazaire in June."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "301-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["301-supply-a"],
            stages: [
                {symbol: "@301-supply", year: "1918", title: "301st Supply Train", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "301-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["301-supply-a"],
            stages: [
                {symbol: "@301-supply", year: "1918", title: "301st Supply Train", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "301-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["301-supply-a"],
            stages: [
                {symbol: "@301-supply", year: "1918", title: "301st Supply Train", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "301-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["301-supply-a"],
            stages: [
                {symbol: "@301-supply", year: "1918", title: "301st Supply Train", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "301-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["301-supply-a"],
            stages: [
                {symbol: "@301-supply", year: "1918", title: "301st Supply Train", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "301-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["301-supply-a"],
            stages: [
                {symbol: "@301-supply", year: "1918", title: "301st Supply Train", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[2], "Army War College · 301st Supply Train"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "301-eng-train": {
        name: "301st Engineer Train",
        origin: "Division trains",
        stages: [
          {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "76th Division", ref: source[0]},
          {symbol: "@301-eng-train", year: "1918", title: "301st Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The train stayed with the engineers in IV Corps from Saint-Mihiel through occupation duty near Coblenz. The two moved to Saint-Nazaire on 27 May 1919."]
        ],
        caption: "",
        rows: [
          {
            id: "301-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["301-eng-train-train"],
            stages: [
                {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "76th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["301-eng"],
        links: [
          [source[2], "Army War College · 301st Engineer Train"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "301-san": {
        name: "301st Sanitary Train",
        origin: "Division trains",
        stages: [
          {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "76th Division", ref: source[0]},
          {symbol: "@301-san", year: "1918", title: "301st Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Wartime service", "On 17 November IV Corps received the train except for Ambulance Company 304 and Field Hospital 304. The Army reduced both exceptions to cadres."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 304 and Field Hospital 304 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "301-san-amb-301",
            label: "Ambulance Co. 301",
            station: "IV Corps · Coblenz",
            group: "Ambulance companies",
            info: description["301-san-amb-301"],
            history: "Ambulance Company 301 belonged to the part of the train that joined IV Corps on 17 November and served in the occupation force near Coblenz.",
            stages: [
                {symbol: "@301-san", year: "1918", title: "301st Sanitary Train", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[2]
          },
          {
            id: "301-san-amb-302",
            label: "Ambulance Co. 302",
            station: "IV Corps · Coblenz",
            group: "Ambulance companies",
            info: description["301-san-amb-301"],
            history: "Ambulance Company 302 belonged to the part of the train that joined IV Corps on 17 November and served in the occupation force near Coblenz.",
            stages: [
                {symbol: "@301-san", year: "1918", title: "301st Sanitary Train", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[2]
          },
          {
            id: "301-san-amb-303",
            label: "Ambulance Co. 303",
            station: "IV Corps · Coblenz",
            group: "Ambulance companies",
            info: description["301-san-amb-301"],
            history: "Ambulance Company 303 belonged to the part of the train that joined IV Corps on 17 November and served in the occupation force near Coblenz.",
            stages: [
                {symbol: "@301-san", year: "1918", title: "301st Sanitary Train", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[2]
          },
          {
            id: "301-san-amb-304",
            label: "Ambulance Co. 304",
            station: "Training cadre",
            group: "Ambulance companies",
            info: description["301-san-amb-304"],
            history: "Ambulance Company 304 remained behind as a cadre on 17 November when the rest of the train went to IV Corps.",
            stages: [
                {symbol: "@301-san", year: "1918", title: "301st Sanitary Train", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[1]
          },
          {
            id: "301-hosp-fh-301",
            label: "Field Hospital 301",
            station: "IV Corps · Coblenz",
            group: "Field hospitals",
            info: description["301-hosp-fh-301"],
            history: "Field Hospital 301 belonged to the part of the train that joined IV Corps on 17 November and served in the occupation force near Coblenz.",
            stages: [
                {symbol: "@301-san", year: "1918", title: "301st Sanitary Train", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[2]
          },
          {
            id: "301-hosp-fh-302",
            label: "Field Hospital 302",
            station: "IV Corps · Coblenz",
            group: "Field hospitals",
            info: description["301-hosp-fh-301"],
            history: "Field Hospital 302 belonged to the part of the train that joined IV Corps on 17 November and served in the occupation force near Coblenz.",
            stages: [
                {symbol: "@301-san", year: "1918", title: "301st Sanitary Train", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[2]
          },
          {
            id: "301-hosp-fh-303",
            label: "Field Hospital 303",
            station: "IV Corps · Coblenz",
            group: "Field hospitals",
            info: description["301-hosp-fh-301"],
            history: "Field Hospital 303 belonged to the part of the train that joined IV Corps on 17 November and served in the occupation force near Coblenz.",
            stages: [
                {symbol: "@301-san", year: "1918", title: "301st Sanitary Train", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[2]
          },
          {
            id: "301-hosp-fh-304",
            label: "Field Hospital 304",
            station: "Training cadre",
            group: "Field hospitals",
            info: description["301-hosp-fh-304"],
            history: "Field Hospital 304 remained behind as a cadre on 17 November when the rest of the train went to IV Corps.",
            stages: [
                {symbol: "@301-san", year: "1918", title: "301st Sanitary Train", sub: "Parent unit · 76th Division", ref: source[0]}
              ],
            ref: source[1]
          }
        ],
        links: [
          [source[1], "Army War College · 301st Sanitary Train"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"],
          [source[17], "Army Medical Department · Sanitary train organization, chapter IV"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[18]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[18]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[18]}
              ],
            ref: source[18]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[18], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
