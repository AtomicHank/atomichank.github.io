// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=309",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=313",
    /* 2 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=319",
    /* 3 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=274",
    /* 4 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=275",
    /* 5 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=359",
    /* 6 */ "https://achh.army.mil/history/book-wwi-fieldoperations-combatdivs/",
    /* 7 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter25/",
    /* 8 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/infantry-in-battle.pdf#page=413",
    /* 9 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=311",
    /* 10 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 11 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 12 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=483",
    /* 13 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 14 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=317",
    /* 15 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=484",
    /* 16 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=315",
    /* 17 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=485",
    /* 18 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 19 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 20 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter30/",
    /* 21 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "305-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "305-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "305-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-305-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "304-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "304-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-304-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-306-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "302-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "304-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-302-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "302-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "302-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "302-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "302-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "302-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "302-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "302-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "302-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "302-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "302-san-amb-305": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "302-san-amb-308": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "302-hosp-fh-305": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "302-hosp-fh-308": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 77,
    name: "77th Division",
    subtitle: "Statue of Liberty · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "153rd Infantry Brigade", ["305-inf", "306-inf", "305-mg"]],
        ["brigade-2", "154th Infantry Brigade", ["307-inf", "308-inf", "306-mg"]],
        ["artillery", "152nd Field Artillery Brigade", ["304-fa", "305-fa", "306-fa", "302-mortar"]],
        ["troop-title", "Division troops", ["304-mg", "302-eng", "302-sig"]],
        ["trains", "Division trains", ["302-mp", "302-ammo", "302-supply", "302-eng-train", "302-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "153rd Brigade", "154th Brigade", "152nd Artillery", "Division troops", "Trains"],
    notes: [
        "The Lost Battalion drew men from two infantry regiments and a machine gun battalion. Each company stays under its parent unit here.",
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
        [source[8], "Infantry in Battle · The Lost Battalion"],
        [source[9], "Army War College · Formation and movements"],
        [source[10], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Divisions/1918/77ID/patch.png",
    markers: {
      "hq": "../US%20Divisions/1918/77ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/77ID/units/brigade-1.png",
      "305-inf": "../US%20Divisions/1918/77ID/units/305-inf.png",
      "1-305-inf": "../US%20Divisions/1918/77ID/units/1-305.png",
      "2-305-inf": "../US%20Divisions/1918/77ID/units/2-305.png",
      "3-305-inf": "../US%20Divisions/1918/77ID/units/3-305.png",
      "306-inf": "../US%20Divisions/1918/77ID/units/306-inf.png",
      "1-306-inf": "../US%20Divisions/1918/77ID/units/1-306.png",
      "2-306-inf": "../US%20Divisions/1918/77ID/units/2-306.png",
      "3-306-inf": "../US%20Divisions/1918/77ID/units/3-306.png",
      "305-mg": "../US%20Divisions/1918/77ID/units/305-mg.png",
      "brigade-2": "../US%20Divisions/1918/77ID/units/brigade-2.png",
      "307-inf": "../US%20Divisions/1918/77ID/units/307-inf.png",
      "1-307-inf": "../US%20Divisions/1918/77ID/units/1-307.png",
      "2-307-inf": "../US%20Divisions/1918/77ID/units/2-307.png",
      "3-307-inf": "../US%20Divisions/1918/77ID/units/3-307.png",
      "308-inf": "../US%20Divisions/1918/77ID/units/308-inf.png",
      "1-308-inf": "../US%20Divisions/1918/77ID/units/1-308.png",
      "2-308-inf": "../US%20Divisions/1918/77ID/units/2-308.png",
      "3-308-inf": "../US%20Divisions/1918/77ID/units/3-308.png",
      "306-mg": "../US%20Divisions/1918/77ID/units/306-mg.png",
      "artillery": "../US%20Divisions/1918/77ID/units/artillery.png",
      "304-fa": "../US%20Divisions/1918/77ID/units/304-fa.png",
      "1-304-fa": "../US%20Divisions/1918/77ID/units/1-304-fa.png",
      "2-304-fa": "../US%20Divisions/1918/77ID/units/2-304-fa.png",
      "305-fa": "../US%20Divisions/1918/77ID/units/305-fa.png",
      "1-305-fa": "../US%20Divisions/1918/77ID/units/1-305-fa.png",
      "2-305-fa": "../US%20Divisions/1918/77ID/units/2-305-fa.png",
      "306-fa": "../US%20Divisions/1918/77ID/units/306-fa.png",
      "1-306-fa": "../US%20Divisions/1918/77ID/units/1-306-fa.png",
      "2-306-fa": "../US%20Divisions/1918/77ID/units/2-306-fa.png",
      "3-306-fa": "../US%20Divisions/1918/77ID/units/3-306-fa.png",
      "302-mortar": "../US%20Divisions/1918/77ID/units/302-mortar.png",
      "trains": "../US%20Divisions/1918/77ID/units/trains.png",
      "302-mp": "../US%20Divisions/1918/77ID/units/302-mp.png",
      "302-ammo": "../US%20Divisions/1918/77ID/units/302-ammo.png",
      "302-supply": "../US%20Divisions/1918/77ID/units/302-supply.png",
      "302-eng-train": "../US%20Divisions/1918/77ID/units/302-eng-train.png",
      "302-san": "../US%20Divisions/1918/77ID/units/302-san.png",
      "troop-title": "../US%20Divisions/1918/77ID/units/troop-title.png",
      "304-mg": "../US%20Divisions/1918/77ID/units/304-mg.png",
      "302-eng": "../US%20Divisions/1918/77ID/units/302-eng.png",
      "1-302-eng": "../US%20Divisions/1918/77ID/units/1-302-eng.png",
      "2-302-eng": "../US%20Divisions/1918/77ID/units/2-302-eng.png",
      "302-sig": "../US%20Divisions/1918/77ID/units/302-sig.png",
      "hq-troop": "../US%20Divisions/1918/77ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "77th Division",
        origin: "National Army",
        stages: [
          {symbol: "US.48.inf.unit", year: "5 Aug 1917", title: "National Army", sub: "New York City and nearby counties", ref: source[9]},
          {symbol: "US.48.inf.div.77", year: "Aug 1917", title: "77th Division", sub: "Camp Upton · New York", ref: source[9]},
          {symbol: "@hq", year: "1918", title: "77th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "US.48.hq.div.77", year: "1 July 1921", title: "77th Division", sub: "Manhattan, NY · Organized Reserve", ref: source[3]}
        ],
        body: [
          ["Organizing at Camp Upton", "Maj. Gen. J. Franklin Bell took command on 18 August. Officers trained at Plattsburg helped organize the division. The first 2,000 selectees reached Camp Upton on 10 September."],
          ["Service in France", "The infantry trained with the British before taking over part of the Baccarat sector. In October a force drawn from three units of the 154th Brigade held out in the Argonne until the division reached it on 7 October."],
          ["Organized Reserve", "The Army reconstituted the division on 24 June 1921. Its headquarters opened in Manhattan. It occupied the Army Building at 39 Whitehall Street."],
          ["1918 order of battle", "In August 1918, the 77th Division fought along the Vesle. The 4th and 57th Field Artillery Brigades took turns supporting it there."]
        ],
        rows: [],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[3], "77th Division · 1 July 1921"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "77th Division",
        stages: [
          {symbol: "US.48.inf.div.77", year: "5 Aug 1917", title: "77th Division", sub: "Camp Upton · New York", ref: source[9]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "77th Division headquarters", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The troop belonged to the division staff group that traveled by way of England. The artillery, two trains and two medical units followed other routes."]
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
                {symbol: "US.48.inf.div.77", year: "5 Aug 1917", title: "77th Division", sub: "Camp Upton · New York", ref: source[9]}
              ],
            ref: source[11]
          }
        ],
        links: [
          [source[9], "Army War College · Headquarters Troop"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "153rd Infantry Brigade",
        origin: "77th Division",
        stages: [
          {symbol: "US.48.inf.div.77", year: "5 Aug 1917", title: "77th Division", sub: "Camp Upton · New York", ref: source[9]},
          {symbol: "@brigade-1", year: "1918", title: "153rd Infantry Brigade", sub: "77th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.153", year: "30 Aug 1921", title: "153rd Infantry Brigade", sub: "Manhattan, NY · 77th Division", ref: source[5]}
        ],
        body: [
          ["Wartime service", "In June the brigade marched out of the British Second Army area toward Hesdin. Its headquarters sailed for home with the 306th Infantry on 17 April 1919."],
          ["1918 organization", "305th Infantry, 306th Infantry and the 305th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · 153rd Infantry Brigade"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[5], "153rd Infantry Brigade · 30 Aug 1921"]
        ]
      },
      "305-inf": {
        name: "305th Infantry",
        origin: "Camp Upton · New York",
        stages: [
          {symbol: "US.48.inf.reg.305", year: "1917", title: "305th Infantry", sub: "Camp Upton · New York", ref: source[9]},
          {symbol: "@305-inf", year: "1918", title: "305th Infantry", sub: "153rd Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.305", year: "5 Aug 1921", title: "305th Infantry", sub: "Brooklyn, NY · 77th Division", ref: source[12]}
        ],
        body: [
          ["Wartime service", "The 305th trained with the 153rd Brigade in the British Second Army area. It returned to New York aboard Aquitania on 24 April 1919."],
          ["Organized Reserve", "The three battalion headquarters opened in Brooklyn for the first two battalions and Manhattan for the third."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "305-inf-hq",
            label: "HQ Company",
            station: "305th Infantry",
            group: "Regimental companies",
            info: description["305-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.305", year: "1917", title: "305th Infantry", sub: "Camp Upton · New York", ref: source[9]}
              ],
            ref: source[13]
          },
          {
            id: "305-inf-mg",
            label: "Machine Gun Company",
            station: "305th Infantry",
            group: "Regimental companies",
            info: description["305-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.305", year: "1917", title: "305th Infantry", sub: "Camp Upton · New York", ref: source[9]}
              ],
            ref: source[13]
          },
          {
            id: "305-inf-supply",
            label: "Supply Company",
            station: "305th Infantry",
            group: "Regimental companies",
            info: description["305-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.305", year: "1917", title: "305th Infantry", sub: "Camp Upton · New York", ref: source[9]}
              ],
            ref: source[13]
          },
          {
            id: "1-305-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.305", year: "1917", title: "305th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@1-305-inf", year: "1918", title: "1st Battalion", sub: "305th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-305-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.305", year: "1917", title: "305th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@1-305-inf", year: "1918", title: "1st Battalion", sub: "305th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-305-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.305", year: "1917", title: "305th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@1-305-inf", year: "1918", title: "1st Battalion", sub: "305th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-305-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.305", year: "1917", title: "305th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@1-305-inf", year: "1918", title: "1st Battalion", sub: "305th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-305-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.305", year: "1917", title: "305th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@2-305-inf", year: "1918", title: "2nd Battalion", sub: "305th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-305-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.305", year: "1917", title: "305th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@2-305-inf", year: "1918", title: "2nd Battalion", sub: "305th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-305-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.305", year: "1917", title: "305th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@2-305-inf", year: "1918", title: "2nd Battalion", sub: "305th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-305-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.305", year: "1917", title: "305th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@2-305-inf", year: "1918", title: "2nd Battalion", sub: "305th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-305-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.305", year: "1917", title: "305th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@3-305-inf", year: "1918", title: "3rd Battalion", sub: "305th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-305-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.305", year: "1917", title: "305th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@3-305-inf", year: "1918", title: "3rd Battalion", sub: "305th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-305-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.305", year: "1917", title: "305th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@3-305-inf", year: "1918", title: "3rd Battalion", sub: "305th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-305-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.305", year: "1917", title: "305th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@3-305-inf", year: "1918", title: "3rd Battalion", sub: "305th Infantry", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["306-inf", "305-mg"],
        links: [
          [source[12], "Steven E. Clay · 305th Infantry"],
          [source[1], "Army War College · Operations"],
          [source[14], "Army War College · Regiment and brigade movements"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "306-inf": {
        name: "306th Infantry",
        origin: "Camp Upton · New York",
        stages: [
          {symbol: "US.48.inf.reg.306", year: "1917", title: "306th Infantry", sub: "Camp Upton · New York", ref: source[9]},
          {symbol: "@306-inf", year: "1918", title: "306th Infantry", sub: "153rd Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.306", year: "9 Aug 1921", title: "306th Infantry", sub: "Flushing, NY · 77th Division", ref: source[15]}
        ],
        body: [
          ["Wartime service", "On 27 August the 2nd Battalion raided Bazoches from the southwest. The regiment sailed home with division headquarters on 17 April 1919."],
          ["Organized Reserve", "The three battalion headquarters opened in Brooklyn for the first two battalions and Flushing for the third."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "306-inf-hq",
            label: "HQ Company",
            station: "306th Infantry",
            group: "Regimental companies",
            info: description["305-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.306", year: "1917", title: "306th Infantry", sub: "Camp Upton · New York", ref: source[9]}
              ],
            ref: source[13]
          },
          {
            id: "306-inf-mg",
            label: "Machine Gun Company",
            station: "306th Infantry",
            group: "Regimental companies",
            info: description["305-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.306", year: "1917", title: "306th Infantry", sub: "Camp Upton · New York", ref: source[9]}
              ],
            ref: source[13]
          },
          {
            id: "306-inf-supply",
            label: "Supply Company",
            station: "306th Infantry",
            group: "Regimental companies",
            info: description["305-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.306", year: "1917", title: "306th Infantry", sub: "Camp Upton · New York", ref: source[9]}
              ],
            ref: source[13]
          },
          {
            id: "1-306-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.306", year: "1917", title: "306th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@1-306-inf", year: "1918", title: "1st Battalion", sub: "306th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-306-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.306", year: "1917", title: "306th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@1-306-inf", year: "1918", title: "1st Battalion", sub: "306th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-306-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.306", year: "1917", title: "306th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@1-306-inf", year: "1918", title: "1st Battalion", sub: "306th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-306-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.306", year: "1917", title: "306th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@1-306-inf", year: "1918", title: "1st Battalion", sub: "306th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-306-e",
            label: "Company E",
            station: "Bazoches · France",
            group: "2nd Battalion",
            info: description["1-305-a"],
            history: "The 2nd Battalion raided Bazoches on 27 August 1918 and returned to its starting positions.",
            stages: [
                {symbol: "US.48.inf.reg.306", year: "1917", title: "306th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@2-306-inf", year: "1918", title: "2nd Battalion", sub: "306th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-306-f",
            label: "Company F",
            station: "Bazoches · France",
            group: "2nd Battalion",
            info: description["1-305-a"],
            history: "The 2nd Battalion raided Bazoches on 27 August 1918 and returned to its starting positions.",
            stages: [
                {symbol: "US.48.inf.reg.306", year: "1917", title: "306th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@2-306-inf", year: "1918", title: "2nd Battalion", sub: "306th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-306-g",
            label: "Company G",
            station: "Bazoches · France",
            group: "2nd Battalion",
            info: description["1-305-a"],
            history: "The 2nd Battalion raided Bazoches on 27 August 1918 and returned to its starting positions.",
            stages: [
                {symbol: "US.48.inf.reg.306", year: "1917", title: "306th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@2-306-inf", year: "1918", title: "2nd Battalion", sub: "306th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-306-h",
            label: "Company H",
            station: "Bazoches · France",
            group: "2nd Battalion",
            info: description["1-305-a"],
            history: "The 2nd Battalion raided Bazoches on 27 August 1918 and returned to its starting positions.",
            stages: [
                {symbol: "US.48.inf.reg.306", year: "1917", title: "306th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@2-306-inf", year: "1918", title: "2nd Battalion", sub: "306th Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-306-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.306", year: "1917", title: "306th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@3-306-inf", year: "1918", title: "3rd Battalion", sub: "306th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-306-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.306", year: "1917", title: "306th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@3-306-inf", year: "1918", title: "3rd Battalion", sub: "306th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-306-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.306", year: "1917", title: "306th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@3-306-inf", year: "1918", title: "3rd Battalion", sub: "306th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-306-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.306", year: "1917", title: "306th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@3-306-inf", year: "1918", title: "3rd Battalion", sub: "306th Infantry", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["305-inf", "305-mg"],
        links: [
          [source[15], "Steven E. Clay · 306th Infantry"],
          [source[1], "Army War College · Operations"],
          [source[14], "Army War College · Regiment and brigade movements"],
          [source[16], "Army War College · Bazoches raid"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "305-mg": {
        name: "305th Machine Gun Battalion",
        origin: "153rd Infantry Brigade",
        stages: [
          {symbol: "@brigade-1", year: "1917–18", title: "153rd Infantry Brigade", sub: "77th Division", ref: source[0]},
          {symbol: "@305-mg", year: "1918", title: "305th Machine Gun Battalion", sub: "153rd Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The 305th supplied machine gun support to the 153rd Brigade, which trained in the British Second Army area before moving toward Hesdin in June."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "305-mg-a",
            label: "Company A",
            station: "305th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["305-inf-mg"],
            stages: [
                {symbol: "@305-mg", year: "1918", title: "305th Machine Gun Battalion", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "305-mg-b",
            label: "Company B",
            station: "305th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["305-inf-mg"],
            stages: [
                {symbol: "@305-mg", year: "1918", title: "305th Machine Gun Battalion", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "305-mg-c",
            label: "Company C",
            station: "305th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["305-inf-mg"],
            stages: [
                {symbol: "@305-mg", year: "1918", title: "305th Machine Gun Battalion", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "305-mg-d",
            label: "Company D",
            station: "305th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["305-inf-mg"],
            stages: [
                {symbol: "@305-mg", year: "1918", title: "305th Machine Gun Battalion", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["305-inf", "306-inf"],
        links: [
          [source[1], "Army War College · 305th Machine Gun Battalion"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "154th Infantry Brigade",
        origin: "77th Division",
        stages: [
          {symbol: "US.48.inf.div.77", year: "5 Aug 1917", title: "77th Division", sub: "Camp Upton · New York", ref: source[9]},
          {symbol: "@brigade-2", year: "1918", title: "154th Infantry Brigade", sub: "77th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.154", year: "Nov 1921", title: "154th Infantry Brigade", sub: "Manhattan, NY · 77th Division", ref: source[5]}
        ],
        body: [
          ["Wartime service", "The brigade moved to Couturelle on 13 May to train with the British 2nd and 42nd Divisions. In the Argonne, elements of all three brigade units fought together at Charlevaux."],
          ["1918 organization", "307th Infantry, 308th Infantry and the 306th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · 154th Infantry Brigade"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[5], "154th Infantry Brigade · Nov 1921"]
        ]
      },
      "307-inf": {
        name: "307th Infantry",
        origin: "Camp Upton · New York",
        stages: [
          {symbol: "US.48.inf.reg.307", year: "1917", title: "307th Infantry", sub: "Camp Upton · New York", ref: source[9]},
          {symbol: "@307-inf", year: "1918", title: "307th Infantry", sub: "154th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.307", year: "5 Aug 1921", title: "307th Infantry", sub: "Manhattan, NY · 77th Division", ref: source[15]}
        ],
        body: [
          ["Wartime service", "Company K joined the surrounded force in the Argonne. On 16 October the 1st Battalion entered Grandpré, where the 78th continued the fight."],
          ["Organized Reserve", "The entire regiment organized in Manhattan. Its band followed late in 1922."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "307-inf-hq",
            label: "HQ Company",
            station: "307th Infantry",
            group: "Regimental companies",
            info: description["305-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.307", year: "1917", title: "307th Infantry", sub: "Camp Upton · New York", ref: source[9]}
              ],
            ref: source[13]
          },
          {
            id: "307-inf-mg",
            label: "Machine Gun Company",
            station: "307th Infantry",
            group: "Regimental companies",
            info: description["305-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.307", year: "1917", title: "307th Infantry", sub: "Camp Upton · New York", ref: source[9]}
              ],
            ref: source[13]
          },
          {
            id: "307-inf-supply",
            label: "Supply Company",
            station: "307th Infantry",
            group: "Regimental companies",
            info: description["305-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.307", year: "1917", title: "307th Infantry", sub: "Camp Upton · New York", ref: source[9]}
              ],
            ref: source[13]
          },
          {
            id: "1-307-a",
            label: "Company A",
            station: "Grandpré · France",
            group: "1st Battalion",
            info: description["1-305-a"],
            history: "On 16 October the 1st Battalion entered Grandpré before the 78th Division continued the operation.",
            stages: [
                {symbol: "US.48.inf.reg.307", year: "1917", title: "307th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@1-307-inf", year: "1918", title: "1st Battalion", sub: "307th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-307-b",
            label: "Company B",
            station: "Grandpré · France",
            group: "1st Battalion",
            info: description["1-305-a"],
            history: "On 16 October the 1st Battalion entered Grandpré before the 78th Division continued the operation.",
            stages: [
                {symbol: "US.48.inf.reg.307", year: "1917", title: "307th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@1-307-inf", year: "1918", title: "1st Battalion", sub: "307th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-307-c",
            label: "Company C",
            station: "Grandpré · France",
            group: "1st Battalion",
            info: description["1-305-a"],
            history: "On 16 October the 1st Battalion entered Grandpré before the 78th Division continued the operation.",
            stages: [
                {symbol: "US.48.inf.reg.307", year: "1917", title: "307th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@1-307-inf", year: "1918", title: "1st Battalion", sub: "307th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-307-d",
            label: "Company D",
            station: "Grandpré · France",
            group: "1st Battalion",
            info: description["1-305-a"],
            history: "On 16 October the 1st Battalion entered Grandpré before the 78th Division continued the operation.",
            stages: [
                {symbol: "US.48.inf.reg.307", year: "1917", title: "307th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@1-307-inf", year: "1918", title: "1st Battalion", sub: "307th Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-307-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.307", year: "1917", title: "307th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@2-307-inf", year: "1918", title: "2nd Battalion", sub: "307th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-307-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.307", year: "1917", title: "307th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@2-307-inf", year: "1918", title: "2nd Battalion", sub: "307th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-307-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.307", year: "1917", title: "307th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@2-307-inf", year: "1918", title: "2nd Battalion", sub: "307th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-307-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.307", year: "1917", title: "307th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@2-307-inf", year: "1918", title: "2nd Battalion", sub: "307th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-307-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.307", year: "1917", title: "307th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@3-307-inf", year: "1918", title: "3rd Battalion", sub: "307th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-307-k",
            label: "Company K",
            station: "Charlevaux · Argonne",
            group: "3rd Battalion",
            info: description["1-305-a"],
            history: "Company K joined the force surrounded near Charlevaux. It remained part of the 307th Infantry.",
            stages: [
                {symbol: "US.48.inf.reg.307", year: "1917", title: "307th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@3-307-inf", year: "1918", title: "3rd Battalion", sub: "307th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "3-307-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.307", year: "1917", title: "307th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@3-307-inf", year: "1918", title: "3rd Battalion", sub: "307th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-307-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.307", year: "1917", title: "307th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@3-307-inf", year: "1918", title: "3rd Battalion", sub: "307th Infantry", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["308-inf", "306-mg"],
        links: [
          [source[15], "Steven E. Clay · 307th Infantry"],
          [source[1], "Army War College · Operations"],
          [source[14], "Army War College · Regiment and brigade movements"],
          [source[8], "Infantry in Battle · The Lost Battalion"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "308-inf": {
        name: "308th Infantry",
        origin: "Camp Upton · New York",
        stages: [
          {symbol: "US.48.inf.reg.308", year: "1917", title: "308th Infantry", sub: "Camp Upton · New York", ref: source[9]},
          {symbol: "@308-inf", year: "1918", title: "308th Infantry", sub: "154th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.308", year: "6 Aug 1921", title: "308th Infantry", sub: "Bronx, NY · 77th Division", ref: source[17]}
        ],
        body: [
          ["Wartime service", "Elements of the first two battalions formed most of the force surrounded near Charlevaux on 2 October. Other units reached them on 7 October."],
          ["Organized Reserve", "The three battalion headquarters opened in the Bronx, Yonkers and Poughkeepsie."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "308-inf-hq",
            label: "HQ Company",
            station: "308th Infantry",
            group: "Regimental companies",
            info: description["305-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.308", year: "1917", title: "308th Infantry", sub: "Camp Upton · New York", ref: source[9]}
              ],
            ref: source[13]
          },
          {
            id: "308-inf-mg",
            label: "Machine Gun Company",
            station: "308th Infantry",
            group: "Regimental companies",
            info: description["305-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.308", year: "1917", title: "308th Infantry", sub: "Camp Upton · New York", ref: source[9]}
              ],
            ref: source[13]
          },
          {
            id: "308-inf-supply",
            label: "Supply Company",
            station: "308th Infantry",
            group: "Regimental companies",
            info: description["305-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.308", year: "1917", title: "308th Infantry", sub: "Camp Upton · New York", ref: source[9]}
              ],
            ref: source[13]
          },
          {
            id: "1-308-a",
            label: "Company A",
            station: "Charlevaux · Argonne",
            group: "1st Battalion",
            info: description["1-305-a"],
            history: "Company A was one of the six companies of the 308th listed with Maj. Charles Whittlesey’s surrounded force in October 1918.",
            stages: [
                {symbol: "US.48.inf.reg.308", year: "1917", title: "308th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@1-308-inf", year: "1918", title: "1st Battalion", sub: "308th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-308-b",
            label: "Company B",
            station: "Charlevaux · Argonne",
            group: "1st Battalion",
            info: description["1-305-a"],
            history: "Company B was one of the six companies of the 308th listed with Maj. Charles Whittlesey’s surrounded force in October 1918.",
            stages: [
                {symbol: "US.48.inf.reg.308", year: "1917", title: "308th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@1-308-inf", year: "1918", title: "1st Battalion", sub: "308th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-308-c",
            label: "Company C",
            station: "Charlevaux · Argonne",
            group: "1st Battalion",
            info: description["1-305-a"],
            history: "Company C was one of the six companies of the 308th listed with Maj. Charles Whittlesey’s surrounded force in October 1918.",
            stages: [
                {symbol: "US.48.inf.reg.308", year: "1917", title: "308th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@1-308-inf", year: "1918", title: "1st Battalion", sub: "308th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-308-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.308", year: "1917", title: "308th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@1-308-inf", year: "1918", title: "1st Battalion", sub: "308th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-308-e",
            label: "Company E",
            station: "Charlevaux · Argonne",
            group: "2nd Battalion",
            info: description["1-305-a"],
            history: "Company E was one of the six companies of the 308th listed with Maj. Charles Whittlesey’s surrounded force in October 1918.",
            stages: [
                {symbol: "US.48.inf.reg.308", year: "1917", title: "308th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@2-308-inf", year: "1918", title: "2nd Battalion", sub: "308th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-308-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.308", year: "1917", title: "308th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@2-308-inf", year: "1918", title: "2nd Battalion", sub: "308th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-308-g",
            label: "Company G",
            station: "Charlevaux · Argonne",
            group: "2nd Battalion",
            info: description["1-305-a"],
            history: "Company G was one of the six companies of the 308th listed with Maj. Charles Whittlesey’s surrounded force in October 1918.",
            stages: [
                {symbol: "US.48.inf.reg.308", year: "1917", title: "308th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@2-308-inf", year: "1918", title: "2nd Battalion", sub: "308th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-308-h",
            label: "Company H",
            station: "Charlevaux · Argonne",
            group: "2nd Battalion",
            info: description["1-305-a"],
            history: "Company H was one of the six companies of the 308th listed with Maj. Charles Whittlesey’s surrounded force in October 1918.",
            stages: [
                {symbol: "US.48.inf.reg.308", year: "1917", title: "308th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@2-308-inf", year: "1918", title: "2nd Battalion", sub: "308th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "3-308-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.308", year: "1917", title: "308th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@3-308-inf", year: "1918", title: "3rd Battalion", sub: "308th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-308-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.308", year: "1917", title: "308th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@3-308-inf", year: "1918", title: "3rd Battalion", sub: "308th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-308-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.308", year: "1917", title: "308th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@3-308-inf", year: "1918", title: "3rd Battalion", sub: "308th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-308-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-305-a"],
            stages: [
                {symbol: "US.48.inf.reg.308", year: "1917", title: "308th Infantry", sub: "Camp Upton · New York", ref: source[9]},
                {symbol: "@3-308-inf", year: "1918", title: "3rd Battalion", sub: "308th Infantry", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["307-inf", "306-mg"],
        links: [
          [source[17], "Steven E. Clay · 308th Infantry"],
          [source[1], "Army War College · Operations"],
          [source[14], "Army War College · Regiment and brigade movements"],
          [source[8], "Infantry in Battle · The Lost Battalion"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "306-mg": {
        name: "306th Machine Gun Battalion",
        origin: "154th Infantry Brigade",
        stages: [
          {symbol: "@brigade-2", year: "1917–18", title: "154th Infantry Brigade", sub: "77th Division", ref: source[0]},
          {symbol: "@306-mg", year: "1918", title: "306th Machine Gun Battalion", sub: "154th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Wartime service", "Platoons from Companies C and D supported the force cut off at Charlevaux. The relief on 7 October restored contact with the surrounded troops."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "306-mg-a",
            label: "Company A",
            station: "306th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["305-inf-mg"],
            stages: [
                {symbol: "@306-mg", year: "1918", title: "306th Machine Gun Battalion", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "306-mg-b",
            label: "Company B",
            station: "306th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["305-inf-mg"],
            stages: [
                {symbol: "@306-mg", year: "1918", title: "306th Machine Gun Battalion", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "306-mg-c",
            label: "Company C",
            station: "Charlevaux · Argonne",
            group: "Machine gun companies",
            info: description["305-inf-mg"],
            history: "A platoon of Company C served with the encircled force. The diagram covers its parent company.",
            stages: [
                {symbol: "@306-mg", year: "1918", title: "306th Machine Gun Battalion", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "306-mg-d",
            label: "Company D",
            station: "Charlevaux · Argonne",
            group: "Machine gun companies",
            info: description["305-inf-mg"],
            history: "A platoon of Company D served with the encircled force. The diagram covers its parent company.",
            stages: [
                {symbol: "@306-mg", year: "1918", title: "306th Machine Gun Battalion", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["307-inf", "308-inf"],
        links: [
          [source[14], "Army War College · 306th Machine Gun Battalion"],
          [source[8], "Infantry in Battle · Lost Battalion"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "152nd Field Artillery Brigade",
        origin: "77th Division",
        stages: [
          {symbol: "US.48.inf.div.77", year: "5 Aug 1917", title: "77th Division", sub: "Camp Upton · New York", ref: source[9]},
          {symbol: "@artillery", year: "1918", title: "152nd Field Artillery Brigade", sub: "77th Division", ref: source[0]},
          {symbol: "US.48.art.bde.152", year: "1939", title: "152nd Field Artillery Brigade", sub: "Manhattan, NY · 77th Division", ref: source[4]}
        ],
        body: [
          ["Wartime service", "The brigade trained with its ammunition train at Camp de Souge. Both returned to the division in July. The brigade later moved to the Grandpré area after the armistice."],
          ["1918 organization", "304th Field Artillery, 305th Field Artillery, 306th Field Artillery and the 302nd Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · 152nd Field Artillery Brigade"],
          [source[4], "Army order of battle · 1939 station"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"]
        ]
      },
      "304-fa": {
        name: "304th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "@artillery", year: "1917–18", title: "152nd Field Artillery Brigade", sub: "77th Division", ref: source[0]},
          {symbol: "@304-fa", year: "1918", title: "304th Field Artillery", sub: "75 mm guns · 152nd Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.304", year: "1939", title: "304th Field Artillery", sub: "Brooklyn, NY · 77th Division", ref: source[4]}
        ],
        body: [
          ["Wartime service", "The 304th was one of the two light regiments sent to Camp de Souge. The brigade rejoined the division in the Baccarat sector in July."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "304-fa-hq",
            label: "HQ Company",
            station: "304th Field Artillery",
            group: "Regimental companies",
            info: description["304-fa-hq"],
            stages: [
                {symbol: "@304-fa", year: "1918", title: "304th Field Artillery", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "304-fa-supply",
            label: "Supply Company",
            station: "304th Field Artillery",
            group: "Regimental companies",
            info: description["304-fa-supply"],
            stages: [
                {symbol: "@304-fa", year: "1918", title: "304th Field Artillery", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-304-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-304-fa-a"],
            stages: [
                {symbol: "@304-fa", year: "1918", title: "304th Field Artillery", sub: "Parent unit · 77th Division", ref: source[0]},
                {symbol: "@1-304-fa", year: "1918", title: "1st Battalion", sub: "304th Field Artillery", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-304-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-304-fa-a"],
            stages: [
                {symbol: "@304-fa", year: "1918", title: "304th Field Artillery", sub: "Parent unit · 77th Division", ref: source[0]},
                {symbol: "@1-304-fa", year: "1918", title: "1st Battalion", sub: "304th Field Artillery", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-304-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-304-fa-a"],
            stages: [
                {symbol: "@304-fa", year: "1918", title: "304th Field Artillery", sub: "Parent unit · 77th Division", ref: source[0]},
                {symbol: "@1-304-fa", year: "1918", title: "1st Battalion", sub: "304th Field Artillery", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "2-304-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-304-fa-a"],
            stages: [
                {symbol: "@304-fa", year: "1918", title: "304th Field Artillery", sub: "Parent unit · 77th Division", ref: source[0]},
                {symbol: "@2-304-fa", year: "1918", title: "2nd Battalion", sub: "304th Field Artillery", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "2-304-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-304-fa-a"],
            stages: [
                {symbol: "@304-fa", year: "1918", title: "304th Field Artillery", sub: "Parent unit · 77th Division", ref: source[0]},
                {symbol: "@2-304-fa", year: "1918", title: "2nd Battalion", sub: "304th Field Artillery", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "2-304-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-304-fa-a"],
            stages: [
                {symbol: "@304-fa", year: "1918", title: "304th Field Artillery", sub: "Parent unit · 77th Division", ref: source[0]},
                {symbol: "@2-304-fa", year: "1918", title: "2nd Battalion", sub: "304th Field Artillery", ref: source[0]}
              ],
            ref: source[18]
          }
        ],
        related: ["305-fa", "306-fa", "302-mortar"],
        links: [
          [source[1], "Army War College · 304th Field Artillery"],
          [source[4], "Army order of battle · 1939 station"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[18], "AEF organization tables · 1918"]
        ]
      },
      "305-fa": {
        name: "305th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "@artillery", year: "1917–18", title: "152nd Field Artillery Brigade", sub: "77th Division", ref: source[0]},
          {symbol: "@305-fa", year: "1918", title: "305th Field Artillery", sub: "75 mm guns · 152nd Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.305", year: "1939", title: "305th Field Artillery", sub: "Manhattan, NY · 77th Division", ref: source[4]}
        ],
        body: [
          ["Wartime service", "The 305th trained with the other regiments at Camp de Souge from May to July. It provided the brigade’s second group of light batteries."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "305-fa-hq",
            label: "HQ Company",
            station: "305th Field Artillery",
            group: "Regimental companies",
            info: description["304-fa-hq"],
            stages: [
                {symbol: "@305-fa", year: "1918", title: "305th Field Artillery", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "305-fa-supply",
            label: "Supply Company",
            station: "305th Field Artillery",
            group: "Regimental companies",
            info: description["304-fa-supply"],
            stages: [
                {symbol: "@305-fa", year: "1918", title: "305th Field Artillery", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-305-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-304-fa-a"],
            stages: [
                {symbol: "@305-fa", year: "1918", title: "305th Field Artillery", sub: "Parent unit · 77th Division", ref: source[0]},
                {symbol: "@1-305-fa", year: "1918", title: "1st Battalion", sub: "305th Field Artillery", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-305-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-304-fa-a"],
            stages: [
                {symbol: "@305-fa", year: "1918", title: "305th Field Artillery", sub: "Parent unit · 77th Division", ref: source[0]},
                {symbol: "@1-305-fa", year: "1918", title: "1st Battalion", sub: "305th Field Artillery", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-305-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-304-fa-a"],
            stages: [
                {symbol: "@305-fa", year: "1918", title: "305th Field Artillery", sub: "Parent unit · 77th Division", ref: source[0]},
                {symbol: "@1-305-fa", year: "1918", title: "1st Battalion", sub: "305th Field Artillery", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "2-305-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-304-fa-a"],
            stages: [
                {symbol: "@305-fa", year: "1918", title: "305th Field Artillery", sub: "Parent unit · 77th Division", ref: source[0]},
                {symbol: "@2-305-fa", year: "1918", title: "2nd Battalion", sub: "305th Field Artillery", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "2-305-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-304-fa-a"],
            stages: [
                {symbol: "@305-fa", year: "1918", title: "305th Field Artillery", sub: "Parent unit · 77th Division", ref: source[0]},
                {symbol: "@2-305-fa", year: "1918", title: "2nd Battalion", sub: "305th Field Artillery", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "2-305-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-304-fa-a"],
            stages: [
                {symbol: "@305-fa", year: "1918", title: "305th Field Artillery", sub: "Parent unit · 77th Division", ref: source[0]},
                {symbol: "@2-305-fa", year: "1918", title: "2nd Battalion", sub: "305th Field Artillery", ref: source[0]}
              ],
            ref: source[18]
          }
        ],
        related: ["304-fa", "306-fa", "302-mortar"],
        links: [
          [source[0], "Army War College · 305th Field Artillery"],
          [source[4], "Army order of battle · 1939 station"],
          [source[9], "Army War College · Formation and movements"],
          [source[18], "AEF organization tables · 1918"]
        ]
      },
      "306-fa": {
        name: "306th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "@artillery", year: "1917–18", title: "152nd Field Artillery Brigade", sub: "77th Division", ref: source[0]},
          {symbol: "@306-fa", year: "1918", title: "306th Field Artillery", sub: "155 mm howitzers · 152nd Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.306", year: "1939", title: "306th Field Artillery", sub: "Bronx, NY · 77th Division", ref: source[4]}
        ],
        body: [
          ["Wartime service", "The 306th provided the heavy batteries. After the armistice its brigade moved toward Grandpré while the rest of the division headed for Les Islettes."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "306-fa-hq",
            label: "HQ Company",
            station: "306th Field Artillery",
            group: "Regimental companies",
            info: description["304-fa-hq"],
            stages: [
                {symbol: "@306-fa", year: "1918", title: "306th Field Artillery", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "306-fa-supply",
            label: "Supply Company",
            station: "306th Field Artillery",
            group: "Regimental companies",
            info: description["304-fa-supply"],
            stages: [
                {symbol: "@306-fa", year: "1918", title: "306th Field Artillery", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-306-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-306-fa-a"],
            stages: [
                {symbol: "@306-fa", year: "1918", title: "306th Field Artillery", sub: "Parent unit · 77th Division", ref: source[0]},
                {symbol: "@1-306-fa", year: "1918", title: "1st Battalion", sub: "306th Field Artillery", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-306-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-306-fa-a"],
            stages: [
                {symbol: "@306-fa", year: "1918", title: "306th Field Artillery", sub: "Parent unit · 77th Division", ref: source[0]},
                {symbol: "@1-306-fa", year: "1918", title: "1st Battalion", sub: "306th Field Artillery", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "2-306-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-306-fa-a"],
            stages: [
                {symbol: "@306-fa", year: "1918", title: "306th Field Artillery", sub: "Parent unit · 77th Division", ref: source[0]},
                {symbol: "@2-306-fa", year: "1918", title: "2nd Battalion", sub: "306th Field Artillery", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "2-306-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-306-fa-a"],
            stages: [
                {symbol: "@306-fa", year: "1918", title: "306th Field Artillery", sub: "Parent unit · 77th Division", ref: source[0]},
                {symbol: "@2-306-fa", year: "1918", title: "2nd Battalion", sub: "306th Field Artillery", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "3-306-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-306-fa-a"],
            stages: [
                {symbol: "@306-fa", year: "1918", title: "306th Field Artillery", sub: "Parent unit · 77th Division", ref: source[0]},
                {symbol: "@3-306-fa", year: "1918", title: "3rd Battalion", sub: "306th Field Artillery", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "3-306-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-306-fa-a"],
            stages: [
                {symbol: "@306-fa", year: "1918", title: "306th Field Artillery", sub: "Parent unit · 77th Division", ref: source[0]},
                {symbol: "@3-306-fa", year: "1918", title: "3rd Battalion", sub: "306th Field Artillery", ref: source[0]}
              ],
            ref: source[18]
          }
        ],
        related: ["304-fa", "305-fa", "302-mortar"],
        links: [
          [source[2], "Army War College · 306th Field Artillery"],
          [source[4], "Army order of battle · 1939 station"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[18], "AEF organization tables · 1918"]
        ]
      },
      "302-mortar": {
        name: "302nd Trench Mortar Battery",
        origin: "152nd Field Artillery Brigade",
        stages: [
          {symbol: "@artillery", year: "1917–18", title: "152nd Field Artillery Brigade", sub: "77th Division", ref: source[0]},
          {symbol: "@302-mortar", year: "1918", title: "302nd Trench Mortar Battery", sub: "152nd Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The battery left Brest on 9 February 1919, more than two months before division headquarters sailed."]
        ],
        caption: "",
        rows: [
          {
            id: "302-mortar-battery",
            label: "Mortar Battery",
            station: "152nd Field Artillery Brigade",
            group: "Wartime organization",
            info: description["302-mortar-battery"],
            stages: [
                {symbol: "@artillery", year: "1917–18", title: "152nd Field Artillery Brigade", sub: "77th Division", ref: source[0]}
              ],
            ref: source[18]
          }
        ],
        related: ["304-fa", "305-fa", "306-fa"],
        links: [
          [source[2], "Army War College · 302nd Trench Mortar Battery"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[18], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "77th Division",
        stages: [
          {symbol: "US.48.inf.div.77", year: "5 Aug 1917", title: "77th Division", sub: "Camp Upton · New York", ref: source[9]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "77th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The British 39th Division helped train units in northern France. In June the Americans moved to the Baccarat sector before their artillery rejoined."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Division troops"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"]
        ]
      },
      "304-mg": {
        name: "304th Machine Gun Battalion",
        origin: "Division troops",
        stages: [
          {symbol: "@troop-title", year: "1917–18", title: "Division troops", sub: "77th Division", ref: source[0]},
          {symbol: "@304-mg", year: "1918", title: "304th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The 304th answered to division headquarters while the 305th and 306th served the infantry brigades. Its two companies formed the division’s mobile machine gun element."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "304-mg-a",
            label: "Company A",
            station: "304th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["304-mg-a"],
            stages: [
                {symbol: "@304-mg", year: "1918", title: "304th Machine Gun Battalion", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "304-mg-b",
            label: "Company B",
            station: "304th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["304-mg-a"],
            stages: [
                {symbol: "@304-mg", year: "1918", title: "304th Machine Gun Battalion", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["302-eng", "302-sig"],
        links: [
          [source[0], "Army War College · 304th Machine Gun Battalion"],
          [source[9], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "302-eng": {
        name: "302nd Engineers",
        origin: "Division troops",
        stages: [
          {symbol: "@troop-title", year: "1917–18", title: "Division troops", sub: "77th Division", ref: source[0]},
          {symbol: "@302-eng", year: "1918", title: "302nd Engineers", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.eng.reg.302", year: "1939", title: "302nd Engineers", sub: "Manhattan, NY · 77th Division", ref: source[4]}
        ],
        body: [
          ["Wartime service", "The 302nd served as division engineers. The division moved into the Baccarat sector on 19 June while its supporting artillery was still in training."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-302-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-302-eng-a"],
            stages: [
                {symbol: "@302-eng", year: "1918", title: "302nd Engineers", sub: "Parent unit · 77th Division", ref: source[0]},
                {symbol: "@1-302-eng", year: "1918", title: "1st Battalion", sub: "302nd Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-302-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-302-eng-a"],
            stages: [
                {symbol: "@302-eng", year: "1918", title: "302nd Engineers", sub: "Parent unit · 77th Division", ref: source[0]},
                {symbol: "@1-302-eng", year: "1918", title: "1st Battalion", sub: "302nd Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-302-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-302-eng-a"],
            stages: [
                {symbol: "@302-eng", year: "1918", title: "302nd Engineers", sub: "Parent unit · 77th Division", ref: source[0]},
                {symbol: "@1-302-eng", year: "1918", title: "1st Battalion", sub: "302nd Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-302-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-302-eng-a"],
            stages: [
                {symbol: "@302-eng", year: "1918", title: "302nd Engineers", sub: "Parent unit · 77th Division", ref: source[0]},
                {symbol: "@2-302-eng", year: "1918", title: "2nd Battalion", sub: "302nd Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-302-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-302-eng-a"],
            stages: [
                {symbol: "@302-eng", year: "1918", title: "302nd Engineers", sub: "Parent unit · 77th Division", ref: source[0]},
                {symbol: "@2-302-eng", year: "1918", title: "2nd Battalion", sub: "302nd Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-302-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-302-eng-a"],
            stages: [
                {symbol: "@302-eng", year: "1918", title: "302nd Engineers", sub: "Parent unit · 77th Division", ref: source[0]},
                {symbol: "@2-302-eng", year: "1918", title: "2nd Battalion", sub: "302nd Engineers", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["302-eng-train"],
        links: [
          [source[1], "Army War College · 302nd Engineers"],
          [source[4], "Army order of battle · 1939 station"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "302-sig": {
        name: "302nd Field Signal Battalion",
        origin: "Division troops",
        stages: [
          {symbol: "@troop-title", year: "1917–18", title: "Division troops", sub: "77th Division", ref: source[0]},
          {symbol: "@302-sig", year: "1918", title: "302nd Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The battalion linked headquarters with its subordinate formations. The division shifted from the Vesle front to the Argonne in September."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "302-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["302-sig-a"],
            stages: [
                {symbol: "@302-sig", year: "1918", title: "302nd Field Signal Battalion", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "302-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["302-sig-b"],
            stages: [
                {symbol: "@302-sig", year: "1918", title: "302nd Field Signal Battalion", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "302-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["302-sig-c"],
            stages: [
                {symbol: "@302-sig", year: "1918", title: "302nd Field Signal Battalion", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["304-mg", "302-eng"],
        links: [
          [source[16], "Army War College · 302nd Field Signal Battalion"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "77th Division",
        stages: [
          {symbol: "US.48.inf.div.77", year: "5 Aug 1917", title: "77th Division", sub: "Camp Upton · New York", ref: source[9]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "77th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The ammunition and supply trains landed at Brest. The last field hospital reached Saint-Nazaire on 13 May. Those movements put elements of the trains on separate timetables."]
        ],
        rows: [],
        links: [
          [source[9], "Army War College · Division trains"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "302-mp": {
        name: "302nd Train Headquarters and Military Police",
        origin: "Division trains",
        stages: [
          {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "77th Division", ref: source[0]},
          {symbol: "@302-mp", year: "1918", title: "302nd Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The military police worked under train headquarters. In November the division’s move toward Les Islettes separated most of the trains from the ammunition column."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "302-mp-1",
            label: "1st MP Company",
            station: "302nd Train Headquarters and Military Police",
            group: "Military police",
            info: description["302-mp-1"],
            stages: [
                {symbol: "@302-mp", year: "1918", title: "302nd Train Headquarters and Military Police", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "302-mp-2",
            label: "2nd MP Company",
            station: "302nd Train Headquarters and Military Police",
            group: "Military police",
            info: description["302-mp-1"],
            stages: [
                {symbol: "@302-mp", year: "1918", title: "302nd Train Headquarters and Military Police", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        links: [
          [source[2], "Army War College · 302nd Train Headquarters and Military Police"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "302-ammo": {
        name: "302nd Ammunition Train",
        origin: "Division trains",
        stages: [
          {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "77th Division", ref: source[0]},
          {symbol: "@302-ammo", year: "1918", title: "302nd Ammunition Train", sub: "Division trains", ref: source[0]},
          {symbol: "US.48.ammo.unit.302", year: "1939", title: "302nd Ammunition Train", sub: "Manhattan, NY · 77th Division", ref: source[4]}
        ],
        body: [
          ["Wartime service", "The train landed with the artillery at Brest and trained at Camp de Souge from 7 May. It rejoined the division in July."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "302-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["302-ammo-a"],
            stages: [
                {symbol: "@302-ammo", year: "1918", title: "302nd Ammunition Train", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "302-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["302-ammo-a"],
            stages: [
                {symbol: "@302-ammo", year: "1918", title: "302nd Ammunition Train", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "302-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["302-ammo-a"],
            stages: [
                {symbol: "@302-ammo", year: "1918", title: "302nd Ammunition Train", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "302-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["302-ammo-a"],
            stages: [
                {symbol: "@302-ammo", year: "1918", title: "302nd Ammunition Train", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "302-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["302-ammo-e"],
            stages: [
                {symbol: "@302-ammo", year: "1918", title: "302nd Ammunition Train", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "302-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["302-ammo-e"],
            stages: [
                {symbol: "@302-ammo", year: "1918", title: "302nd Ammunition Train", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "302-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["302-ammo-g"],
            stages: [
                {symbol: "@302-ammo", year: "1918", title: "302nd Ammunition Train", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        links: [
          [source[1], "Army War College · 302nd Ammunition Train"],
          [source[4], "Army order of battle · 1939 station"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "302-supply": {
        name: "302nd Supply Train",
        origin: "Division trains",
        stages: [
          {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "77th Division", ref: source[0]},
          {symbol: "@302-supply", year: "1918", title: "302nd Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The supply train served with the Services of Supply from 4 May until it returned to the 77th on 14 June."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "302-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["302-supply-a"],
            stages: [
                {symbol: "@302-supply", year: "1918", title: "302nd Supply Train", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "302-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["302-supply-a"],
            stages: [
                {symbol: "@302-supply", year: "1918", title: "302nd Supply Train", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "302-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["302-supply-a"],
            stages: [
                {symbol: "@302-supply", year: "1918", title: "302nd Supply Train", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "302-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["302-supply-a"],
            stages: [
                {symbol: "@302-supply", year: "1918", title: "302nd Supply Train", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "302-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["302-supply-a"],
            stages: [
                {symbol: "@302-supply", year: "1918", title: "302nd Supply Train", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "302-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["302-supply-a"],
            stages: [
                {symbol: "@302-supply", year: "1918", title: "302nd Supply Train", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        links: [
          [source[0], "Army War College · 302nd Supply Train"],
          [source[9], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "302-eng-train": {
        name: "302nd Engineer Train",
        origin: "Division trains",
        stages: [
          {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "77th Division", ref: source[0]},
          {symbol: "@302-eng-train", year: "1918", title: "302nd Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Wartime service", "The Army listed the engineer transport separately from the 302nd Engineers. It carried the regiment’s tools and supplies."]
        ],
        caption: "",
        rows: [
          {
            id: "302-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["302-eng-train-train"],
            stages: [
                {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "77th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["302-eng"],
        links: [
          [source[0], "Army War College · 302nd Engineer Train"],
          [source[9], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "302-san": {
        name: "302nd Sanitary Train",
        origin: "Division trains",
        stages: [
          {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "77th Division", ref: source[0]},
          {symbol: "@302-san", year: "1918", title: "302nd Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Wartime service", "Ambulance Company 308 landed at Brest with the artillery. Field Hospital 308 arrived at Saint-Nazaire separately. In October the four hospitals shared the work of triage and treatment."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 308 used animal transport. Field Hospital 308 illustrates the matching wagon unit. Its transport assignment is an estimate."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "302-san-amb-305",
            label: "Ambulance Co. 305",
            station: "La Harazée",
            group: "Ambulance companies",
            info: description["302-san-amb-305"],
            history: "Ambulance Company 305 started the second phase of the Meuse-Argonne offensive at La Harazée.",
            stages: [
                {symbol: "@302-san", year: "1918", title: "302nd Sanitary Train", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "302-san-amb-306",
            label: "Ambulance Co. 306",
            station: "Abri du Crochet",
            group: "Ambulance companies",
            info: description["302-san-amb-305"],
            history: "Ambulance Company 306 started the second phase of the Meuse-Argonne offensive at Abri du Crochet.",
            stages: [
                {symbol: "@302-san", year: "1918", title: "302nd Sanitary Train", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "302-san-amb-307",
            label: "Ambulance Co. 307",
            station: "Dépôt des Machines",
            group: "Ambulance companies",
            info: description["302-san-amb-305"],
            history: "Ambulance Company 307 started the second phase of the Meuse-Argonne offensive at Dépôt des Machines.",
            stages: [
                {symbol: "@302-san", year: "1918", title: "302nd Sanitary Train", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "302-san-amb-308",
            label: "Ambulance Co. 308",
            station: "La Chalade",
            group: "Ambulance companies",
            info: description["302-san-amb-308"],
            history: "Ambulance Company 308 started the second phase of the Meuse-Argonne offensive at La Chalade.",
            stages: [
                {symbol: "@302-san", year: "1918", title: "302nd Sanitary Train", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "302-hosp-fh-305",
            label: "Field Hospital 305",
            station: "Lançon",
            group: "Field hospitals",
            info: description["302-hosp-fh-305"],
            history: "Field Hospital 305 moved to Lançon to care for the sick.",
            stages: [
                {symbol: "@302-san", year: "1918", title: "302nd Sanitary Train", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "302-hosp-fh-306",
            label: "Field Hospital 306",
            station: "Lançon",
            group: "Field hospitals",
            info: description["302-hosp-fh-305"],
            history: "Field Hospital 306 received gas casualties at Lançon in October.",
            stages: [
                {symbol: "@302-san", year: "1918", title: "302nd Sanitary Train", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "302-hosp-fh-307",
            label: "Field Hospital 307",
            station: "Lançon",
            group: "Field hospitals",
            info: description["302-hosp-fh-305"],
            history: "Field Hospital 307 handled surgical cases and took over triage from Field Hospital 308.",
            stages: [
                {symbol: "@302-san", year: "1918", title: "302nd Sanitary Train", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "302-hosp-fh-308",
            label: "Field Hospital 308",
            station: "Lançon",
            group: "Field hospitals",
            info: description["302-hosp-fh-308"],
            history: "Field Hospital 308 opened a forward triage section at Lançon on 12 October.",
            stages: [
                {symbol: "@302-san", year: "1918", title: "302nd Sanitary Train", sub: "Parent unit · 77th Division", ref: source[0]}
              ],
            ref: source[7]
          }
        ],
        links: [
          [source[9], "Army War College · 302nd Sanitary Train"],
          [source[7], "Army Medical Department · Evacuation in the Argonne"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"],
          [source[19], "Army Medical Department · Sanitary train organization, chapter IV"],
          [source[20], "Army Medical Department · Medical units of the 77th Division"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[21]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[21]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[21]}
              ],
            ref: source[21]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[21], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
