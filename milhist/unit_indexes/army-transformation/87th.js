// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=399",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=403",
    /* 2 */ "https://www.goldenarrowresearch.com/wp-content/uploads/2020/05/U.S.-Army-Order-of-Battle-1919-1941.pdf#page=290",
    /* 3 */ "https://www.goldenarrowresearch.com/wp-content/uploads/2020/05/U.S.-Army-Order-of-Battle-1919-1941.pdf#page=291",
    /* 4 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D101-PURL-gpo113929/pdf/GOVPUB-D101-PURL-gpo113929.pdf#page=839",
    /* 5 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=401",
    /* 6 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 7 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 8 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=402",
    /* 9 */ "https://www.goldenarrowresearch.com/wp-content/uploads/2020/05/U.S.-Army-Order-of-Battle-1919-1941.pdf#page=367",
    /* 10 */ "https://www.goldenarrowresearch.com/wp-content/uploads/2020/05/U.S.-Army-Order-of-Battle-1919-1941.pdf#page=503",
    /* 11 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 12 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D101-PURL-gpo113929/pdf/GOVPUB-D101-PURL-gpo113929.pdf#page=840",
    /* 13 */ "https://www.goldenarrowresearch.com/wp-content/uploads/2020/05/U.S.-Army-Order-of-Battle-1919-1941.pdf#page=504",
    /* 14 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 15 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D101-PURL-gpo113929/pdf/GOVPUB-D101-PURL-gpo113929.pdf#page=841",
    /* 16 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 17 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "345-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "345-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "345-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-345-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "334-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "334-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-334-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-336-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "312-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "334-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-312-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "312-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "312-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "312-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "312-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "312-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "312-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "312-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "312-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "312-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "312-san-amb-345": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "312-san-amb-348": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "312-hosp-fh-345": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "312-hosp-fh-348": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 87,
    name: "87th Division",
    subtitle: "Golden Acorn · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "173rd Infantry Brigade", ["345-inf", "346-inf", "335-mg"]],
        ["brigade-2", "174th Infantry Brigade", ["347-inf", "348-inf", "336-mg"]],
        ["artillery", "162nd Field Artillery Brigade", ["334-fa", "335-fa", "336-fa", "312-mortar"]],
        ["troop-title", "Division troops", ["334-mg", "312-eng", "312-sig"]],
        ["trains", "Division trains", ["312-mp", "312-ammo", "312-supply", "312-eng-train", "312-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "173rd Brigade", "174th Brigade", "162nd Artillery", "Division troops", "Trains"],
    notes: [
        "The entire 87th passed to the Services of Supply in September 1918. Its headquarters remained at Pons while subordinate commands dispersed across western and central France.",
        "Locations from the Army’s station list refer to headquarters. Selected company entries identify eyewitness accounts, letters and company rosters indexed by the Army’s World War I Veterans Survey.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Army War College · Operations and detachments"],
        [source[2], "Steven E. Clay · Division headquarters in the Organized Reserve"],
        [source[3], "U.S. Army Order of Battle · 1922 and 1939 stations"],
        [source[4], "U.S. Army · 87th Division veterans’ papers, pages 806–808"],
        [source[5], "Army War College · Formation and movements"],
        [source[6], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Divisions/1918/87ID/patch.png",
    markers: {
      "hq": "../US%20Divisions/1918/87ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/87ID/units/brigade-1.png",
      "345-inf": "../US%20Divisions/1918/87ID/units/345-inf.png",
      "1-345-inf": "../US%20Divisions/1918/87ID/units/1-345.png",
      "2-345-inf": "../US%20Divisions/1918/87ID/units/2-345.png",
      "3-345-inf": "../US%20Divisions/1918/87ID/units/3-345.png",
      "346-inf": "../US%20Divisions/1918/87ID/units/346-inf.png",
      "1-346-inf": "../US%20Divisions/1918/87ID/units/1-346.png",
      "2-346-inf": "../US%20Divisions/1918/87ID/units/2-346.png",
      "3-346-inf": "../US%20Divisions/1918/87ID/units/3-346.png",
      "335-mg": "../US%20Divisions/1918/87ID/units/335-mg.png",
      "brigade-2": "../US%20Divisions/1918/87ID/units/brigade-2.png",
      "347-inf": "../US%20Divisions/1918/87ID/units/347-inf.png",
      "1-347-inf": "../US%20Divisions/1918/87ID/units/1-347.png",
      "2-347-inf": "../US%20Divisions/1918/87ID/units/2-347.png",
      "3-347-inf": "../US%20Divisions/1918/87ID/units/3-347.png",
      "348-inf": "../US%20Divisions/1918/87ID/units/348-inf.png",
      "1-348-inf": "../US%20Divisions/1918/87ID/units/1-348.png",
      "2-348-inf": "../US%20Divisions/1918/87ID/units/2-348.png",
      "3-348-inf": "../US%20Divisions/1918/87ID/units/3-348.png",
      "336-mg": "../US%20Divisions/1918/87ID/units/336-mg.png",
      "artillery": "../US%20Divisions/1918/87ID/units/artillery.png",
      "334-fa": "../US%20Divisions/1918/87ID/units/334-fa.png",
      "1-334-fa": "../US%20Divisions/1918/87ID/units/1-334-fa.png",
      "2-334-fa": "../US%20Divisions/1918/87ID/units/2-334-fa.png",
      "335-fa": "../US%20Divisions/1918/87ID/units/335-fa.png",
      "1-335-fa": "../US%20Divisions/1918/87ID/units/1-335-fa.png",
      "2-335-fa": "../US%20Divisions/1918/87ID/units/2-335-fa.png",
      "336-fa": "../US%20Divisions/1918/87ID/units/336-fa.png",
      "1-336-fa": "../US%20Divisions/1918/87ID/units/1-336-fa.png",
      "2-336-fa": "../US%20Divisions/1918/87ID/units/2-336-fa.png",
      "3-336-fa": "../US%20Divisions/1918/87ID/units/3-336-fa.png",
      "312-mortar": "../US%20Divisions/1918/87ID/units/312-mortar.png",
      "trains": "../US%20Divisions/1918/87ID/units/trains.png",
      "312-mp": "../US%20Divisions/1918/87ID/units/312-mp.png",
      "312-ammo": "../US%20Divisions/1918/87ID/units/312-ammo.png",
      "312-supply": "../US%20Divisions/1918/87ID/units/312-supply.png",
      "312-eng-train": "../US%20Divisions/1918/87ID/units/312-eng-train.png",
      "312-san": "../US%20Divisions/1918/87ID/units/312-san.png",
      "troop-title": "../US%20Divisions/1918/87ID/units/troop-title.png",
      "334-mg": "../US%20Divisions/1918/87ID/units/334-mg.png",
      "312-eng": "../US%20Divisions/1918/87ID/units/312-eng.png",
      "1-312-eng": "../US%20Divisions/1918/87ID/units/1-312-eng.png",
      "2-312-eng": "../US%20Divisions/1918/87ID/units/2-312-eng.png",
      "312-sig": "../US%20Divisions/1918/87ID/units/312-sig.png",
      "hq-troop": "../US%20Divisions/1918/87ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "87th Division",
        origin: "National Army",
        stages: [
          {symbol: "US.48.inf.div.87", year: "5 Aug 1917", title: "National Army", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "US.48.inf.div.87", year: "25 Aug 1917", title: "87th Division", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "@hq", year: "1918", title: "87th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "US.48.inf.div.87", year: "23 Sept 1921", title: "87th Division", sub: "Jackson, MS · Reserve HQ", ref: source[2]},
          {symbol: "US.48.inf.div.87", year: "14 Oct 1921", title: "87th Division", sub: "New Orleans, LA · Reserve HQ", ref: source[2]}
        ],
        body: [
          ["Camp Pike", "Maj. Gen. Samuel Sturgis took command near Little Rock on 25 August 1917. Alabama, Arkansas, Louisiana and Mississippi formed the original draft area. More than 13,000 men went to three other divisions before December. Later arrivals included men from the Midwest and Northeast."],
          ["A division at work", "The 87th moved through Camp Dix and crossed the Atlantic in August 1918. On 16 September it came under the Services of Supply. Its men guarded depots, escorted convoys, built facilities and handled cargo. Headquarters sailed from Saint-Nazaire on 10 January 1919."],
          ["Organized Reserve", "The Army reconstituted the division on 24 June 1921 and allotted it to Alabama, Louisiana and Mississippi. The staff opened at Jackson and moved to New Orleans three weeks later."],
          ["1918 order of battle", "In September 1918, the 87th Division’s four infantry regiments began work with the Services of Supply. The 346th Infantry served in Base Section 1 and the 348th in Base Section 2."]
        ],
        rows: [],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[2], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "Camp Pike · Arkansas",
        stages: [
          {symbol: "US.48.hq.co.HQ", year: "1917", title: "Headquarters Troop", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "87th Division headquarters", ref: source[0]}
        ],
        body: [
          ["The staff in France", "The troop served headquarters. The staff arrived at Pons on 12 September and moved to Mussy-sur-Seine on 10 November. The itinerary records these stations for headquarters as a whole."]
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
                {symbol: "US.48.hq.co.HQ", year: "1917", title: "Headquarters Troop", sub: "Camp Pike · Arkansas", ref: source[5]}
              ],
            ref: source[7]
          }
        ],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[8], "Army War College · Headquarters stations"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "173rd Infantry Brigade",
        origin: "Camp Pike · Arkansas",
        stages: [
          {symbol: "US.48.inf.bde.173", year: "1917", title: "173rd Infantry Brigade", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "US.48.inf.bde.173", year: "Sept 1918", title: "173rd Infantry Brigade", sub: "Pons · France", ref: source[1]},
          {symbol: "@brigade-1", year: "1918", title: "173rd Infantry Brigade", sub: "87th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.173", year: "30 Jan 1922", title: "173rd Infantry Brigade", sub: "Mobile, AL · Reserve HQ", ref: source[9]}
        ],
        body: [
          ["Headquarters at Pons", "Brigade headquarters remained with division staff when the regiments took up supply work. It left Saint-Nazaire in late December and demobilized on 8 February 1919."],
          ["1918 organization", "345th Infantry, 346th Infantry and the 335th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[9], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "345-inf": {
        name: "345th Infantry",
        origin: "Camp Pike · Arkansas",
        stages: [
          {symbol: "US.48.inf.reg.345", year: "1917", title: "345th Infantry", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "US.48.inf.reg.345", year: "Autumn 1918", title: "345th Infantry", sub: "Gièvres · France", ref: source[1]},
          {symbol: "@345-inf", year: "1918", title: "345th Infantry", sub: "173rd Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.345", year: "12 Dec 1921", title: "345th Infantry", sub: "Birmingham, AL · Reserve HQ", ref: source[10]}
        ],
        body: [
          ["Two supply districts", "The headquarters went to Gièvres. The regiment furnished men to both the Intermediate Section and Base Section 1 from September to December. Its headquarters sailed from Brest at the end of December."],
          ["Organized Reserve", "The Army reconstituted the 345th on 24 June 1921. Its new headquarters opened in Birmingham, AL. The initial battalion headquarters locations, in order, were Jasper, Albany and Gadsden."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "345-inf-hq",
            label: "HQ Company",
            station: "345th Infantry",
            group: "Regimental companies",
            info: description["345-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.345", year: "Autumn 1918", title: "345th Infantry", sub: "Gièvres · France", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "345-inf-mg",
            label: "Machine Gun Company",
            station: "345th Infantry",
            group: "Regimental companies",
            info: description["345-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.345", year: "Autumn 1918", title: "345th Infantry", sub: "Gièvres · France", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "345-inf-supply",
            label: "Supply Company",
            station: "345th Infantry",
            group: "Regimental companies",
            info: description["345-inf-supply"],
            history: "The Army’s veterans survey lists a separate record of the Supply Company’s arrival and departure dates. The catalog leaves the contributor unnamed.",
            stages: [
                {symbol: "US.48.inf.reg.345", year: "Autumn 1918", title: "345th Infantry", sub: "Gièvres · France", ref: source[1]}
              ],
            ref: source[4]
          },
          {
            id: "1-345-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.345", year: "Autumn 1918", title: "345th Infantry", sub: "Gièvres · France", ref: source[1]},
                {symbol: "@1-345-inf", year: "1918", title: "1st Battalion", sub: "345th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-345-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.345", year: "Autumn 1918", title: "345th Infantry", sub: "Gièvres · France", ref: source[1]},
                {symbol: "@1-345-inf", year: "1918", title: "1st Battalion", sub: "345th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-345-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.345", year: "Autumn 1918", title: "345th Infantry", sub: "Gièvres · France", ref: source[1]},
                {symbol: "@1-345-inf", year: "1918", title: "1st Battalion", sub: "345th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-345-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.345", year: "Autumn 1918", title: "345th Infantry", sub: "Gièvres · France", ref: source[1]},
                {symbol: "@1-345-inf", year: "1918", title: "1st Battalion", sub: "345th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-345-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.345", year: "Autumn 1918", title: "345th Infantry", sub: "Gièvres · France", ref: source[1]},
                {symbol: "@2-345-inf", year: "1918", title: "2nd Battalion", sub: "345th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-345-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.345", year: "Autumn 1918", title: "345th Infantry", sub: "Gièvres · France", ref: source[1]},
                {symbol: "@2-345-inf", year: "1918", title: "2nd Battalion", sub: "345th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-345-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.345", year: "Autumn 1918", title: "345th Infantry", sub: "Gièvres · France", ref: source[1]},
                {symbol: "@2-345-inf", year: "1918", title: "2nd Battalion", sub: "345th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-345-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.345", year: "Autumn 1918", title: "345th Infantry", sub: "Gièvres · France", ref: source[1]},
                {symbol: "@2-345-inf", year: "1918", title: "2nd Battalion", sub: "345th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-345-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.345", year: "Autumn 1918", title: "345th Infantry", sub: "Gièvres · France", ref: source[1]},
                {symbol: "@3-345-inf", year: "1918", title: "3rd Battalion", sub: "345th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-345-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.345", year: "Autumn 1918", title: "345th Infantry", sub: "Gièvres · France", ref: source[1]},
                {symbol: "@3-345-inf", year: "1918", title: "3rd Battalion", sub: "345th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-345-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.345", year: "Autumn 1918", title: "345th Infantry", sub: "Gièvres · France", ref: source[1]},
                {symbol: "@3-345-inf", year: "1918", title: "3rd Battalion", sub: "345th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-345-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.345", year: "Autumn 1918", title: "345th Infantry", sub: "Gièvres · France", ref: source[1]},
                {symbol: "@3-345-inf", year: "1918", title: "3rd Battalion", sub: "345th Infantry", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["346-inf", "335-mg"],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[4], "Army veterans survey · 87th Division"],
          [source[10], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "346-inf": {
        name: "346th Infantry",
        origin: "Camp Pike · Arkansas",
        stages: [
          {symbol: "US.48.inf.reg.346", year: "1917", title: "346th Infantry", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "US.48.inf.reg.346", year: "Autumn 1918", title: "346th Infantry", sub: "Montoir · France", ref: source[1]},
          {symbol: "@346-inf", year: "1918", title: "346th Infantry", sub: "173rd Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.346", year: "19 Dec 1921", title: "346th Infantry", sub: "Selma, AL · Reserve HQ", ref: source[10]}
        ],
        body: [
          ["Montoir", "The regiment stayed with Base Section 1 into March 1919, longer than the other infantry regiments. Its men reached Newport News aboard Alaskan on 30 March."],
          ["Organized Reserve", "The Army reconstituted the 346th on 24 June 1921. Its new headquarters opened in Selma, AL. The initial battalion headquarters locations, in order, were Tuscaloosa, Opelika and Mobile."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "346-inf-hq",
            label: "HQ Company",
            station: "346th Infantry",
            group: "Regimental companies",
            info: description["345-inf-hq"],
            history: "Sgt. Francis Grace’s papers include five diaries covering February 1918 to August 1920, official correspondence and a scrapbook. The Army catalog places him in Headquarters Company.",
            stages: [
                {symbol: "US.48.inf.reg.346", year: "Autumn 1918", title: "346th Infantry", sub: "Montoir · France", ref: source[1]}
              ],
            ref: source[4]
          },
          {
            id: "346-inf-mg",
            label: "Machine Gun Company",
            station: "346th Infantry",
            group: "Regimental companies",
            info: description["345-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.346", year: "Autumn 1918", title: "346th Infantry", sub: "Montoir · France", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "346-inf-supply",
            label: "Supply Company",
            station: "346th Infantry",
            group: "Regimental companies",
            info: description["345-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.346", year: "Autumn 1918", title: "346th Infantry", sub: "Montoir · France", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "1-346-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.346", year: "Autumn 1918", title: "346th Infantry", sub: "Montoir · France", ref: source[1]},
                {symbol: "@1-346-inf", year: "1918", title: "1st Battalion", sub: "346th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-346-b",
            label: "Company B",
            station: "1st Battalion · 346th Infantry",
            group: "1st Battalion",
            info: description["1-345-a"],
            history: "The personnel papers of 1st Lt. Frank Hugill include his order to report to the 87th Division, two arrival cards and an officer’s record book.",
            stages: [
                {symbol: "US.48.inf.reg.346", year: "Autumn 1918", title: "346th Infantry", sub: "Montoir · France", ref: source[1]},
                {symbol: "@1-346-inf", year: "1918", title: "1st Battalion", sub: "346th Infantry", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "1-346-c",
            label: "Company C",
            station: "1st Battalion · 346th Infantry",
            group: "1st Battalion",
            info: description["1-345-a"],
            history: "Cpl. Renville Dierks kept a notebook of movements and training. The veterans survey identifies his assignment to Company C.",
            stages: [
                {symbol: "US.48.inf.reg.346", year: "Autumn 1918", title: "346th Infantry", sub: "Montoir · France", ref: source[1]},
                {symbol: "@1-346-inf", year: "1918", title: "1st Battalion", sub: "346th Infantry", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "1-346-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.346", year: "Autumn 1918", title: "346th Infantry", sub: "Montoir · France", ref: source[1]},
                {symbol: "@1-346-inf", year: "1918", title: "1st Battalion", sub: "346th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-346-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.346", year: "Autumn 1918", title: "346th Infantry", sub: "Montoir · France", ref: source[1]},
                {symbol: "@2-346-inf", year: "1918", title: "2nd Battalion", sub: "346th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-346-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.346", year: "Autumn 1918", title: "346th Infantry", sub: "Montoir · France", ref: source[1]},
                {symbol: "@2-346-inf", year: "1918", title: "2nd Battalion", sub: "346th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-346-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.346", year: "Autumn 1918", title: "346th Infantry", sub: "Montoir · France", ref: source[1]},
                {symbol: "@2-346-inf", year: "1918", title: "2nd Battalion", sub: "346th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-346-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.346", year: "Autumn 1918", title: "346th Infantry", sub: "Montoir · France", ref: source[1]},
                {symbol: "@2-346-inf", year: "1918", title: "2nd Battalion", sub: "346th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-346-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.346", year: "Autumn 1918", title: "346th Infantry", sub: "Montoir · France", ref: source[1]},
                {symbol: "@3-346-inf", year: "1918", title: "3rd Battalion", sub: "346th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-346-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.346", year: "Autumn 1918", title: "346th Infantry", sub: "Montoir · France", ref: source[1]},
                {symbol: "@3-346-inf", year: "1918", title: "3rd Battalion", sub: "346th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-346-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.346", year: "Autumn 1918", title: "346th Infantry", sub: "Montoir · France", ref: source[1]},
                {symbol: "@3-346-inf", year: "1918", title: "3rd Battalion", sub: "346th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-346-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.346", year: "Autumn 1918", title: "346th Infantry", sub: "Montoir · France", ref: source[1]},
                {symbol: "@3-346-inf", year: "1918", title: "3rd Battalion", sub: "346th Infantry", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["345-inf", "335-mg"],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[4], "Army veterans survey · 87th Division"],
          [source[10], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "335-mg": {
        name: "335th Machine Gun Battalion",
        origin: "Camp Pike · Arkansas",
        stages: [
          {symbol: "US.48.mg.bn.335", year: "1917", title: "335th Machine Gun Battalion", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "US.48.mg.bn.335", year: "Autumn 1918", title: "335th Machine Gun Battalion", sub: "Angers · France", ref: source[1]},
          {symbol: "@335-mg", year: "1918", title: "335th Machine Gun Battalion", sub: "173rd Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Base Section 1", "The 173rd Brigade’s battalion set up headquarters at Angers. The machine gunners worked for Base Section 1 from September 1918 to February 1919."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "335-mg-a",
            label: "Company A",
            station: "335th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["345-inf-mg"],
            stages: [
                {symbol: "@335-mg", year: "1918", title: "335th Machine Gun Battalion", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "335-mg-b",
            label: "Company B",
            station: "335th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["345-inf-mg"],
            history: "The Army lists Cpl. Jacob Opdahl’s enlistment and discharge papers with letters, draft records and eleven photographs documenting his service.",
            stages: [
                {symbol: "@335-mg", year: "1918", title: "335th Machine Gun Battalion", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "335-mg-c",
            label: "Company C",
            station: "335th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["345-inf-mg"],
            stages: [
                {symbol: "@335-mg", year: "1918", title: "335th Machine Gun Battalion", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "335-mg-d",
            label: "Company D",
            station: "335th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["345-inf-mg"],
            stages: [
                {symbol: "@335-mg", year: "1918", title: "335th Machine Gun Battalion", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["345-inf", "346-inf"],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[12], "Army veterans survey · 87th Division"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "174th Infantry Brigade",
        origin: "Camp Pike · Arkansas",
        stages: [
          {symbol: "US.48.inf.bde.174", year: "1917", title: "174th Infantry Brigade", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "US.48.inf.bde.174", year: "9 Sept 1918", title: "174th Infantry Brigade", sub: "Aboard Persic", ref: source[5]},
          {symbol: "@brigade-2", year: "1918", title: "174th Infantry Brigade", sub: "87th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.174", year: "2 Dec 1921", title: "174th Infantry Brigade", sub: "Shreveport, LA · Reserve HQ", ref: source[9]}
        ],
        body: [
          ["Torpedo attack", "On 9 September a torpedo struck Persic with brigade headquarters and the 1st Battalion, 347th Infantry, aboard. Other vessels took off the troops. The staff later worked at Pons and sailed home in late December."],
          ["1918 organization", "347th Infantry, 348th Infantry and the 336th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[9], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "347-inf": {
        name: "347th Infantry",
        origin: "Camp Pike · Arkansas",
        stages: [
          {symbol: "US.48.inf.reg.347", year: "1917", title: "347th Infantry", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "US.48.inf.reg.347", year: "Autumn 1918", title: "347th Infantry", sub: "Gièvres · France", ref: source[1]},
          {symbol: "@347-inf", year: "1918", title: "347th Infantry", sub: "174th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.347", year: "18 Nov 1921", title: "347th Infantry", sub: "Alexandria, LA · Reserve HQ", ref: source[13]}
        ],
        body: [
          ["Gièvres", "After the 1st Battalion survived the attack on Persic, the regiment worked for the Intermediate Section. It left Brest on 24 December as the first element of the division to sail home."],
          ["Organized Reserve", "The Army reconstituted the 347th on 24 June 1921. Its new headquarters opened in Alexandria, LA. The initial battalion headquarters locations, in order, were New Orleans, Baton Rouge and Shreveport."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "347-inf-hq",
            label: "HQ Company",
            station: "347th Infantry",
            group: "Regimental companies",
            info: description["345-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.347", year: "Autumn 1918", title: "347th Infantry", sub: "Gièvres · France", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "347-inf-mg",
            label: "Machine Gun Company",
            station: "347th Infantry",
            group: "Regimental companies",
            info: description["345-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.347", year: "Autumn 1918", title: "347th Infantry", sub: "Gièvres · France", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "347-inf-supply",
            label: "Supply Company",
            station: "347th Infantry",
            group: "Regimental companies",
            info: description["345-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.347", year: "Autumn 1918", title: "347th Infantry", sub: "Gièvres · France", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "1-347-a",
            label: "Company A",
            station: "Persic · 9 Sept 1918",
            group: "1st Battalion",
            info: description["1-345-a"],
            history: "The 1st Battalion and 174th Brigade staff transferred to other vessels after a torpedo struck Persic on 9 September 1918.",
            stages: [
                {symbol: "US.48.inf.reg.347", year: "Autumn 1918", title: "347th Infantry", sub: "Gièvres · France", ref: source[1]},
                {symbol: "@1-347-inf", year: "1918", title: "1st Battalion", sub: "347th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "1-347-b",
            label: "Company B",
            station: "Persic · 9 Sept 1918",
            group: "1st Battalion",
            info: description["1-345-a"],
            history: "The 1st Battalion and 174th Brigade staff transferred to other vessels after a torpedo struck Persic on 9 September 1918.",
            stages: [
                {symbol: "US.48.inf.reg.347", year: "Autumn 1918", title: "347th Infantry", sub: "Gièvres · France", ref: source[1]},
                {symbol: "@1-347-inf", year: "1918", title: "1st Battalion", sub: "347th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "1-347-c",
            label: "Company C",
            station: "Persic · 9 Sept 1918",
            group: "1st Battalion",
            info: description["1-345-a"],
            history: "The 1st Battalion and 174th Brigade staff transferred to other vessels after a torpedo struck Persic on 9 September 1918. The Army catalog identifies an account by 2nd Lt. Harry Drennan of Company C.",
            stages: [
                {symbol: "US.48.inf.reg.347", year: "Autumn 1918", title: "347th Infantry", sub: "Gièvres · France", ref: source[1]},
                {symbol: "@1-347-inf", year: "1918", title: "1st Battalion", sub: "347th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-347-d",
            label: "Company D",
            station: "Persic · 9 Sept 1918",
            group: "1st Battalion",
            info: description["1-345-a"],
            history: "The 1st Battalion and 174th Brigade staff transferred to other vessels after a torpedo struck Persic on 9 September 1918.",
            stages: [
                {symbol: "US.48.inf.reg.347", year: "Autumn 1918", title: "347th Infantry", sub: "Gièvres · France", ref: source[1]},
                {symbol: "@1-347-inf", year: "1918", title: "1st Battalion", sub: "347th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "2-347-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.347", year: "Autumn 1918", title: "347th Infantry", sub: "Gièvres · France", ref: source[1]},
                {symbol: "@2-347-inf", year: "1918", title: "2nd Battalion", sub: "347th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-347-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.347", year: "Autumn 1918", title: "347th Infantry", sub: "Gièvres · France", ref: source[1]},
                {symbol: "@2-347-inf", year: "1918", title: "2nd Battalion", sub: "347th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-347-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.347", year: "Autumn 1918", title: "347th Infantry", sub: "Gièvres · France", ref: source[1]},
                {symbol: "@2-347-inf", year: "1918", title: "2nd Battalion", sub: "347th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-347-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.347", year: "Autumn 1918", title: "347th Infantry", sub: "Gièvres · France", ref: source[1]},
                {symbol: "@2-347-inf", year: "1918", title: "2nd Battalion", sub: "347th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-347-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.347", year: "Autumn 1918", title: "347th Infantry", sub: "Gièvres · France", ref: source[1]},
                {symbol: "@3-347-inf", year: "1918", title: "3rd Battalion", sub: "347th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-347-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.347", year: "Autumn 1918", title: "347th Infantry", sub: "Gièvres · France", ref: source[1]},
                {symbol: "@3-347-inf", year: "1918", title: "3rd Battalion", sub: "347th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-347-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.347", year: "Autumn 1918", title: "347th Infantry", sub: "Gièvres · France", ref: source[1]},
                {symbol: "@3-347-inf", year: "1918", title: "3rd Battalion", sub: "347th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-347-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.347", year: "Autumn 1918", title: "347th Infantry", sub: "Gièvres · France", ref: source[1]},
                {symbol: "@3-347-inf", year: "1918", title: "3rd Battalion", sub: "347th Infantry", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["348-inf", "336-mg"],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[12], "Army veterans survey · 87th Division"],
          [source[13], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "348-inf": {
        name: "348th Infantry",
        origin: "Camp Pike · Arkansas",
        stages: [
          {symbol: "US.48.inf.reg.348", year: "1917", title: "348th Infantry", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "US.48.inf.reg.348", year: "Autumn 1918", title: "348th Infantry", sub: "Camp Grange-Neuve", ref: source[1]},
          {symbol: "@348-inf", year: "1918", title: "348th Infantry", sub: "174th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.348", year: "18 Nov 1921", title: "348th Infantry", sub: "Columbus, MS · Reserve HQ", ref: source[13]}
        ],
        body: [
          ["Le Havre and Base Section 2", "The 3rd Battalion and Supply Company stopped at Le Havre while most of the division landed in Britain. Regimental headquarters later went to Camp Grange-Neuve for work in Base Section 2 through February 1919."],
          ["Organized Reserve", "The Army reconstituted the 348th on 24 June 1921. Its new headquarters opened in Columbus, MS. The initial battalion headquarters locations, in order, were Moorhead, Meridian and Hattiesburg."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "348-inf-hq",
            label: "HQ Company",
            station: "348th Infantry",
            group: "Regimental companies",
            info: description["345-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.348", year: "Autumn 1918", title: "348th Infantry", sub: "Camp Grange-Neuve", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "348-inf-mg",
            label: "Machine Gun Company",
            station: "348th Infantry",
            group: "Regimental companies",
            info: description["345-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.348", year: "Autumn 1918", title: "348th Infantry", sub: "Camp Grange-Neuve", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "348-inf-supply",
            label: "Supply Company",
            station: "Le Havre · France",
            group: "Regimental companies",
            info: description["345-inf-supply"],
            history: "The overseas movement record names the Supply Company alongside the 3rd Battalion as the elements that stopped at Le Havre.",
            stages: [
                {symbol: "US.48.inf.reg.348", year: "Autumn 1918", title: "348th Infantry", sub: "Camp Grange-Neuve", ref: source[1]}
              ],
            ref: source[5]
          },
          {
            id: "1-348-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.348", year: "Autumn 1918", title: "348th Infantry", sub: "Camp Grange-Neuve", ref: source[1]},
                {symbol: "@1-348-inf", year: "1918", title: "1st Battalion", sub: "348th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-348-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.348", year: "Autumn 1918", title: "348th Infantry", sub: "Camp Grange-Neuve", ref: source[1]},
                {symbol: "@1-348-inf", year: "1918", title: "1st Battalion", sub: "348th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-348-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.348", year: "Autumn 1918", title: "348th Infantry", sub: "Camp Grange-Neuve", ref: source[1]},
                {symbol: "@1-348-inf", year: "1918", title: "1st Battalion", sub: "348th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-348-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.348", year: "Autumn 1918", title: "348th Infantry", sub: "Camp Grange-Neuve", ref: source[1]},
                {symbol: "@1-348-inf", year: "1918", title: "1st Battalion", sub: "348th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-348-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.348", year: "Autumn 1918", title: "348th Infantry", sub: "Camp Grange-Neuve", ref: source[1]},
                {symbol: "@2-348-inf", year: "1918", title: "2nd Battalion", sub: "348th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-348-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.348", year: "Autumn 1918", title: "348th Infantry", sub: "Camp Grange-Neuve", ref: source[1]},
                {symbol: "@2-348-inf", year: "1918", title: "2nd Battalion", sub: "348th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-348-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.348", year: "Autumn 1918", title: "348th Infantry", sub: "Camp Grange-Neuve", ref: source[1]},
                {symbol: "@2-348-inf", year: "1918", title: "2nd Battalion", sub: "348th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-348-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-345-a"],
            stages: [
                {symbol: "US.48.inf.reg.348", year: "Autumn 1918", title: "348th Infantry", sub: "Camp Grange-Neuve", ref: source[1]},
                {symbol: "@2-348-inf", year: "1918", title: "2nd Battalion", sub: "348th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-348-i",
            label: "Company I",
            station: "Le Havre · France",
            group: "3rd Battalion",
            info: description["1-345-a"],
            history: "The 3rd Battalion and regimental Supply Company landed in France separately from the main body’s passage through Britain.",
            stages: [
                {symbol: "US.48.inf.reg.348", year: "Autumn 1918", title: "348th Infantry", sub: "Camp Grange-Neuve", ref: source[1]},
                {symbol: "@3-348-inf", year: "1918", title: "3rd Battalion", sub: "348th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "3-348-k",
            label: "Company K",
            station: "Le Havre · France",
            group: "3rd Battalion",
            info: description["1-345-a"],
            history: "The 3rd Battalion and regimental Supply Company landed in France separately from the main body’s passage through Britain.",
            stages: [
                {symbol: "US.48.inf.reg.348", year: "Autumn 1918", title: "348th Infantry", sub: "Camp Grange-Neuve", ref: source[1]},
                {symbol: "@3-348-inf", year: "1918", title: "3rd Battalion", sub: "348th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "3-348-l",
            label: "Company L",
            station: "Le Havre · France",
            group: "3rd Battalion",
            info: description["1-345-a"],
            history: "The 3rd Battalion and regimental Supply Company landed in France separately from the main body’s passage through Britain.",
            stages: [
                {symbol: "US.48.inf.reg.348", year: "Autumn 1918", title: "348th Infantry", sub: "Camp Grange-Neuve", ref: source[1]},
                {symbol: "@3-348-inf", year: "1918", title: "3rd Battalion", sub: "348th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "3-348-m",
            label: "Company M",
            station: "Le Havre · France",
            group: "3rd Battalion",
            info: description["1-345-a"],
            history: "The 3rd Battalion and regimental Supply Company landed in France separately from the main body’s passage through Britain.",
            stages: [
                {symbol: "US.48.inf.reg.348", year: "Autumn 1918", title: "348th Infantry", sub: "Camp Grange-Neuve", ref: source[1]},
                {symbol: "@3-348-inf", year: "1918", title: "3rd Battalion", sub: "348th Infantry", ref: source[0]}
              ],
            ref: source[5]
          }
        ],
        related: ["347-inf", "336-mg"],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[13], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "336-mg": {
        name: "336th Machine Gun Battalion",
        origin: "Camp Pike · Arkansas",
        stages: [
          {symbol: "US.48.mg.bn.336", year: "1917", title: "336th Machine Gun Battalion", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "US.48.mg.bn.336", year: "Autumn 1918", title: "336th Machine Gun Battalion", sub: "Nantes · France", ref: source[1]},
          {symbol: "@336-mg", year: "1918", title: "336th Machine Gun Battalion", sub: "174th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Base Section 1", "The 174th Brigade’s battalion set up headquarters at Nantes. The machine gunners worked for Base Section 1 from September 1918 to February 1919."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "336-mg-a",
            label: "Company A",
            station: "336th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["345-inf-mg"],
            stages: [
                {symbol: "@336-mg", year: "1918", title: "336th Machine Gun Battalion", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "336-mg-b",
            label: "Company B",
            station: "336th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["345-inf-mg"],
            history: "Sgt. Walter O’Malley’s papers include a Company B roster and eleven letters spanning December 1917 to February 1919.",
            stages: [
                {symbol: "@336-mg", year: "1918", title: "336th Machine Gun Battalion", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "336-mg-c",
            label: "Company C",
            station: "336th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["345-inf-mg"],
            stages: [
                {symbol: "@336-mg", year: "1918", title: "336th Machine Gun Battalion", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "336-mg-d",
            label: "Company D",
            station: "336th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["345-inf-mg"],
            stages: [
                {symbol: "@336-mg", year: "1918", title: "336th Machine Gun Battalion", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["347-inf", "348-inf"],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[12], "Army veterans survey · 87th Division"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "162nd Field Artillery Brigade",
        origin: "Camp Pike · Arkansas",
        stages: [
          {symbol: "US.48.art.bde.162", year: "1917", title: "162nd Field Artillery Brigade", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "US.48.art.bde.162", year: "Autumn 1918", title: "162nd Field Artillery Brigade", sub: "Camp de Souge · France", ref: source[1]},
          {symbol: "@artillery", year: "1918", title: "162nd Field Artillery Brigade", sub: "87th Division", ref: source[0]},
          {symbol: "US.48.art.bde.162", year: "1939", title: "162nd Field Artillery Brigade", sub: "New Orleans, LA · Reserve roster", ref: source[3]}
        ],
        body: [
          ["Supply work at Bordeaux", "On 6 September the field artillery brigade and ammunition train went to the Bordeaux area. Brigade headquarters operated at Camp de Souge and sailed home on 12 February 1919."],
          ["1918 organization", "334th Field Artillery, 335th Field Artillery, 336th Field Artillery and the 312th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[3], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "334-fa": {
        name: "334th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.reg.334", year: "1917", title: "334th Field Artillery", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "US.48.art.reg.334", year: "Autumn 1918", title: "334th Field Artillery", sub: "Camp Baranquine · France", ref: source[1]},
          {symbol: "@334-fa", year: "1918", title: "334th Field Artillery", sub: "75 mm guns · 162nd Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.334", year: "1939", title: "334th Field Artillery", sub: "Birmingham, AL · Reserve roster", ref: source[3]}
        ],
        body: [
          ["Services of Supply", "The 334th established its headquarters at Camp Baranquine. Its parent brigade supplied labor and guards to the base and intermediate sections."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "334-fa-hq",
            label: "HQ Company",
            station: "334th Field Artillery",
            group: "Regimental companies",
            info: description["334-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.334", year: "Autumn 1918", title: "334th Field Artillery", sub: "Camp Baranquine · France", ref: source[1]}
              ],
            ref: source[14]
          },
          {
            id: "334-fa-supply",
            label: "Supply Company",
            station: "334th Field Artillery",
            group: "Regimental companies",
            info: description["334-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.334", year: "Autumn 1918", title: "334th Field Artillery", sub: "Camp Baranquine · France", ref: source[1]}
              ],
            ref: source[14]
          },
          {
            id: "1-334-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-334-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.334", year: "Autumn 1918", title: "334th Field Artillery", sub: "Camp Baranquine · France", ref: source[1]},
                {symbol: "@1-334-fa", year: "1918", title: "1st Battalion", sub: "334th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-334-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-334-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.334", year: "Autumn 1918", title: "334th Field Artillery", sub: "Camp Baranquine · France", ref: source[1]},
                {symbol: "@1-334-fa", year: "1918", title: "1st Battalion", sub: "334th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-334-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-334-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.334", year: "Autumn 1918", title: "334th Field Artillery", sub: "Camp Baranquine · France", ref: source[1]},
                {symbol: "@1-334-fa", year: "1918", title: "1st Battalion", sub: "334th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-334-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-334-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.334", year: "Autumn 1918", title: "334th Field Artillery", sub: "Camp Baranquine · France", ref: source[1]},
                {symbol: "@2-334-fa", year: "1918", title: "2nd Battalion", sub: "334th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-334-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-334-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.334", year: "Autumn 1918", title: "334th Field Artillery", sub: "Camp Baranquine · France", ref: source[1]},
                {symbol: "@2-334-fa", year: "1918", title: "2nd Battalion", sub: "334th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-334-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-334-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.334", year: "Autumn 1918", title: "334th Field Artillery", sub: "Camp Baranquine · France", ref: source[1]},
                {symbol: "@2-334-fa", year: "1918", title: "2nd Battalion", sub: "334th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          }
        ],
        related: ["335-fa", "336-fa", "312-mortar"],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[3], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[14], "AEF organization tables · 1918"]
        ]
      },
      "335-fa": {
        name: "335th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.reg.335", year: "1917", title: "335th Field Artillery", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "US.48.art.reg.335", year: "Autumn 1918", title: "335th Field Artillery", sub: "Montierchaume · France", ref: source[1]},
          {symbol: "@335-fa", year: "1918", title: "335th Field Artillery", sub: "75 mm guns · 162nd Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.335", year: "1939", title: "335th Field Artillery", sub: "Jackson, MS · Reserve roster", ref: source[3]}
        ],
        body: [
          ["Services of Supply", "The 335th headquarters went inland to Montierchaume while the brigade staff worked near Bordeaux. Its reserve headquarters later appeared on the 1939 Mississippi roster."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "335-fa-hq",
            label: "HQ Company",
            station: "335th Field Artillery",
            group: "Regimental companies",
            info: description["334-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.335", year: "Autumn 1918", title: "335th Field Artillery", sub: "Montierchaume · France", ref: source[1]}
              ],
            ref: source[14]
          },
          {
            id: "335-fa-supply",
            label: "Supply Company",
            station: "335th Field Artillery",
            group: "Regimental companies",
            info: description["334-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.335", year: "Autumn 1918", title: "335th Field Artillery", sub: "Montierchaume · France", ref: source[1]}
              ],
            ref: source[14]
          },
          {
            id: "1-335-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-334-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.335", year: "Autumn 1918", title: "335th Field Artillery", sub: "Montierchaume · France", ref: source[1]},
                {symbol: "@1-335-fa", year: "1918", title: "1st Battalion", sub: "335th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-335-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-334-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.335", year: "Autumn 1918", title: "335th Field Artillery", sub: "Montierchaume · France", ref: source[1]},
                {symbol: "@1-335-fa", year: "1918", title: "1st Battalion", sub: "335th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-335-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-334-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.335", year: "Autumn 1918", title: "335th Field Artillery", sub: "Montierchaume · France", ref: source[1]},
                {symbol: "@1-335-fa", year: "1918", title: "1st Battalion", sub: "335th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-335-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-334-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.335", year: "Autumn 1918", title: "335th Field Artillery", sub: "Montierchaume · France", ref: source[1]},
                {symbol: "@2-335-fa", year: "1918", title: "2nd Battalion", sub: "335th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-335-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-334-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.335", year: "Autumn 1918", title: "335th Field Artillery", sub: "Montierchaume · France", ref: source[1]},
                {symbol: "@2-335-fa", year: "1918", title: "2nd Battalion", sub: "335th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-335-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-334-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.335", year: "Autumn 1918", title: "335th Field Artillery", sub: "Montierchaume · France", ref: source[1]},
                {symbol: "@2-335-fa", year: "1918", title: "2nd Battalion", sub: "335th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          }
        ],
        related: ["334-fa", "336-fa", "312-mortar"],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[3], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[14], "AEF organization tables · 1918"]
        ]
      },
      "336-fa": {
        name: "336th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "US.48.art.reg.336", year: "1917", title: "336th Field Artillery", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "US.48.art.reg.336", year: "Autumn 1918", title: "336th Field Artillery", sub: "La Rochelle · France", ref: source[1]},
          {symbol: "@336-fa", year: "1918", title: "336th Field Artillery", sub: "155 mm howitzers · 162nd Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.336", year: "1939", title: "336th Field Artillery", sub: "New Orleans, LA · Reserve roster", ref: source[3]}
        ],
        body: [
          ["Services of Supply", "The 336th established its headquarters at the Atlantic port of La Rochelle. The Army placed the regiment under the same supply assignment as the two light artillery regiments."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "336-fa-hq",
            label: "HQ Company",
            station: "336th Field Artillery",
            group: "Regimental companies",
            info: description["334-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.336", year: "Autumn 1918", title: "336th Field Artillery", sub: "La Rochelle · France", ref: source[1]}
              ],
            ref: source[14]
          },
          {
            id: "336-fa-supply",
            label: "Supply Company",
            station: "336th Field Artillery",
            group: "Regimental companies",
            info: description["334-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.336", year: "Autumn 1918", title: "336th Field Artillery", sub: "La Rochelle · France", ref: source[1]}
              ],
            ref: source[14]
          },
          {
            id: "1-336-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-336-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.336", year: "Autumn 1918", title: "336th Field Artillery", sub: "La Rochelle · France", ref: source[1]},
                {symbol: "@1-336-fa", year: "1918", title: "1st Battalion", sub: "336th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "1-336-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-336-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.336", year: "Autumn 1918", title: "336th Field Artillery", sub: "La Rochelle · France", ref: source[1]},
                {symbol: "@1-336-fa", year: "1918", title: "1st Battalion", sub: "336th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-336-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-336-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.336", year: "Autumn 1918", title: "336th Field Artillery", sub: "La Rochelle · France", ref: source[1]},
                {symbol: "@2-336-fa", year: "1918", title: "2nd Battalion", sub: "336th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-336-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-336-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.336", year: "Autumn 1918", title: "336th Field Artillery", sub: "La Rochelle · France", ref: source[1]},
                {symbol: "@2-336-fa", year: "1918", title: "2nd Battalion", sub: "336th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "3-336-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-336-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.336", year: "Autumn 1918", title: "336th Field Artillery", sub: "La Rochelle · France", ref: source[1]},
                {symbol: "@3-336-fa", year: "1918", title: "3rd Battalion", sub: "336th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "3-336-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-336-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.336", year: "Autumn 1918", title: "336th Field Artillery", sub: "La Rochelle · France", ref: source[1]},
                {symbol: "@3-336-fa", year: "1918", title: "3rd Battalion", sub: "336th Field Artillery", ref: source[0]}
              ],
            ref: source[14]
          }
        ],
        related: ["334-fa", "335-fa", "312-mortar"],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[3], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[14], "AEF organization tables · 1918"]
        ]
      },
      "312-mortar": {
        name: "312th Trench Mortar Battery",
        origin: "Camp Pike · Arkansas",
        stages: [
          {symbol: "US.48.art.co.312", year: "1917", title: "312th Trench Mortar Battery", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "US.48.art.co.312", year: "Autumn 1918", title: "312th Trench Mortar Battery", sub: "Bassens · France", ref: source[1]},
          {symbol: "@312-mortar", year: "1918", title: "312th Trench Mortar Battery", sub: "162nd Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Bassens", "The mortar battery worked at Bassens in the Bordeaux area while brigade headquarters operated at Camp de Souge. These were supply assignments for the artillery."]
        ],
        caption: "",
        rows: [
          {
            id: "312-mortar-battery",
            label: "Mortar Battery",
            station: "162nd Field Artillery Brigade",
            group: "Wartime organization",
            info: description["312-mortar-battery"],
            stages: [
                {symbol: "US.48.art.co.312", year: "Autumn 1918", title: "312th Trench Mortar Battery", sub: "Bassens · France", ref: source[1]}
              ],
            ref: source[14]
          }
        ],
        related: ["334-fa", "335-fa", "336-fa"],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"],
          [source[14], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "Camp Pike · Arkansas",
        stages: [
          {symbol: "US.48.hq.unit", year: "1917", title: "Division troops", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "87th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Three stations", "Savenay held the separate machine gun battalion’s headquarters. Engineers worked from Camp Génicart and the signal battalion from Hennebont. The three commands belonged to different parts of the supply network."]
        ],
        rows: [],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "334-mg": {
        name: "334th Machine Gun Battalion",
        origin: "Camp Pike · Arkansas",
        stages: [
          {symbol: "US.48.mg.bn.334", year: "1917", title: "334th Machine Gun Battalion", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "US.48.mg.bn.334", year: "Autumn 1918", title: "334th Machine Gun Battalion", sub: "Savenay · France", ref: source[1]},
          {symbol: "@334-mg", year: "1918", title: "334th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Base Section 1", "The division’s separate battalion set up headquarters at Savenay. The machine gunners worked for Base Section 1 from September 1918 to February 1919."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "334-mg-a",
            label: "Company A",
            station: "334th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["334-mg-a"],
            stages: [
                {symbol: "@334-mg", year: "1918", title: "334th Machine Gun Battalion", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "334-mg-b",
            label: "Company B",
            station: "334th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["334-mg-a"],
            stages: [
                {symbol: "@334-mg", year: "1918", title: "334th Machine Gun Battalion", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["312-eng", "312-sig"],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "312-eng": {
        name: "312th Engineers",
        origin: "Camp Pike · Arkansas",
        stages: [
          {symbol: "US.48.eng.reg.312", year: "1917", title: "312th Engineers", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "US.48.eng.reg.312", year: "Autumn 1918", title: "312th Engineers", sub: "Camp Génicart · France", ref: source[1]},
          {symbol: "@312-eng", year: "1918", title: "312th Engineers", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.eng.reg.312", year: "1939", title: "312th Engineers", sub: "New Orleans, LA · Reserve roster", ref: source[3]}
        ],
        body: [
          ["Construction and supply", "The regiment and its train worked with Base Sections 2 and 7 from September through June 1919. Headquarters operated at Camp Génicart."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-312-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-312-eng-a"],
            stages: [
                {symbol: "@312-eng", year: "1918", title: "312th Engineers", sub: "Parent unit · 87th Division", ref: source[0]},
                {symbol: "@1-312-eng", year: "1918", title: "1st Battalion", sub: "312th Engineers", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "1-312-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-312-eng-a"],
            stages: [
                {symbol: "@312-eng", year: "1918", title: "312th Engineers", sub: "Parent unit · 87th Division", ref: source[0]},
                {symbol: "@1-312-eng", year: "1918", title: "1st Battalion", sub: "312th Engineers", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "1-312-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-312-eng-a"],
            stages: [
                {symbol: "@312-eng", year: "1918", title: "312th Engineers", sub: "Parent unit · 87th Division", ref: source[0]},
                {symbol: "@1-312-eng", year: "1918", title: "1st Battalion", sub: "312th Engineers", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "2-312-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-312-eng-a"],
            stages: [
                {symbol: "@312-eng", year: "1918", title: "312th Engineers", sub: "Parent unit · 87th Division", ref: source[0]},
                {symbol: "@2-312-eng", year: "1918", title: "2nd Battalion", sub: "312th Engineers", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "2-312-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-312-eng-a"],
            stages: [
                {symbol: "@312-eng", year: "1918", title: "312th Engineers", sub: "Parent unit · 87th Division", ref: source[0]},
                {symbol: "@2-312-eng", year: "1918", title: "2nd Battalion", sub: "312th Engineers", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "2-312-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-312-eng-a"],
            stages: [
                {symbol: "@312-eng", year: "1918", title: "312th Engineers", sub: "Parent unit · 87th Division", ref: source[0]},
                {symbol: "@2-312-eng", year: "1918", title: "2nd Battalion", sub: "312th Engineers", ref: source[0]}
              ],
            ref: source[7]
          }
        ],
        related: ["312-eng-train"],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[3], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "AEF organization tables · 1918"]
        ]
      },
      "312-sig": {
        name: "312th Field Signal Battalion",
        origin: "Camp Pike · Arkansas",
        stages: [
          {symbol: "US.48.sig.bn.312", year: "1917", title: "312th Field Signal Battalion", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "US.48.sig.bn.312", year: "Autumn 1918", title: "312th Field Signal Battalion", sub: "Hennebont · France", ref: source[1]},
          {symbol: "@312-sig", year: "1918", title: "312th Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Base Section 1", "The field signal battalion operated from Hennebont until its service with Base Section 1 ended in March 1919. Walter Read’s papers include a battalion commendation dated 17 October 1918."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "312-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["312-sig-a"],
            stages: [
                {symbol: "@312-sig", year: "1918", title: "312th Field Signal Battalion", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "312-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["312-sig-b"],
            stages: [
                {symbol: "@312-sig", year: "1918", title: "312th Field Signal Battalion", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "312-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["312-sig-c"],
            stages: [
                {symbol: "@312-sig", year: "1918", title: "312th Field Signal Battalion", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          }
        ],
        related: ["334-mg", "312-eng"],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[15], "Army veterans survey · 87th Division"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "Camp Pike · Arkansas",
        stages: [
          {symbol: "US.48.trn.unit", year: "1917", title: "Division trains", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "87th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Staff at Pons", "The train headquarters, police and sanitary staff stayed with division headquarters at Pons. Other train elements dispersed to Camp de Souge, Camp Génicart and Saint-Nazaire."]
        ],
        rows: [],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "312-mp": {
        name: "312th Train Headquarters and Military Police",
        origin: "Camp Pike · Arkansas",
        stages: [
          {symbol: "US.48.mp.unit.312", year: "1917", title: "312th Train Headquarters and Military Police", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "US.48.mp.unit.312", year: "Sept 1918", title: "312th Train Headquarters and Military Police", sub: "Pons · France", ref: source[1]},
          {symbol: "@312-mp", year: "1918", title: "312th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Headquarters party", "The military police and train staff remained at Pons when the division dispersed. On 10 November the headquarters party left for Mussy-sur-Seine and later moved to Foulain and Luzy."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "312-mp-1",
            label: "1st MP Company",
            station: "312th Train Headquarters and Military Police",
            group: "Military police",
            info: description["312-mp-1"],
            stages: [
                {symbol: "@312-mp", year: "1918", title: "312th Train Headquarters and Military Police", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "312-mp-2",
            label: "2nd MP Company",
            station: "312th Train Headquarters and Military Police",
            group: "Military police",
            info: description["312-mp-1"],
            stages: [
                {symbol: "@312-mp", year: "1918", title: "312th Train Headquarters and Military Police", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          }
        ],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "AEF organization tables · 1918"]
        ]
      },
      "312-ammo": {
        name: "312th Ammunition Train",
        origin: "Camp Pike · Arkansas",
        stages: [
          {symbol: "US.48.ammo.unit.312", year: "1917", title: "312th Ammunition Train", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "US.48.ammo.unit.312", year: "Autumn 1918", title: "312th Ammunition Train", sub: "Camp de Souge · France", ref: source[1]},
          {symbol: "@312-ammo", year: "1918", title: "312th Ammunition Train", sub: "Division trains", ref: source[0]},
          {symbol: "US.48.ammo.unit.312", year: "1939", title: "312th Ammunition Train", sub: "Greenville, MS · Reserve roster", ref: source[3]}
        ],
        body: [
          ["Camp de Souge", "The train moved toward Bordeaux with the artillery on 6 September. It worked from the brigade headquarters camp under the Services of Supply."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "312-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["312-ammo-a"],
            stages: [
                {symbol: "@312-ammo", year: "1918", title: "312th Ammunition Train", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "312-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["312-ammo-a"],
            stages: [
                {symbol: "@312-ammo", year: "1918", title: "312th Ammunition Train", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "312-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["312-ammo-a"],
            stages: [
                {symbol: "@312-ammo", year: "1918", title: "312th Ammunition Train", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "312-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["312-ammo-a"],
            stages: [
                {symbol: "@312-ammo", year: "1918", title: "312th Ammunition Train", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "312-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["312-ammo-e"],
            stages: [
                {symbol: "@312-ammo", year: "1918", title: "312th Ammunition Train", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "312-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["312-ammo-e"],
            stages: [
                {symbol: "@312-ammo", year: "1918", title: "312th Ammunition Train", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "312-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["312-ammo-g"],
            stages: [
                {symbol: "@312-ammo", year: "1918", title: "312th Ammunition Train", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          }
        ],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[3], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "AEF organization tables · 1918"]
        ]
      },
      "312-supply": {
        name: "312th Supply Train",
        origin: "Camp Pike · Arkansas",
        stages: [
          {symbol: "US.48.sup.unit.312", year: "1917", title: "312th Supply Train", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "US.48.sup.unit.312", year: "Autumn 1918", title: "312th Supply Train", sub: "Saint-Nazaire · France", ref: source[1]},
          {symbol: "@312-supply", year: "1918", title: "312th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Last to return", "The train worked from Saint-Nazaire for Base Section 1 until July 1919. It reached Newport News on 22 July as the division’s last returning unit."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "312-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["312-supply-a"],
            stages: [
                {symbol: "@312-supply", year: "1918", title: "312th Supply Train", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "312-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["312-supply-a"],
            stages: [
                {symbol: "@312-supply", year: "1918", title: "312th Supply Train", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "312-supply-c",
            label: "Company C",
            station: "312th Supply Train",
            group: "Supply companies",
            info: description["312-supply-a"],
            history: "James C. Jackson’s memoirs and questionnaire describe his military service. The Army’s survey index records his assignment to Company C.",
            stages: [
                {symbol: "@312-supply", year: "1918", title: "312th Supply Train", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "312-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["312-supply-a"],
            stages: [
                {symbol: "@312-supply", year: "1918", title: "312th Supply Train", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "312-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["312-supply-a"],
            stages: [
                {symbol: "@312-supply", year: "1918", title: "312th Supply Train", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "312-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["312-supply-a"],
            stages: [
                {symbol: "@312-supply", year: "1918", title: "312th Supply Train", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          }
        ],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[15], "Army veterans survey · 87th Division"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "AEF organization tables · 1918"]
        ]
      },
      "312-eng-train": {
        name: "312th Engineer Train",
        origin: "Camp Pike · Arkansas",
        stages: [
          {symbol: "US.48.wagon.unit.312", year: "1917", title: "312th Engineer Train", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "US.48.wagon.unit.312", year: "Autumn 1918", title: "312th Engineer Train", sub: "Camp Génicart · France", ref: source[1]},
          {symbol: "@312-eng-train", year: "1918", title: "312th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Transport at Camp Génicart", "The engineers and their train shared a station at Camp Génicart. The train continued to serve the port sections through June 1919, several months after the artillery returned."]
        ],
        caption: "",
        rows: [
          {
            id: "312-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["312-eng-train-train"],
            stages: [
                {symbol: "US.48.wagon.unit.312", year: "Autumn 1918", title: "312th Engineer Train", sub: "Camp Génicart · France", ref: source[1]}
              ],
            ref: source[7]
          }
        ],
        related: ["312-eng"],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "AEF organization tables · 1918"]
        ]
      },
      "312-san": {
        name: "312th Sanitary Train",
        origin: "Camp Pike · Arkansas",
        stages: [
          {symbol: "US.48.med.unit.312", year: "1917", title: "312th Sanitary Train", sub: "Camp Pike · Arkansas", ref: source[5]},
          {symbol: "US.48.med.unit.312", year: "Sept 1918", title: "312th Sanitary Train", sub: "Pons · Train headquarters", ref: source[1]},
          {symbol: "@312-san", year: "1918", title: "312th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Dispersed medical service", "The train’s staff remained at Pons while medical units served Base Sections 1 and 2 and the Intermediate Section through January 1919."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 348 and Field Hospital 348 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "312-san-amb-345",
            label: "Ambulance Co. 345",
            station: "312th Sanitary Train",
            group: "Ambulance companies",
            info: description["312-san-amb-345"],
            stages: [
                {symbol: "@312-san", year: "1918", title: "312th Sanitary Train", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "312-san-amb-346",
            label: "Ambulance Co. 346",
            station: "312th Sanitary Train",
            group: "Ambulance companies",
            info: description["312-san-amb-345"],
            stages: [
                {symbol: "@312-san", year: "1918", title: "312th Sanitary Train", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "312-san-amb-347",
            label: "Ambulance Co. 347",
            station: "312th Sanitary Train",
            group: "Ambulance companies",
            info: description["312-san-amb-345"],
            stages: [
                {symbol: "@312-san", year: "1918", title: "312th Sanitary Train", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "312-san-amb-348",
            label: "Ambulance Co. 348",
            station: "312th Sanitary Train",
            group: "Ambulance companies",
            info: description["312-san-amb-348"],
            stages: [
                {symbol: "@312-san", year: "1918", title: "312th Sanitary Train", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "312-hosp-fh-345",
            label: "Field Hospital 345",
            station: "312th Sanitary Train",
            group: "Field hospitals",
            info: description["312-hosp-fh-345"],
            stages: [
                {symbol: "@312-san", year: "1918", title: "312th Sanitary Train", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "312-hosp-fh-346",
            label: "Field Hospital 346",
            station: "312th Sanitary Train",
            group: "Field hospitals",
            info: description["312-hosp-fh-345"],
            stages: [
                {symbol: "@312-san", year: "1918", title: "312th Sanitary Train", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "312-hosp-fh-347",
            label: "Field Hospital 347",
            station: "312th Sanitary Train",
            group: "Field hospitals",
            info: description["312-hosp-fh-345"],
            stages: [
                {symbol: "@312-san", year: "1918", title: "312th Sanitary Train", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          },
          {
            id: "312-hosp-fh-348",
            label: "Field Hospital 348",
            station: "312th Sanitary Train",
            group: "Field hospitals",
            info: description["312-hosp-fh-348"],
            stages: [
                {symbol: "@312-san", year: "1918", title: "312th Sanitary Train", sub: "Parent unit · 87th Division", ref: source[0]}
              ],
            ref: source[7]
          }
        ],
        links: [
          [source[5], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "AEF organization tables · 1918"],
          [source[16], "Army Medical Department · Sanitary train organization, chapter IV"]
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
          [source[5], "Army War College · Formation and movements"],
          [source[17], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
