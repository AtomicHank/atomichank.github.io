// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=441",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=445",
    /* 2 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=447",
    /* 3 */ "https://worldwar1centennial.org/images/Pennsylvania/92d_Division_Summary_of_Operations_in_the_World_War.pdf#page=1",
    /* 4 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=443",
    /* 5 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 6 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 7 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 8 */ "https://worldwar1centennial.org/images/Pennsylvania/92d_Division_Summary_of_Operations_in_the_World_War.pdf#page=47",
    /* 9 */ "https://worldwar1centennial.org/images/Pennsylvania/92d_Division_Summary_of_Operations_in_the_World_War.pdf#page=27",
    /* 10 */ "https://worldwar1centennial.org/images/Pennsylvania/92d_Division_Summary_of_Operations_in_the_World_War.pdf#page=38",
    /* 11 */ "https://worldwar1centennial.org/images/Pennsylvania/92d_Division_Summary_of_Operations_in_the_World_War.pdf#page=28",
    /* 12 */ "https://worldwar1centennial.org/images/Pennsylvania/92d_Division_Summary_of_Operations_in_the_World_War.pdf#page=33",
    /* 13 */ "https://worldwar1centennial.org/images/Pennsylvania/92d_Division_Summary_of_Operations_in_the_World_War.pdf#page=34",
    /* 14 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 15 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 16 */ "https://achh.army.mil/history/book-wwi-fieldoperations-combatdivs/",
    /* 17 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "365-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "365-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "365-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-365-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "349-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "349-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-349-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-351-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "317-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "349-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-317-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "325-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "325-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "325-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "317-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "317-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "317-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "317-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "317-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "317-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "317-san-amb-365": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "317-san-amb-368": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "317-hosp-fh-365": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "317-hosp-fh-368": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 92,
    name: "92nd Division",
    subtitle: "Buffalo Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "183rd Infantry Brigade", ["365-inf", "366-inf", "350-mg"]],
        ["brigade-2", "184th Infantry Brigade", ["367-inf", "368-inf", "351-mg"]],
        ["artillery", "167th Field Artillery Brigade", ["349-fa", "350-fa", "351-fa", "317-mortar"]],
        ["troop-title", "Division troops", ["349-mg", "317-eng", "325-sig"]],
        ["trains", "Division trains", ["317-mp", "317-ammo", "317-supply", "317-eng-train", "317-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "183rd Brigade", "184th Brigade", "167th Artillery", "Division troops", "Trains"],
    notes: [
        "The Army organized the division under segregation. Black draftees came from across the United States. The War Department reserved senior command and specified technical positions for white officers. Seven camps shared the work of organizing the division.",
        "The first cards identify the mobilization camps of the 92nd. The infantry trained at four different camps. The signal battalion was the 325th and the engineers were the 317th.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Army War College · Field service"],
        [source[2], "Army War College · Operations and return"],
        [source[3], "American Battle Monuments Commission · 92nd Division operations"],
        [source[4], "Army War College · Formation and movements"],
        [source[5], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Divisions/1918/92ID/patch.png",
    markers: {
      "hq": "../US%20Divisions/1918/92ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/92ID/units/brigade-1.png",
      "365-inf": "../US%20Divisions/1918/92ID/units/365-inf.png",
      "1-365-inf": "../US%20Divisions/1918/92ID/units/1-365.png",
      "2-365-inf": "../US%20Divisions/1918/92ID/units/2-365.png",
      "3-365-inf": "../US%20Divisions/1918/92ID/units/3-365.png",
      "366-inf": "../US%20Divisions/1918/92ID/units/366-inf.png",
      "1-366-inf": "../US%20Divisions/1918/92ID/units/1-366.png",
      "2-366-inf": "../US%20Divisions/1918/92ID/units/2-366.png",
      "3-366-inf": "../US%20Divisions/1918/92ID/units/3-366.png",
      "350-mg": "../US%20Divisions/1918/92ID/units/350-mg.png",
      "brigade-2": "../US%20Divisions/1918/92ID/units/brigade-2.png",
      "367-inf": "../US%20Divisions/1918/92ID/units/367-inf.png",
      "1-367-inf": "../US%20Divisions/1918/92ID/units/1-367.png",
      "2-367-inf": "../US%20Divisions/1918/92ID/units/2-367.png",
      "3-367-inf": "../US%20Divisions/1918/92ID/units/3-367.png",
      "368-inf": "../US%20Divisions/1918/92ID/units/368-inf.png",
      "1-368-inf": "../US%20Divisions/1918/92ID/units/1-368.png",
      "2-368-inf": "../US%20Divisions/1918/92ID/units/2-368.png",
      "3-368-inf": "../US%20Divisions/1918/92ID/units/3-368.png",
      "351-mg": "../US%20Divisions/1918/92ID/units/351-mg.png",
      "artillery": "../US%20Divisions/1918/92ID/units/artillery.png",
      "349-fa": "../US%20Divisions/1918/92ID/units/349-fa.png",
      "1-349-fa": "../US%20Divisions/1918/92ID/units/1-349-fa.png",
      "2-349-fa": "../US%20Divisions/1918/92ID/units/2-349-fa.png",
      "350-fa": "../US%20Divisions/1918/92ID/units/350-fa.png",
      "1-350-fa": "../US%20Divisions/1918/92ID/units/1-350-fa.png",
      "2-350-fa": "../US%20Divisions/1918/92ID/units/2-350-fa.png",
      "351-fa": "../US%20Divisions/1918/92ID/units/351-fa.png",
      "1-351-fa": "../US%20Divisions/1918/92ID/units/1-351-fa.png",
      "2-351-fa": "../US%20Divisions/1918/92ID/units/2-351-fa.png",
      "3-351-fa": "../US%20Divisions/1918/92ID/units/3-351-fa.png",
      "317-mortar": "../US%20Divisions/1918/92ID/units/317-mortar.png",
      "trains": "../US%20Divisions/1918/92ID/units/trains.png",
      "317-mp": "../US%20Divisions/1918/92ID/units/317-mp.png",
      "317-ammo": "../US%20Divisions/1918/92ID/units/317-ammo.png",
      "317-supply": "../US%20Divisions/1918/92ID/units/317-supply.png",
      "317-eng-train": "../US%20Divisions/1918/92ID/units/317-eng-train.png",
      "317-san": "../US%20Divisions/1918/92ID/units/317-san.png",
      "troop-title": "../US%20Divisions/1918/92ID/units/troop-title.png",
      "349-mg": "../US%20Divisions/1918/92ID/units/349-mg.png",
      "317-eng": "../US%20Divisions/1918/92ID/units/317-eng.png",
      "1-317-eng": "../US%20Divisions/1918/92ID/units/1-317-eng.png",
      "2-317-eng": "../US%20Divisions/1918/92ID/units/2-317-eng.png",
      "325-sig": "../US%20Divisions/1918/92ID/units/325-sig.png",
      "hq-troop": "../US%20Divisions/1918/92ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "92nd Division",
        origin: "National Army",
        stages: [
          {symbol: "US.48.inf.div.92", year: "24 Oct 1917", title: "National Army", sub: "War Department authorization", ref: source[4]},
          {symbol: "US.48.hq.div.92", year: "29 Oct 1917", title: "92nd Division", sub: "Camp Funston · Kansas", ref: source[4]},
          {symbol: "@hq", year: "1918", title: "92nd Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "US.48.hq.div.92", year: "27 Feb 1919", title: "Headquarters demobilized", sub: "Camp Meade", ref: source[2]}
        ],
        body: [
          ["Mobilization", "Charles C. Ballou took command at Camp Funston. The Army organized the division under segregation. Black draftees came from across the United States. The War Department reserved senior command and specified technical positions for white officers. Seven camps shared the work of organizing the division."],
          ["Demobilization", "The Army demobilized division headquarters on 27 Feb 1919 at Camp Meade."],
          ["1918 order of battle", "French artillery supported the 92nd Division in the Saint-Dié sector in 1918. The 136th and 328th Field Artillery later supported the division in the Marbache sector."]
        ],
        rows: [],
        links: [
          [source[2], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[4], "Army War College · Formation and movements"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "Camp Funston · Kansas",
        stages: [
          {symbol: "US.48.hq.co.HQ.92", year: "Nov 1917", title: "Headquarters Troop", sub: "Camp Funston · Kansas", ref: source[4]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "92nd Division headquarters", ref: source[0]}
        ],
        body: [
          ["Headquarters service", "The troop organized with division headquarters at Camp Funston. The Kansas contingent left for Camp Upton on 29 May to prepare for embarkation."]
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
                {symbol: "US.48.hq.co.HQ.92", year: "Nov 1917", title: "Headquarters Troop", sub: "Camp Funston · Kansas", ref: source[4]}
              ],
            ref: source[6]
          }
        ],
        links: [
          [source[4], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "183rd Infantry Brigade",
        origin: "Camp Grant · Illinois",
        stages: [
          {symbol: "US.48.inf.bde.183", year: "Nov 1917", title: "183rd Infantry Brigade", sub: "Camp Grant · Illinois", ref: source[4]},
          {symbol: "@brigade-1", year: "1918", title: "183rd Infantry Brigade", sub: "92nd Division", ref: source[0]},
          {symbol: "US.48.inf.bde.183", year: "7 Mar 1919", title: "Headquarters demobilized", sub: "Camp Upton", ref: source[2]}
        ],
        body: [
          ["Two camps", "Camp Grant raised the headquarters, the 365th and the 350th Machine Gun Battalion. The 366th came from Camp Dodge. In the Argonne men from the brigade helped the engineers repair roads."],
          ["1918 organization", "365th Infantry, 366th Infantry and the 350th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[4], "Army War College · Formation and movements"],
          [source[2], "Headquarters demobilized · 7 Mar 1919"]
        ]
      },
      "365-inf": {
        name: "365th Infantry",
        origin: "Camp Grant · Illinois",
        stages: [
          {symbol: "US.48.inf.reg.365", year: "Nov 1917", title: "365th Infantry", sub: "Camp Grant · Illinois", ref: source[4]},
          {symbol: "@365-inf", year: "1918", title: "365th Infantry", sub: "183rd Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Camp Grant", "The 365th formed with its brigade headquarters and machine gun battalion in Illinois. Its sister regiment trained separately in Iowa. The infantry assembled in the Bourbonne-les-Bains area in June."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "365-inf-hq",
            label: "HQ Company",
            station: "365th Infantry",
            group: "Regimental companies",
            info: description["365-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.365", year: "Nov 1917", title: "365th Infantry", sub: "Camp Grant · Illinois", ref: source[4]}
              ],
            ref: source[7]
          },
          {
            id: "365-inf-mg",
            label: "Machine Gun Company",
            station: "365th Infantry",
            group: "Regimental companies",
            info: description["365-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.365", year: "Nov 1917", title: "365th Infantry", sub: "Camp Grant · Illinois", ref: source[4]}
              ],
            ref: source[7]
          },
          {
            id: "365-inf-supply",
            label: "Supply Company",
            station: "365th Infantry",
            group: "Regimental companies",
            info: description["365-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.365", year: "Nov 1917", title: "365th Infantry", sub: "Camp Grant · Illinois", ref: source[4]}
              ],
            ref: source[7]
          },
          {
            id: "1-365-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.365", year: "Nov 1917", title: "365th Infantry", sub: "Camp Grant · Illinois", ref: source[4]},
                {symbol: "@1-365-inf", year: "1918", title: "1st Battalion", sub: "365th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "1-365-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.365", year: "Nov 1917", title: "365th Infantry", sub: "Camp Grant · Illinois", ref: source[4]},
                {symbol: "@1-365-inf", year: "1918", title: "1st Battalion", sub: "365th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "1-365-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.365", year: "Nov 1917", title: "365th Infantry", sub: "Camp Grant · Illinois", ref: source[4]},
                {symbol: "@1-365-inf", year: "1918", title: "1st Battalion", sub: "365th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "1-365-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.365", year: "Nov 1917", title: "365th Infantry", sub: "Camp Grant · Illinois", ref: source[4]},
                {symbol: "@1-365-inf", year: "1918", title: "1st Battalion", sub: "365th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "2-365-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.365", year: "Nov 1917", title: "365th Infantry", sub: "Camp Grant · Illinois", ref: source[4]},
                {symbol: "@2-365-inf", year: "1918", title: "2nd Battalion", sub: "365th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "2-365-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.365", year: "Nov 1917", title: "365th Infantry", sub: "Camp Grant · Illinois", ref: source[4]},
                {symbol: "@2-365-inf", year: "1918", title: "2nd Battalion", sub: "365th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "2-365-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.365", year: "Nov 1917", title: "365th Infantry", sub: "Camp Grant · Illinois", ref: source[4]},
                {symbol: "@2-365-inf", year: "1918", title: "2nd Battalion", sub: "365th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "2-365-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.365", year: "Nov 1917", title: "365th Infantry", sub: "Camp Grant · Illinois", ref: source[4]},
                {symbol: "@2-365-inf", year: "1918", title: "2nd Battalion", sub: "365th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "3-365-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.365", year: "Nov 1917", title: "365th Infantry", sub: "Camp Grant · Illinois", ref: source[4]},
                {symbol: "@3-365-inf", year: "1918", title: "3rd Battalion", sub: "365th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "3-365-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.365", year: "Nov 1917", title: "365th Infantry", sub: "Camp Grant · Illinois", ref: source[4]},
                {symbol: "@3-365-inf", year: "1918", title: "3rd Battalion", sub: "365th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "3-365-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.365", year: "Nov 1917", title: "365th Infantry", sub: "Camp Grant · Illinois", ref: source[4]},
                {symbol: "@3-365-inf", year: "1918", title: "3rd Battalion", sub: "365th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "3-365-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.365", year: "Nov 1917", title: "365th Infantry", sub: "Camp Grant · Illinois", ref: source[4]},
                {symbol: "@3-365-inf", year: "1918", title: "3rd Battalion", sub: "365th Infantry", ref: source[0]}
              ],
            ref: source[7]
          }
        ],
        related: ["366-inf", "350-mg"],
        links: [
          [source[4], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "AEF organization tables · 1918"]
        ]
      },
      "366-inf": {
        name: "366th Infantry",
        origin: "Camp Dodge · Iowa",
        stages: [
          {symbol: "US.48.inf.reg.366", year: "Nov 1917", title: "366th Infantry", sub: "Camp Dodge · Iowa", ref: source[4]},
          {symbol: "@366-inf", year: "1918", title: "366th Infantry", sub: "183rd Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Camp Dodge", "The 366th trained in Iowa and followed the other infantry regiments to Bourbonne-les-Bains. Companies F and H later fought in the woods near the Moselle."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "366-inf-hq",
            label: "HQ Company",
            station: "366th Infantry",
            group: "Regimental companies",
            info: description["365-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.366", year: "Nov 1917", title: "366th Infantry", sub: "Camp Dodge · Iowa", ref: source[4]}
              ],
            ref: source[7]
          },
          {
            id: "366-inf-mg",
            label: "Machine Gun Company",
            station: "366th Infantry",
            group: "Regimental companies",
            info: description["365-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.366", year: "Nov 1917", title: "366th Infantry", sub: "Camp Dodge · Iowa", ref: source[4]}
              ],
            ref: source[7]
          },
          {
            id: "366-inf-supply",
            label: "Supply Company",
            station: "366th Infantry",
            group: "Regimental companies",
            info: description["365-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.366", year: "Nov 1917", title: "366th Infantry", sub: "Camp Dodge · Iowa", ref: source[4]}
              ],
            ref: source[7]
          },
          {
            id: "1-366-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.366", year: "Nov 1917", title: "366th Infantry", sub: "Camp Dodge · Iowa", ref: source[4]},
                {symbol: "@1-366-inf", year: "1918", title: "1st Battalion", sub: "366th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "1-366-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.366", year: "Nov 1917", title: "366th Infantry", sub: "Camp Dodge · Iowa", ref: source[4]},
                {symbol: "@1-366-inf", year: "1918", title: "1st Battalion", sub: "366th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "1-366-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.366", year: "Nov 1917", title: "366th Infantry", sub: "Camp Dodge · Iowa", ref: source[4]},
                {symbol: "@1-366-inf", year: "1918", title: "1st Battalion", sub: "366th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "1-366-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.366", year: "Nov 1917", title: "366th Infantry", sub: "Camp Dodge · Iowa", ref: source[4]},
                {symbol: "@1-366-inf", year: "1918", title: "1st Battalion", sub: "366th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "2-366-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.366", year: "Nov 1917", title: "366th Infantry", sub: "Camp Dodge · Iowa", ref: source[4]},
                {symbol: "@2-366-inf", year: "1918", title: "2nd Battalion", sub: "366th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "2-366-f",
            label: "Company F",
            station: "Bois de la Voivrotte",
            group: "2nd Battalion",
            info: description["1-365-a"],
            history: "The American Battle Monuments Commission records two platoons fighting for the edges of the wood.",
            stages: [
                {symbol: "US.48.inf.reg.366", year: "Nov 1917", title: "366th Infantry", sub: "Camp Dodge · Iowa", ref: source[4]},
                {symbol: "@2-366-inf", year: "1918", title: "2nd Battalion", sub: "366th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-366-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.366", year: "Nov 1917", title: "366th Infantry", sub: "Camp Dodge · Iowa", ref: source[4]},
                {symbol: "@2-366-inf", year: "1918", title: "2nd Battalion", sub: "366th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "2-366-h",
            label: "Company H",
            station: "Bois de Cheminot",
            group: "2nd Battalion",
            info: description["1-365-a"],
            history: "The American Battle Monuments Commission records one platoon occupying the woods near Cheminot.",
            stages: [
                {symbol: "US.48.inf.reg.366", year: "Nov 1917", title: "366th Infantry", sub: "Camp Dodge · Iowa", ref: source[4]},
                {symbol: "@2-366-inf", year: "1918", title: "2nd Battalion", sub: "366th Infantry", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "3-366-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.366", year: "Nov 1917", title: "366th Infantry", sub: "Camp Dodge · Iowa", ref: source[4]},
                {symbol: "@3-366-inf", year: "1918", title: "3rd Battalion", sub: "366th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "3-366-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.366", year: "Nov 1917", title: "366th Infantry", sub: "Camp Dodge · Iowa", ref: source[4]},
                {symbol: "@3-366-inf", year: "1918", title: "3rd Battalion", sub: "366th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "3-366-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.366", year: "Nov 1917", title: "366th Infantry", sub: "Camp Dodge · Iowa", ref: source[4]},
                {symbol: "@3-366-inf", year: "1918", title: "3rd Battalion", sub: "366th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "3-366-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.366", year: "Nov 1917", title: "366th Infantry", sub: "Camp Dodge · Iowa", ref: source[4]},
                {symbol: "@3-366-inf", year: "1918", title: "3rd Battalion", sub: "366th Infantry", ref: source[0]}
              ],
            ref: source[7]
          }
        ],
        related: ["365-inf", "350-mg"],
        links: [
          [source[8], "ABMC · Companies F and H, 366th Infantry"],
          [source[0], "Army War College · Assigned units"],
          [source[4], "Army War College · Formation and movements"],
          [source[7], "AEF organization tables · 1918"]
        ]
      },
      "350-mg": {
        name: "350th Machine Gun Battalion",
        origin: "Camp Grant · Illinois",
        stages: [
          {symbol: "US.48.mg.bn.350", year: "Nov 1917", title: "350th Machine Gun Battalion", sub: "Camp Grant · Illinois", ref: source[4]},
          {symbol: "@350-mg", year: "1918", title: "350th Machine Gun Battalion", sub: "183rd Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["183rd Brigade", "Camp Grant raised this battalion with the 365th Infantry. The other regiment of its brigade, the 366th, came from Camp Dodge."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "350-mg-a",
            label: "Company A",
            station: "350th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["365-inf-mg"],
            stages: [
                {symbol: "@350-mg", year: "1918", title: "350th Machine Gun Battalion", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "350-mg-b",
            label: "Company B",
            station: "350th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["365-inf-mg"],
            stages: [
                {symbol: "@350-mg", year: "1918", title: "350th Machine Gun Battalion", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "350-mg-c",
            label: "Company C",
            station: "350th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["365-inf-mg"],
            stages: [
                {symbol: "@350-mg", year: "1918", title: "350th Machine Gun Battalion", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "350-mg-d",
            label: "Company D",
            station: "350th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["365-inf-mg"],
            stages: [
                {symbol: "@350-mg", year: "1918", title: "350th Machine Gun Battalion", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[7]
          }
        ],
        related: ["365-inf", "366-inf"],
        links: [
          [source[4], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "184th Infantry Brigade",
        origin: "Camp Upton · New York",
        stages: [
          {symbol: "US.48.inf.bde.184", year: "Nov 1917", title: "184th Infantry Brigade", sub: "Camp Upton · New York", ref: source[4]},
          {symbol: "@brigade-2", year: "1918", title: "184th Infantry Brigade", sub: "92nd Division", ref: source[0]},
          {symbol: "US.48.inf.bde.184", year: "7 Mar 1919", title: "Headquarters demobilized", sub: "Camp Meade", ref: source[2]}
        ],
        body: [
          ["A separated regiment", "The 367th and the brigade machine gunners trained at Camp Upton. The 368th came from Camp Meade and joined the French-led liaison force in the Argonne."],
          ["1918 organization", "367th Infantry, 368th Infantry and the 351st Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[4], "Army War College · Formation and movements"],
          [source[2], "Headquarters demobilized · 7 Mar 1919"]
        ]
      },
      "367-inf": {
        name: "367th Infantry",
        origin: "Camp Upton · New York",
        stages: [
          {symbol: "US.48.inf.reg.367", year: "Nov 1917", title: "367th Infantry", sub: "Camp Upton · New York", ref: source[4]},
          {symbol: "@367-inf", year: "1918", title: "367th Infantry", sub: "184th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Camp Upton", "The regiment formed in New York alongside the 184th Brigade headquarters. On 26 October the 367th took over positions from elements of the 7th Division as the Marbache sector expanded."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "367-inf-hq",
            label: "HQ Company",
            station: "367th Infantry",
            group: "Regimental companies",
            info: description["365-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.367", year: "Nov 1917", title: "367th Infantry", sub: "Camp Upton · New York", ref: source[4]}
              ],
            ref: source[7]
          },
          {
            id: "367-inf-mg",
            label: "Machine Gun Company",
            station: "367th Infantry",
            group: "Regimental companies",
            info: description["365-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.367", year: "Nov 1917", title: "367th Infantry", sub: "Camp Upton · New York", ref: source[4]}
              ],
            ref: source[7]
          },
          {
            id: "367-inf-supply",
            label: "Supply Company",
            station: "367th Infantry",
            group: "Regimental companies",
            info: description["365-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.367", year: "Nov 1917", title: "367th Infantry", sub: "Camp Upton · New York", ref: source[4]}
              ],
            ref: source[7]
          },
          {
            id: "1-367-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.367", year: "Nov 1917", title: "367th Infantry", sub: "Camp Upton · New York", ref: source[4]},
                {symbol: "@1-367-inf", year: "1918", title: "1st Battalion", sub: "367th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "1-367-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.367", year: "Nov 1917", title: "367th Infantry", sub: "Camp Upton · New York", ref: source[4]},
                {symbol: "@1-367-inf", year: "1918", title: "1st Battalion", sub: "367th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "1-367-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.367", year: "Nov 1917", title: "367th Infantry", sub: "Camp Upton · New York", ref: source[4]},
                {symbol: "@1-367-inf", year: "1918", title: "1st Battalion", sub: "367th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "1-367-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.367", year: "Nov 1917", title: "367th Infantry", sub: "Camp Upton · New York", ref: source[4]},
                {symbol: "@1-367-inf", year: "1918", title: "1st Battalion", sub: "367th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "2-367-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.367", year: "Nov 1917", title: "367th Infantry", sub: "Camp Upton · New York", ref: source[4]},
                {symbol: "@2-367-inf", year: "1918", title: "2nd Battalion", sub: "367th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "2-367-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.367", year: "Nov 1917", title: "367th Infantry", sub: "Camp Upton · New York", ref: source[4]},
                {symbol: "@2-367-inf", year: "1918", title: "2nd Battalion", sub: "367th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "2-367-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.367", year: "Nov 1917", title: "367th Infantry", sub: "Camp Upton · New York", ref: source[4]},
                {symbol: "@2-367-inf", year: "1918", title: "2nd Battalion", sub: "367th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "2-367-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.367", year: "Nov 1917", title: "367th Infantry", sub: "Camp Upton · New York", ref: source[4]},
                {symbol: "@2-367-inf", year: "1918", title: "2nd Battalion", sub: "367th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "3-367-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.367", year: "Nov 1917", title: "367th Infantry", sub: "Camp Upton · New York", ref: source[4]},
                {symbol: "@3-367-inf", year: "1918", title: "3rd Battalion", sub: "367th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "3-367-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.367", year: "Nov 1917", title: "367th Infantry", sub: "Camp Upton · New York", ref: source[4]},
                {symbol: "@3-367-inf", year: "1918", title: "3rd Battalion", sub: "367th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "3-367-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.367", year: "Nov 1917", title: "367th Infantry", sub: "Camp Upton · New York", ref: source[4]},
                {symbol: "@3-367-inf", year: "1918", title: "3rd Battalion", sub: "367th Infantry", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "3-367-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-365-a"],
            stages: [
                {symbol: "US.48.inf.reg.367", year: "Nov 1917", title: "367th Infantry", sub: "Camp Upton · New York", ref: source[4]},
                {symbol: "@3-367-inf", year: "1918", title: "3rd Battalion", sub: "367th Infantry", ref: source[0]}
              ],
            ref: source[7]
          }
        ],
        related: ["368-inf", "351-mg"],
        links: [
          [source[2], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[4], "Army War College · Formation and movements"],
          [source[7], "AEF organization tables · 1918"]
        ]
      },
      "368-inf": {
        name: "368th Infantry",
        origin: "Camp Meade · Maryland",
        stages: [
          {symbol: "US.48.inf.reg.368", year: "Nov 1917", title: "368th Infantry", sub: "Camp Meade · Maryland", ref: source[4]},
          {symbol: "@368-inf", year: "1918", title: "368th Infantry", sub: "184th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Liaison with the French", "The regiment formed at Camp Meade. In September it joined Groupement Durand between the American First Army and French Fourth Army. Its battalions advanced toward Binarville while the rest of the division remained in reserve."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "368-inf-hq",
            label: "HQ Company",
            station: "368th Infantry",
            group: "Regimental companies",
            info: description["365-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.368", year: "Nov 1917", title: "368th Infantry", sub: "Camp Meade · Maryland", ref: source[4]}
              ],
            ref: source[7]
          },
          {
            id: "368-inf-mg",
            label: "Machine Gun Company",
            station: "2nd Battalion · 26 September",
            group: "Regimental companies",
            info: description["365-inf-mg"],
            history: "The regimental machine gun company supported the attack of the 2nd Battalion.",
            stages: [
                {symbol: "US.48.inf.reg.368", year: "Nov 1917", title: "368th Infantry", sub: "Camp Meade · Maryland", ref: source[4]}
              ],
            ref: source[9]
          },
          {
            id: "368-inf-supply",
            label: "Supply Company",
            station: "368th Infantry",
            group: "Regimental companies",
            info: description["365-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.368", year: "Nov 1917", title: "368th Infantry", sub: "Camp Meade · Maryland", ref: source[4]}
              ],
            ref: source[7]
          },
          {
            id: "1-368-a",
            label: "Company A",
            station: "Binarville · 30 September",
            group: "1st Battalion",
            info: description["1-365-a"],
            history: "Company A formed a line with French troops west of Binarville.",
            stages: [
                {symbol: "US.48.inf.reg.368", year: "Nov 1917", title: "368th Infantry", sub: "Camp Meade · Maryland", ref: source[4]},
                {symbol: "@1-368-inf", year: "1918", title: "1st Battalion", sub: "368th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-368-b",
            label: "Company B",
            station: "Binarville · 30 September",
            group: "1st Battalion",
            info: description["1-365-a"],
            history: "Company B withdrew with Company C to positions south of the town under heavy shelling.",
            stages: [
                {symbol: "US.48.inf.reg.368", year: "Nov 1917", title: "368th Infantry", sub: "Camp Meade · Maryland", ref: source[4]},
                {symbol: "@1-368-inf", year: "1918", title: "1st Battalion", sub: "368th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-368-c",
            label: "Company C",
            station: "Binarville · 30 September",
            group: "1st Battalion",
            info: description["1-365-a"],
            history: "Company C and Company B held former German positions south of the town after heavy shelling.",
            stages: [
                {symbol: "US.48.inf.reg.368", year: "Nov 1917", title: "368th Infantry", sub: "Camp Meade · Maryland", ref: source[4]},
                {symbol: "@1-368-inf", year: "1918", title: "1st Battalion", sub: "368th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "1-368-d",
            label: "Company D",
            station: "Binarville · 30 September",
            group: "1st Battalion",
            info: description["1-365-a"],
            history: "Company D remained in reserve about a kilometer south of the town.",
            stages: [
                {symbol: "US.48.inf.reg.368", year: "Nov 1917", title: "368th Infantry", sub: "Camp Meade · Maryland", ref: source[4]},
                {symbol: "@1-368-inf", year: "1918", title: "1st Battalion", sub: "368th Infantry", ref: source[0]}
              ],
            ref: source[10]
          },
          {
            id: "2-368-e",
            label: "Company E",
            station: "26 September · right",
            group: "2nd Battalion",
            info: description["1-365-a"],
            history: "The company advanced in the right group of the 2nd Battalion during the opening attack toward Binarville.",
            stages: [
                {symbol: "US.48.inf.reg.368", year: "Nov 1917", title: "368th Infantry", sub: "Camp Meade · Maryland", ref: source[4]},
                {symbol: "@2-368-inf", year: "1918", title: "2nd Battalion", sub: "368th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-368-f",
            label: "Company F",
            station: "26 September · center",
            group: "2nd Battalion",
            info: description["1-365-a"],
            history: "The company advanced in the center group of the 2nd Battalion during the opening attack toward Binarville.",
            stages: [
                {symbol: "US.48.inf.reg.368", year: "Nov 1917", title: "368th Infantry", sub: "Camp Meade · Maryland", ref: source[4]},
                {symbol: "@2-368-inf", year: "1918", title: "2nd Battalion", sub: "368th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-368-g",
            label: "Company G",
            station: "26 September · left",
            group: "2nd Battalion",
            info: description["1-365-a"],
            history: "The company advanced in the left group of the 2nd Battalion during the opening attack toward Binarville.",
            stages: [
                {symbol: "US.48.inf.reg.368", year: "Nov 1917", title: "368th Infantry", sub: "Camp Meade · Maryland", ref: source[4]},
                {symbol: "@2-368-inf", year: "1918", title: "2nd Battalion", sub: "368th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-368-h",
            label: "Company H",
            station: "26 September · right",
            group: "2nd Battalion",
            info: description["1-365-a"],
            history: "The company advanced in the right group of the 2nd Battalion during the opening attack toward Binarville.",
            stages: [
                {symbol: "US.48.inf.reg.368", year: "Nov 1917", title: "368th Infantry", sub: "Camp Meade · Maryland", ref: source[4]},
                {symbol: "@2-368-inf", year: "1918", title: "2nd Battalion", sub: "368th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-368-i",
            label: "Company I",
            station: "Vallée Moreau",
            group: "3rd Battalion",
            info: description["1-365-a"],
            history: "The company advanced in the center group of the 3rd Battalion in the fighting along the road to Binarville.",
            stages: [
                {symbol: "US.48.inf.reg.368", year: "Nov 1917", title: "368th Infantry", sub: "Camp Meade · Maryland", ref: source[4]},
                {symbol: "@3-368-inf", year: "1918", title: "3rd Battalion", sub: "368th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-368-k",
            label: "Company K",
            station: "Vallée Moreau",
            group: "3rd Battalion",
            info: description["1-365-a"],
            history: "The company advanced in the right group of the 3rd Battalion in the fighting along the road to Binarville.",
            stages: [
                {symbol: "US.48.inf.reg.368", year: "Nov 1917", title: "368th Infantry", sub: "Camp Meade · Maryland", ref: source[4]},
                {symbol: "@3-368-inf", year: "1918", title: "3rd Battalion", sub: "368th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-368-l",
            label: "Company L",
            station: "Boyau de Stuttgart",
            group: "3rd Battalion",
            info: description["1-365-a"],
            history: "The company came out of reserve to help the 2nd Battalion and encountered resistance near Boyau de Stuttgart.",
            stages: [
                {symbol: "US.48.inf.reg.368", year: "Nov 1917", title: "368th Infantry", sub: "Camp Meade · Maryland", ref: source[4]},
                {symbol: "@3-368-inf", year: "1918", title: "3rd Battalion", sub: "368th Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "3-368-m",
            label: "Company M",
            station: "Vallée Moreau",
            group: "3rd Battalion",
            info: description["1-365-a"],
            history: "The company advanced in the left group of the 3rd Battalion in the fighting along the road to Binarville.",
            stages: [
                {symbol: "US.48.inf.reg.368", year: "Nov 1917", title: "368th Infantry", sub: "Camp Meade · Maryland", ref: source[4]},
                {symbol: "@3-368-inf", year: "1918", title: "3rd Battalion", sub: "368th Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["367-inf", "351-mg"],
        links: [
          [source[1], "Army War College · Service record"],
          [source[9], "ABMC · Argonne operations"],
          [source[10], "ABMC · Binarville"],
          [source[0], "Army War College · Assigned units"],
          [source[4], "Army War College · Formation and movements"],
          [source[7], "AEF organization tables · 1918"]
        ]
      },
      "351-mg": {
        name: "351st Machine Gun Battalion",
        origin: "Camp Upton · New York",
        stages: [
          {symbol: "US.48.mg.bn.351", year: "Nov 1917", title: "351st Machine Gun Battalion", sub: "Camp Upton · New York", ref: source[4]},
          {symbol: "@351-mg", year: "1918", title: "351st Machine Gun Battalion", sub: "184th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["184th Brigade", "The battalion formed alongside the 367th and brigade headquarters at Camp Upton. The 368th joined the brigade from Maryland."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "351-mg-a",
            label: "Company A",
            station: "351st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["365-inf-mg"],
            stages: [
                {symbol: "@351-mg", year: "1918", title: "351st Machine Gun Battalion", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "351-mg-b",
            label: "Company B",
            station: "351st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["365-inf-mg"],
            stages: [
                {symbol: "@351-mg", year: "1918", title: "351st Machine Gun Battalion", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "351-mg-c",
            label: "Company C",
            station: "351st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["365-inf-mg"],
            stages: [
                {symbol: "@351-mg", year: "1918", title: "351st Machine Gun Battalion", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "351-mg-d",
            label: "Company D",
            station: "351st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["365-inf-mg"],
            stages: [
                {symbol: "@351-mg", year: "1918", title: "351st Machine Gun Battalion", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[7]
          }
        ],
        related: ["367-inf", "368-inf"],
        links: [
          [source[4], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "167th Field Artillery Brigade",
        origin: "Camp Dix · New Jersey",
        stages: [
          {symbol: "US.48.art.bde.167", year: "Nov 1917", title: "167th Field Artillery Brigade", sub: "Camp Dix · New Jersey", ref: source[4]},
          {symbol: "@artillery", year: "1918", title: "167th Field Artillery Brigade", sub: "92nd Division", ref: source[0]},
          {symbol: "US.48.art.bde.167", year: "27 Feb 1919", title: "Headquarters demobilized", sub: "Camp Meade", ref: source[2]}
        ],
        body: [
          ["Camp Dix", "The brigade organized across two camps. The 351st came from Camp Meade. The remaining units formed at Camp Dix. Training continued at Montmorillon in July and La Courtine in August."],
          ["1918 organization", "349th Field Artillery, 350th Field Artillery, 351st Field Artillery and the 317th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[4], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[2], "Headquarters demobilized · 27 Feb 1919"]
        ]
      },
      "349-fa": {
        name: "349th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.reg.349", year: "Nov 1917", title: "349th Field Artillery", sub: "Camp Dix · New Jersey", ref: source[4]},
          {symbol: "@349-fa", year: "1918", title: "349th Field Artillery", sub: "75 mm guns · 167th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["First group overseas", "The 349th crossed with the infantry in June. It returned to the division on 20 October and helped relieve the 62nd Field Artillery Brigade."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "349-fa-hq",
            label: "HQ Company",
            station: "349th Field Artillery",
            group: "Regimental companies",
            info: description["349-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.349", year: "Nov 1917", title: "349th Field Artillery", sub: "Camp Dix · New Jersey", ref: source[4]}
              ],
            ref: source[14]
          },
          {
            id: "349-fa-supply",
            label: "Supply Company",
            station: "349th Field Artillery",
            group: "Regimental companies",
            info: description["349-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.349", year: "Nov 1917", title: "349th Field Artillery", sub: "Camp Dix · New Jersey", ref: source[4]}
              ],
            ref: source[14]
          },
          {
            id: "1-349-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-349-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.349", year: "Nov 1917", title: "349th Field Artillery", sub: "Camp Dix · New Jersey", ref: source[4]},
                {symbol: "@1-349-fa", year: "1918", title: "1st Battalion", sub: "349th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-349-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-349-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.349", year: "Nov 1917", title: "349th Field Artillery", sub: "Camp Dix · New Jersey", ref: source[4]},
                {symbol: "@1-349-fa", year: "1918", title: "1st Battalion", sub: "349th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-349-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-349-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.349", year: "Nov 1917", title: "349th Field Artillery", sub: "Camp Dix · New Jersey", ref: source[4]},
                {symbol: "@1-349-fa", year: "1918", title: "1st Battalion", sub: "349th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-349-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-349-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.349", year: "Nov 1917", title: "349th Field Artillery", sub: "Camp Dix · New Jersey", ref: source[4]},
                {symbol: "@2-349-fa", year: "1918", title: "2nd Battalion", sub: "349th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-349-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-349-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.349", year: "Nov 1917", title: "349th Field Artillery", sub: "Camp Dix · New Jersey", ref: source[4]},
                {symbol: "@2-349-fa", year: "1918", title: "2nd Battalion", sub: "349th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-349-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-349-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.349", year: "Nov 1917", title: "349th Field Artillery", sub: "Camp Dix · New Jersey", ref: source[4]},
                {symbol: "@2-349-fa", year: "1918", title: "2nd Battalion", sub: "349th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          }
        ],
        related: ["350-fa", "351-fa", "317-mortar"],
        links: [
          [source[2], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[4], "Army War College · Formation and movements"],
          [source[14], "AEF organization tables · 1918"]
        ]
      },
      "350-fa": {
        name: "350th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.reg.350", year: "Nov 1917", title: "350th Field Artillery", sub: "Camp Dix · New Jersey", ref: source[4]},
          {symbol: "@350-fa", year: "1918", title: "350th Field Artillery", sub: "75 mm guns · 167th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Marbache", "The regiment followed the 349th across the Atlantic. Both light regiments returned to division control on 20 October in the Marbache sector."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "350-fa-hq",
            label: "HQ Company",
            station: "350th Field Artillery",
            group: "Regimental companies",
            info: description["349-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.350", year: "Nov 1917", title: "350th Field Artillery", sub: "Camp Dix · New Jersey", ref: source[4]}
              ],
            ref: source[14]
          },
          {
            id: "350-fa-supply",
            label: "Supply Company",
            station: "350th Field Artillery",
            group: "Regimental companies",
            info: description["349-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.350", year: "Nov 1917", title: "350th Field Artillery", sub: "Camp Dix · New Jersey", ref: source[4]}
              ],
            ref: source[14]
          },
          {
            id: "1-350-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-349-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.350", year: "Nov 1917", title: "350th Field Artillery", sub: "Camp Dix · New Jersey", ref: source[4]},
                {symbol: "@1-350-fa", year: "1918", title: "1st Battalion", sub: "350th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-350-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-349-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.350", year: "Nov 1917", title: "350th Field Artillery", sub: "Camp Dix · New Jersey", ref: source[4]},
                {symbol: "@1-350-fa", year: "1918", title: "1st Battalion", sub: "350th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-350-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-349-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.350", year: "Nov 1917", title: "350th Field Artillery", sub: "Camp Dix · New Jersey", ref: source[4]},
                {symbol: "@1-350-fa", year: "1918", title: "1st Battalion", sub: "350th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-350-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-349-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.350", year: "Nov 1917", title: "350th Field Artillery", sub: "Camp Dix · New Jersey", ref: source[4]},
                {symbol: "@2-350-fa", year: "1918", title: "2nd Battalion", sub: "350th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-350-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-349-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.350", year: "Nov 1917", title: "350th Field Artillery", sub: "Camp Dix · New Jersey", ref: source[4]},
                {symbol: "@2-350-fa", year: "1918", title: "2nd Battalion", sub: "350th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-350-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-349-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.350", year: "Nov 1917", title: "350th Field Artillery", sub: "Camp Dix · New Jersey", ref: source[4]},
                {symbol: "@2-350-fa", year: "1918", title: "2nd Battalion", sub: "350th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          }
        ],
        related: ["349-fa", "351-fa", "317-mortar"],
        links: [
          [source[2], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[4], "Army War College · Formation and movements"],
          [source[14], "AEF organization tables · 1918"]
        ]
      },
      "351-fa": {
        name: "351st Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "US.48.art.reg.351", year: "Nov 1917", title: "351st Field Artillery", sub: "Camp Meade · Maryland", ref: source[4]},
          {symbol: "@351-fa", year: "1918", title: "351st Field Artillery", sub: "155 mm howitzers · 167th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Camp Meade", "The only heavy artillery regiment in the brigade formed in Maryland. It rejoined the 92nd on 30 October, ten days after the two light regiments."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "351-fa-hq",
            label: "HQ Company",
            station: "351st Field Artillery",
            group: "Regimental companies",
            info: description["349-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.351", year: "Nov 1917", title: "351st Field Artillery", sub: "Camp Meade · Maryland", ref: source[4]}
              ],
            ref: source[14]
          },
          {
            id: "351-fa-supply",
            label: "Supply Company",
            station: "351st Field Artillery",
            group: "Regimental companies",
            info: description["349-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.351", year: "Nov 1917", title: "351st Field Artillery", sub: "Camp Meade · Maryland", ref: source[4]}
              ],
            ref: source[14]
          },
          {
            id: "1-351-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-351-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.351", year: "Nov 1917", title: "351st Field Artillery", sub: "Camp Meade · Maryland", ref: source[4]},
                {symbol: "@1-351-fa", year: "1918", title: "1st Battalion", sub: "351st Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-351-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-351-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.351", year: "Nov 1917", title: "351st Field Artillery", sub: "Camp Meade · Maryland", ref: source[4]},
                {symbol: "@1-351-fa", year: "1918", title: "1st Battalion", sub: "351st Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-351-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-351-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.351", year: "Nov 1917", title: "351st Field Artillery", sub: "Camp Meade · Maryland", ref: source[4]},
                {symbol: "@2-351-fa", year: "1918", title: "2nd Battalion", sub: "351st Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-351-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-351-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.351", year: "Nov 1917", title: "351st Field Artillery", sub: "Camp Meade · Maryland", ref: source[4]},
                {symbol: "@2-351-fa", year: "1918", title: "2nd Battalion", sub: "351st Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "3-351-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-351-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.351", year: "Nov 1917", title: "351st Field Artillery", sub: "Camp Meade · Maryland", ref: source[4]},
                {symbol: "@3-351-fa", year: "1918", title: "3rd Battalion", sub: "351st Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "3-351-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-351-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.351", year: "Nov 1917", title: "351st Field Artillery", sub: "Camp Meade · Maryland", ref: source[4]},
                {symbol: "@3-351-fa", year: "1918", title: "3rd Battalion", sub: "351st Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          }
        ],
        related: ["349-fa", "350-fa", "317-mortar"],
        links: [
          [source[2], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[4], "Army War College · Formation and movements"],
          [source[14], "AEF organization tables · 1918"]
        ]
      },
      "317-mortar": {
        name: "317th Trench Mortar Battery",
        origin: "Camp Dix · New Jersey",
        stages: [
          {symbol: "US.48.art.co.317", year: "Nov 1917", title: "317th Trench Mortar Battery", sub: "Camp Dix · New Jersey", ref: source[4]},
          {symbol: "@317-mortar", year: "1918", title: "317th Trench Mortar Battery", sub: "167th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Camp Dix to France", "The mortar battery formed with brigade headquarters and the two light regiments in New Jersey. The artillery trained separately from the infantry in France."]
        ],
        caption: "",
        rows: [
          {
            id: "317-mortar-battery",
            label: "Mortar Battery",
            station: "167th Field Artillery Brigade",
            group: "Wartime organization",
            info: description["317-mortar-battery"],
            stages: [
                {symbol: "US.48.art.co.317", year: "Nov 1917", title: "317th Trench Mortar Battery", sub: "Camp Dix · New Jersey", ref: source[4]}
              ],
            ref: source[14]
          }
        ],
        related: ["349-fa", "350-fa", "351-fa"],
        links: [
          [source[4], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[14], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "92nd Division headquarters",
        stages: [
          {symbol: "US.48.hq.div.92", year: "Nov 1917", title: "92nd Division headquarters", sub: "Camp Funston · Kansas", ref: source[4]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "92nd Division · Support units", ref: source[0]}
        ],
        body: [
          ["Division troops", "The 349th Machine Gun Battalion came from Camp Funston. The 317th Engineers and the 325th Field Signal Battalion both formed at Camp Sherman in Ohio."]
        ],
        rows: [],
        links: [
          [source[4], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "349-mg": {
        name: "349th Machine Gun Battalion",
        origin: "Camp Funston · Kansas",
        stages: [
          {symbol: "US.48.mg.bn.349", year: "Nov 1917", title: "349th Machine Gun Battalion", sub: "Camp Funston · Kansas", ref: source[4]},
          {symbol: "@349-mg", year: "1918", title: "349th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Division machine guns", "The division machine gun battalion formed at Camp Funston with the headquarters and trains. The other two trained in Illinois and New York."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "349-mg-a",
            label: "Company A",
            station: "349th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["349-mg-a"],
            stages: [
                {symbol: "@349-mg", year: "1918", title: "349th Machine Gun Battalion", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "349-mg-b",
            label: "Company B",
            station: "349th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["349-mg-a"],
            stages: [
                {symbol: "@349-mg", year: "1918", title: "349th Machine Gun Battalion", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[7]
          }
        ],
        related: ["317-eng", "325-sig"],
        links: [
          [source[4], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "AEF organization tables · 1918"]
        ]
      },
      "317-eng": {
        name: "317th Engineers",
        origin: "Camp Sherman · Ohio",
        stages: [
          {symbol: "US.48.eng.reg.317", year: "Nov 1917", title: "317th Engineers", sub: "Camp Sherman · Ohio", ref: source[4]},
          {symbol: "@317-eng", year: "1918", title: "317th Engineers", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Regiment and train", "The engineers formed at Camp Sherman. They served with I Corps from 26 September through 11 November. In the Argonne they repaired roads with men of the 183rd Brigade."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-317-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-317-eng-a"],
            stages: [
                {symbol: "@317-eng", year: "1918", title: "317th Engineers", sub: "Parent unit · 92nd Division", ref: source[0]},
                {symbol: "@1-317-eng", year: "1918", title: "1st Battalion", sub: "317th Engineers", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "1-317-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-317-eng-a"],
            stages: [
                {symbol: "@317-eng", year: "1918", title: "317th Engineers", sub: "Parent unit · 92nd Division", ref: source[0]},
                {symbol: "@1-317-eng", year: "1918", title: "1st Battalion", sub: "317th Engineers", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "1-317-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-317-eng-a"],
            stages: [
                {symbol: "@317-eng", year: "1918", title: "317th Engineers", sub: "Parent unit · 92nd Division", ref: source[0]},
                {symbol: "@1-317-eng", year: "1918", title: "1st Battalion", sub: "317th Engineers", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "2-317-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-317-eng-a"],
            stages: [
                {symbol: "@317-eng", year: "1918", title: "317th Engineers", sub: "Parent unit · 92nd Division", ref: source[0]},
                {symbol: "@2-317-eng", year: "1918", title: "2nd Battalion", sub: "317th Engineers", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "2-317-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-317-eng-a"],
            stages: [
                {symbol: "@317-eng", year: "1918", title: "317th Engineers", sub: "Parent unit · 92nd Division", ref: source[0]},
                {symbol: "@2-317-eng", year: "1918", title: "2nd Battalion", sub: "317th Engineers", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "2-317-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-317-eng-a"],
            stages: [
                {symbol: "@317-eng", year: "1918", title: "317th Engineers", sub: "Parent unit · 92nd Division", ref: source[0]},
                {symbol: "@2-317-eng", year: "1918", title: "2nd Battalion", sub: "317th Engineers", ref: source[0]}
              ],
            ref: source[6]
          }
        ],
        related: ["317-eng-train"],
        links: [
          [source[1], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[4], "Army War College · Formation and movements"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "325-sig": {
        name: "325th Field Signal Battalion",
        origin: "Camp Sherman · Ohio",
        stages: [
          {symbol: "US.48.sig.bn.325", year: "Nov 1917", title: "325th Field Signal Battalion", sub: "Camp Sherman · Ohio", ref: source[4]},
          {symbol: "@325-sig", year: "1918", title: "325th Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Field communications", "Camp Sherman raised this battalion with the engineers. It carried the number 325 while the engineer regiment and trains used 317. It served in reserve with I Corps and the French XXXVIII Corps."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "325-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["325-sig-a"],
            stages: [
                {symbol: "@325-sig", year: "1918", title: "325th Field Signal Battalion", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "325-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["325-sig-b"],
            stages: [
                {symbol: "@325-sig", year: "1918", title: "325th Field Signal Battalion", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "325-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["325-sig-c"],
            stages: [
                {symbol: "@325-sig", year: "1918", title: "325th Field Signal Battalion", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          }
        ],
        related: ["349-mg", "317-eng"],
        links: [
          [source[0], "Army War College · Service record"],
          [source[4], "Army War College · Formation and movements"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "Camp Funston · Kansas",
        stages: [
          {symbol: "US.48.trn.unit.92", year: "Nov 1917", title: "Division trains", sub: "Camp Funston · Kansas", ref: source[4]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "92nd Division · Support units", ref: source[0]}
        ],
        body: [
          ["Transport and support", "The division organized its trains at Camp Funston. The engineer, supply and sanitary trains served away from the division during the Argonne fighting."]
        ],
        rows: [],
        links: [
          [source[0], "Army War College · Service record"],
          [source[4], "Army War College · Formation and movements"]
        ]
      },
      "317-mp": {
        name: "317th Train Headquarters and Military Police",
        origin: "Train HQ and military police",
        stages: [
          {symbol: "US.48.mp.unit.317", year: "Nov 1917", title: "Train HQ and military police", sub: "Camp Funston · Kansas", ref: source[4]},
          {symbol: "@317-mp", year: "1918", title: "317th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Route control", "The train headquarters and military police formed at Camp Funston. In late May the Kansas units moved to Camp Upton before sailing from Hoboken."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "317-mp-1",
            label: "1st MP Company",
            station: "317th Train Headquarters and Military Police",
            group: "Military police",
            info: description["317-mp-1"],
            stages: [
                {symbol: "@317-mp", year: "1918", title: "317th Train Headquarters and Military Police", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "317-mp-2",
            label: "2nd MP Company",
            station: "317th Train Headquarters and Military Police",
            group: "Military police",
            info: description["317-mp-1"],
            stages: [
                {symbol: "@317-mp", year: "1918", title: "317th Train Headquarters and Military Police", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          }
        ],
        links: [
          [source[4], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "317-ammo": {
        name: "317th Ammunition Train",
        origin: "Camp Funston · Kansas",
        stages: [
          {symbol: "US.48.ammo.unit.317", year: "Nov 1917", title: "317th Ammunition Train", sub: "Camp Funston · Kansas", ref: source[4]},
          {symbol: "@317-ammo", year: "1918", title: "317th Ammunition Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Ammunition columns", "The train formed in Kansas while the artillery organized in New Jersey and Maryland. It crossed in the later sailing group with the remainder of the artillery brigade."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "317-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["317-ammo-a"],
            stages: [
                {symbol: "@317-ammo", year: "1918", title: "317th Ammunition Train", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "317-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["317-ammo-a"],
            stages: [
                {symbol: "@317-ammo", year: "1918", title: "317th Ammunition Train", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "317-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["317-ammo-a"],
            stages: [
                {symbol: "@317-ammo", year: "1918", title: "317th Ammunition Train", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "317-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["317-ammo-a"],
            stages: [
                {symbol: "@317-ammo", year: "1918", title: "317th Ammunition Train", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "317-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["317-ammo-e"],
            stages: [
                {symbol: "@317-ammo", year: "1918", title: "317th Ammunition Train", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "317-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["317-ammo-e"],
            stages: [
                {symbol: "@317-ammo", year: "1918", title: "317th Ammunition Train", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "317-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["317-ammo-g"],
            stages: [
                {symbol: "@317-ammo", year: "1918", title: "317th Ammunition Train", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          }
        ],
        links: [
          [source[4], "Army War College · Service record"],
          [source[0], "Army War College · Assigned units"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "317-supply": {
        name: "317th Supply Train",
        origin: "Camp Funston · Kansas",
        stages: [
          {symbol: "US.48.sup.unit.317", year: "Nov 1917", title: "317th Supply Train", sub: "Camp Funston · Kansas", ref: source[4]},
          {symbol: "@317-supply", year: "1918", title: "317th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Supply columns", "The supply train served in reserve with I Corps and the French XXXVIII Corps from 26 September through 5 October."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "317-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["317-supply-a"],
            stages: [
                {symbol: "@317-supply", year: "1918", title: "317th Supply Train", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "317-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["317-supply-a"],
            stages: [
                {symbol: "@317-supply", year: "1918", title: "317th Supply Train", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "317-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["317-supply-a"],
            stages: [
                {symbol: "@317-supply", year: "1918", title: "317th Supply Train", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "317-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["317-supply-a"],
            stages: [
                {symbol: "@317-supply", year: "1918", title: "317th Supply Train", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "317-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["317-supply-a"],
            stages: [
                {symbol: "@317-supply", year: "1918", title: "317th Supply Train", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "317-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["317-supply-a"],
            stages: [
                {symbol: "@317-supply", year: "1918", title: "317th Supply Train", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          }
        ],
        links: [
          [source[0], "Army War College · Service record"],
          [source[4], "Army War College · Formation and movements"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "317-eng-train": {
        name: "317th Engineer Train",
        origin: "317th Engineers",
        stages: [
          {symbol: "US.48.eng.unit.317", year: "Nov 1917", title: "317th Engineer Train", sub: "Camp Funston · Kansas", ref: source[4]},
          {symbol: "@317-eng-train", year: "1918", title: "317th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Engineer transport", "The train went to I Corps with the engineers from 26 September through the Armistice. The other detached trains left corps reserve earlier."]
        ],
        caption: "",
        rows: [
          {
            id: "317-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["317-eng-train-train"],
            stages: [
                {symbol: "US.48.eng.unit.317", year: "Nov 1917", title: "317th Engineer Train", sub: "Camp Funston · Kansas", ref: source[4]}
              ],
            ref: source[6]
          }
        ],
        related: ["317-eng"],
        links: [
          [source[0], "Army War College · Service record"],
          [source[4], "Army War College · Formation and movements"],
          [source[6], "AEF organization tables · 1918"]
        ]
      },
      "317-san": {
        name: "317th Sanitary Train",
        origin: "Camp Funston · Kansas",
        stages: [
          {symbol: "US.48.med.unit.317", year: "Nov 1917", title: "317th Sanitary Train", sub: "Camp Funston · Kansas", ref: source[4]},
          {symbol: "@317-san", year: "1918", title: "317th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Medical service", "The sanitary train served in corps reserve from 26 September to 5 October. Its four ambulance companies and four field hospitals were numbered 365 through 368."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 368 and Field Hospital 368 used animal transport."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "317-san-amb-365",
            label: "Ambulance Co. 365",
            station: "317th Sanitary Train",
            group: "Ambulance companies",
            info: description["317-san-amb-365"],
            stages: [
                {symbol: "@317-san", year: "1918", title: "317th Sanitary Train", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "317-san-amb-366",
            label: "Ambulance Co. 366",
            station: "317th Sanitary Train",
            group: "Ambulance companies",
            info: description["317-san-amb-365"],
            stages: [
                {symbol: "@317-san", year: "1918", title: "317th Sanitary Train", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "317-san-amb-367",
            label: "Ambulance Co. 367",
            station: "317th Sanitary Train",
            group: "Ambulance companies",
            info: description["317-san-amb-365"],
            stages: [
                {symbol: "@317-san", year: "1918", title: "317th Sanitary Train", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "317-san-amb-368",
            label: "Ambulance Co. 368",
            station: "317th Sanitary Train",
            group: "Ambulance companies",
            info: description["317-san-amb-368"],
            stages: [
                {symbol: "@317-san", year: "1918", title: "317th Sanitary Train", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "317-hosp-fh-365",
            label: "Field Hospital 365",
            station: "317th Sanitary Train",
            group: "Field hospitals",
            info: description["317-hosp-fh-365"],
            stages: [
                {symbol: "@317-san", year: "1918", title: "317th Sanitary Train", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "317-hosp-fh-366",
            label: "Field Hospital 366",
            station: "317th Sanitary Train",
            group: "Field hospitals",
            info: description["317-hosp-fh-365"],
            stages: [
                {symbol: "@317-san", year: "1918", title: "317th Sanitary Train", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "317-hosp-fh-367",
            label: "Field Hospital 367",
            station: "317th Sanitary Train",
            group: "Field hospitals",
            info: description["317-hosp-fh-365"],
            stages: [
                {symbol: "@317-san", year: "1918", title: "317th Sanitary Train", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          },
          {
            id: "317-hosp-fh-368",
            label: "Field Hospital 368",
            station: "317th Sanitary Train",
            group: "Field hospitals",
            info: description["317-hosp-fh-368"],
            stages: [
                {symbol: "@317-san", year: "1918", title: "317th Sanitary Train", sub: "Parent unit · 92nd Division", ref: source[0]}
              ],
            ref: source[6]
          }
        ],
        links: [
          [source[0], "Army War College · Service record"],
          [source[4], "Army War College · Formation and movements"],
          [source[6], "AEF organization tables · 1918"],
          [source[15], "Army Medical Department · Sanitary train organization, chapter IV"],
          [source[16], "Army Medical Department · Medical units of the 92nd Division"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[17]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[17]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[17]}
              ],
            ref: source[17]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[4], "Army War College · Formation and movements"],
          [source[17], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
