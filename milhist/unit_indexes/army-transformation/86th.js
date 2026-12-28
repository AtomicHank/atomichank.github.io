// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=393",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=397",
    /* 2 */ "https://www.goldenarrowresearch.com/wp-content/uploads/2020/05/U.S.-Army-Order-of-Battle-1919-1941.pdf#page=288",
    /* 3 */ "https://www.goldenarrowresearch.com/wp-content/uploads/2020/05/U.S.-Army-Order-of-Battle-1919-1941.pdf#page=289",
    /* 4 */ "https://archive.org/details/officialhistoryo00littrich/page/6/mode/2up",
    /* 5 */ "https://archive.org/details/officialhistoryo00littrich/page/51/mode/2up",
    /* 6 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=669",
    /* 7 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=395",
    /* 8 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 9 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 10 */ "https://www.goldenarrowresearch.com/wp-content/uploads/2020/05/U.S.-Army-Order-of-Battle-1919-1941.pdf#page=366",
    /* 11 */ "https://www.goldenarrowresearch.com/wp-content/uploads/2020/05/U.S.-Army-Order-of-Battle-1919-1941.pdf#page=501",
    /* 12 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 13 */ "https://archive.org/details/officialhistoryo00littrich/page/145/mode/2up",
    /* 14 */ "https://www.goldenarrowresearch.com/wp-content/uploads/2020/05/U.S.-Army-Order-of-Battle-1919-1941.pdf#page=502",
    /* 15 */ "https://archive.org/details/officialhistoryo00littrich/page/52/mode/2up",
    /* 16 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 17 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=671",
    /* 18 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=679",
    /* 19 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=675",
    /* 20 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=677",
    /* 21 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=673",
    /* 22 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=681",
    /* 23 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 24 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "341-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "341-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "341-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-341-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "331-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "331-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-331-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-333-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "311-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "331-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-311-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "311-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "311-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "311-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "311-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "311-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "311-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "311-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "311-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "311-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "311-san-amb-341": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "311-san-amb-344": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "311-hosp-fh-341": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "311-hosp-fh-344": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 86,
    name: "86th Division",
    subtitle: "Black Hawk Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "171st Infantry Brigade", ["341-inf", "342-inf", "332-mg"]],
        ["brigade-2", "172nd Infantry Brigade", ["343-inf", "344-inf", "333-mg"]],
        ["artillery", "161st Field Artillery Brigade", ["331-fa", "332-fa", "333-fa", "311-mortar"]],
        ["troop-title", "Division troops", ["331-mg", "311-eng", "311-sig"]],
        ["trains", "Division trains", ["311-mp", "311-ammo", "311-supply", "311-eng-train", "311-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "171st Brigade", "172nd Brigade", "161st Artillery", "Division troops", "Trains"],
    notes: [
        "The 86th sent most of its infantry and machine gunners to the replacement system. A small staff at Le Mans carried the division’s records home. Several detached units continued working in France.",
        "The convoy entries use the division history’s transport list. When it names a battalion or regiment, the entry identifies that larger formation. The Fort Sheridan companies supplied officers to newly formed National Army units.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Army War College · Operations and detachments"],
        [source[2], "Steven E. Clay · Division headquarters in the Organized Reserve"],
        [source[3], "U.S. Army Order of Battle · 1922 and 1939 stations"],
        [source[4], "Official History of the Eighty-Sixth Division · Fort Sheridan officers"],
        [source[5], "Division history · September convoys, pages 51–52"],
        [source[6], "U.S. Army · 333rd Field Artillery lineage and batteries"],
        [source[7], "Army War College · Formation and movements"],
        [source[8], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Divisions/1918/86ID/patch.png",
    markers: {
      "hq": "../US%20Divisions/1918/86ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/86ID/units/brigade-1.png",
      "341-inf": "../US%20Divisions/1918/86ID/units/341-inf.png",
      "1-341-inf": "../US%20Divisions/1918/86ID/units/1-341.png",
      "2-341-inf": "../US%20Divisions/1918/86ID/units/2-341.png",
      "3-341-inf": "../US%20Divisions/1918/86ID/units/3-341.png",
      "342-inf": "../US%20Divisions/1918/86ID/units/342-inf.png",
      "1-342-inf": "../US%20Divisions/1918/86ID/units/1-342.png",
      "2-342-inf": "../US%20Divisions/1918/86ID/units/2-342.png",
      "3-342-inf": "../US%20Divisions/1918/86ID/units/3-342.png",
      "332-mg": "../US%20Divisions/1918/86ID/units/332-mg.png",
      "brigade-2": "../US%20Divisions/1918/86ID/units/brigade-2.png",
      "343-inf": "../US%20Divisions/1918/86ID/units/343-inf.png",
      "1-343-inf": "../US%20Divisions/1918/86ID/units/1-343.png",
      "2-343-inf": "../US%20Divisions/1918/86ID/units/2-343.png",
      "3-343-inf": "../US%20Divisions/1918/86ID/units/3-343.png",
      "344-inf": "../US%20Divisions/1918/86ID/units/344-inf.png",
      "1-344-inf": "../US%20Divisions/1918/86ID/units/1-344.png",
      "2-344-inf": "../US%20Divisions/1918/86ID/units/2-344.png",
      "3-344-inf": "../US%20Divisions/1918/86ID/units/3-344.png",
      "333-mg": "../US%20Divisions/1918/86ID/units/333-mg.png",
      "artillery": "../US%20Divisions/1918/86ID/units/artillery.png",
      "331-fa": "../US%20Divisions/1918/86ID/units/331-fa.png",
      "1-331-fa": "../US%20Divisions/1918/86ID/units/1-331-fa.png",
      "2-331-fa": "../US%20Divisions/1918/86ID/units/2-331-fa.png",
      "332-fa": "../US%20Divisions/1918/86ID/units/332-fa.png",
      "1-332-fa": "../US%20Divisions/1918/86ID/units/1-332-fa.png",
      "2-332-fa": "../US%20Divisions/1918/86ID/units/2-332-fa.png",
      "333-fa": "../US%20Divisions/1918/86ID/units/333-fa.png",
      "1-333-fa": "../US%20Divisions/1918/86ID/units/1-333-fa.png",
      "2-333-fa": "../US%20Divisions/1918/86ID/units/2-333-fa.png",
      "3-333-fa": "../US%20Divisions/1918/86ID/units/3-333-fa.png",
      "311-mortar": "../US%20Divisions/1918/86ID/units/311-mortar.png",
      "trains": "../US%20Divisions/1918/86ID/units/trains.png",
      "311-mp": "../US%20Divisions/1918/86ID/units/311-mp.png",
      "311-ammo": "../US%20Divisions/1918/86ID/units/311-ammo.png",
      "311-supply": "../US%20Divisions/1918/86ID/units/311-supply.png",
      "311-eng-train": "../US%20Divisions/1918/86ID/units/311-eng-train.png",
      "311-san": "../US%20Divisions/1918/86ID/units/311-san.png",
      "troop-title": "../US%20Divisions/1918/86ID/units/troop-title.png",
      "331-mg": "../US%20Divisions/1918/86ID/units/331-mg.png",
      "311-eng": "../US%20Divisions/1918/86ID/units/311-eng.png",
      "1-311-eng": "../US%20Divisions/1918/86ID/units/1-311-eng.png",
      "2-311-eng": "../US%20Divisions/1918/86ID/units/2-311-eng.png",
      "311-sig": "../US%20Divisions/1918/86ID/units/311-sig.png",
      "hq-troop": "../US%20Divisions/1918/86ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "86th Division",
        origin: "National Army",
        stages: [
          {symbol: "US.48.inf.div.86", year: "5 Aug 1917", title: "National Army", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "US.48.inf.div.86", year: "25 Aug 1917", title: "86th Division", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "@hq", year: "1918", title: "86th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "US.48.inf.div.86", year: "10 Sept 1921", title: "86th Division", sub: "Chicago, IL · Reserve HQ", ref: source[2]}
        ],
        body: [
          ["The Black Hawks", "Maj. Gen. Thomas Barry took command at Camp Grant near Rockford on 25 August. Illinois and Wisconsin supplied the original draft area. After months of transfers, men from Illinois and Minnesota helped bring the division to full strength in August 1918."],
          ["East of Bordeaux", "On 7 and 8 October the 86th sent about 7,500 riflemen to the 2nd Depot Division. Another 1,200 machine gunners followed on 20 October. Nine officers and 107 enlisted men at Le Mans kept the division records. Camp Grant demobilized this group on 30 January 1919."],
          ["1918 order of battle", "The 86th Division’s artillery trained at Le Courneau in October and November 1918. Its trench mortar battery trained separately at Vitrey."]
        ],
        rows: [],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[2], "U.S. Army · Organized Reserve history and stations"],
          [source[5], "Division history · Atlantic transports"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "Camp Grant · Illinois",
        stages: [
          {symbol: "US.48.hq.co.HQ", year: "1917", title: "Headquarters Troop", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "US.48.hq.co.HQ", year: "Sept 1918", title: "Headquarters Troop", sub: "Empress of Asia", ref: source[5]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "86th Division headquarters", ref: source[0]}
        ],
        body: [
          ["Division convoy", "The Headquarters Troop crossed with the division staff aboard Empress of Asia. The ship also carried engineers, their train and the separate machine gun battalion."]
        ],
        caption: "",
        rows: [
          {
            id: "hq-troop-troop",
            label: "HQ Troop",
            station: "Empress of Asia",
            group: "Wartime organization",
            info: description["hq-troop-troop"],
            history: "The troop accompanied division headquarters in the September convoy.",
            stages: [
                {symbol: "US.48.hq.co.HQ", year: "Sept 1918", title: "Headquarters Troop", sub: "Empress of Asia", ref: source[5]}
              ],
            ref: source[5]
          }
        ],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[5], "Division history · Atlantic transports"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "171st Infantry Brigade",
        origin: "Camp Grant · Illinois",
        stages: [
          {symbol: "US.48.inf.bde.171", year: "1917", title: "171st Infantry Brigade", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "US.48.inf.bde.171", year: "Sept 1918", title: "171st Infantry Brigade", sub: "Minnekahda", ref: source[5]},
          {symbol: "@brigade-1", year: "1918", title: "171st Infantry Brigade", sub: "86th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.171", year: "23 Feb 1922", title: "171st Infantry Brigade", sub: "Chicago, IL · Reserve HQ", ref: source[10]}
        ],
        body: [
          ["Minnekahda", "Brigade headquarters sailed with most of the 342nd Infantry. Its two infantry regiments supplied replacements in October and the division’s record staff represented the brigade at Le Mans."],
          ["1918 organization", "341st Infantry, 342nd Infantry and the 332nd Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[5], "Division history · Atlantic transports"],
          [source[10], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "341-inf": {
        name: "341st Infantry",
        origin: "Camp Grant · Illinois",
        stages: [
          {symbol: "US.48.inf.reg.341", year: "1917", title: "341st Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "@341-inf", year: "1918", title: "341st Infantry", sub: "171st Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.341", year: "21 Mar 1922", title: "341st Infantry", sub: "Chicago, IL · Reserve HQ", ref: source[11]}
        ],
        body: [
          ["Fort Sheridan officers", "Training Companies 1 and 2 at Fort Sheridan supplied officers for the 341st at Camp Grant."],
          ["September convoy", "The three battalions sailed on separate vessels. The machine gun and supply companies crossed with the 3rd Battalion."],
          ["Organized Reserve", "The Army reconstituted the 341st on 24 June 1921. Its new headquarters opened in Chicago, IL. The initial battalion headquarters locations, in order, were Chicago for both the 1st and 2nd, and Elgin for the 3rd."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "341-inf-hq",
            label: "HQ Company",
            station: "Canopic · Sept 1918",
            group: "Regimental companies",
            info: description["341-inf-hq"],
            history: "The division history places the 341st Infantry’s Headquarters Company aboard Canopic for the crossing.",
            stages: [
                {symbol: "US.48.inf.reg.341", year: "1917", title: "341st Infantry", sub: "Camp Grant · Illinois", ref: source[7]}
              ],
            ref: source[5]
          },
          {
            id: "341-inf-mg",
            label: "Machine Gun Company",
            station: "Elpenor · Sept 1918",
            group: "Regimental companies",
            info: description["341-inf-mg"],
            history: "The division history places the 341st Infantry’s Machine Gun Company aboard Elpenor for the crossing.",
            stages: [
                {symbol: "US.48.inf.reg.341", year: "1917", title: "341st Infantry", sub: "Camp Grant · Illinois", ref: source[7]}
              ],
            ref: source[5]
          },
          {
            id: "341-inf-supply",
            label: "Supply Company",
            station: "Elpenor · Sept 1918",
            group: "Regimental companies",
            info: description["341-inf-supply"],
            history: "The division history places the 341st Infantry’s Supply Company aboard Elpenor for the crossing.",
            stages: [
                {symbol: "US.48.inf.reg.341", year: "1917", title: "341st Infantry", sub: "Camp Grant · Illinois", ref: source[7]}
              ],
            ref: source[5]
          },
          {
            id: "1-341-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-341-a"],
            stages: [
                {symbol: "US.48.inf.reg.341", year: "1917", title: "341st Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@1-341-inf", year: "1918", title: "1st Battalion", sub: "341st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-341-b",
            label: "Company B",
            station: "Le Mans · France",
            group: "1st Battalion",
            info: description["1-341-a"],
            history: "After the reduction of the division, men of Companies B and C formed Company A of the 3rd Provisional Regiment at Le Mans.",
            stages: [
                {symbol: "US.48.inf.reg.341", year: "1917", title: "341st Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@1-341-inf", year: "1918", title: "1st Battalion", sub: "341st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-341-c",
            label: "Company C",
            station: "Le Mans · France",
            group: "1st Battalion",
            info: description["1-341-a"],
            history: "After the reduction of the division, men of Companies B and C formed Company A of the 3rd Provisional Regiment at Le Mans.",
            stages: [
                {symbol: "US.48.inf.reg.341", year: "1917", title: "341st Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@1-341-inf", year: "1918", title: "1st Battalion", sub: "341st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-341-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-341-a"],
            stages: [
                {symbol: "US.48.inf.reg.341", year: "1917", title: "341st Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@1-341-inf", year: "1918", title: "1st Battalion", sub: "341st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-341-e",
            label: "Company E",
            station: "Canopic · Sept 1918",
            group: "2nd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 2nd Battalion of the 341st Infantry aboard Canopic. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.341", year: "1917", title: "341st Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@2-341-inf", year: "1918", title: "2nd Battalion", sub: "341st Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "2-341-f",
            label: "Company F",
            station: "Canopic · Sept 1918",
            group: "2nd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 2nd Battalion of the 341st Infantry aboard Canopic. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.341", year: "1917", title: "341st Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@2-341-inf", year: "1918", title: "2nd Battalion", sub: "341st Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "2-341-g",
            label: "Company G",
            station: "Canopic · Sept 1918",
            group: "2nd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 2nd Battalion of the 341st Infantry aboard Canopic. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.341", year: "1917", title: "341st Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@2-341-inf", year: "1918", title: "2nd Battalion", sub: "341st Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "2-341-h",
            label: "Company H",
            station: "Canopic · Sept 1918",
            group: "2nd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 2nd Battalion of the 341st Infantry aboard Canopic. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.341", year: "1917", title: "341st Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@2-341-inf", year: "1918", title: "2nd Battalion", sub: "341st Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "3-341-i",
            label: "Company I",
            station: "Elpenor · Sept 1918",
            group: "3rd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 3rd Battalion of the 341st Infantry aboard Elpenor. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.341", year: "1917", title: "341st Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@3-341-inf", year: "1918", title: "3rd Battalion", sub: "341st Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "3-341-k",
            label: "Company K",
            station: "Elpenor · Sept 1918",
            group: "3rd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 3rd Battalion of the 341st Infantry aboard Elpenor. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.341", year: "1917", title: "341st Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@3-341-inf", year: "1918", title: "3rd Battalion", sub: "341st Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "3-341-l",
            label: "Company L",
            station: "Elpenor · Sept 1918",
            group: "3rd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 3rd Battalion of the 341st Infantry aboard Elpenor. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.341", year: "1917", title: "341st Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@3-341-inf", year: "1918", title: "3rd Battalion", sub: "341st Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "3-341-m",
            label: "Company M",
            station: "Elpenor · Sept 1918",
            group: "3rd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 3rd Battalion of the 341st Infantry aboard Elpenor. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.341", year: "1917", title: "341st Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@3-341-inf", year: "1918", title: "3rd Battalion", sub: "341st Infantry", ref: source[0]}
              ],
            ref: source[5]
          }
        ],
        related: ["342-inf", "332-mg"],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[13], "Division history · Companies B and C at Le Mans"],
          [source[5], "Division history · Atlantic transports"],
          [source[4], "Division history · Fort Sheridan assignments"],
          [source[11], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "342-inf": {
        name: "342nd Infantry",
        origin: "Camp Grant · Illinois",
        stages: [
          {symbol: "US.48.inf.reg.342", year: "1917", title: "342nd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "@342-inf", year: "1918", title: "342nd Infantry", sub: "171st Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.342", year: "4 Feb 1922", title: "342nd Infantry", sub: "Chicago, IL · Reserve HQ", ref: source[11]}
        ],
        body: [
          ["Fort Sheridan officers", "Training Companies 3 and 4 at Fort Sheridan supplied officers for the 342nd at Camp Grant."],
          ["September convoy", "The main party sailed with the 171st Brigade staff. The machine gun company crossed separately on Canopic with elements of the 341st."],
          ["Organized Reserve", "The Army reconstituted the 342nd on 24 June 1921. Its new headquarters opened in Chicago, IL. The initial battalion headquarters locations, in order, were Chicago for both the 1st and 2nd, and Kankakee for the 3rd."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "342-inf-hq",
            label: "HQ Company",
            station: "342nd Infantry",
            group: "Regimental companies",
            info: description["341-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.342", year: "1917", title: "342nd Infantry", sub: "Camp Grant · Illinois", ref: source[7]}
              ],
            ref: source[12]
          },
          {
            id: "342-inf-mg",
            label: "Machine Gun Company",
            station: "Canopic · Sept 1918",
            group: "Regimental companies",
            info: description["341-inf-mg"],
            history: "The division history places the 342nd Infantry’s Machine Gun Company aboard Canopic for the crossing.",
            stages: [
                {symbol: "US.48.inf.reg.342", year: "1917", title: "342nd Infantry", sub: "Camp Grant · Illinois", ref: source[7]}
              ],
            ref: source[5]
          },
          {
            id: "342-inf-supply",
            label: "Supply Company",
            station: "342nd Infantry",
            group: "Regimental companies",
            info: description["341-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.342", year: "1917", title: "342nd Infantry", sub: "Camp Grant · Illinois", ref: source[7]}
              ],
            ref: source[12]
          },
          {
            id: "1-342-a",
            label: "Company A",
            station: "Minnekahda · Sept 1918",
            group: "1st Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 1st Battalion of the 342nd Infantry aboard Minnekahda. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.342", year: "1917", title: "342nd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@1-342-inf", year: "1918", title: "1st Battalion", sub: "342nd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "1-342-b",
            label: "Company B",
            station: "Minnekahda · Sept 1918",
            group: "1st Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 1st Battalion of the 342nd Infantry aboard Minnekahda. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.342", year: "1917", title: "342nd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@1-342-inf", year: "1918", title: "1st Battalion", sub: "342nd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "1-342-c",
            label: "Company C",
            station: "Minnekahda · Sept 1918",
            group: "1st Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 1st Battalion of the 342nd Infantry aboard Minnekahda. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.342", year: "1917", title: "342nd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@1-342-inf", year: "1918", title: "1st Battalion", sub: "342nd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "1-342-d",
            label: "Company D",
            station: "Minnekahda · Sept 1918",
            group: "1st Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 1st Battalion of the 342nd Infantry aboard Minnekahda. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.342", year: "1917", title: "342nd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@1-342-inf", year: "1918", title: "1st Battalion", sub: "342nd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "2-342-e",
            label: "Company E",
            station: "Minnekahda · Sept 1918",
            group: "2nd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 2nd Battalion of the 342nd Infantry aboard Minnekahda. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.342", year: "1917", title: "342nd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@2-342-inf", year: "1918", title: "2nd Battalion", sub: "342nd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "2-342-f",
            label: "Company F",
            station: "Minnekahda · Sept 1918",
            group: "2nd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 2nd Battalion of the 342nd Infantry aboard Minnekahda. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.342", year: "1917", title: "342nd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@2-342-inf", year: "1918", title: "2nd Battalion", sub: "342nd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "2-342-g",
            label: "Company G",
            station: "Minnekahda · Sept 1918",
            group: "2nd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 2nd Battalion of the 342nd Infantry aboard Minnekahda. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.342", year: "1917", title: "342nd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@2-342-inf", year: "1918", title: "2nd Battalion", sub: "342nd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "2-342-h",
            label: "Company H",
            station: "Minnekahda · Sept 1918",
            group: "2nd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 2nd Battalion of the 342nd Infantry aboard Minnekahda. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.342", year: "1917", title: "342nd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@2-342-inf", year: "1918", title: "2nd Battalion", sub: "342nd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "3-342-i",
            label: "Company I",
            station: "Minnekahda · Sept 1918",
            group: "3rd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 3rd Battalion of the 342nd Infantry aboard Minnekahda. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.342", year: "1917", title: "342nd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@3-342-inf", year: "1918", title: "3rd Battalion", sub: "342nd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "3-342-k",
            label: "Company K",
            station: "Minnekahda · Sept 1918",
            group: "3rd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 3rd Battalion of the 342nd Infantry aboard Minnekahda. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.342", year: "1917", title: "342nd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@3-342-inf", year: "1918", title: "3rd Battalion", sub: "342nd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "3-342-l",
            label: "Company L",
            station: "Minnekahda · Sept 1918",
            group: "3rd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 3rd Battalion of the 342nd Infantry aboard Minnekahda. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.342", year: "1917", title: "342nd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@3-342-inf", year: "1918", title: "3rd Battalion", sub: "342nd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "3-342-m",
            label: "Company M",
            station: "Minnekahda · Sept 1918",
            group: "3rd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 3rd Battalion of the 342nd Infantry aboard Minnekahda. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.342", year: "1917", title: "342nd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@3-342-inf", year: "1918", title: "3rd Battalion", sub: "342nd Infantry", ref: source[0]}
              ],
            ref: source[5]
          }
        ],
        related: ["341-inf", "332-mg"],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[5], "Division history · Atlantic transports"],
          [source[4], "Division history · Fort Sheridan assignments"],
          [source[11], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "332-mg": {
        name: "332nd Machine Gun Battalion",
        origin: "Camp Grant · Illinois",
        stages: [
          {symbol: "US.48.mg.bn.332", year: "1917", title: "332nd Machine Gun Battalion", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "US.48.mg.bn.332", year: "Sept 1918", title: "332nd Machine Gun Battalion", sub: "Olympic", ref: source[5]},
          {symbol: "@332-mg", year: "1918", title: "332nd Machine Gun Battalion", sub: "171st Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Machine gunners overseas", "Fort Sheridan’s cavalry troop supplied officers. The battalion sailed on 14 September alongside the 333rd and part of the 343rd Infantry."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "332-mg-a",
            label: "Company A",
            station: "332nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["341-inf-mg"],
            stages: [
                {symbol: "@332-mg", year: "1918", title: "332nd Machine Gun Battalion", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "332-mg-b",
            label: "Company B",
            station: "332nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["341-inf-mg"],
            stages: [
                {symbol: "@332-mg", year: "1918", title: "332nd Machine Gun Battalion", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "332-mg-c",
            label: "Company C",
            station: "332nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["341-inf-mg"],
            stages: [
                {symbol: "@332-mg", year: "1918", title: "332nd Machine Gun Battalion", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "332-mg-d",
            label: "Company D",
            station: "332nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["341-inf-mg"],
            stages: [
                {symbol: "@332-mg", year: "1918", title: "332nd Machine Gun Battalion", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["341-inf", "342-inf"],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[5], "Division history · Atlantic transports"],
          [source[4], "Division history · Fort Sheridan assignments"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "172nd Infantry Brigade",
        origin: "Camp Grant · Illinois",
        stages: [
          {symbol: "US.48.inf.bde.172", year: "1917", title: "172nd Infantry Brigade", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "US.48.inf.bde.172", year: "Sept 1918", title: "172nd Infantry Brigade", sub: "Megantic", ref: source[5]},
          {symbol: "@brigade-2", year: "1918", title: "172nd Infantry Brigade", sub: "86th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.172", year: "28 Dec 1921", title: "172nd Infantry Brigade", sub: "Springfield, IL · Reserve HQ", ref: source[10]}
        ],
        body: [
          ["Megantic", "The 172nd staff crossed with headquarters and supporting companies of the 344th Infantry and that regiment’s 3rd Battalion. Its other regiment used two different transports."],
          ["1918 organization", "343rd Infantry, 344th Infantry and the 333rd Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[5], "Division history · Atlantic transports"],
          [source[10], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "343-inf": {
        name: "343rd Infantry",
        origin: "Camp Grant · Illinois",
        stages: [
          {symbol: "US.48.inf.reg.343", year: "1917", title: "343rd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "@343-inf", year: "1918", title: "343rd Infantry", sub: "172nd Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.343", year: "3 Jan 1922", title: "343rd Infantry", sub: "Champaign, IL · Reserve HQ", ref: source[14]}
        ],
        body: [
          ["Fort Sheridan officers", "Training Companies 5 and 6 at Fort Sheridan supplied officers for the 343rd at Camp Grant."],
          ["September convoy", "The 2nd Battalion and regimental staff left on 8 September. After a tour in Canada the 1st Battalion joined the 3rd on Olympic six days later."],
          ["Organized Reserve", "The Army reconstituted the 343rd on 24 June 1921. Its new headquarters opened in Champaign, IL. The initial battalion headquarters locations, in order, were Champaign for the 1st and Minier for both the 2nd and 3rd."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "343-inf-hq",
            label: "HQ Company",
            station: "Agapenor · Sept 1918",
            group: "Regimental companies",
            info: description["341-inf-hq"],
            history: "The division history places the 343rd Infantry’s Headquarters Company aboard Agapenor for the crossing.",
            stages: [
                {symbol: "US.48.inf.reg.343", year: "1917", title: "343rd Infantry", sub: "Camp Grant · Illinois", ref: source[7]}
              ],
            ref: source[5]
          },
          {
            id: "343-inf-mg",
            label: "Machine Gun Company",
            station: "Olympic · Sept 1918",
            group: "Regimental companies",
            info: description["341-inf-mg"],
            history: "The division history places the 343rd Infantry’s Machine Gun Company aboard Olympic for the crossing.",
            stages: [
                {symbol: "US.48.inf.reg.343", year: "1917", title: "343rd Infantry", sub: "Camp Grant · Illinois", ref: source[7]}
              ],
            ref: source[5]
          },
          {
            id: "343-inf-supply",
            label: "Supply Company",
            station: "Agapenor · Sept 1918",
            group: "Regimental companies",
            info: description["341-inf-supply"],
            history: "The division history places the 343rd Infantry’s Supply Company aboard Agapenor for the crossing.",
            stages: [
                {symbol: "US.48.inf.reg.343", year: "1917", title: "343rd Infantry", sub: "Camp Grant · Illinois", ref: source[7]}
              ],
            ref: source[5]
          },
          {
            id: "1-343-a",
            label: "Company A",
            station: "Olympic · Sept 1918",
            group: "1st Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 1st Battalion of the 343rd Infantry aboard Olympic. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.343", year: "1917", title: "343rd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@1-343-inf", year: "1918", title: "1st Battalion", sub: "343rd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "1-343-b",
            label: "Company B",
            station: "Olympic · Sept 1918",
            group: "1st Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 1st Battalion of the 343rd Infantry aboard Olympic. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.343", year: "1917", title: "343rd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@1-343-inf", year: "1918", title: "1st Battalion", sub: "343rd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "1-343-c",
            label: "Company C",
            station: "Olympic · Sept 1918",
            group: "1st Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 1st Battalion of the 343rd Infantry aboard Olympic. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.343", year: "1917", title: "343rd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@1-343-inf", year: "1918", title: "1st Battalion", sub: "343rd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "1-343-d",
            label: "Company D",
            station: "Olympic · Sept 1918",
            group: "1st Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 1st Battalion of the 343rd Infantry aboard Olympic. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.343", year: "1917", title: "343rd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@1-343-inf", year: "1918", title: "1st Battalion", sub: "343rd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "2-343-e",
            label: "Company E",
            station: "Agapenor · Sept 1918",
            group: "2nd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 2nd Battalion of the 343rd Infantry aboard Agapenor. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.343", year: "1917", title: "343rd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@2-343-inf", year: "1918", title: "2nd Battalion", sub: "343rd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "2-343-f",
            label: "Company F",
            station: "Agapenor · Sept 1918",
            group: "2nd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 2nd Battalion of the 343rd Infantry aboard Agapenor. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.343", year: "1917", title: "343rd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@2-343-inf", year: "1918", title: "2nd Battalion", sub: "343rd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "2-343-g",
            label: "Company G",
            station: "Agapenor · Sept 1918",
            group: "2nd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 2nd Battalion of the 343rd Infantry aboard Agapenor. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.343", year: "1917", title: "343rd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@2-343-inf", year: "1918", title: "2nd Battalion", sub: "343rd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "2-343-h",
            label: "Company H",
            station: "Agapenor · Sept 1918",
            group: "2nd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 2nd Battalion of the 343rd Infantry aboard Agapenor. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.343", year: "1917", title: "343rd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@2-343-inf", year: "1918", title: "2nd Battalion", sub: "343rd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "3-343-i",
            label: "Company I",
            station: "Olympic · Sept 1918",
            group: "3rd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 3rd Battalion of the 343rd Infantry aboard Olympic. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.343", year: "1917", title: "343rd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@3-343-inf", year: "1918", title: "3rd Battalion", sub: "343rd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "3-343-k",
            label: "Company K",
            station: "Olympic · Sept 1918",
            group: "3rd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 3rd Battalion of the 343rd Infantry aboard Olympic. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.343", year: "1917", title: "343rd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@3-343-inf", year: "1918", title: "3rd Battalion", sub: "343rd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "3-343-l",
            label: "Company L",
            station: "Olympic · Sept 1918",
            group: "3rd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 3rd Battalion of the 343rd Infantry aboard Olympic. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.343", year: "1917", title: "343rd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@3-343-inf", year: "1918", title: "3rd Battalion", sub: "343rd Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "3-343-m",
            label: "Company M",
            station: "Olympic · Sept 1918",
            group: "3rd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 3rd Battalion of the 343rd Infantry aboard Olympic. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.343", year: "1917", title: "343rd Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@3-343-inf", year: "1918", title: "3rd Battalion", sub: "343rd Infantry", ref: source[0]}
              ],
            ref: source[5]
          }
        ],
        related: ["344-inf", "333-mg"],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[5], "Division history · Atlantic transports"],
          [source[4], "Division history · Fort Sheridan assignments"],
          [source[14], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "344-inf": {
        name: "344th Infantry",
        origin: "Camp Grant · Illinois",
        stages: [
          {symbol: "US.48.inf.reg.344", year: "1917", title: "344th Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "@344-inf", year: "1918", title: "344th Infantry", sub: "172nd Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.344", year: "20 Dec 1921", title: "344th Infantry", sub: "Alton, IL · Reserve HQ", ref: source[14]}
        ],
        body: [
          ["Fort Sheridan officers", "Training Companies 7 and 8 at Fort Sheridan supplied officers for the 344th at Camp Grant."],
          ["September convoy", "The 1st and 2nd Battalions crossed on Northumberland. Megantic carried the 3rd Battalion and the regimental companies with 172nd Brigade headquarters."],
          ["Organized Reserve", "The Army reconstituted the 344th on 24 June 1921. Its new headquarters opened in Alton, IL. The initial battalion headquarters locations, in order, were Collinsville, Olney and Carbondale."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "344-inf-hq",
            label: "HQ Company",
            station: "Megantic · Sept 1918",
            group: "Regimental companies",
            info: description["341-inf-hq"],
            history: "The division history places the 344th Infantry’s Headquarters Company aboard Megantic for the crossing.",
            stages: [
                {symbol: "US.48.inf.reg.344", year: "1917", title: "344th Infantry", sub: "Camp Grant · Illinois", ref: source[7]}
              ],
            ref: source[5]
          },
          {
            id: "344-inf-mg",
            label: "Machine Gun Company",
            station: "Megantic · Sept 1918",
            group: "Regimental companies",
            info: description["341-inf-mg"],
            history: "The division history places the 344th Infantry’s Machine Gun Company aboard Megantic for the crossing.",
            stages: [
                {symbol: "US.48.inf.reg.344", year: "1917", title: "344th Infantry", sub: "Camp Grant · Illinois", ref: source[7]}
              ],
            ref: source[5]
          },
          {
            id: "344-inf-supply",
            label: "Supply Company",
            station: "Megantic · Sept 1918",
            group: "Regimental companies",
            info: description["341-inf-supply"],
            history: "The division history places the 344th Infantry’s Supply Company aboard Megantic for the crossing.",
            stages: [
                {symbol: "US.48.inf.reg.344", year: "1917", title: "344th Infantry", sub: "Camp Grant · Illinois", ref: source[7]}
              ],
            ref: source[5]
          },
          {
            id: "1-344-a",
            label: "Company A",
            station: "Northumberland · Sept 1918",
            group: "1st Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 1st Battalion of the 344th Infantry aboard Northumberland. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.344", year: "1917", title: "344th Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@1-344-inf", year: "1918", title: "1st Battalion", sub: "344th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "1-344-b",
            label: "Company B",
            station: "Northumberland · Sept 1918",
            group: "1st Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 1st Battalion of the 344th Infantry aboard Northumberland. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.344", year: "1917", title: "344th Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@1-344-inf", year: "1918", title: "1st Battalion", sub: "344th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "1-344-c",
            label: "Company C",
            station: "Northumberland · Sept 1918",
            group: "1st Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 1st Battalion of the 344th Infantry aboard Northumberland. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.344", year: "1917", title: "344th Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@1-344-inf", year: "1918", title: "1st Battalion", sub: "344th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "1-344-d",
            label: "Company D",
            station: "Northumberland · Sept 1918",
            group: "1st Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 1st Battalion of the 344th Infantry aboard Northumberland. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.344", year: "1917", title: "344th Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@1-344-inf", year: "1918", title: "1st Battalion", sub: "344th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "2-344-e",
            label: "Company E",
            station: "Northumberland · Sept 1918",
            group: "2nd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 2nd Battalion of the 344th Infantry aboard Northumberland. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.344", year: "1917", title: "344th Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@2-344-inf", year: "1918", title: "2nd Battalion", sub: "344th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "2-344-f",
            label: "Company F",
            station: "Northumberland · Sept 1918",
            group: "2nd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 2nd Battalion of the 344th Infantry aboard Northumberland. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.344", year: "1917", title: "344th Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@2-344-inf", year: "1918", title: "2nd Battalion", sub: "344th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "2-344-g",
            label: "Company G",
            station: "Northumberland · Sept 1918",
            group: "2nd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 2nd Battalion of the 344th Infantry aboard Northumberland. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.344", year: "1917", title: "344th Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@2-344-inf", year: "1918", title: "2nd Battalion", sub: "344th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "2-344-h",
            label: "Company H",
            station: "Northumberland · Sept 1918",
            group: "2nd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 2nd Battalion of the 344th Infantry aboard Northumberland. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.344", year: "1917", title: "344th Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@2-344-inf", year: "1918", title: "2nd Battalion", sub: "344th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "3-344-i",
            label: "Company I",
            station: "Megantic · Sept 1918",
            group: "3rd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 3rd Battalion of the 344th Infantry aboard Megantic. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.344", year: "1917", title: "344th Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@3-344-inf", year: "1918", title: "3rd Battalion", sub: "344th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "3-344-k",
            label: "Company K",
            station: "Megantic · Sept 1918",
            group: "3rd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 3rd Battalion of the 344th Infantry aboard Megantic. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.344", year: "1917", title: "344th Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@3-344-inf", year: "1918", title: "3rd Battalion", sub: "344th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "3-344-l",
            label: "Company L",
            station: "Megantic · Sept 1918",
            group: "3rd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 3rd Battalion of the 344th Infantry aboard Megantic. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.344", year: "1917", title: "344th Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@3-344-inf", year: "1918", title: "3rd Battalion", sub: "344th Infantry", ref: source[0]}
              ],
            ref: source[5]
          },
          {
            id: "3-344-m",
            label: "Company M",
            station: "Megantic · Sept 1918",
            group: "3rd Battalion",
            info: description["1-341-a"],
            history: "The convoy list places the 3rd Battalion of the 344th Infantry aboard Megantic. This company belonged to that battalion.",
            stages: [
                {symbol: "US.48.inf.reg.344", year: "1917", title: "344th Infantry", sub: "Camp Grant · Illinois", ref: source[7]},
                {symbol: "@3-344-inf", year: "1918", title: "3rd Battalion", sub: "344th Infantry", ref: source[0]}
              ],
            ref: source[5]
          }
        ],
        related: ["343-inf", "333-mg"],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[5], "Division history · Atlantic transports"],
          [source[4], "Division history · Fort Sheridan assignments"],
          [source[14], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "333-mg": {
        name: "333rd Machine Gun Battalion",
        origin: "Camp Grant · Illinois",
        stages: [
          {symbol: "US.48.mg.bn.333", year: "1917", title: "333rd Machine Gun Battalion", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "US.48.mg.bn.333", year: "Sept 1918", title: "333rd Machine Gun Battalion", sub: "Olympic", ref: source[5]},
          {symbol: "@333-mg", year: "1918", title: "333rd Machine Gun Battalion", sub: "172nd Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Machine gunners overseas", "On 14 September the battalion left in the same ship as the machine gunners of the 171st Brigade. Both battalions later furnished replacements."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "333-mg-a",
            label: "Company A",
            station: "333rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["341-inf-mg"],
            stages: [
                {symbol: "@333-mg", year: "1918", title: "333rd Machine Gun Battalion", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "333-mg-b",
            label: "Company B",
            station: "333rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["341-inf-mg"],
            stages: [
                {symbol: "@333-mg", year: "1918", title: "333rd Machine Gun Battalion", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "333-mg-c",
            label: "Company C",
            station: "333rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["341-inf-mg"],
            stages: [
                {symbol: "@333-mg", year: "1918", title: "333rd Machine Gun Battalion", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "333-mg-d",
            label: "Company D",
            station: "333rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["341-inf-mg"],
            stages: [
                {symbol: "@333-mg", year: "1918", title: "333rd Machine Gun Battalion", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["343-inf", "344-inf"],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[5], "Division history · Atlantic transports"],
          [source[4], "Division history · Fort Sheridan assignments"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "161st Field Artillery Brigade",
        origin: "Camp Grant · Illinois",
        stages: [
          {symbol: "US.48.art.bde.161", year: "1917", title: "161st Field Artillery Brigade", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "US.48.art.bde.161", year: "May 1918", title: "161st Field Artillery Brigade", sub: "Camp Robinson · Wisconsin", ref: source[7]},
          {symbol: "@artillery", year: "1918", title: "161st Field Artillery Brigade", sub: "86th Division", ref: source[0]},
          {symbol: "US.48.art.bde.161", year: "1939", title: "161st Field Artillery Brigade", sub: "Chicago, IL · Reserve roster", ref: source[3]}
        ],
        body: [
          ["Training in Wisconsin and France", "The brigade went to Camp Robinson, Wisconsin, in May and Camp Mills in September. Brigade headquarters and the 331st sailed aboard Lapland. At Camp Hunt near Le Courneau, the brigade took in the division’s record staff on 27 November."],
          ["1918 organization", "331st Field Artillery, 332nd Field Artillery, 333rd Field Artillery and the 311th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[5], "Division history · Atlantic transports"],
          [source[3], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "331-fa": {
        name: "331st Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.reg.331", year: "1917", title: "331st Field Artillery", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "US.48.art.reg.331", year: "17 Sept 1918", title: "331st Field Artillery", sub: "Lapland", ref: source[15]},
          {symbol: "@331-fa", year: "1918", title: "331st Field Artillery", sub: "75 mm guns · 161st Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.331", year: "1939", title: "331st Field Artillery", sub: "Chicago, IL · Reserve roster", ref: source[3]}
        ],
        body: [
          ["Artillery officers", "The 1st training battery at Fort Sheridan supplied officers to the 331st. The regiment sailed aboard Lapland on 17 September and trained in the Le Courneau area."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "331-fa-hq",
            label: "HQ Company",
            station: "331st Field Artillery",
            group: "Regimental companies",
            info: description["331-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.331", year: "17 Sept 1918", title: "331st Field Artillery", sub: "Lapland", ref: source[15]}
              ],
            ref: source[16]
          },
          {
            id: "331-fa-supply",
            label: "Supply Company",
            station: "331st Field Artillery",
            group: "Regimental companies",
            info: description["331-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.331", year: "17 Sept 1918", title: "331st Field Artillery", sub: "Lapland", ref: source[15]}
              ],
            ref: source[16]
          },
          {
            id: "1-331-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-331-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.331", year: "17 Sept 1918", title: "331st Field Artillery", sub: "Lapland", ref: source[15]},
                {symbol: "@1-331-fa", year: "1918", title: "1st Battalion", sub: "331st Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-331-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-331-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.331", year: "17 Sept 1918", title: "331st Field Artillery", sub: "Lapland", ref: source[15]},
                {symbol: "@1-331-fa", year: "1918", title: "1st Battalion", sub: "331st Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-331-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-331-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.331", year: "17 Sept 1918", title: "331st Field Artillery", sub: "Lapland", ref: source[15]},
                {symbol: "@1-331-fa", year: "1918", title: "1st Battalion", sub: "331st Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-331-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-331-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.331", year: "17 Sept 1918", title: "331st Field Artillery", sub: "Lapland", ref: source[15]},
                {symbol: "@2-331-fa", year: "1918", title: "2nd Battalion", sub: "331st Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-331-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-331-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.331", year: "17 Sept 1918", title: "331st Field Artillery", sub: "Lapland", ref: source[15]},
                {symbol: "@2-331-fa", year: "1918", title: "2nd Battalion", sub: "331st Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-331-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-331-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.331", year: "17 Sept 1918", title: "331st Field Artillery", sub: "Lapland", ref: source[15]},
                {symbol: "@2-331-fa", year: "1918", title: "2nd Battalion", sub: "331st Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        related: ["332-fa", "333-fa", "311-mortar"],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[5], "Division history · Atlantic transports"],
          [source[4], "Division history · Fort Sheridan assignments"],
          [source[3], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[16], "AEF organization tables · 1918"],
          [source[15], "331st Field Artillery · 17 Sept 1918"]
        ]
      },
      "332-fa": {
        name: "332nd Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.reg.332", year: "1917", title: "332nd Field Artillery", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "US.48.art.reg.332", year: "17 Sept 1918", title: "332nd Field Artillery", sub: "Empress of Russia", ref: source[15]},
          {symbol: "@332-fa", year: "1918", title: "332nd Field Artillery", sub: "75 mm guns · 161st Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.332", year: "1939", title: "332nd Field Artillery", sub: "Chicago, IL · Reserve roster", ref: source[3]}
        ],
        body: [
          ["Artillery officers", "The 2nd training battery at Fort Sheridan supplied officers to the 332nd. The regiment sailed aboard Empress of Russia on 17 September and trained in the Le Courneau area."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "332-fa-hq",
            label: "HQ Company",
            station: "332nd Field Artillery",
            group: "Regimental companies",
            info: description["331-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.332", year: "17 Sept 1918", title: "332nd Field Artillery", sub: "Empress of Russia", ref: source[15]}
              ],
            ref: source[16]
          },
          {
            id: "332-fa-supply",
            label: "Supply Company",
            station: "332nd Field Artillery",
            group: "Regimental companies",
            info: description["331-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.332", year: "17 Sept 1918", title: "332nd Field Artillery", sub: "Empress of Russia", ref: source[15]}
              ],
            ref: source[16]
          },
          {
            id: "1-332-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-331-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.332", year: "17 Sept 1918", title: "332nd Field Artillery", sub: "Empress of Russia", ref: source[15]},
                {symbol: "@1-332-fa", year: "1918", title: "1st Battalion", sub: "332nd Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-332-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-331-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.332", year: "17 Sept 1918", title: "332nd Field Artillery", sub: "Empress of Russia", ref: source[15]},
                {symbol: "@1-332-fa", year: "1918", title: "1st Battalion", sub: "332nd Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "1-332-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-331-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.332", year: "17 Sept 1918", title: "332nd Field Artillery", sub: "Empress of Russia", ref: source[15]},
                {symbol: "@1-332-fa", year: "1918", title: "1st Battalion", sub: "332nd Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-332-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-331-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.332", year: "17 Sept 1918", title: "332nd Field Artillery", sub: "Empress of Russia", ref: source[15]},
                {symbol: "@2-332-fa", year: "1918", title: "2nd Battalion", sub: "332nd Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-332-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-331-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.332", year: "17 Sept 1918", title: "332nd Field Artillery", sub: "Empress of Russia", ref: source[15]},
                {symbol: "@2-332-fa", year: "1918", title: "2nd Battalion", sub: "332nd Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-332-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-331-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.332", year: "17 Sept 1918", title: "332nd Field Artillery", sub: "Empress of Russia", ref: source[15]},
                {symbol: "@2-332-fa", year: "1918", title: "2nd Battalion", sub: "332nd Field Artillery", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        related: ["331-fa", "333-fa", "311-mortar"],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[5], "Division history · Atlantic transports"],
          [source[4], "Division history · Fort Sheridan assignments"],
          [source[3], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[16], "AEF organization tables · 1918"],
          [source[15], "332nd Field Artillery · 17 Sept 1918"]
        ]
      },
      "333-fa": {
        name: "333rd Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "US.48.art.reg.333", year: "1917", title: "333rd Field Artillery", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "US.48.art.reg.333", year: "17 Sept 1918", title: "333rd Field Artillery", sub: "Metagama", ref: source[15]},
          {symbol: "@333-fa", year: "1918", title: "333rd Field Artillery", sub: "155 mm howitzers · 161st Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.333", year: "13 Sept 1929", title: "333rd Field Artillery", sub: "Organized Reserve · 86th Division", ref: source[6]}
        ],
        body: [
          ["Artillery officers", "The 3rd training battery at Fort Sheridan supplied officers to the 333rd. The regiment sailed aboard Metagama on 17 September and trained in the Le Courneau area."],
          ["Camp Grant", "The regiment formed from 25 to 29 August 1917, with its 2nd Battalion following in September. The Army demobilized it on 23 January 1919. When the regiment returned to the Organized Reserve, its former B and E batteries exchanged designations."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "333-fa-hq",
            label: "HQ Company",
            station: "333rd Field Artillery",
            group: "Regimental companies",
            info: description["331-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.333", year: "17 Sept 1918", title: "333rd Field Artillery", sub: "Metagama", ref: source[15]}
              ],
            ref: source[16]
          },
          {
            id: "333-fa-supply",
            label: "Supply Company",
            station: "333rd Field Artillery",
            group: "Regimental companies",
            info: description["331-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.333", year: "17 Sept 1918", title: "333rd Field Artillery", sub: "Metagama", ref: source[15]}
              ],
            ref: source[16]
          },
          {
            id: "1-333-fa-a",
            label: "Battery A",
            station: "Camp Grant · Illinois",
            group: "1st Battalion",
            info: description["1-333-fa-a"],
            history: "Battery A formed at Camp Grant in 1917. After demobilization in January 1919 its lineage resumed as Battery A in the Organized Reserve on 13 September 1929.",
            stages: [
                {symbol: "US.48.art.reg.333", year: "29 Aug 1917", title: "333rd Field Artillery", sub: "Camp Grant · Illinois", ref: source[17]}
              ],
            ref: source[17]
          },
          {
            id: "1-333-fa-b",
            label: "Battery B",
            station: "Camp Grant · Illinois",
            group: "1st Battalion",
            info: description["1-333-fa-a"],
            history: "Battery B formed at Camp Grant in 1917. After demobilization in January 1919 its lineage resumed as Battery E in the Organized Reserve on 13 September 1929.",
            stages: [
                {symbol: "US.48.art.reg.333", year: "29 Aug 1917", title: "333rd Field Artillery", sub: "Camp Grant · Illinois", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "2-333-fa-c",
            label: "Battery C",
            station: "Camp Grant · Illinois",
            group: "2nd Battalion",
            info: description["1-333-fa-a"],
            history: "Battery C formed at Camp Grant in 1917. After demobilization in January 1919 its lineage resumed as Battery C in the Organized Reserve on 13 September 1929.",
            stages: [
                {symbol: "US.48.art.reg.333", year: "29 Aug 1917", title: "333rd Field Artillery", sub: "Camp Grant · Illinois", ref: source[19]}
              ],
            ref: source[19]
          },
          {
            id: "2-333-fa-d",
            label: "Battery D",
            station: "Camp Grant · Illinois",
            group: "2nd Battalion",
            info: description["1-333-fa-a"],
            history: "Battery D formed at Camp Grant in 1917. After demobilization in January 1919 its lineage resumed as Battery D in the Organized Reserve on 13 September 1929.",
            stages: [
                {symbol: "US.48.art.reg.333", year: "Sept 1917", title: "333rd Field Artillery", sub: "Camp Grant · Illinois", ref: source[20]}
              ],
            ref: source[20]
          },
          {
            id: "3-333-fa-e",
            label: "Battery E",
            station: "Camp Grant · Illinois",
            group: "3rd Battalion",
            info: description["1-333-fa-a"],
            history: "Battery E formed at Camp Grant in 1917. After demobilization in January 1919 its lineage resumed as Battery B in the Organized Reserve on 13 September 1929.",
            stages: [
                {symbol: "US.48.art.reg.333", year: "Sept 1917", title: "333rd Field Artillery", sub: "Camp Grant · Illinois", ref: source[21]}
              ],
            ref: source[21]
          },
          {
            id: "3-333-fa-f",
            label: "Battery F",
            station: "Camp Grant · Illinois",
            group: "3rd Battalion",
            info: description["1-333-fa-a"],
            history: "Battery F formed at Camp Grant in 1917. After demobilization in January 1919 its lineage resumed as Battery F in the Organized Reserve on 13 September 1929.",
            stages: [
                {symbol: "US.48.art.reg.333", year: "Sept 1917", title: "333rd Field Artillery", sub: "Camp Grant · Illinois", ref: source[22]}
              ],
            ref: source[22]
          }
        ],
        related: ["331-fa", "332-fa", "311-mortar"],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[6], "U.S. Army · Organized Reserve history and stations"],
          [source[17], "Army lineage · Wartime Battery A"],
          [source[18], "Army lineage · Wartime Battery B"],
          [source[19], "Army lineage · Wartime Battery C"],
          [source[20], "Army lineage · Wartime Battery D"],
          [source[21], "Army lineage · Wartime Battery E"],
          [source[22], "Army lineage · Wartime Battery F"],
          [source[5], "Division history · Atlantic transports"],
          [source[4], "Division history · Fort Sheridan assignments"],
          [source[0], "Army War College · Assigned units"],
          [source[16], "AEF organization tables · 1918"],
          [source[15], "333rd Field Artillery · 17 Sept 1918"]
        ]
      },
      "311-mortar": {
        name: "311th Trench Mortar Battery",
        origin: "Camp Grant · Illinois",
        stages: [
          {symbol: "US.48.art.co.311", year: "1917", title: "311th Trench Mortar Battery", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "US.48.art.co.311", year: "4 Oct 1918", title: "311th Trench Mortar Battery", sub: "Vitrey · France", ref: source[0]},
          {symbol: "@311-mortar", year: "1918", title: "311th Trench Mortar Battery", sub: "161st Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Mortar school", "The battery left its brigade for training at Vitrey on 4 October. It remained separate when the artillery at Camp Hunt received the division records."]
        ],
        caption: "",
        rows: [
          {
            id: "311-mortar-battery",
            label: "Mortar Battery",
            station: "161st Field Artillery Brigade",
            group: "Wartime organization",
            info: description["311-mortar-battery"],
            stages: [
                {symbol: "US.48.art.co.311", year: "4 Oct 1918", title: "311th Trench Mortar Battery", sub: "Vitrey · France", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        related: ["331-fa", "332-fa", "333-fa"],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "Camp Grant · Illinois",
        stages: [
          {symbol: "US.48.hq.unit", year: "1917", title: "Division troops", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "86th Division · Support units", ref: source[0]}
        ],
        body: [
          ["The split in France", "The engineers went to Base Section 2, the field signal battalion to a Signal Corps depot and the machine gun battalion to the replacement system. Only a small staff represented the division at Le Mans."]
        ],
        rows: [],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "331-mg": {
        name: "331st Machine Gun Battalion",
        origin: "Camp Grant · Illinois",
        stages: [
          {symbol: "US.48.mg.bn.331", year: "1917", title: "331st Machine Gun Battalion", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "US.48.mg.bn.331", year: "Sept 1918", title: "331st Machine Gun Battalion", sub: "Empress of Asia", ref: source[5]},
          {symbol: "@331-mg", year: "1918", title: "331st Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Machine gunners overseas", "Officers from Fort Sheridan’s 9th Training Company went to the separate machine gun battalion. The men crossed with division headquarters."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "331-mg-a",
            label: "Company A",
            station: "331st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["331-mg-a"],
            stages: [
                {symbol: "@331-mg", year: "1918", title: "331st Machine Gun Battalion", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "331-mg-b",
            label: "Company B",
            station: "331st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["331-mg-a"],
            stages: [
                {symbol: "@331-mg", year: "1918", title: "331st Machine Gun Battalion", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["311-eng", "311-sig"],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[5], "Division history · Atlantic transports"],
          [source[4], "Division history · Fort Sheridan assignments"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "311-eng": {
        name: "311th Engineers",
        origin: "Camp Grant · Illinois",
        stages: [
          {symbol: "US.48.eng.reg.311", year: "1917", title: "311th Engineers", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "US.48.eng.reg.311", year: "19 Oct 1918", title: "311th Engineers", sub: "Bassens · France", ref: source[1]},
          {symbol: "@311-eng", year: "1918", title: "311th Engineers", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.eng.reg.311", year: "1939", title: "311th Engineers", sub: "Chicago, IL · Reserve roster", ref: source[3]}
        ],
        body: [
          ["Base Section 2", "The regiment received engineer officers from Fort Sheridan. Its men crossed with the division staff, then went to Bassens on 19 October. The engineers and their train left Bordeaux on 13 June 1919."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-311-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-311-eng-a"],
            stages: [
                {symbol: "@311-eng", year: "1918", title: "311th Engineers", sub: "Parent unit · 86th Division", ref: source[0]},
                {symbol: "@1-311-eng", year: "1918", title: "1st Battalion", sub: "311th Engineers", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "1-311-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-311-eng-a"],
            stages: [
                {symbol: "@311-eng", year: "1918", title: "311th Engineers", sub: "Parent unit · 86th Division", ref: source[0]},
                {symbol: "@1-311-eng", year: "1918", title: "1st Battalion", sub: "311th Engineers", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "1-311-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-311-eng-a"],
            stages: [
                {symbol: "@311-eng", year: "1918", title: "311th Engineers", sub: "Parent unit · 86th Division", ref: source[0]},
                {symbol: "@1-311-eng", year: "1918", title: "1st Battalion", sub: "311th Engineers", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "2-311-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-311-eng-a"],
            stages: [
                {symbol: "@311-eng", year: "1918", title: "311th Engineers", sub: "Parent unit · 86th Division", ref: source[0]},
                {symbol: "@2-311-eng", year: "1918", title: "2nd Battalion", sub: "311th Engineers", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "2-311-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-311-eng-a"],
            stages: [
                {symbol: "@311-eng", year: "1918", title: "311th Engineers", sub: "Parent unit · 86th Division", ref: source[0]},
                {symbol: "@2-311-eng", year: "1918", title: "2nd Battalion", sub: "311th Engineers", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "2-311-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-311-eng-a"],
            stages: [
                {symbol: "@311-eng", year: "1918", title: "311th Engineers", sub: "Parent unit · 86th Division", ref: source[0]},
                {symbol: "@2-311-eng", year: "1918", title: "2nd Battalion", sub: "311th Engineers", ref: source[0]}
              ],
            ref: source[9]
          }
        ],
        related: ["311-eng-train"],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[5], "Division history · Atlantic transports"],
          [source[4], "Division history · Fort Sheridan assignments"],
          [source[3], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "AEF organization tables · 1918"]
        ]
      },
      "311-sig": {
        name: "311th Field Signal Battalion",
        origin: "Camp Grant · Illinois",
        stages: [
          {symbol: "US.48.sig.bn.311", year: "1917", title: "311th Field Signal Battalion", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "US.48.sig.bn.311", year: "17 Sept 1918", title: "311th Field Signal Battalion", sub: "Empress of Russia", ref: source[15]},
          {symbol: "@311-sig", year: "1918", title: "311th Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Signal Corps depot", "The battalion crossed with the 332nd Field Artillery on Empress of Russia. On 9 November it left for Cour-Cheverny and stayed with the Signal Corps replacement system."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "311-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["311-sig-a"],
            stages: [
                {symbol: "@311-sig", year: "1918", title: "311th Field Signal Battalion", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "311-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["311-sig-b"],
            stages: [
                {symbol: "@311-sig", year: "1918", title: "311th Field Signal Battalion", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "311-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["311-sig-c"],
            stages: [
                {symbol: "@311-sig", year: "1918", title: "311th Field Signal Battalion", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[9]
          }
        ],
        related: ["331-mg", "311-eng"],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[5], "Division history · Atlantic transports"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "AEF organization tables · 1918"],
          [source[15], "311th Field Signal Battalion · 17 Sept 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "Camp Grant · Illinois",
        stages: [
          {symbol: "US.48.trn.unit", year: "1917", title: "Division trains", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "86th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Separate crossings", "The engineers and their train crossed with division headquarters. The ammunition and supply trains came later. Port and depot assignments kept several trains apart from the division on its return."]
        ],
        rows: [],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "311-mp": {
        name: "311th Train Headquarters and Military Police",
        origin: "Camp Grant · Illinois",
        stages: [
          {symbol: "US.48.mp.unit.311", year: "1917", title: "311th Train Headquarters and Military Police", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "US.48.mp.unit.311", year: "17 Sept 1918", title: "311th Train Headquarters and Military Police", sub: "Metagama", ref: source[15]},
          {symbol: "@311-mp", year: "1918", title: "311th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Metagama", "Train headquarters crossed with the 333rd Field Artillery aboard Metagama. The train staff and military police were among the organizations represented by the small group at Le Mans."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "311-mp-1",
            label: "1st MP Company",
            station: "311th Train Headquarters and Military Police",
            group: "Military police",
            info: description["311-mp-1"],
            stages: [
                {symbol: "@311-mp", year: "1918", title: "311th Train Headquarters and Military Police", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "311-mp-2",
            label: "2nd MP Company",
            station: "311th Train Headquarters and Military Police",
            group: "Military police",
            info: description["311-mp-1"],
            stages: [
                {symbol: "@311-mp", year: "1918", title: "311th Train Headquarters and Military Police", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[9]
          }
        ],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[5], "Division history · Atlantic transports"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "AEF organization tables · 1918"],
          [source[15], "311th Train Headquarters and Military Police · 17 Sept 1918"]
        ]
      },
      "311-ammo": {
        name: "311th Ammunition Train",
        origin: "Camp Grant · Illinois",
        stages: [
          {symbol: "US.48.ammo.unit.311", year: "1917", title: "311th Ammunition Train", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "US.48.ammo.unit.311", year: "25 Sept 1918", title: "311th Ammunition Train", sub: "Rhesus", ref: source[15]},
          {symbol: "@311-ammo", year: "1918", title: "311th Ammunition Train", sub: "Division trains", ref: source[0]},
          {symbol: "US.48.ammo.unit.311", year: "1939", title: "311th Ammunition Train", sub: "Chicago, IL · Reserve roster", ref: source[3]}
        ],
        body: [
          ["Rhesus", "The ammunition train sailed on 25 September, eight days after the main artillery convoy. It joined the brigade in the Le Courneau training area."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "311-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["311-ammo-a"],
            stages: [
                {symbol: "@311-ammo", year: "1918", title: "311th Ammunition Train", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "311-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["311-ammo-a"],
            stages: [
                {symbol: "@311-ammo", year: "1918", title: "311th Ammunition Train", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "311-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["311-ammo-a"],
            stages: [
                {symbol: "@311-ammo", year: "1918", title: "311th Ammunition Train", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "311-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["311-ammo-a"],
            stages: [
                {symbol: "@311-ammo", year: "1918", title: "311th Ammunition Train", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "311-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["311-ammo-e"],
            stages: [
                {symbol: "@311-ammo", year: "1918", title: "311th Ammunition Train", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "311-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["311-ammo-e"],
            stages: [
                {symbol: "@311-ammo", year: "1918", title: "311th Ammunition Train", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "311-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["311-ammo-g"],
            stages: [
                {symbol: "@311-ammo", year: "1918", title: "311th Ammunition Train", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[9]
          }
        ],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[5], "Division history · Atlantic transports"],
          [source[3], "U.S. Army · Organized Reserve history and stations"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "AEF organization tables · 1918"],
          [source[15], "311th Ammunition Train · 25 Sept 1918"]
        ]
      },
      "311-supply": {
        name: "311th Supply Train",
        origin: "Camp Grant · Illinois",
        stages: [
          {symbol: "US.48.sup.unit.311", year: "1917", title: "311th Supply Train", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "US.48.sup.unit.311", year: "2 Oct 1918", title: "311th Supply Train", sub: "Aquitania", ref: source[15]},
          {symbol: "@311-supply", year: "1918", title: "311th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Port transport", "The train crossed on Aquitania in October. After Le Mans and La Rochelle, detachments went to Nantes, Saint-Nazaire and Bordeaux."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "311-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["311-supply-a"],
            stages: [
                {symbol: "@311-supply", year: "1918", title: "311th Supply Train", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "311-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["311-supply-a"],
            stages: [
                {symbol: "@311-supply", year: "1918", title: "311th Supply Train", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "311-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["311-supply-a"],
            stages: [
                {symbol: "@311-supply", year: "1918", title: "311th Supply Train", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "311-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["311-supply-a"],
            stages: [
                {symbol: "@311-supply", year: "1918", title: "311th Supply Train", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "311-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["311-supply-a"],
            stages: [
                {symbol: "@311-supply", year: "1918", title: "311th Supply Train", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[9]
          },
          {
            id: "311-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["311-supply-a"],
            stages: [
                {symbol: "@311-supply", year: "1918", title: "311th Supply Train", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[9]
          }
        ],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[5], "Division history · Atlantic transports"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "AEF organization tables · 1918"],
          [source[15], "311th Supply Train · 2 Oct 1918"]
        ]
      },
      "311-eng-train": {
        name: "311th Engineer Train",
        origin: "Camp Grant · Illinois",
        stages: [
          {symbol: "US.48.wagon.unit.311", year: "1917", title: "311th Engineer Train", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "US.48.wagon.unit.311", year: "19 Oct 1918", title: "311th Engineer Train", sub: "Bassens · France", ref: source[1]},
          {symbol: "@311-eng-train", year: "1918", title: "311th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Bassens", "The train crossed on Empress of Asia with the 311th Engineers. On 19 October it accompanied the regiment to Bassens. Both stayed in Base Section 2 into June 1919."]
        ],
        caption: "",
        rows: [
          {
            id: "311-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["311-eng-train-train"],
            stages: [
                {symbol: "US.48.wagon.unit.311", year: "19 Oct 1918", title: "311th Engineer Train", sub: "Bassens · France", ref: source[1]}
              ],
            ref: source[9]
          }
        ],
        related: ["311-eng"],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[5], "Division history · Atlantic transports"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "AEF organization tables · 1918"]
        ]
      },
      "311-san": {
        name: "311th Sanitary Train",
        origin: "Camp Grant · Illinois",
        stages: [
          {symbol: "US.48.med.unit.311", year: "1917", title: "311th Sanitary Train", sub: "Camp Grant · Illinois", ref: source[7]},
          {symbol: "US.48.med.unit.311", year: "17 Sept 1918", title: "311th Sanitary Train", sub: "Nestor", ref: source[15]},
          {symbol: "@311-san", year: "1918", title: "311th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Nestor", "The ambulance and hospital sections sailed in September. On 13 November the sanitary train moved to Saint-Aignan and Noyers, where the 1st Depot Division reduced its strength."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 344 and Field Hospital 344 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "311-san-amb-341",
            label: "Ambulance Co. 341",
            station: "Nestor · Sept 1918",
            group: "Ambulance companies",
            info: description["311-san-amb-341"],
            history: "The convoy list places all four ambulance companies aboard Nestor on 17 September. The sanitary train reached France separately from the infantry.",
            stages: [
                {symbol: "@311-san", year: "1918", title: "311th Sanitary Train", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "311-san-amb-342",
            label: "Ambulance Co. 342",
            station: "Nestor · Sept 1918",
            group: "Ambulance companies",
            info: description["311-san-amb-341"],
            history: "The convoy list places all four ambulance companies aboard Nestor on 17 September. The sanitary train reached France separately from the infantry.",
            stages: [
                {symbol: "@311-san", year: "1918", title: "311th Sanitary Train", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "311-san-amb-343",
            label: "Ambulance Co. 343",
            station: "Nestor · Sept 1918",
            group: "Ambulance companies",
            info: description["311-san-amb-341"],
            history: "The convoy list places all four ambulance companies aboard Nestor on 17 September. The sanitary train reached France separately from the infantry.",
            stages: [
                {symbol: "@311-san", year: "1918", title: "311th Sanitary Train", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "311-san-amb-344",
            label: "Ambulance Co. 344",
            station: "Nestor · Sept 1918",
            group: "Ambulance companies",
            info: description["311-san-amb-344"],
            history: "The convoy list places all four ambulance companies aboard Nestor on 17 September. The sanitary train reached France separately from the infantry.",
            stages: [
                {symbol: "@311-san", year: "1918", title: "311th Sanitary Train", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "311-hosp-fh-341",
            label: "Field Hospital 341",
            station: "Nestor · Sept 1918",
            group: "Field hospitals",
            info: description["311-hosp-fh-341"],
            history: "The convoy list places all four field hospitals aboard Nestor on 17 September. The sanitary train reached France separately from the infantry.",
            stages: [
                {symbol: "@311-san", year: "1918", title: "311th Sanitary Train", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "311-hosp-fh-342",
            label: "Field Hospital 342",
            station: "Nestor · Sept 1918",
            group: "Field hospitals",
            info: description["311-hosp-fh-341"],
            history: "The convoy list places all four field hospitals aboard Nestor on 17 September. The sanitary train reached France separately from the infantry.",
            stages: [
                {symbol: "@311-san", year: "1918", title: "311th Sanitary Train", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "311-hosp-fh-343",
            label: "Field Hospital 343",
            station: "Nestor · Sept 1918",
            group: "Field hospitals",
            info: description["311-hosp-fh-341"],
            history: "The convoy list places all four field hospitals aboard Nestor on 17 September. The sanitary train reached France separately from the infantry.",
            stages: [
                {symbol: "@311-san", year: "1918", title: "311th Sanitary Train", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "311-hosp-fh-344",
            label: "Field Hospital 344",
            station: "Nestor · Sept 1918",
            group: "Field hospitals",
            info: description["311-hosp-fh-344"],
            history: "The convoy list places all four field hospitals aboard Nestor on 17 September. The sanitary train reached France separately from the infantry.",
            stages: [
                {symbol: "@311-san", year: "1918", title: "311th Sanitary Train", sub: "Parent unit · 86th Division", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        links: [
          [source[7], "Army War College · Organization and embarkation"],
          [source[1], "Army War College · Overseas service"],
          [source[5], "Division history · Atlantic transports"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "AEF organization tables · 1918"],
          [source[15], "311th Sanitary Train · 17 Sept 1918"],
          [source[23], "Army Medical Department · Sanitary train organization, chapter IV"]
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
          [source[7], "Army War College · Formation and movements"],
          [source[24], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
