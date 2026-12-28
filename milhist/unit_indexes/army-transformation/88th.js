// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=405",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=409",
    /* 2 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=411",
    /* 3 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=292",
    /* 4 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=293",
    /* 5 */ "https://www.88thinfantrydivisionarchive.com/worldwar1/88th-id-worldwar1-history-262pgs.pdf#page=35",
    /* 6 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=407",
    /* 7 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 8 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 9 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=408",
    /* 10 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=368",
    /* 11 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=505",
    /* 12 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 13 */ "https://www.88thinfantrydivisionarchive.com/worldwar1/88th-id-worldwar1-history-262pgs.pdf#page=67",
    /* 14 */ "https://www.88thinfantrydivisionarchive.com/worldwar1/88th-id-worldwar1-history-262pgs.pdf#page=70",
    /* 15 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=506",
    /* 16 */ "https://www.88thinfantrydivisionarchive.com/worldwar1/88th-id-worldwar1-history-262pgs.pdf#page=69",
    /* 17 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 18 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 19 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "349-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "349-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "349-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-349-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "337-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "337-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-337-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-338-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "313-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "337-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-313-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "313-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "313-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "313-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "313-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "313-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "313-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "313-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "313-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "313-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "313-san-amb-349": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "313-san-amb-352": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "313-hosp-fh-349": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "313-hosp-fh-352": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 88,
    name: "88th Division",
    subtitle: "Cloverleaf Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "175th Infantry Brigade", ["349-inf", "350-inf", "338-mg"]],
        ["brigade-2", "176th Infantry Brigade", ["351-inf", "352-inf", "339-mg"]],
        ["artillery", "163rd Field Artillery Brigade", ["337-fa", "338-fa", "339-fa", "313-mortar"]],
        ["troop-title", "Division troops", ["337-mg", "313-eng", "313-sig"]],
        ["trains", "Division trains", ["313-mp", "313-ammo", "313-supply", "313-eng-train", "313-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "175th Brigade", "176th Brigade", "163rd Artillery", "Division troops", "Trains"],
    notes: [
        "Regular Army cadres and officers trained at Fort Snelling received the first 2,200 draftees in September. The Army initially drew men from Illinois, Iowa, Minnesota and North Dakota. By January transfers to other divisions had cut the strength to about 8,000.",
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
        [source[5], "The 88th Division in the World War · Formation and organization"],
        [source[6], "Army War College · Formation and movements"],
        [source[7], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Divisions/1918/88ID/patch.png",
    markers: {
      "hq": "../US%20Divisions/1918/88ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/88ID/units/brigade-1.png",
      "349-inf": "../US%20Divisions/1918/88ID/units/349-inf.png",
      "1-349-inf": "../US%20Divisions/1918/88ID/units/1-349.png",
      "2-349-inf": "../US%20Divisions/1918/88ID/units/2-349.png",
      "3-349-inf": "../US%20Divisions/1918/88ID/units/3-349.png",
      "350-inf": "../US%20Divisions/1918/88ID/units/350-inf.png",
      "1-350-inf": "../US%20Divisions/1918/88ID/units/1-350.png",
      "2-350-inf": "../US%20Divisions/1918/88ID/units/2-350.png",
      "3-350-inf": "../US%20Divisions/1918/88ID/units/3-350.png",
      "338-mg": "../US%20Divisions/1918/88ID/units/338-mg.png",
      "brigade-2": "../US%20Divisions/1918/88ID/units/brigade-2.png",
      "351-inf": "../US%20Divisions/1918/88ID/units/351-inf.png",
      "1-351-inf": "../US%20Divisions/1918/88ID/units/1-351.png",
      "2-351-inf": "../US%20Divisions/1918/88ID/units/2-351.png",
      "3-351-inf": "../US%20Divisions/1918/88ID/units/3-351.png",
      "352-inf": "../US%20Divisions/1918/88ID/units/352-inf.png",
      "1-352-inf": "../US%20Divisions/1918/88ID/units/1-352.png",
      "2-352-inf": "../US%20Divisions/1918/88ID/units/2-352.png",
      "3-352-inf": "../US%20Divisions/1918/88ID/units/3-352.png",
      "339-mg": "../US%20Divisions/1918/88ID/units/339-mg.png",
      "artillery": "../US%20Divisions/1918/88ID/units/artillery.png",
      "337-fa": "../US%20Divisions/1918/88ID/units/337-fa.png",
      "1-337-fa": "../US%20Divisions/1918/88ID/units/1-337-fa.png",
      "2-337-fa": "../US%20Divisions/1918/88ID/units/2-337-fa.png",
      "3-337-fa": "../US%20Divisions/1918/88ID/units/3-337-fa.png",
      "338-fa": "../US%20Divisions/1918/88ID/units/338-fa.png",
      "1-338-fa": "../US%20Divisions/1918/88ID/units/1-338-fa.png",
      "2-338-fa": "../US%20Divisions/1918/88ID/units/2-338-fa.png",
      "339-fa": "../US%20Divisions/1918/88ID/units/339-fa.png",
      "1-339-fa": "../US%20Divisions/1918/88ID/units/1-339-fa.png",
      "2-339-fa": "../US%20Divisions/1918/88ID/units/2-339-fa.png",
      "3-339-fa": "../US%20Divisions/1918/88ID/units/3-339-fa.png",
      "313-mortar": "../US%20Divisions/1918/88ID/units/313-mortar.png",
      "trains": "../US%20Divisions/1918/88ID/units/trains.png",
      "313-mp": "../US%20Divisions/1918/88ID/units/313-mp.png",
      "313-ammo": "../US%20Divisions/1918/88ID/units/313-ammo.png",
      "313-supply": "../US%20Divisions/1918/88ID/units/313-supply.png",
      "313-eng-train": "../US%20Divisions/1918/88ID/units/313-eng-train.png",
      "313-san": "../US%20Divisions/1918/88ID/units/313-san.png",
      "troop-title": "../US%20Divisions/1918/88ID/units/troop-title.png",
      "337-mg": "../US%20Divisions/1918/88ID/units/337-mg.png",
      "313-eng": "../US%20Divisions/1918/88ID/units/313-eng.png",
      "1-313-eng": "../US%20Divisions/1918/88ID/units/1-313-eng.png",
      "2-313-eng": "../US%20Divisions/1918/88ID/units/2-313-eng.png",
      "313-sig": "../US%20Divisions/1918/88ID/units/313-sig.png",
      "hq-troop": "../US%20Divisions/1918/88ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "88th Division",
        origin: "National Army",
        stages: [
          {symbol: "US.48.inf.div.88", year: "5 Aug 1917", title: "National Army", sub: "War Department authorization", ref: source[6]},
          {symbol: "US.48.hq.div.88", year: "25 Aug 1917", title: "88th Division", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@hq", year: "1918", title: "88th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "US.48.hq.div.88", year: "2 Sept 1921", title: "88th Division", sub: "St. Paul, MN · Organized Reserve", ref: source[3]}
        ],
        body: [
          ["Mobilization", "Edward H. Plummer took command at Camp Dodge. Regular Army cadres and officers trained at Fort Snelling received the first 2,200 draftees in September. The Army initially drew men from Illinois, Iowa, Minnesota and North Dakota. By January 1918 transfers to other divisions had cut the strength to about 8,000."],
          ["Demobilization and return to the reserve", "The Army demobilized division headquarters on 10 June 1919 at Camp Dodge. It reconstituted the division in the Organized Reserve on 24 June 1921. Headquarters moved from St. Paul to Minneapolis later that September."],
          ["1918 order of battle", "Artillery from the French 38th Division supported the 88th Division in the Center sector from 15 October to 4 November 1918. The 163rd Field Artillery Brigade never rejoined the division."]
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
        origin: "Camp Dodge · Iowa",
        stages: [
          {symbol: "US.48.hq.co.HQ.88", year: "1917", title: "Headquarters Troop", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "88th Division headquarters", ref: source[0]}
        ],
        body: [
          ["Headquarters service", "On 7 September the headquarters staff worked at Semur. It moved through the Belfort area toward the front in Alsace."]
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
                {symbol: "US.48.hq.co.HQ.88", year: "1917", title: "Headquarters Troop", sub: "Camp Dodge · Iowa", ref: source[6]}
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
        name: "175th Infantry Brigade",
        origin: "Camp Dodge · Iowa",
        stages: [
          {symbol: "US.48.inf.bde.175", year: "1917", title: "175th Infantry Brigade", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@brigade-1", year: "1918", title: "175th Infantry Brigade", sub: "88th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.175", year: "1921", title: "175th Brigade", sub: "Mason City, IA · Organized Reserve", ref: source[10]}
        ],
        body: [
          ["IV Corps reserve", "The 175th left the division on 6 November for the vicinity of Minorville. IV Corps held it in reserve until 10 November."],
          ["1918 organization", "349th Infantry, 350th Infantry and the 338th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[10], "175th Brigade · 1921"]
        ]
      },
      "349-inf": {
        name: "349th Infantry",
        origin: "Camp Dodge · Iowa",
        stages: [
          {symbol: "US.48.inf.reg.349", year: "1917", title: "349th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@349-inf", year: "1918", title: "349th Infantry", sub: "175th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.349", year: "1921", title: "349th Infantry", sub: "Iowa City, IA · Organized Reserve", ref: source[11]}
        ],
        body: [
          ["Alsace", "The 2nd Battalion took over the Balschwiller defenses on 29 October. The planned move of the 1st Battalion to Gildwiller was overtaken by the order to leave for Toul."],
          ["Reserve battalions", "The Army reconstituted the regiment in the Organized Reserve in 1921. Regimental headquarters opened in Iowa City. In numerical order the three battalion headquarters were in Waterloo, Cedar Rapids and Ottumwa."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "349-inf-hq",
            label: "HQ Company",
            station: "349th Infantry",
            group: "Regimental companies",
            info: description["349-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.349", year: "1917", title: "349th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "349-inf-mg",
            label: "Machine Gun Company",
            station: "349th Infantry",
            group: "Regimental companies",
            info: description["349-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.349", year: "1917", title: "349th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "349-inf-supply",
            label: "Supply Company",
            station: "349th Infantry",
            group: "Regimental companies",
            info: description["349-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.349", year: "1917", title: "349th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "1-349-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.349", year: "1917", title: "349th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@1-349-inf", year: "1918", title: "1st Battalion", sub: "349th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-349-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.349", year: "1917", title: "349th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@1-349-inf", year: "1918", title: "1st Battalion", sub: "349th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-349-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.349", year: "1917", title: "349th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@1-349-inf", year: "1918", title: "1st Battalion", sub: "349th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-349-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.349", year: "1917", title: "349th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@1-349-inf", year: "1918", title: "1st Battalion", sub: "349th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-349-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.349", year: "1917", title: "349th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@2-349-inf", year: "1918", title: "2nd Battalion", sub: "349th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-349-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.349", year: "1917", title: "349th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@2-349-inf", year: "1918", title: "2nd Battalion", sub: "349th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-349-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.349", year: "1917", title: "349th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@2-349-inf", year: "1918", title: "2nd Battalion", sub: "349th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-349-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.349", year: "1917", title: "349th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@2-349-inf", year: "1918", title: "2nd Battalion", sub: "349th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-349-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.349", year: "1917", title: "349th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@3-349-inf", year: "1918", title: "3rd Battalion", sub: "349th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-349-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.349", year: "1917", title: "349th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@3-349-inf", year: "1918", title: "3rd Battalion", sub: "349th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-349-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.349", year: "1917", title: "349th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@3-349-inf", year: "1918", title: "3rd Battalion", sub: "349th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-349-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.349", year: "1917", title: "349th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@3-349-inf", year: "1918", title: "3rd Battalion", sub: "349th Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["350-inf", "338-mg"],
        links: [
          [source[13], "88th Division history · Field service"],
          [source[11], "Clay · Regimental and battalion stations"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "350-inf": {
        name: "350th Infantry",
        origin: "Camp Dodge · Iowa",
        stages: [
          {symbol: "US.48.inf.reg.350", year: "1917", title: "350th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@350-inf", year: "1918", title: "350th Infantry", sub: "175th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.350", year: "1921", title: "350th Infantry", sub: "Corning, IA · Organized Reserve", ref: source[11]}
        ],
        body: [
          ["Northern subsector", "The 1st Battalion held the Gildwiller defenses. The regiment’s 3rd Battalion took a turn at Balschwiller."],
          ["Reserve battalions", "The Army reconstituted the regiment in the Organized Reserve in 1921. Regimental headquarters opened in Corning. In numerical order the three battalion headquarters were in Sioux City, Council Bluffs and Des Moines."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "350-inf-hq",
            label: "HQ Company",
            station: "350th Infantry",
            group: "Regimental companies",
            info: description["349-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.350", year: "1917", title: "350th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "350-inf-mg",
            label: "Machine Gun Company",
            station: "350th Infantry",
            group: "Regimental companies",
            info: description["349-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.350", year: "1917", title: "350th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "350-inf-supply",
            label: "Supply Company",
            station: "350th Infantry",
            group: "Regimental companies",
            info: description["349-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.350", year: "1917", title: "350th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "1-350-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.350", year: "1917", title: "350th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@1-350-inf", year: "1918", title: "1st Battalion", sub: "350th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-350-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.350", year: "1917", title: "350th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@1-350-inf", year: "1918", title: "1st Battalion", sub: "350th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-350-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.350", year: "1917", title: "350th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@1-350-inf", year: "1918", title: "1st Battalion", sub: "350th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-350-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.350", year: "1917", title: "350th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@1-350-inf", year: "1918", title: "1st Battalion", sub: "350th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-350-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.350", year: "1917", title: "350th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@2-350-inf", year: "1918", title: "2nd Battalion", sub: "350th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-350-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.350", year: "1917", title: "350th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@2-350-inf", year: "1918", title: "2nd Battalion", sub: "350th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-350-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.350", year: "1917", title: "350th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@2-350-inf", year: "1918", title: "2nd Battalion", sub: "350th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-350-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.350", year: "1917", title: "350th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@2-350-inf", year: "1918", title: "2nd Battalion", sub: "350th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-350-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.350", year: "1917", title: "350th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@3-350-inf", year: "1918", title: "3rd Battalion", sub: "350th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-350-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.350", year: "1917", title: "350th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@3-350-inf", year: "1918", title: "3rd Battalion", sub: "350th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-350-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.350", year: "1917", title: "350th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@3-350-inf", year: "1918", title: "3rd Battalion", sub: "350th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-350-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.350", year: "1917", title: "350th Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@3-350-inf", year: "1918", title: "3rd Battalion", sub: "350th Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["349-inf", "338-mg"],
        links: [
          [source[13], "88th Division history · Field service"],
          [source[11], "Clay · Regimental and battalion stations"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "338-mg": {
        name: "338th Machine Gun Battalion",
        origin: "Camp Dodge · Iowa",
        stages: [
          {symbol: "US.48.mg.bn.338", year: "1917", title: "338th Machine Gun Battalion", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@338-mg", year: "1918", title: "338th Machine Gun Battalion", sub: "175th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["175th Brigade", "The 338th ran machine gun posts in the northern subsector. Its companies exchanged positions on 23 October."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "338-mg-a",
            label: "Company A",
            station: "Guevenatten · October",
            group: "Machine gun companies",
            info: description["349-inf-mg"],
            history: "Company A relieved Company D at Guevenatten on 23 October.",
            stages: [
                {symbol: "@338-mg", year: "1918", title: "338th Machine Gun Battalion", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "338-mg-b",
            label: "Company B",
            station: "Traubach-le-Bas · October",
            group: "Machine gun companies",
            info: description["349-inf-mg"],
            history: "Company B held the Traubach positions until Company C relieved it on 23 October.",
            stages: [
                {symbol: "@338-mg", year: "1918", title: "338th Machine Gun Battalion", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "338-mg-c",
            label: "Company C",
            station: "Traubach-le-Bas · October",
            group: "Machine gun companies",
            info: description["349-inf-mg"],
            history: "Company C took over the Traubach positions from Company B on 23 October.",
            stages: [
                {symbol: "@338-mg", year: "1918", title: "338th Machine Gun Battalion", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "338-mg-d",
            label: "Company D",
            station: "Guevenatten · October",
            group: "Machine gun companies",
            info: description["349-inf-mg"],
            history: "Company D held the Guevenatten posts until Company A relieved it on 23 October.",
            stages: [
                {symbol: "@338-mg", year: "1918", title: "338th Machine Gun Battalion", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["349-inf", "350-inf"],
        links: [
          [source[13], "88th Division history · Field service"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "176th Infantry Brigade",
        origin: "Camp Dodge · Iowa",
        stages: [
          {symbol: "US.48.inf.bde.176", year: "1917", title: "176th Infantry Brigade", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@brigade-2", year: "1918", title: "176th Infantry Brigade", sub: "88th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.176", year: "1922", title: "176th Brigade", sub: "St. Paul, MN · Organized Reserve", ref: source[10]}
        ],
        body: [
          ["Southern subsector", "The 351st and 352nd shared a front that expanded to take in the Fulleren sector on 24 October. The 339th provided machine gun support."],
          ["1918 organization", "351st Infantry, 352nd Infantry and the 339th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[14], "88th Division history · Field service"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[10], "176th Brigade · 1922"]
        ]
      },
      "351-inf": {
        name: "351st Infantry",
        origin: "Camp Dodge · Iowa",
        stages: [
          {symbol: "US.48.inf.reg.351", year: "1917", title: "351st Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@351-inf", year: "1918", title: "351st Infantry", sub: "176th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.351", year: "1921", title: "351st Infantry", sub: "St. Paul, MN · Organized Reserve", ref: source[15]}
        ],
        body: [
          ["Schönholz", "The regiment held the southern subsector. Its 2nd Battalion handed the Fulleren sector to the 352nd on the night of 27 October."],
          ["Reserve battalions", "The Army reconstituted the regiment in the Organized Reserve in 1921. Regimental headquarters opened in St. Paul. In numerical order the three battalion headquarters were in St. Paul, Austin and Willmar."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "351-inf-hq",
            label: "HQ Company",
            station: "351st Infantry",
            group: "Regimental companies",
            info: description["349-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.351", year: "1917", title: "351st Infantry", sub: "Camp Dodge · Iowa", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "351-inf-mg",
            label: "Machine Gun Company",
            station: "351st Infantry",
            group: "Regimental companies",
            info: description["349-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.351", year: "1917", title: "351st Infantry", sub: "Camp Dodge · Iowa", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "351-inf-supply",
            label: "Supply Company",
            station: "351st Infantry",
            group: "Regimental companies",
            info: description["349-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.351", year: "1917", title: "351st Infantry", sub: "Camp Dodge · Iowa", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "1-351-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.351", year: "1917", title: "351st Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@1-351-inf", year: "1918", title: "1st Battalion", sub: "351st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-351-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.351", year: "1917", title: "351st Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@1-351-inf", year: "1918", title: "1st Battalion", sub: "351st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-351-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.351", year: "1917", title: "351st Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@1-351-inf", year: "1918", title: "1st Battalion", sub: "351st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-351-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.351", year: "1917", title: "351st Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@1-351-inf", year: "1918", title: "1st Battalion", sub: "351st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-351-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.351", year: "1917", title: "351st Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@2-351-inf", year: "1918", title: "2nd Battalion", sub: "351st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-351-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.351", year: "1917", title: "351st Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@2-351-inf", year: "1918", title: "2nd Battalion", sub: "351st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-351-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.351", year: "1917", title: "351st Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@2-351-inf", year: "1918", title: "2nd Battalion", sub: "351st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-351-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.351", year: "1917", title: "351st Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@2-351-inf", year: "1918", title: "2nd Battalion", sub: "351st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-351-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.351", year: "1917", title: "351st Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@3-351-inf", year: "1918", title: "3rd Battalion", sub: "351st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-351-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.351", year: "1917", title: "351st Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@3-351-inf", year: "1918", title: "3rd Battalion", sub: "351st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-351-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.351", year: "1917", title: "351st Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@3-351-inf", year: "1918", title: "3rd Battalion", sub: "351st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-351-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.351", year: "1917", title: "351st Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@3-351-inf", year: "1918", title: "3rd Battalion", sub: "351st Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["352-inf", "339-mg"],
        links: [
          [source[16], "88th Division history · Field service"],
          [source[15], "Clay · Regimental and battalion stations"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "352-inf": {
        name: "352nd Infantry",
        origin: "Camp Dodge · Iowa",
        stages: [
          {symbol: "US.48.inf.reg.352", year: "1917", title: "352nd Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@352-inf", year: "1918", title: "352nd Infantry", sub: "176th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.352", year: "1921", title: "352nd Infantry", sub: "Minneapolis, MN · Organized Reserve", ref: source[15]}
        ],
        body: [
          ["Fulleren", "The 1st Battalion relieved the 351st in this sector. The 339th supplied machine gunners for the first two battalions and the regimental machine gun company supported the third."],
          ["Reserve battalions", "The Army reconstituted the regiment in the Organized Reserve in 1921. Regimental headquarters opened in Minneapolis. In numerical order the three battalion headquarters were in Minneapolis, Duluth and Bismarck, North Dakota."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "352-inf-hq",
            label: "HQ Company",
            station: "352nd Infantry",
            group: "Regimental companies",
            info: description["349-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.352", year: "1917", title: "352nd Infantry", sub: "Camp Dodge · Iowa", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "352-inf-mg",
            label: "Machine Gun Company",
            station: "3rd Battalion · Alsace",
            group: "Regimental companies",
            info: description["349-inf-mg"],
            history: "The regiment assigned its own machine gun company to support the 3rd Battalion. The 339th supported the other two.",
            stages: [
                {symbol: "US.48.inf.reg.352", year: "1917", title: "352nd Infantry", sub: "Camp Dodge · Iowa", ref: source[6]}
              ],
            ref: source[14]
          },
          {
            id: "352-inf-supply",
            label: "Supply Company",
            station: "352nd Infantry",
            group: "Regimental companies",
            info: description["349-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.352", year: "1917", title: "352nd Infantry", sub: "Camp Dodge · Iowa", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "1-352-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.352", year: "1917", title: "352nd Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@1-352-inf", year: "1918", title: "1st Battalion", sub: "352nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-352-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.352", year: "1917", title: "352nd Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@1-352-inf", year: "1918", title: "1st Battalion", sub: "352nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-352-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.352", year: "1917", title: "352nd Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@1-352-inf", year: "1918", title: "1st Battalion", sub: "352nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-352-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.352", year: "1917", title: "352nd Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@1-352-inf", year: "1918", title: "1st Battalion", sub: "352nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-352-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.352", year: "1917", title: "352nd Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@2-352-inf", year: "1918", title: "2nd Battalion", sub: "352nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-352-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.352", year: "1917", title: "352nd Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@2-352-inf", year: "1918", title: "2nd Battalion", sub: "352nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-352-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.352", year: "1917", title: "352nd Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@2-352-inf", year: "1918", title: "2nd Battalion", sub: "352nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-352-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.352", year: "1917", title: "352nd Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@2-352-inf", year: "1918", title: "2nd Battalion", sub: "352nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-352-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.352", year: "1917", title: "352nd Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@3-352-inf", year: "1918", title: "3rd Battalion", sub: "352nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-352-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.352", year: "1917", title: "352nd Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@3-352-inf", year: "1918", title: "3rd Battalion", sub: "352nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-352-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.352", year: "1917", title: "352nd Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@3-352-inf", year: "1918", title: "3rd Battalion", sub: "352nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-352-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-349-a"],
            stages: [
                {symbol: "US.48.inf.reg.352", year: "1917", title: "352nd Infantry", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@3-352-inf", year: "1918", title: "3rd Battalion", sub: "352nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["351-inf", "339-mg"],
        links: [
          [source[14], "88th Division history · Field service"],
          [source[15], "Clay · Regimental and battalion stations"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "339-mg": {
        name: "339th Machine Gun Battalion",
        origin: "Camp Dodge · Iowa",
        stages: [
          {symbol: "US.48.mg.bn.339", year: "1917", title: "339th Machine Gun Battalion", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@339-mg", year: "1918", title: "339th Machine Gun Battalion", sub: "176th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["176th Brigade", "The 339th supported the 351st and 352nd in the southern subsector. Companies B and C worked with separate infantry battalions."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "339-mg-a",
            label: "Company A",
            station: "339th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["349-inf-mg"],
            stages: [
                {symbol: "@339-mg", year: "1918", title: "339th Machine Gun Battalion", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "339-mg-b",
            label: "Company B",
            station: "1st Battalion · 352nd Infantry",
            group: "Machine gun companies",
            info: description["349-inf-mg"],
            history: "The company supported the 1st Battalion of the 352nd in the southern subsector in October.",
            stages: [
                {symbol: "@339-mg", year: "1918", title: "339th Machine Gun Battalion", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "339-mg-c",
            label: "Company C",
            station: "2nd Battalion · 352nd Infantry",
            group: "Machine gun companies",
            info: description["349-inf-mg"],
            history: "The company supported the 2nd Battalion of the 352nd in the southern subsector in October.",
            stages: [
                {symbol: "@339-mg", year: "1918", title: "339th Machine Gun Battalion", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "339-mg-d",
            label: "Company D",
            station: "339th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["349-inf-mg"],
            stages: [
                {symbol: "@339-mg", year: "1918", title: "339th Machine Gun Battalion", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["351-inf", "352-inf"],
        links: [
          [source[14], "88th Division history · Field service"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "163rd Field Artillery Brigade",
        origin: "Camp Dodge · Iowa",
        stages: [
          {symbol: "US.48.art.bde.163", year: "1917", title: "163rd Field Artillery Brigade", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@artillery", year: "1918", title: "163rd Field Artillery Brigade", sub: "88th Division", ref: source[0]},
          {symbol: "US.48.art.bde.163", year: "1922", title: "163rd Field Artillery Brigade", sub: "Des Moines, IA · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["Two training areas", "The brigade never returned to the division after moving to separate artillery training areas. Most of it sailed home from Bordeaux. The mortar battery left through Brest."],
          ["1918 organization", "337th Field Artillery, 338th Field Artillery, 339th Field Artillery and the 313th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[4], "163rd Field Artillery Brigade · 1922"]
        ]
      },
      "337-fa": {
        name: "337th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "US.48.art.reg.337", year: "1917", title: "337th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@337-fa", year: "1918", title: "337th Field Artillery", sub: "155 mm howitzers · 163rd Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.337", year: "1922", title: "337th Field Artillery", sub: "Minneapolis, MN · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["Clermont-Ferrand", "The 337th sailed with the earlier wave in August. In September it trained with the main body of the brigade near Clermont-Ferrand."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "337-fa-hq",
            label: "HQ Company",
            station: "337th Field Artillery",
            group: "Regimental companies",
            info: description["337-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.337", year: "1917", title: "337th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]}
              ],
            ref: source[17]
          },
          {
            id: "337-fa-supply",
            label: "Supply Company",
            station: "337th Field Artillery",
            group: "Regimental companies",
            info: description["337-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.337", year: "1917", title: "337th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]}
              ],
            ref: source[17]
          },
          {
            id: "1-337-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-337-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.337", year: "1917", title: "337th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@1-337-fa", year: "1918", title: "1st Battalion", sub: "337th Field Artillery", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-337-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-337-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.337", year: "1917", title: "337th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@1-337-fa", year: "1918", title: "1st Battalion", sub: "337th Field Artillery", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-337-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-337-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.337", year: "1917", title: "337th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@2-337-fa", year: "1918", title: "2nd Battalion", sub: "337th Field Artillery", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-337-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-337-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.337", year: "1917", title: "337th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@2-337-fa", year: "1918", title: "2nd Battalion", sub: "337th Field Artillery", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-337-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-337-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.337", year: "1917", title: "337th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@3-337-fa", year: "1918", title: "3rd Battalion", sub: "337th Field Artillery", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-337-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-337-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.337", year: "1917", title: "337th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@3-337-fa", year: "1918", title: "3rd Battalion", sub: "337th Field Artillery", ref: source[0]}
              ],
            ref: source[17]
          }
        ],
        related: ["338-fa", "339-fa", "313-mortar"],
        links: [
          [source[1], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[17], "AEF organization tables · 1918"],
          [source[4], "337th Field Artillery · 1922"]
        ]
      },
      "338-fa": {
        name: "338th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.reg.338", year: "1917", title: "338th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@338-fa", year: "1918", title: "338th Field Artillery", sub: "75 mm guns · 163rd Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.338", year: "1922", title: "338th Field Artillery", sub: "Muscatine, IA · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["Camp de Souge", "The 338th sailed late in August. It trained near Bordeaux while the rest of the brigade trained in the Clermont-Ferrand area."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "338-fa-hq",
            label: "HQ Company",
            station: "338th Field Artillery",
            group: "Regimental companies",
            info: description["337-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.338", year: "1917", title: "338th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]}
              ],
            ref: source[17]
          },
          {
            id: "338-fa-supply",
            label: "Supply Company",
            station: "338th Field Artillery",
            group: "Regimental companies",
            info: description["337-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.338", year: "1917", title: "338th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]}
              ],
            ref: source[17]
          },
          {
            id: "1-338-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-338-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.338", year: "1917", title: "338th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@1-338-fa", year: "1918", title: "1st Battalion", sub: "338th Field Artillery", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-338-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-338-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.338", year: "1917", title: "338th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@1-338-fa", year: "1918", title: "1st Battalion", sub: "338th Field Artillery", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-338-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-338-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.338", year: "1917", title: "338th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@1-338-fa", year: "1918", title: "1st Battalion", sub: "338th Field Artillery", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-338-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-338-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.338", year: "1917", title: "338th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@2-338-fa", year: "1918", title: "2nd Battalion", sub: "338th Field Artillery", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-338-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-338-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.338", year: "1917", title: "338th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@2-338-fa", year: "1918", title: "2nd Battalion", sub: "338th Field Artillery", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-338-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-338-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.338", year: "1917", title: "338th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@2-338-fa", year: "1918", title: "2nd Battalion", sub: "338th Field Artillery", ref: source[0]}
              ],
            ref: source[17]
          }
        ],
        related: ["337-fa", "339-fa", "313-mortar"],
        links: [
          [source[1], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[17], "AEF organization tables · 1918"],
          [source[4], "338th Field Artillery · 1922"]
        ]
      },
      "339-fa": {
        name: "339th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "US.48.art.reg.339", year: "1917", title: "339th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@339-fa", year: "1918", title: "339th Field Artillery", sub: "155 mm howitzers · 163rd Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.339", year: "1922", title: "339th Field Artillery", sub: "Sioux City, IA · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["Second heavy regiment", "The 339th sailed in the later contingent with the 338th. In France it joined the 337th near Clermont-Ferrand. The division roster lists both as heavy regiments."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "339-fa-hq",
            label: "HQ Company",
            station: "339th Field Artillery",
            group: "Regimental companies",
            info: description["337-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.339", year: "1917", title: "339th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]}
              ],
            ref: source[17]
          },
          {
            id: "339-fa-supply",
            label: "Supply Company",
            station: "339th Field Artillery",
            group: "Regimental companies",
            info: description["337-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.339", year: "1917", title: "339th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]}
              ],
            ref: source[17]
          },
          {
            id: "1-339-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-337-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.339", year: "1917", title: "339th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@1-339-fa", year: "1918", title: "1st Battalion", sub: "339th Field Artillery", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-339-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-337-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.339", year: "1917", title: "339th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@1-339-fa", year: "1918", title: "1st Battalion", sub: "339th Field Artillery", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-339-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-337-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.339", year: "1917", title: "339th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@2-339-fa", year: "1918", title: "2nd Battalion", sub: "339th Field Artillery", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-339-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-337-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.339", year: "1917", title: "339th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@2-339-fa", year: "1918", title: "2nd Battalion", sub: "339th Field Artillery", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-339-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-337-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.339", year: "1917", title: "339th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@3-339-fa", year: "1918", title: "3rd Battalion", sub: "339th Field Artillery", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-339-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-337-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.339", year: "1917", title: "339th Field Artillery", sub: "Camp Dodge · Iowa", ref: source[6]},
                {symbol: "@3-339-fa", year: "1918", title: "3rd Battalion", sub: "339th Field Artillery", ref: source[0]}
              ],
            ref: source[17]
          }
        ],
        related: ["337-fa", "338-fa", "313-mortar"],
        links: [
          [source[1], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[17], "AEF organization tables · 1918"],
          [source[4], "339th Field Artillery · 1922"]
        ]
      },
      "313-mortar": {
        name: "313th Trench Mortar Battery",
        origin: "Camp Dodge · Iowa",
        stages: [
          {symbol: "US.48.art.co.313", year: "1917", title: "313th Trench Mortar Battery", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@313-mortar", year: "1918", title: "313th Trench Mortar Battery", sub: "163rd Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Separate sailing", "The battery sailed in the later August contingent with brigade headquarters. It left Brest on 28 December 1918 while the other artillery units used Bordeaux."]
        ],
        caption: "",
        rows: [
          {
            id: "313-mortar-battery",
            label: "Mortar Battery",
            station: "163rd Field Artillery Brigade",
            group: "Wartime organization",
            info: description["313-mortar-battery"],
            stages: [
                {symbol: "US.48.art.co.313", year: "1917", title: "313th Trench Mortar Battery", sub: "Camp Dodge · Iowa", ref: source[6]}
              ],
            ref: source[17]
          }
        ],
        related: ["337-fa", "338-fa", "339-fa"],
        links: [
          [source[1], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[17], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "88th Division headquarters",
        stages: [
          {symbol: "US.48.hq.div.88", year: "1917", title: "88th Division headquarters", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "88th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Division troops", "The Army lists the 337th Machine Gun Battalion and 313th Field Signal Battalion here. The division history resolves the engineer designation as the 313th, matching the engineer train."]
        ],
        rows: [],
        links: [
          [source[5], "88th Division history · Field service"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"]
        ]
      },
      "337-mg": {
        name: "337th Machine Gun Battalion",
        origin: "Camp Dodge · Iowa",
        stages: [
          {symbol: "US.48.mg.bn.337", year: "1917", title: "337th Machine Gun Battalion", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@337-mg", year: "1918", title: "337th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Division machine guns", "The 337th remained on the division roster alongside the engineers and signal battalion. The other two machine gun battalions went to the infantry brigades."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "337-mg-a",
            label: "Company A",
            station: "337th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["337-mg-a"],
            stages: [
                {symbol: "@337-mg", year: "1918", title: "337th Machine Gun Battalion", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "337-mg-b",
            label: "Company B",
            station: "337th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["337-mg-a"],
            stages: [
                {symbol: "@337-mg", year: "1918", title: "337th Machine Gun Battalion", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["313-eng", "313-sig"],
        links: [
          [source[0], "Army War College · Service record"],
          [source[6], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "313-eng": {
        name: "313th Engineers",
        origin: "Camp Dodge · Iowa",
        stages: [
          {symbol: "US.48.eng.reg.313", year: "1917", title: "313th Engineers", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@313-eng", year: "1918", title: "313th Engineers", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.eng.reg.313", year: "1922", title: "313th Engineers", sub: "Minneapolis, MN · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["Regiment and train", "The engineer regiment and its train left for duty north of Pont-à-Mousson on 15 November. The detachment list and the division history agree on the number 313 despite a conflicting entry in the composition table."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-313-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-313-eng-a"],
            stages: [
                {symbol: "@313-eng", year: "1918", title: "313th Engineers", sub: "Parent unit · 88th Division", ref: source[0]},
                {symbol: "@1-313-eng", year: "1918", title: "1st Battalion", sub: "313th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-313-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-313-eng-a"],
            stages: [
                {symbol: "@313-eng", year: "1918", title: "313th Engineers", sub: "Parent unit · 88th Division", ref: source[0]},
                {symbol: "@1-313-eng", year: "1918", title: "1st Battalion", sub: "313th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-313-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-313-eng-a"],
            stages: [
                {symbol: "@313-eng", year: "1918", title: "313th Engineers", sub: "Parent unit · 88th Division", ref: source[0]},
                {symbol: "@1-313-eng", year: "1918", title: "1st Battalion", sub: "313th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-313-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-313-eng-a"],
            stages: [
                {symbol: "@313-eng", year: "1918", title: "313th Engineers", sub: "Parent unit · 88th Division", ref: source[0]},
                {symbol: "@2-313-eng", year: "1918", title: "2nd Battalion", sub: "313th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-313-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-313-eng-a"],
            stages: [
                {symbol: "@313-eng", year: "1918", title: "313th Engineers", sub: "Parent unit · 88th Division", ref: source[0]},
                {symbol: "@2-313-eng", year: "1918", title: "2nd Battalion", sub: "313th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-313-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-313-eng-a"],
            stages: [
                {symbol: "@313-eng", year: "1918", title: "313th Engineers", sub: "Parent unit · 88th Division", ref: source[0]},
                {symbol: "@2-313-eng", year: "1918", title: "2nd Battalion", sub: "313th Engineers", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["313-eng-train"],
        links: [
          [source[1], "Army War College · Service record"],
          [source[5], "88th Division history · 313th Engineers"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"],
          [source[4], "313th Engineers · 1922"]
        ]
      },
      "313-sig": {
        name: "313th Field Signal Battalion",
        origin: "Camp Dodge · Iowa",
        stages: [
          {symbol: "US.48.sig.bn.313", year: "1917", title: "313th Field Signal Battalion", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@313-sig", year: "1918", title: "313th Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Field communications", "The battalion served a headquarters that moved from Semur to eastern France in September. Its three companies divided radio, wire and outpost duties."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "313-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["313-sig-a"],
            stages: [
                {symbol: "@313-sig", year: "1918", title: "313th Field Signal Battalion", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "313-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["313-sig-b"],
            stages: [
                {symbol: "@313-sig", year: "1918", title: "313th Field Signal Battalion", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "313-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["313-sig-c"],
            stages: [
                {symbol: "@313-sig", year: "1918", title: "313th Field Signal Battalion", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["337-mg", "313-eng"],
        links: [
          [source[9], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "Camp Dodge · Iowa",
        stages: [
          {symbol: "US.48.trn.unit.88", year: "1917", title: "Division trains", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "88th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Transport and support", "The ammunition train returned in two parts. The engineers and their transport continued to serve outside the division after the Armistice."]
        ],
        rows: [],
        links: [
          [source[0], "Army War College · Service record"],
          [source[6], "Army War College · Formation and movements"]
        ]
      },
      "313-mp": {
        name: "313th Train Headquarters and Military Police",
        origin: "Train HQ and military police",
        stages: [
          {symbol: "US.48.mp.unit.313", year: "1917", title: "Train HQ and military police", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@313-mp", year: "1918", title: "313th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Route control", "The train headquarters and military police crossed with the earlier August contingent. The supply train followed later in the month."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "313-mp-1",
            label: "1st MP Company",
            station: "313th Train Headquarters and Military Police",
            group: "Military police",
            info: description["313-mp-1"],
            stages: [
                {symbol: "@313-mp", year: "1918", title: "313th Train Headquarters and Military Police", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "313-mp-2",
            label: "2nd MP Company",
            station: "313th Train Headquarters and Military Police",
            group: "Military police",
            info: description["313-mp-1"],
            stages: [
                {symbol: "@313-mp", year: "1918", title: "313th Train Headquarters and Military Police", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[6], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "313-ammo": {
        name: "313th Ammunition Train",
        origin: "Camp Dodge · Iowa",
        stages: [
          {symbol: "US.48.ammo.unit.313", year: "1917", title: "313th Ammunition Train", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@313-ammo", year: "1918", title: "313th Ammunition Train", sub: "Division trains", ref: source[0]},
          {symbol: "US.48.ammo.unit.313", year: "1922", title: "313th Ammunition Train", sub: "Des Moines, IA · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["Ammunition columns", "The horse battalion returned to the division on 4 October. The remaining elements came back on 20 November."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "313-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["313-ammo-a"],
            stages: [
                {symbol: "@313-ammo", year: "1918", title: "313th Ammunition Train", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "313-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["313-ammo-a"],
            stages: [
                {symbol: "@313-ammo", year: "1918", title: "313th Ammunition Train", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "313-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["313-ammo-a"],
            stages: [
                {symbol: "@313-ammo", year: "1918", title: "313th Ammunition Train", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "313-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["313-ammo-a"],
            stages: [
                {symbol: "@313-ammo", year: "1918", title: "313th Ammunition Train", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "313-ammo-e",
            label: "Company E",
            station: "Horse battalion · 4 October",
            group: "Ammunition companies",
            info: description["313-ammo-e"],
            history: "The horse battalion returned from detached duty on 4 October. The rest of the train followed on 20 November.",
            stages: [
                {symbol: "@313-ammo", year: "1918", title: "313th Ammunition Train", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[0]
          },
          {
            id: "313-ammo-f",
            label: "Company F",
            station: "Horse battalion · 4 October",
            group: "Ammunition companies",
            info: description["313-ammo-e"],
            history: "The horse battalion returned from detached duty on 4 October. The rest of the train followed on 20 November.",
            stages: [
                {symbol: "@313-ammo", year: "1918", title: "313th Ammunition Train", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[0]
          },
          {
            id: "313-ammo-g",
            label: "Company G",
            station: "Horse battalion · 4 October",
            group: "Ammunition companies",
            info: description["313-ammo-g"],
            history: "The horse battalion returned from detached duty on 4 October. The rest of the train followed on 20 November.",
            stages: [
                {symbol: "@313-ammo", year: "1918", title: "313th Ammunition Train", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[0]
          }
        ],
        links: [
          [source[0], "Army War College · Service record"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"],
          [source[4], "313th Ammunition Train · 1922"]
        ]
      },
      "313-supply": {
        name: "313th Supply Train",
        origin: "Camp Dodge · Iowa",
        stages: [
          {symbol: "US.48.sup.unit.313", year: "1917", title: "313th Supply Train", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@313-supply", year: "1918", title: "313th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Supply columns", "The supply train crossed in the second wave with brigade headquarters, two artillery regiments and the mortar battery."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "313-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["313-supply-a"],
            stages: [
                {symbol: "@313-supply", year: "1918", title: "313th Supply Train", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "313-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["313-supply-a"],
            stages: [
                {symbol: "@313-supply", year: "1918", title: "313th Supply Train", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "313-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["313-supply-a"],
            stages: [
                {symbol: "@313-supply", year: "1918", title: "313th Supply Train", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "313-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["313-supply-a"],
            stages: [
                {symbol: "@313-supply", year: "1918", title: "313th Supply Train", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "313-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["313-supply-a"],
            stages: [
                {symbol: "@313-supply", year: "1918", title: "313th Supply Train", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "313-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["313-supply-a"],
            stages: [
                {symbol: "@313-supply", year: "1918", title: "313th Supply Train", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[6], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "313-eng-train": {
        name: "313th Engineer Train",
        origin: "313th Engineers",
        stages: [
          {symbol: "US.48.eng.unit.313", year: "1917", title: "313th Engineer Train", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@313-eng-train", year: "1918", title: "313th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Engineer transport", "The train accompanied the 313th Engineers on their November detachment to the Second Army and IX Corps. Both rejoined on 10 January 1919."]
        ],
        caption: "",
        rows: [
          {
            id: "313-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["313-eng-train-train"],
            stages: [
                {symbol: "US.48.eng.unit.313", year: "1917", title: "313th Engineer Train", sub: "Camp Dodge · Iowa", ref: source[6]}
              ],
            ref: source[8]
          }
        ],
        related: ["313-eng"],
        links: [
          [source[1], "Army War College · Service record"],
          [source[5], "88th Division history · 313th Engineers"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "313-san": {
        name: "313th Sanitary Train",
        origin: "Camp Dodge · Iowa",
        stages: [
          {symbol: "US.48.med.unit.313", year: "1917", title: "313th Sanitary Train", sub: "Camp Dodge · Iowa", ref: source[6]},
          {symbol: "@313-san", year: "1918", title: "313th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Medical service", "The four ambulance companies and four field hospitals carried the same numbers as the infantry regiments, 349 through 352."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 352 and Field Hospital 352 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "313-san-amb-349",
            label: "Ambulance Co. 349",
            station: "313th Sanitary Train",
            group: "Ambulance companies",
            info: description["313-san-amb-349"],
            stages: [
                {symbol: "@313-san", year: "1918", title: "313th Sanitary Train", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "313-san-amb-350",
            label: "Ambulance Co. 350",
            station: "313th Sanitary Train",
            group: "Ambulance companies",
            info: description["313-san-amb-349"],
            stages: [
                {symbol: "@313-san", year: "1918", title: "313th Sanitary Train", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "313-san-amb-351",
            label: "Ambulance Co. 351",
            station: "313th Sanitary Train",
            group: "Ambulance companies",
            info: description["313-san-amb-349"],
            stages: [
                {symbol: "@313-san", year: "1918", title: "313th Sanitary Train", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "313-san-amb-352",
            label: "Ambulance Co. 352",
            station: "313th Sanitary Train",
            group: "Ambulance companies",
            info: description["313-san-amb-352"],
            stages: [
                {symbol: "@313-san", year: "1918", title: "313th Sanitary Train", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "313-hosp-fh-349",
            label: "Field Hospital 349",
            station: "313th Sanitary Train",
            group: "Field hospitals",
            info: description["313-hosp-fh-349"],
            stages: [
                {symbol: "@313-san", year: "1918", title: "313th Sanitary Train", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "313-hosp-fh-350",
            label: "Field Hospital 350",
            station: "313th Sanitary Train",
            group: "Field hospitals",
            info: description["313-hosp-fh-349"],
            stages: [
                {symbol: "@313-san", year: "1918", title: "313th Sanitary Train", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "313-hosp-fh-351",
            label: "Field Hospital 351",
            station: "313th Sanitary Train",
            group: "Field hospitals",
            info: description["313-hosp-fh-349"],
            stages: [
                {symbol: "@313-san", year: "1918", title: "313th Sanitary Train", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "313-hosp-fh-352",
            label: "Field Hospital 352",
            station: "313th Sanitary Train",
            group: "Field hospitals",
            info: description["313-hosp-fh-352"],
            stages: [
                {symbol: "@313-san", year: "1918", title: "313th Sanitary Train", sub: "Parent unit · 88th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[0], "Army War College · Service record"],
          [source[6], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"],
          [source[18], "Army Medical Department · Sanitary train organization, chapter IV"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[19]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[19]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[19]}
              ],
            ref: source[19]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[6], "Army War College · Formation and movements"],
          [source[19], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
