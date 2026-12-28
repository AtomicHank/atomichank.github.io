// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=379",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=383",
    /* 2 */ "https://www.goldenarrowresearch.com/wp-content/uploads/2020/05/U.S.-Army-Order-of-Battle-1919-1941.pdf#page=285",
    /* 3 */ "https://www.goldenarrowresearch.com/wp-content/uploads/2020/05/U.S.-Army-Order-of-Battle-1919-1941.pdf#page=286",
    /* 4 */ "https://archive.org/details/hisstoryofbethal00zimm/page/123/mode/2up",
    /* 5 */ "https://archive.org/details/hisstoryofbethal00zimm/page/157/mode/2up",
    /* 6 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=381",
    /* 7 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 8 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 9 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=382",
    /* 10 */ "https://www.goldenarrowresearch.com/wp-content/uploads/2020/05/U.S.-Army-Order-of-Battle-1919-1941.pdf#page=365",
    /* 11 */ "https://www.goldenarrowresearch.com/wp-content/uploads/2020/05/U.S.-Army-Order-of-Battle-1919-1941.pdf#page=497",
    /* 12 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 13 */ "https://archive.org/details/hisstoryofbethal00zimm/page/82/mode/2up",
    /* 14 */ "https://archive.org/details/hisstoryofbethal00zimm/page/178/mode/2up",
    /* 15 */ "https://www.goldenarrowresearch.com/wp-content/uploads/2020/05/U.S.-Army-Order-of-Battle-1919-1941.pdf#page=498",
    /* 16 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 17 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 18 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "333-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "333-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "333-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-333-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "325-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "325-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-325-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-327-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "309-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "325-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-309-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "309-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "309-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "309-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "309-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "309-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "309-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "309-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "309-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "309-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "309-san-amb-333": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "309-san-amb-336": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "309-hosp-fh-333": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "309-hosp-fh-336": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 84,
    name: "84th Division",
    subtitle: "Lincoln Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "167th Infantry Brigade", ["333-inf", "334-inf", "326-mg"]],
        ["brigade-2", "168th Infantry Brigade", ["335-inf", "336-inf", "327-mg"]],
        ["artillery", "159th Field Artillery Brigade", ["325-fa", "326-fa", "327-fa", "309-mortar"]],
        ["troop-title", "Division troops", ["325-mg", "309-eng", "309-sig"]],
        ["trains", "Division trains", ["309-mp", "309-ammo", "309-supply", "309-eng-train", "309-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "167th Brigade", "168th Brigade", "159th Artillery", "Division troops", "Trains"],
    notes: [
        "The 84th began as a National Army division at Camp Taylor. Its infantry furnished replacements in France. A small staff kept the division’s records while other units continued serving separately.",
        "The 333rd Infantry and 309th Field Signal Battalion include individual transfers recorded in the history of Bethalto, Illinois. The later stations show Organized Reserve headquarters.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Army War College · Operations and detachments"],
        [source[2], "Steven E. Clay · Division headquarters in the Organized Reserve"],
        [source[3], "U.S. Army Order of Battle · 1922 and 1939 stations"],
        [source[4], "His Story of Bethalto · Illinois soldiers in the 333rd Infantry"],
        [source[5], "His Story of Bethalto · 309th Field Signal Battalion"],
        [source[6], "Army War College · Formation and movements"],
        [source[7], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/d84-division.svg",
    markers: {
      "hq": "../US%20Divisions/1918/84ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/84ID/units/brigade-1.png",
      "333-inf": "../US%20Divisions/1918/84ID/units/333-inf.png",
      "1-333-inf": "../US%20Divisions/1918/84ID/units/1-333.png",
      "2-333-inf": "../US%20Divisions/1918/84ID/units/2-333.png",
      "3-333-inf": "../US%20Divisions/1918/84ID/units/3-333.png",
      "334-inf": "../US%20Divisions/1918/84ID/units/334-inf.png",
      "1-334-inf": "../US%20Divisions/1918/84ID/units/1-334.png",
      "2-334-inf": "../US%20Divisions/1918/84ID/units/2-334.png",
      "3-334-inf": "../US%20Divisions/1918/84ID/units/3-334.png",
      "326-mg": "../US%20Divisions/1918/84ID/units/326-mg.png",
      "brigade-2": "../US%20Divisions/1918/84ID/units/brigade-2.png",
      "335-inf": "../US%20Divisions/1918/84ID/units/335-inf.png",
      "1-335-inf": "../US%20Divisions/1918/84ID/units/1-335.png",
      "2-335-inf": "../US%20Divisions/1918/84ID/units/2-335.png",
      "3-335-inf": "../US%20Divisions/1918/84ID/units/3-335.png",
      "336-inf": "../US%20Divisions/1918/84ID/units/336-inf.png",
      "1-336-inf": "../US%20Divisions/1918/84ID/units/1-336.png",
      "2-336-inf": "../US%20Divisions/1918/84ID/units/2-336.png",
      "3-336-inf": "../US%20Divisions/1918/84ID/units/3-336.png",
      "327-mg": "../US%20Divisions/1918/84ID/units/327-mg.png",
      "artillery": "../US%20Divisions/1918/84ID/units/artillery.png",
      "325-fa": "../US%20Divisions/1918/84ID/units/325-fa.png",
      "1-325-fa": "../US%20Divisions/1918/84ID/units/1-325-fa.png",
      "2-325-fa": "../US%20Divisions/1918/84ID/units/2-325-fa.png",
      "326-fa": "../US%20Divisions/1918/84ID/units/326-fa.png",
      "1-326-fa": "../US%20Divisions/1918/84ID/units/1-326-fa.png",
      "2-326-fa": "../US%20Divisions/1918/84ID/units/2-326-fa.png",
      "327-fa": "../US%20Divisions/1918/84ID/units/327-fa.png",
      "1-327-fa": "../US%20Divisions/1918/84ID/units/1-327-fa.png",
      "2-327-fa": "../US%20Divisions/1918/84ID/units/2-327-fa.png",
      "3-327-fa": "../US%20Divisions/1918/84ID/units/3-327-fa.png",
      "309-mortar": "../US%20Divisions/1918/84ID/units/309-mortar.png",
      "trains": "../US%20Divisions/1918/84ID/units/trains.png",
      "309-mp": "../US%20Divisions/1918/84ID/units/309-mp.png",
      "309-ammo": "../US%20Divisions/1918/84ID/units/309-ammo.png",
      "309-supply": "../US%20Divisions/1918/84ID/units/309-supply.png",
      "309-eng-train": "../US%20Divisions/1918/84ID/units/309-eng-train.png",
      "309-san": "../US%20Divisions/1918/84ID/units/309-san.png",
      "troop-title": "../US%20Divisions/1918/84ID/units/troop-title.png",
      "325-mg": "../US%20Divisions/1918/84ID/units/325-mg.png",
      "309-eng": "../US%20Divisions/1918/84ID/units/309-eng.png",
      "1-309-eng": "../US%20Divisions/1918/84ID/units/1-309-eng.png",
      "2-309-eng": "../US%20Divisions/1918/84ID/units/2-309-eng.png",
      "309-sig": "../US%20Divisions/1918/84ID/units/309-sig.png",
      "hq-troop": "../US%20Divisions/1918/84ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "84th Division",
        origin: "National Army",
        stages: [
          {symbol: "US.48.inf.div.84", year: "5 Aug 1917", title: "National Army", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "US.48.inf.div.84", year: "25 Aug 1917", title: "84th Division", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "@hq", year: "1918", title: "84th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "US.48.inf.div.84", year: "6 Sept 1921", title: "84th Division", sub: "Indianapolis, IN · Reserve HQ", ref: source[2]}
        ],
        body: [
          ["Louisville and Chillicothe", "The War Department planned to draw men from Illinois, Indiana and Kentucky. Brig. Gen. Wilbur Wilder took command on 25 August. Regulars and officers from Forts Benjamin Harrison and Sheridan began assembling the division. The first 2,100 draftees reached camp in September."],
          ["A hundred men at Le Mans", "The main body moved to Camp Sherman, Ohio, in June 1918. In France the infantry and machine gun units sent about 10,000 men to the 1st Depot Division on 9 October. By 10 November seven officers and 93 enlisted men held the division records at Le Mans. The Army demobilized this detachment at Camp Taylor on 26 July 1919."],
          ["1918 order of battle", "Most of the 84th Division’s artillery trained at Camp de Souge in the fall of 1918. The 309th Trench Mortar Battery went separately to Vitrey."]
        ],
        rows: [],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[2], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "Camp Taylor · Kentucky",
        stages: [
          {symbol: "US.48.hq.co.HQ", year: "1917", title: "Headquarters Troop", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "84th Division headquarters", ref: source[0]}
        ],
        body: [
          ["Headquarters on the move", "The troop served the division staff. The headquarters itinerary runs from Camp Sherman through Liverpool and Le Havre to Neuvic, then to Le Mans and Bordeaux. The itinerary tracks headquarters as a whole."]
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
                {symbol: "US.48.hq.co.HQ", year: "1917", title: "Headquarters Troop", sub: "Camp Taylor · Kentucky", ref: source[6]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[9], "Army War College · Headquarters itinerary"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "167th Infantry Brigade",
        origin: "Camp Taylor · Kentucky",
        stages: [
          {symbol: "US.48.inf.bde.167", year: "1917", title: "167th Infantry Brigade", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "@brigade-1", year: "1918", title: "167th Infantry Brigade", sub: "84th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.167", year: "3 Nov 1921", title: "167th Infantry Brigade", sub: "New Castle, IN · Reserve HQ", ref: source[10]}
        ],
        body: [
          ["First convoy", "The 333rd and 334th sailed in early September. The brigade machine gun battalion followed in a later group. Brigade headquarters moved to Le Mans in November."],
          ["1918 organization", "333rd Infantry, 334th Infantry and the 326th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[10], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "333-inf": {
        name: "333rd Infantry",
        origin: "Camp Taylor · Kentucky",
        stages: [
          {symbol: "US.48.inf.reg.333", year: "1917", title: "333rd Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "@333-inf", year: "1918", title: "333rd Infantry", sub: "167th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.333", year: "1 Oct 1921", title: "333rd Infantry", sub: "Vincennes, IN · Reserve HQ", ref: source[11]}
        ],
        body: [
          ["Illinois recruits", "The 333rd trained men from southern Illinois. In the spring of 1918 several went to the 33rd Division and other commands. A second round of transfers in France left small groups to maintain company records."],
          ["Organized Reserve", "The Army reconstituted the 333rd on 24 June 1921. Its new headquarters opened in Vincennes, IN. The initial battalion headquarters locations, in order, were Terre Haute, Washington and Cannelton."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "333-inf-hq",
            label: "HQ Company",
            station: "333rd Infantry",
            group: "Regimental companies",
            info: description["333-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.333", year: "1917", title: "333rd Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "333-inf-mg",
            label: "Machine Gun Company",
            station: "333rd Infantry",
            group: "Regimental companies",
            info: description["333-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.333", year: "1917", title: "333rd Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "333-inf-supply",
            label: "Supply Company",
            station: "333rd Infantry",
            group: "Regimental companies",
            info: description["333-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.333", year: "1917", title: "333rd Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "1-333-a",
            label: "Company A",
            station: "Madison and Saline counties · Illinois",
            group: "1st Battalion",
            info: description["1-333-a"],
            history: "Charles Neunaber joined in October 1917. His account describes a company of men from two Illinois counties and the spring transfer of all but 25 men to the 33rd Division.",
            stages: [
                {symbol: "US.48.inf.reg.333", year: "1917", title: "333rd Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@1-333-inf", year: "1918", title: "1st Battalion", sub: "333rd Infantry", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "1-333-b",
            label: "Company B",
            station: "Camp Taylor · Kentucky",
            group: "1st Battalion",
            info: description["1-333-a"],
            history: "Gotlieb Stahlhut came from Fort Russell Township. He trained in Company B for nearly six months before his transfer to the 35th Engineers on 28 March 1918.",
            stages: [
                {symbol: "US.48.inf.reg.333", year: "1917", title: "333rd Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@1-333-inf", year: "1918", title: "1st Battalion", sub: "333rd Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-333-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.333", year: "1917", title: "333rd Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@1-333-inf", year: "1918", title: "1st Battalion", sub: "333rd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-333-d",
            label: "Company D",
            station: "Alton contingent · Illinois",
            group: "1st Battalion",
            info: description["1-333-a"],
            history: "George F. Smith Jr. trained with Company D during the winter. On 5 April 1918 he transferred to Company I, 132nd Infantry, in the 33rd Division.",
            stages: [
                {symbol: "US.48.inf.reg.333", year: "1917", title: "333rd Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@1-333-inf", year: "1918", title: "1st Battalion", sub: "333rd Infantry", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-333-e",
            label: "Company E",
            station: "Alton contingent · Illinois",
            group: "2nd Battalion",
            info: description["1-333-a"],
            history: "Frank Starkey arrived with the Alton draft in September. After a brief assignment to the band he transferred to Company C of the 309th Field Signal Battalion.",
            stages: [
                {symbol: "US.48.inf.reg.333", year: "1917", title: "333rd Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@2-333-inf", year: "1918", title: "2nd Battalion", sub: "333rd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "2-333-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.333", year: "1917", title: "333rd Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@2-333-inf", year: "1918", title: "2nd Battalion", sub: "333rd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-333-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.333", year: "1917", title: "333rd Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@2-333-inf", year: "1918", title: "2nd Battalion", sub: "333rd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-333-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.333", year: "1917", title: "333rd Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@2-333-inf", year: "1918", title: "2nd Battalion", sub: "333rd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-333-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.333", year: "1917", title: "333rd Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@3-333-inf", year: "1918", title: "3rd Battalion", sub: "333rd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-333-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.333", year: "1917", title: "333rd Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@3-333-inf", year: "1918", title: "3rd Battalion", sub: "333rd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-333-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.333", year: "1917", title: "333rd Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@3-333-inf", year: "1918", title: "3rd Battalion", sub: "333rd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-333-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.333", year: "1917", title: "333rd Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@3-333-inf", year: "1918", title: "3rd Battalion", sub: "333rd Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["334-inf", "326-mg"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[4], "His Story of Bethalto · Charles Neunaber"],
          [source[11], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "334-inf": {
        name: "334th Infantry",
        origin: "Camp Taylor · Kentucky",
        stages: [
          {symbol: "US.48.inf.reg.334", year: "1917", title: "334th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "@334-inf", year: "1918", title: "334th Infantry", sub: "167th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.334", year: "1 Oct 1921", title: "334th Infantry", sub: "Indianapolis, IN · Reserve HQ", ref: source[11]}
        ],
        body: [
          ["Liverpool", "The regiment sailed in the 1–4 September infantry group and reached Liverpool in mid-September. The Army later drew replacements from the brigade in the western Périgueux area."],
          ["Organized Reserve", "The Army reconstituted the 334th on 24 June 1921. Its new headquarters opened in Indianapolis, IN. The initial battalion headquarters locations, in order, were Indianapolis, Connersville and Brookville."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "334-inf-hq",
            label: "HQ Company",
            station: "334th Infantry",
            group: "Regimental companies",
            info: description["333-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.334", year: "1917", title: "334th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "334-inf-mg",
            label: "Machine Gun Company",
            station: "334th Infantry",
            group: "Regimental companies",
            info: description["333-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.334", year: "1917", title: "334th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "334-inf-supply",
            label: "Supply Company",
            station: "334th Infantry",
            group: "Regimental companies",
            info: description["333-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.334", year: "1917", title: "334th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "1-334-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.334", year: "1917", title: "334th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@1-334-inf", year: "1918", title: "1st Battalion", sub: "334th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-334-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.334", year: "1917", title: "334th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@1-334-inf", year: "1918", title: "1st Battalion", sub: "334th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-334-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.334", year: "1917", title: "334th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@1-334-inf", year: "1918", title: "1st Battalion", sub: "334th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-334-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.334", year: "1917", title: "334th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@1-334-inf", year: "1918", title: "1st Battalion", sub: "334th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-334-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.334", year: "1917", title: "334th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@2-334-inf", year: "1918", title: "2nd Battalion", sub: "334th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-334-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.334", year: "1917", title: "334th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@2-334-inf", year: "1918", title: "2nd Battalion", sub: "334th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-334-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.334", year: "1917", title: "334th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@2-334-inf", year: "1918", title: "2nd Battalion", sub: "334th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-334-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.334", year: "1917", title: "334th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@2-334-inf", year: "1918", title: "2nd Battalion", sub: "334th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-334-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.334", year: "1917", title: "334th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@3-334-inf", year: "1918", title: "3rd Battalion", sub: "334th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-334-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.334", year: "1917", title: "334th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@3-334-inf", year: "1918", title: "3rd Battalion", sub: "334th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-334-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.334", year: "1917", title: "334th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@3-334-inf", year: "1918", title: "3rd Battalion", sub: "334th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-334-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.334", year: "1917", title: "334th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@3-334-inf", year: "1918", title: "3rd Battalion", sub: "334th Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["333-inf", "326-mg"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[11], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "326-mg": {
        name: "326th Machine Gun Battalion",
        origin: "Camp Taylor · Kentucky",
        stages: [
          {symbol: "US.48.mg.bn.326", year: "1917", title: "326th Machine Gun Battalion", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "@326-mg", year: "1918", title: "326th Machine Gun Battalion", sub: "167th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Later embarkation", "The machine gun battalion of the 167th Brigade sailed separately from its two infantry regiments. The Army lists the battalion among the exceptions to the 1–4 September departures."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "326-mg-a",
            label: "Company A",
            station: "326th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["333-inf-mg"],
            stages: [
                {symbol: "@326-mg", year: "1918", title: "326th Machine Gun Battalion", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "326-mg-b",
            label: "Company B",
            station: "326th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["333-inf-mg"],
            stages: [
                {symbol: "@326-mg", year: "1918", title: "326th Machine Gun Battalion", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "326-mg-c",
            label: "Company C",
            station: "326th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["333-inf-mg"],
            stages: [
                {symbol: "@326-mg", year: "1918", title: "326th Machine Gun Battalion", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "326-mg-d",
            label: "Company D",
            station: "326th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["333-inf-mg"],
            stages: [
                {symbol: "@326-mg", year: "1918", title: "326th Machine Gun Battalion", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["333-inf", "334-inf"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "168th Infantry Brigade",
        origin: "Camp Taylor · Kentucky",
        stages: [
          {symbol: "US.48.inf.bde.168", year: "1917", title: "168th Infantry Brigade", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "@brigade-2", year: "1918", title: "168th Infantry Brigade", sub: "84th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.168", year: "7 Dec 1921", title: "168th Infantry Brigade", sub: "Montpelier, IN · Reserve HQ", ref: source[10]}
        ],
        body: [
          ["A divided crossing", "The main infantry convoy left without 168th Brigade headquarters and two battalions of the 336th. The brigade later went to Le Mans for the final reduction of its staff."],
          ["1918 organization", "335th Infantry, 336th Infantry and the 327th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[10], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "335-inf": {
        name: "335th Infantry",
        origin: "Camp Taylor · Kentucky",
        stages: [
          {symbol: "US.48.inf.reg.335", year: "1917", title: "335th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "@335-inf", year: "1918", title: "335th Infantry", sub: "168th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.335", year: "1 Oct 1921", title: "335th Infantry", sub: "Muncie, IN · Reserve HQ", ref: source[15]}
        ],
        body: [
          ["West of Périgueux", "The 335th sailed ahead of its brigade headquarters. It joined the division’s training area in southwest France before the October transfer of infantrymen to the 1st Depot Division."],
          ["Organized Reserve", "The Army reconstituted the 335th on 24 June 1921. Its new headquarters opened in Muncie, IN. The initial battalion headquarters locations, in order, were Elkhart, Anderson and Richmond."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "335-inf-hq",
            label: "HQ Company",
            station: "335th Infantry",
            group: "Regimental companies",
            info: description["333-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.335", year: "1917", title: "335th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "335-inf-mg",
            label: "Machine Gun Company",
            station: "335th Infantry",
            group: "Regimental companies",
            info: description["333-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.335", year: "1917", title: "335th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "335-inf-supply",
            label: "Supply Company",
            station: "335th Infantry",
            group: "Regimental companies",
            info: description["333-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.335", year: "1917", title: "335th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "1-335-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.335", year: "1917", title: "335th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@1-335-inf", year: "1918", title: "1st Battalion", sub: "335th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-335-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.335", year: "1917", title: "335th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@1-335-inf", year: "1918", title: "1st Battalion", sub: "335th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-335-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.335", year: "1917", title: "335th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@1-335-inf", year: "1918", title: "1st Battalion", sub: "335th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-335-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.335", year: "1917", title: "335th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@1-335-inf", year: "1918", title: "1st Battalion", sub: "335th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-335-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.335", year: "1917", title: "335th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@2-335-inf", year: "1918", title: "2nd Battalion", sub: "335th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-335-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.335", year: "1917", title: "335th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@2-335-inf", year: "1918", title: "2nd Battalion", sub: "335th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-335-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.335", year: "1917", title: "335th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@2-335-inf", year: "1918", title: "2nd Battalion", sub: "335th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-335-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.335", year: "1917", title: "335th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@2-335-inf", year: "1918", title: "2nd Battalion", sub: "335th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-335-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.335", year: "1917", title: "335th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@3-335-inf", year: "1918", title: "3rd Battalion", sub: "335th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-335-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.335", year: "1917", title: "335th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@3-335-inf", year: "1918", title: "3rd Battalion", sub: "335th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-335-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.335", year: "1917", title: "335th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@3-335-inf", year: "1918", title: "3rd Battalion", sub: "335th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-335-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.335", year: "1917", title: "335th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@3-335-inf", year: "1918", title: "3rd Battalion", sub: "335th Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["336-inf", "327-mg"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[15], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "336-inf": {
        name: "336th Infantry",
        origin: "Camp Taylor · Kentucky",
        stages: [
          {symbol: "US.48.inf.reg.336", year: "1917", title: "336th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "@336-inf", year: "1918", title: "336th Infantry", sub: "168th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.336", year: "28 Sept 1921", title: "336th Infantry", sub: "Culver, IN · Reserve HQ", ref: source[15]}
        ],
        body: [
          ["Separate sailings", "Two battalions followed the first infantry group across the Atlantic. The Army’s movement summary identifies the number of battalions held back without giving their numbers."],
          ["Organized Reserve", "The Army reconstituted the 336th on 24 June 1921. Its new headquarters opened in Culver, IN. The initial battalion headquarters locations, in order, were La Porte, Culver and Waynetown."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "336-inf-hq",
            label: "HQ Company",
            station: "336th Infantry",
            group: "Regimental companies",
            info: description["333-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.336", year: "1917", title: "336th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "336-inf-mg",
            label: "Machine Gun Company",
            station: "336th Infantry",
            group: "Regimental companies",
            info: description["333-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.336", year: "1917", title: "336th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "336-inf-supply",
            label: "Supply Company",
            station: "336th Infantry",
            group: "Regimental companies",
            info: description["333-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.336", year: "1917", title: "336th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]}
              ],
            ref: source[12]
          },
          {
            id: "1-336-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.336", year: "1917", title: "336th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@1-336-inf", year: "1918", title: "1st Battalion", sub: "336th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-336-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.336", year: "1917", title: "336th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@1-336-inf", year: "1918", title: "1st Battalion", sub: "336th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-336-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.336", year: "1917", title: "336th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@1-336-inf", year: "1918", title: "1st Battalion", sub: "336th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-336-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.336", year: "1917", title: "336th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@1-336-inf", year: "1918", title: "1st Battalion", sub: "336th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-336-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.336", year: "1917", title: "336th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@2-336-inf", year: "1918", title: "2nd Battalion", sub: "336th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-336-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.336", year: "1917", title: "336th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@2-336-inf", year: "1918", title: "2nd Battalion", sub: "336th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-336-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.336", year: "1917", title: "336th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@2-336-inf", year: "1918", title: "2nd Battalion", sub: "336th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-336-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.336", year: "1917", title: "336th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@2-336-inf", year: "1918", title: "2nd Battalion", sub: "336th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-336-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.336", year: "1917", title: "336th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@3-336-inf", year: "1918", title: "3rd Battalion", sub: "336th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-336-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.336", year: "1917", title: "336th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@3-336-inf", year: "1918", title: "3rd Battalion", sub: "336th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-336-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.336", year: "1917", title: "336th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@3-336-inf", year: "1918", title: "3rd Battalion", sub: "336th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-336-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-333-a"],
            stages: [
                {symbol: "US.48.inf.reg.336", year: "1917", title: "336th Infantry", sub: "Camp Taylor · Kentucky", ref: source[6]},
                {symbol: "@3-336-inf", year: "1918", title: "3rd Battalion", sub: "336th Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["335-inf", "327-mg"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[15], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "327-mg": {
        name: "327th Machine Gun Battalion",
        origin: "Camp Taylor · Kentucky",
        stages: [
          {symbol: "US.48.mg.bn.327", year: "1917", title: "327th Machine Gun Battalion", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "@327-mg", year: "1918", title: "327th Machine Gun Battalion", sub: "168th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["168th Brigade", "The 327th crossed in the first infantry movement ahead of its brigade headquarters. In October the Army included machine gun personnel in the transfers to the 1st Depot Division."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "327-mg-a",
            label: "Company A",
            station: "327th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["333-inf-mg"],
            stages: [
                {symbol: "@327-mg", year: "1918", title: "327th Machine Gun Battalion", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "327-mg-b",
            label: "Company B",
            station: "327th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["333-inf-mg"],
            stages: [
                {symbol: "@327-mg", year: "1918", title: "327th Machine Gun Battalion", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "327-mg-c",
            label: "Company C",
            station: "327th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["333-inf-mg"],
            stages: [
                {symbol: "@327-mg", year: "1918", title: "327th Machine Gun Battalion", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "327-mg-d",
            label: "Company D",
            station: "327th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["333-inf-mg"],
            stages: [
                {symbol: "@327-mg", year: "1918", title: "327th Machine Gun Battalion", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["335-inf", "336-inf"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "159th Field Artillery Brigade",
        origin: "Camp Taylor · Kentucky",
        stages: [
          {symbol: "US.48.art.bde.159", year: "1917", title: "159th Field Artillery Brigade", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "US.48.art.bde.159", year: "June 1918", title: "159th Field Artillery Brigade", sub: "West Point · Kentucky", ref: source[6]},
          {symbol: "@artillery", year: "1918", title: "159th Field Artillery Brigade", sub: "84th Division", ref: source[0]},
          {symbol: "US.48.art.bde.159", year: "1939", title: "159th Field Artillery Brigade", sub: "Indianapolis, IN · Reserve roster", ref: source[3]}
        ],
        body: [
          ["Firing center in Kentucky", "The brigade stayed at West Point, Kentucky, when most of the division moved to Ohio. It trained separately in France until the division’s record staff joined it on 25 November. Brigade headquarters sailed from Bordeaux on 6 January 1919."],
          ["1918 organization", "325th Field Artillery, 326th Field Artillery, 327th Field Artillery and the 309th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[3], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "325-fa": {
        name: "325th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.reg.325", year: "1917", title: "325th Field Artillery", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "US.48.art.reg.325", year: "Sept 1918", title: "325th Field Artillery", sub: "Camp de Souge · France", ref: source[0]},
          {symbol: "@325-fa", year: "1918", title: "325th Field Artillery", sub: "75 mm guns · 159th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.325", year: "1939", title: "325th Field Artillery", sub: "Fort Wayne, IN · Reserve roster", ref: source[3]}
        ],
        body: [
          ["Artillery near Bordeaux", "The 325th trained at the Kentucky firing center before the September crossing. The regiment went with the brigade to Camp de Souge on 26 September."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "325-fa-hq",
            label: "HQ Company",
            station: "325th Field Artillery",
            group: "Regimental companies",
            info: description["325-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.325", year: "Sept 1918", title: "325th Field Artillery", sub: "Camp de Souge · France", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "325-fa-supply",
            label: "Supply Company",
            station: "325th Field Artillery",
            group: "Regimental companies",
            info: description["325-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.325", year: "Sept 1918", title: "325th Field Artillery", sub: "Camp de Souge · France", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-325-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-325-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.325", year: "Sept 1918", title: "325th Field Artillery", sub: "Camp de Souge · France", ref: source[0]},
                {symbol: "@1-325-fa", year: "1918", title: "1st Battalion", sub: "325th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-325-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-325-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.325", year: "Sept 1918", title: "325th Field Artillery", sub: "Camp de Souge · France", ref: source[0]},
                {symbol: "@1-325-fa", year: "1918", title: "1st Battalion", sub: "325th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-325-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-325-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.325", year: "Sept 1918", title: "325th Field Artillery", sub: "Camp de Souge · France", ref: source[0]},
                {symbol: "@1-325-fa", year: "1918", title: "1st Battalion", sub: "325th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-325-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-325-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.325", year: "Sept 1918", title: "325th Field Artillery", sub: "Camp de Souge · France", ref: source[0]},
                {symbol: "@2-325-fa", year: "1918", title: "2nd Battalion", sub: "325th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-325-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-325-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.325", year: "Sept 1918", title: "325th Field Artillery", sub: "Camp de Souge · France", ref: source[0]},
                {symbol: "@2-325-fa", year: "1918", title: "2nd Battalion", sub: "325th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-325-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-325-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.325", year: "Sept 1918", title: "325th Field Artillery", sub: "Camp de Souge · France", ref: source[0]},
                {symbol: "@2-325-fa", year: "1918", title: "2nd Battalion", sub: "325th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        related: ["326-fa", "327-fa", "309-mortar"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[3], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "326-fa": {
        name: "326th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.reg.326", year: "1917", title: "326th Field Artillery", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "US.48.art.reg.326", year: "Sept 1918", title: "326th Field Artillery", sub: "Camp de Souge · France", ref: source[0]},
          {symbol: "@326-fa", year: "1918", title: "326th Field Artillery", sub: "75 mm guns · 159th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.326", year: "1939", title: "326th Field Artillery", sub: "Indianapolis, IN · Reserve roster", ref: source[3]}
        ],
        body: [
          ["Artillery near Bordeaux", "The 326th trained alongside the 325th near Bordeaux. The ammunition train reached their camp on 12 October, over two weeks after the guns arrived."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "326-fa-hq",
            label: "HQ Company",
            station: "326th Field Artillery",
            group: "Regimental companies",
            info: description["325-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.326", year: "Sept 1918", title: "326th Field Artillery", sub: "Camp de Souge · France", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "326-fa-supply",
            label: "Supply Company",
            station: "326th Field Artillery",
            group: "Regimental companies",
            info: description["325-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.326", year: "Sept 1918", title: "326th Field Artillery", sub: "Camp de Souge · France", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-326-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-325-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.326", year: "Sept 1918", title: "326th Field Artillery", sub: "Camp de Souge · France", ref: source[0]},
                {symbol: "@1-326-fa", year: "1918", title: "1st Battalion", sub: "326th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-326-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-325-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.326", year: "Sept 1918", title: "326th Field Artillery", sub: "Camp de Souge · France", ref: source[0]},
                {symbol: "@1-326-fa", year: "1918", title: "1st Battalion", sub: "326th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-326-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-325-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.326", year: "Sept 1918", title: "326th Field Artillery", sub: "Camp de Souge · France", ref: source[0]},
                {symbol: "@1-326-fa", year: "1918", title: "1st Battalion", sub: "326th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-326-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-325-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.326", year: "Sept 1918", title: "326th Field Artillery", sub: "Camp de Souge · France", ref: source[0]},
                {symbol: "@2-326-fa", year: "1918", title: "2nd Battalion", sub: "326th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-326-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-325-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.326", year: "Sept 1918", title: "326th Field Artillery", sub: "Camp de Souge · France", ref: source[0]},
                {symbol: "@2-326-fa", year: "1918", title: "2nd Battalion", sub: "326th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-326-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-325-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.326", year: "Sept 1918", title: "326th Field Artillery", sub: "Camp de Souge · France", ref: source[0]},
                {symbol: "@2-326-fa", year: "1918", title: "2nd Battalion", sub: "326th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        related: ["325-fa", "327-fa", "309-mortar"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[3], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "327-fa": {
        name: "327th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "US.48.art.reg.327", year: "1917", title: "327th Field Artillery", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "US.48.art.reg.327", year: "Sept 1918", title: "327th Field Artillery", sub: "Camp de Souge · France", ref: source[0]},
          {symbol: "@327-fa", year: "1918", title: "327th Field Artillery", sub: "155 mm howitzers · 159th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.327", year: "1939", title: "327th Field Artillery", sub: "Hammond, IN · Reserve roster", ref: source[3]}
        ],
        body: [
          ["Artillery near Bordeaux", "The heavy regiment remained with the artillery group when the division released most of its infantry. The brigade’s regiments returned with the ammunition train after headquarters sailed in January."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "327-fa-hq",
            label: "HQ Company",
            station: "327th Field Artillery",
            group: "Regimental companies",
            info: description["325-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.327", year: "Sept 1918", title: "327th Field Artillery", sub: "Camp de Souge · France", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "327-fa-supply",
            label: "Supply Company",
            station: "327th Field Artillery",
            group: "Regimental companies",
            info: description["325-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.327", year: "Sept 1918", title: "327th Field Artillery", sub: "Camp de Souge · France", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-327-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-327-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.327", year: "Sept 1918", title: "327th Field Artillery", sub: "Camp de Souge · France", ref: source[0]},
                {symbol: "@1-327-fa", year: "1918", title: "1st Battalion", sub: "327th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-327-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-327-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.327", year: "Sept 1918", title: "327th Field Artillery", sub: "Camp de Souge · France", ref: source[0]},
                {symbol: "@1-327-fa", year: "1918", title: "1st Battalion", sub: "327th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-327-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-327-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.327", year: "Sept 1918", title: "327th Field Artillery", sub: "Camp de Souge · France", ref: source[0]},
                {symbol: "@2-327-fa", year: "1918", title: "2nd Battalion", sub: "327th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-327-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-327-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.327", year: "Sept 1918", title: "327th Field Artillery", sub: "Camp de Souge · France", ref: source[0]},
                {symbol: "@2-327-fa", year: "1918", title: "2nd Battalion", sub: "327th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-327-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-327-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.327", year: "Sept 1918", title: "327th Field Artillery", sub: "Camp de Souge · France", ref: source[0]},
                {symbol: "@3-327-fa", year: "1918", title: "3rd Battalion", sub: "327th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "3-327-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-327-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.327", year: "Sept 1918", title: "327th Field Artillery", sub: "Camp de Souge · France", ref: source[0]},
                {symbol: "@3-327-fa", year: "1918", title: "3rd Battalion", sub: "327th Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        related: ["325-fa", "326-fa", "309-mortar"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[3], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "309-mortar": {
        name: "309th Trench Mortar Battery",
        origin: "Camp Taylor · Kentucky",
        stages: [
          {symbol: "US.48.art.co.309", year: "1917", title: "309th Trench Mortar Battery", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "US.48.art.co.309", year: "26 Sept 1918", title: "309th Trench Mortar Battery", sub: "Vitrey · France", ref: source[0]},
          {symbol: "@309-mortar", year: "1918", title: "309th Trench Mortar Battery", sub: "159th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Vitrey", "The battery trained at Vitrey from 26 September. It sailed from Brest on 31 December, a week before brigade headquarters departed from Bordeaux."]
        ],
        caption: "",
        rows: [
          {
            id: "309-mortar-battery",
            label: "Mortar Battery",
            station: "159th Field Artillery Brigade",
            group: "Wartime organization",
            info: description["309-mortar-battery"],
            stages: [
                {symbol: "US.48.art.co.309", year: "26 Sept 1918", title: "309th Trench Mortar Battery", sub: "Vitrey · France", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        related: ["325-fa", "326-fa", "327-fa"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "Camp Taylor · Kentucky",
        stages: [
          {symbol: "US.48.hq.unit", year: "1917", title: "Division troops", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "84th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Three destinations", "The separate machine gun battalion went to Le Mans. The engineers moved to the Atlantic coast, while the field signal battalion supplied the Signal Corps replacement system."]
        ],
        rows: [],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "325-mg": {
        name: "325th Machine Gun Battalion",
        origin: "Camp Taylor · Kentucky",
        stages: [
          {symbol: "US.48.mg.bn.325", year: "1917", title: "325th Machine Gun Battalion", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "@325-mg", year: "1918", title: "325th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Le Mans", "The separate machine gun battalion accompanied the division and infantry brigade headquarters to Le Mans on 5 November. There the remaining men received new assignments as the Army reduced the division."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "325-mg-a",
            label: "Company A",
            station: "325th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["325-mg-a"],
            stages: [
                {symbol: "@325-mg", year: "1918", title: "325th Machine Gun Battalion", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "325-mg-b",
            label: "Company B",
            station: "325th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["325-mg-a"],
            stages: [
                {symbol: "@325-mg", year: "1918", title: "325th Machine Gun Battalion", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["309-eng", "309-sig"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "309-eng": {
        name: "309th Engineers",
        origin: "Camp Taylor · Kentucky",
        stages: [
          {symbol: "US.48.eng.reg.309", year: "1917", title: "309th Engineers", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "US.48.eng.reg.309", year: "22 Oct 1918", title: "309th Engineers", sub: "Saint-Nazaire · France", ref: source[1]},
          {symbol: "@309-eng", year: "1918", title: "309th Engineers", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.eng.reg.309", year: "1939", title: "309th Engineers", sub: "Indianapolis, IN · Reserve roster", ref: source[3]}
        ],
        body: [
          ["Work at the ports", "The engineers left on 22 October for Saint-Nazaire. They served Base Sections 1 and 5. Some reached New York on 18 July 1919, the last troops of the division to return."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-309-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-309-eng-a"],
            stages: [
                {symbol: "@309-eng", year: "1918", title: "309th Engineers", sub: "Parent unit · 84th Division", ref: source[0]},
                {symbol: "@1-309-eng", year: "1918", title: "1st Battalion", sub: "309th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-309-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-309-eng-a"],
            stages: [
                {symbol: "@309-eng", year: "1918", title: "309th Engineers", sub: "Parent unit · 84th Division", ref: source[0]},
                {symbol: "@1-309-eng", year: "1918", title: "1st Battalion", sub: "309th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-309-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-309-eng-a"],
            stages: [
                {symbol: "@309-eng", year: "1918", title: "309th Engineers", sub: "Parent unit · 84th Division", ref: source[0]},
                {symbol: "@1-309-eng", year: "1918", title: "1st Battalion", sub: "309th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-309-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-309-eng-a"],
            stages: [
                {symbol: "@309-eng", year: "1918", title: "309th Engineers", sub: "Parent unit · 84th Division", ref: source[0]},
                {symbol: "@2-309-eng", year: "1918", title: "2nd Battalion", sub: "309th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-309-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-309-eng-a"],
            stages: [
                {symbol: "@309-eng", year: "1918", title: "309th Engineers", sub: "Parent unit · 84th Division", ref: source[0]},
                {symbol: "@2-309-eng", year: "1918", title: "2nd Battalion", sub: "309th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-309-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-309-eng-a"],
            stages: [
                {symbol: "@309-eng", year: "1918", title: "309th Engineers", sub: "Parent unit · 84th Division", ref: source[0]},
                {symbol: "@2-309-eng", year: "1918", title: "2nd Battalion", sub: "309th Engineers", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["309-eng-train"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[3], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "309-sig": {
        name: "309th Field Signal Battalion",
        origin: "Camp Taylor · Kentucky",
        stages: [
          {symbol: "US.48.sig.bn.309", year: "1917", title: "309th Field Signal Battalion", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "US.48.sig.bn.309", year: "3 Nov 1918", title: "309th Field Signal Battalion", sub: "Cour-Cheverny · France", ref: source[1]},
          {symbol: "@309-sig", year: "1918", title: "309th Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Signal replacements", "The battalion went to the Signal Corps Replacement Depot at Cour-Cheverny on 3 November. It remained separate and sailed on 21 April 1919."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "309-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["309-sig-a"],
            stages: [
                {symbol: "@309-sig", year: "1918", title: "309th Field Signal Battalion", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "309-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["309-sig-b"],
            stages: [
                {symbol: "@309-sig", year: "1918", title: "309th Field Signal Battalion", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "309-sig-c",
            label: "Company C",
            station: "Camp Taylor · Kentucky",
            group: "Signal companies",
            info: description["309-sig-c"],
            history: "Frank Starkey joined from Company E, 333rd Infantry, in October 1917. The former telegrapher later led the 4th Section of Company C at Camp Mills before embarkation.",
            stages: [
                {symbol: "@309-sig", year: "1918", title: "309th Field Signal Battalion", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[5]
          }
        ],
        related: ["325-mg", "309-eng"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[5], "His Story of Bethalto · Frank J. Starkey"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "Camp Taylor · Kentucky",
        stages: [
          {symbol: "US.48.trn.unit", year: "1917", title: "Division trains", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "84th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Separate services", "The trains divided among the artillery camp, port installations, supply districts and medical depots. On 6 January 1919 a small staff from the sanitary train sailed home with the division’s record staff."]
        ],
        rows: [],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "309-mp": {
        name: "309th Train Headquarters and Military Police",
        origin: "Camp Taylor · Kentucky",
        stages: [
          {symbol: "US.48.mp.unit.309", year: "1917", title: "309th Train Headquarters and Military Police", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "@309-mp", year: "1918", title: "309th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Train headquarters", "The train staff and military police originally belonged to the 84th. The Army’s October order kept the trains outside the first reduction to a records staff while infantry and brigade staffs went to Le Mans."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "309-mp-1",
            label: "1st MP Company",
            station: "309th Train Headquarters and Military Police",
            group: "Military police",
            info: description["309-mp-1"],
            stages: [
                {symbol: "@309-mp", year: "1918", title: "309th Train Headquarters and Military Police", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "309-mp-2",
            label: "2nd MP Company",
            station: "309th Train Headquarters and Military Police",
            group: "Military police",
            info: description["309-mp-1"],
            stages: [
                {symbol: "@309-mp", year: "1918", title: "309th Train Headquarters and Military Police", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "309-ammo": {
        name: "309th Ammunition Train",
        origin: "Camp Taylor · Kentucky",
        stages: [
          {symbol: "US.48.ammo.unit.309", year: "1917", title: "309th Ammunition Train", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "US.48.ammo.unit.309", year: "12 Oct 1918", title: "309th Ammunition Train", sub: "Camp de Souge · France", ref: source[0]},
          {symbol: "@309-ammo", year: "1918", title: "309th Ammunition Train", sub: "Division trains", ref: source[0]},
          {symbol: "US.48.ammo.unit.309", year: "1939", title: "309th Ammunition Train", sub: "Fort Wayne, IN · Reserve roster", ref: source[3]}
        ],
        body: [
          ["Ammunition at Camp de Souge", "The train joined the artillery on 12 October and remained at the camp through 25 November. It followed brigade headquarters home in the winter."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "309-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["309-ammo-a"],
            stages: [
                {symbol: "@309-ammo", year: "1918", title: "309th Ammunition Train", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "309-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["309-ammo-a"],
            stages: [
                {symbol: "@309-ammo", year: "1918", title: "309th Ammunition Train", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "309-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["309-ammo-a"],
            stages: [
                {symbol: "@309-ammo", year: "1918", title: "309th Ammunition Train", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "309-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["309-ammo-a"],
            stages: [
                {symbol: "@309-ammo", year: "1918", title: "309th Ammunition Train", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "309-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["309-ammo-e"],
            stages: [
                {symbol: "@309-ammo", year: "1918", title: "309th Ammunition Train", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "309-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["309-ammo-e"],
            stages: [
                {symbol: "@309-ammo", year: "1918", title: "309th Ammunition Train", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "309-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["309-ammo-g"],
            stages: [
                {symbol: "@309-ammo", year: "1918", title: "309th Ammunition Train", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[3], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "309-supply": {
        name: "309th Supply Train",
        origin: "Camp Taylor · Kentucky",
        stages: [
          {symbol: "US.48.sup.unit.309", year: "1917", title: "309th Supply Train", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "US.48.sup.unit.309", year: "8 Nov 1918", title: "309th Supply Train", sub: "Services of Supply", ref: source[0]},
          {symbol: "@309-supply", year: "1918", title: "309th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["District of Paris", "On 8 November the train began separate service with Base Section 6, the Intermediate Section and the District of Paris. Its detachments remained outside the division."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "309-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["309-supply-a"],
            stages: [
                {symbol: "@309-supply", year: "1918", title: "309th Supply Train", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "309-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["309-supply-a"],
            stages: [
                {symbol: "@309-supply", year: "1918", title: "309th Supply Train", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "309-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["309-supply-a"],
            stages: [
                {symbol: "@309-supply", year: "1918", title: "309th Supply Train", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "309-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["309-supply-a"],
            stages: [
                {symbol: "@309-supply", year: "1918", title: "309th Supply Train", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "309-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["309-supply-a"],
            stages: [
                {symbol: "@309-supply", year: "1918", title: "309th Supply Train", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "309-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["309-supply-a"],
            stages: [
                {symbol: "@309-supply", year: "1918", title: "309th Supply Train", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "309-eng-train": {
        name: "309th Engineer Train",
        origin: "Camp Taylor · Kentucky",
        stages: [
          {symbol: "US.48.wagon.unit.309", year: "1917", title: "309th Engineer Train", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "US.48.wagon.unit.309", year: "22 Oct 1918", title: "309th Engineer Train", sub: "Saint-Nazaire · France", ref: source[1]},
          {symbol: "@309-eng-train", year: "1918", title: "309th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Transport for port work", "The train left with the 309th Engineers for Saint-Nazaire on 22 October. The two organizations served the supply system in Base Sections 1 and 5."]
        ],
        caption: "",
        rows: [
          {
            id: "309-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["309-eng-train-train"],
            stages: [
                {symbol: "US.48.wagon.unit.309", year: "22 Oct 1918", title: "309th Engineer Train", sub: "Saint-Nazaire · France", ref: source[1]}
              ],
            ref: source[8]
          }
        ],
        related: ["309-eng"],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "309-san": {
        name: "309th Sanitary Train",
        origin: "Camp Taylor · Kentucky",
        stages: [
          {symbol: "US.48.med.unit.309", year: "1917", title: "309th Sanitary Train", sub: "Camp Taylor · Kentucky", ref: source[6]},
          {symbol: "@309-san", year: "1918", title: "309th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Medical detachments", "Some units moved from Périgueux to Saint-Aignan and Noyers in November. The Army records a further detachment at Joinville from 20 November to 24 December that excluded two hospitals and two ambulance companies."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 336 and Field Hospital 336 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "309-san-amb-333",
            label: "Ambulance Co. 333",
            station: "309th Sanitary Train",
            group: "Ambulance companies",
            info: description["309-san-amb-333"],
            stages: [
                {symbol: "@309-san", year: "1918", title: "309th Sanitary Train", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "309-san-amb-334",
            label: "Ambulance Co. 334",
            station: "309th Sanitary Train",
            group: "Ambulance companies",
            info: description["309-san-amb-333"],
            stages: [
                {symbol: "@309-san", year: "1918", title: "309th Sanitary Train", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "309-san-amb-335",
            label: "Ambulance Co. 335",
            station: "309th Sanitary Train",
            group: "Ambulance companies",
            info: description["309-san-amb-333"],
            stages: [
                {symbol: "@309-san", year: "1918", title: "309th Sanitary Train", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "309-san-amb-336",
            label: "Ambulance Co. 336",
            station: "309th Sanitary Train",
            group: "Ambulance companies",
            info: description["309-san-amb-336"],
            stages: [
                {symbol: "@309-san", year: "1918", title: "309th Sanitary Train", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "309-hosp-fh-333",
            label: "Field Hospital 333",
            station: "309th Sanitary Train",
            group: "Field hospitals",
            info: description["309-hosp-fh-333"],
            stages: [
                {symbol: "@309-san", year: "1918", title: "309th Sanitary Train", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "309-hosp-fh-334",
            label: "Field Hospital 334",
            station: "309th Sanitary Train",
            group: "Field hospitals",
            info: description["309-hosp-fh-333"],
            stages: [
                {symbol: "@309-san", year: "1918", title: "309th Sanitary Train", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "309-hosp-fh-335",
            label: "Field Hospital 335",
            station: "309th Sanitary Train",
            group: "Field hospitals",
            info: description["309-hosp-fh-333"],
            stages: [
                {symbol: "@309-san", year: "1918", title: "309th Sanitary Train", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "309-hosp-fh-336",
            label: "Field Hospital 336",
            station: "309th Sanitary Train",
            group: "Field hospitals",
            info: description["309-hosp-fh-336"],
            stages: [
                {symbol: "@309-san", year: "1918", title: "309th Sanitary Train", sub: "Parent unit · 84th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[6], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"],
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
