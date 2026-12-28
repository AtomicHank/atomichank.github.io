// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=275",
    /* 1 */ "https://www.worldwar1centennial.org/images/official-bulletin/pdf/18-01/2-205-january-11-1918-ww1-official-bulletin.pdf#page=12",
    /* 2 */ "https://mil.wa.gov/asset/5ba41fe34d7a5#page=124",
    /* 3 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/1939-Wash-wm.pdf#page=97",
    /* 4 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/1938-Oregon-wm.pdf#page=28",
    /* 5 */ "https://ndconst.org/_media/refs/1919_legislative_manual.pdf#page=572",
    /* 6 */ "https://oregonnews.uoregon.edu/lccn/sn83025138/1917-03-29/ed-1/seq-11.pdf",
    /* 7 */ "https://www.oregonlegislature.gov/bills_laws/lawsstatutes/2019hcr0001.pdf",
    /* 8 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=267",
    /* 9 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=279",
    /* 10 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=281",
    /* 11 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=277",
    /* 12 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 13 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=283",
    /* 14 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 15 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=353",
    /* 16 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/161st%20Infantry%20Regiment.pdf?ver=FIPfOX73MQ-OzG6CqulbCQ%3D%3D",
    /* 17 */ "https://mil.wa.gov/asset/5ba41fe34d7a5#page=125",
    /* 18 */ "https://mil.wa.gov/asset/5ba41fe34d7a5#page=127",
    /* 19 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 20 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=466",
    /* 21 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/1938-Oregon-wm.pdf#page=73",
    /* 22 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/1938-Oregon-wm.pdf#page=103",
    /* 23 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/1938-Oregon-wm.pdf#page=87",
    /* 24 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/1938-Oregon-wm.pdf#page=220",
    /* 25 */ "https://ndconst.org/_media/refs/1919_legislative_manual.pdf#page=573",
    /* 26 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=354",
    /* 27 */ "https://archive.legmt.gov/content/Publications/sales/2023SessionLaws_VOL3.pdf#page=817",
    /* 28 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=467",
    /* 29 */ "https://www.greatfallshistorymuseum.org/wwi",
    /* 30 */ "https://archives.und.edu/repositories/2/resources/542",
    /* 31 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 32 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/1939-Wash-wm.pdf#page=111",
    /* 33 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/1939-Wash-wm.pdf#page=113",
    /* 34 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=506",
    /* 35 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=507",
    /* 36 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/1938-Oregon-wm.pdf#page=165",
    /* 37 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/1939-Wash-wm.pdf#page=146",
    /* 38 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/1939-Wash-wm.pdf#page=133",
    /* 39 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/1938-Oregon-wm.pdf#page=229",
    /* 40 */ "https://pnwgreatwar.wixsite.com/pnw-great-war/116th-engineer-regt-co-f",
    /* 41 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 42 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "161-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "161-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "161-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-161-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "146-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "146-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-146-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm GPF guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-147-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "116-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "146-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-116-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "116-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "116-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "116-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "116-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "116-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "116-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "116-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "116-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "116-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "116-san-amb-161": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "116-san-amb-164": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "116-hosp-fh-161": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "116-hosp-fh-164": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 41,
    name: "41st Division",
    subtitle: "Sunset Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "81st Infantry Brigade", ["161-inf", "162-inf", "147-mg"]],
        ["brigade-2", "82nd Infantry Brigade", ["163-inf", "164-inf", "148-mg"]],
        ["artillery", "66th Field Artillery Brigade", ["146-fa", "147-fa", "148-fa", "116-mortar"]],
        ["troop-title", "Division troops", ["146-mg", "116-eng", "116-sig"]],
        ["trains", "Division trains", ["116-mp", "116-ammo", "116-supply", "116-eng-train", "116-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "81st Brigade", "82nd Brigade", "66th Artillery", "Division troops", "Trains"],
    notes: [
        "The 41st served as a replacement and training division. The chart shows its assigned organizations. In France the artillery and other detachments often served far from division headquarters.",
        "The 161st’s company rows follow recorded movements in France. The 162nd’s rows use the March 1917 Oregon strength return. Figures from that return describe the state regiment before consolidation.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Official Bulletin · 11 January 1918, page 12"],
        [source[2], "Washington National Guard · Mobilization and 161st Infantry journal"],
        [source[3], "Washington Guard · 1939 historical review"],
        [source[4], "Oregon Guard · 1938 historical review"],
        [source[5], "North Dakota · 1919 legislative manual, pages 447–448"],
        [source[6], "The Morning Oregonian · 3rd Oregon recruiting return"],
        [source[7], "Oregon Legislature · Sunset Division lineage"],
        [source[8], "Army order of battle · Interwar headquarters"],
        [source[9], "Army War College · Training and replacement duty"],
        [source[10], "Army War College · Depot and detached artillery"],
        [source[11], "Army War College · Formation and movements"],
        [source[12], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/d41-division.svg",
    markers: {
      "hq": "../US%20Divisions/1918/41ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/41ID/units/brigade-1.png",
      "161-inf": "../US%20Divisions/1918/41ID/units/161-inf.png",
      "1-161-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20161%20IN%20RGT.png",
      "2-161-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20161%20IN%20RGT.png",
      "3-161-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20161%20IN%20RGT.png",
      "162-inf": "../US%20Divisions/1918/41ID/units/162-inf.png",
      "1-162-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20162%20IN%20RGT.png",
      "2-162-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20162%20IN%20RGT.png",
      "3-162-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20162%20IN%20RGT.png",
      "147-mg": "../US%20Divisions/1918/41ID/units/147-mg.png",
      "brigade-2": "../US%20Divisions/1918/41ID/units/brigade-2.png",
      "163-inf": "../US%20Divisions/1918/41ID/units/163-inf.png",
      "1-163-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20163%20IN%20RGT.png",
      "2-163-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20163%20IN%20RGT.png",
      "3-163-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20163%20IN%20RGT.png",
      "164-inf": "../US%20Divisions/1918/41ID/units/164-inf.png",
      "1-164-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20164%20IN%20RGT.png",
      "2-164-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20164%20IN%20RGT.png",
      "3-164-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20164%20IN%20RGT.png",
      "148-mg": "../US%20Divisions/1918/41ID/units/148-mg.png",
      "artillery": "../US%20Divisions/1918/41ID/units/artillery.png",
      "146-fa": "../US%20Divisions/1918/41ID/units/146-fa.png",
      "1-146-fa": "../US%20Divisions/1918/41ID/units/1-146-fa.png",
      "2-146-fa": "../US%20Divisions/1918/41ID/units/2-146-fa.png",
      "3-146-fa": "../US%20Divisions/1918/41ID/units/3-146-fa.png",
      "147-fa": "../US%20Divisions/1918/41ID/units/147-fa.png",
      "1-147-fa": "../US%20Divisions/1918/41ID/units/1-147-fa.png",
      "2-147-fa": "../US%20Divisions/1918/41ID/units/2-147-fa.png",
      "148-fa": "../US%20Divisions/1918/41ID/units/148-fa.png",
      "1-148-fa": "../US%20Divisions/1918/41ID/units/1-148-fa.png",
      "2-148-fa": "../US%20Divisions/1918/41ID/units/2-148-fa.png",
      "3-148-fa": "../US%20Divisions/1918/41ID/units/3-148-fa.png",
      "116-mortar": "../US%20Divisions/1918/41ID/units/116-mortar.png",
      "trains": "../US%20Divisions/1918/41ID/units/trains.png",
      "116-mp": "../US%20Divisions/1918/41ID/units/116-mp.png",
      "116-ammo": "../US%20Divisions/1918/41ID/units/116-ammo.png",
      "116-supply": "../US%20Divisions/1918/41ID/units/116-supply.png",
      "116-eng-train": "../US%20Divisions/1918/41ID/units/116-eng-train.png",
      "116-san": "../US%20Divisions/1918/41ID/units/116-san.png",
      "troop-title": "../US%20Divisions/1918/41ID/units/troop-title.png",
      "146-mg": "../US%20Divisions/1918/41ID/units/146-mg.png",
      "116-eng": "../US%20Divisions/1918/41ID/units/116-eng.png",
      "1-116-eng": "../US%20Divisions/1918/41ID/units/1-116-eng.png",
      "2-116-eng": "../US%20Divisions/1918/41ID/units/2-116-eng.png",
      "116-sig": "../US%20Divisions/1918/41ID/units/116-sig.png",
      "hq-troop": "../US%20Divisions/1918/41ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "41st Division",
        origin: "Northwestern Guard",
        stages: [
          {symbol: "US.48.inf.unit", year: "18 July 1917", title: "Northwestern Guard", sub: "Initial allocation · Five states", ref: source[11]},
          {symbol: "US.48.inf.div.41", year: "19 Sept 1917", title: "41st Division", sub: "Camp Greene · North Carolina", ref: source[11]},
          {symbol: "@hq", year: "1918", title: "41st Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "OR.48.hq.div.41", year: "3 Jan 1930", title: "41st Division", sub: "Portland · Oregon", ref: source[8]},
          {symbol: "OR.50.inf.bde.41", year: "2019", title: "41st Infantry Brigade Combat Team", sub: "Camp Withycombe · Oregon", ref: source[7]}
        ],
        body: [
          ["Camp Greene", "The original five states were Idaho, Montana, Oregon, Washington and Wyoming. Four other states and the District of Columbia also contributed units. The Army moved the assembly point from Camp Fremont, California, to Charlotte, North Carolina. Maj. Gen. Hunter Liggett took command on 18 September."],
          ["The 1st Depot Division", "The Army designated the 41st as a replacement division on 8 December 1917. At Saint-Aignan and Noyers the staff organized schools, classified arriving soldiers and trained replacements. On 13 July 1918 it became the 1st Depot Division. It forwarded 185,811 replacements during its service in France."],
          ["The Sunset lineage", "On 26 December the Army closed the depot division and reassigned the original units to the 41st. Headquarters demobilized at Camp Dix on 22 February 1919. The division later reorganized in Oregon and eventually became a brigade."],
          ["1918 order of battle", "The 41st Division supplied troops to schools and the Services of Supply in France. Its 66th Field Artillery Brigade fought as corps artillery at Saint-Mihiel."]
        ],
        rows: [],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[9], "Army War College · Training and replacement duty"],
          [source[10], "Army War College · Depot and detached artillery"],
          [source[13], "Army War College · Demobilization"],
          [source[7], "Oregon Legislature · 41st Brigade lineage"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"],
          [source[8], "41st Division · 3 Jan 1930"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "Troop C",
        stages: [
          {symbol: "WA.48.cav.co.C.1", year: "1917", title: "Troop C", sub: "1st Separate Squadron · Washington Cavalry", ref: source[1]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "41st Division headquarters", ref: source[0]}
        ],
        body: [
          ["A squadron splits", "Troop C became the division headquarters troop. Troops A, B and D helped form the train headquarters and military police. The squadron’s machine gun troop contributed to the 147th Machine Gun Battalion."],
          ["In France", "The headquarters troop remained with the reduced I Corps base and training division in January 1918."]
        ],
        caption: "",
        rows: [
          {
            id: "hq-troop-troop",
            label: "HQ Troop",
            station: "Washington Cavalry",
            group: "Wartime organization",
            info: description["hq-troop-troop"],
            history: "Troop C stayed with the division staff as the 41st took up its training mission.",
            stages: [
                {symbol: "WA.48.cav.co.C.1", year: "1917", title: "Troop C", sub: "1st Separate Squadron · Washington Cavalry", ref: source[1]}
              ],
            ref: source[1]
          }
        ],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[2], "Washington Military Department · State assignments"],
          [source[9], "Army War College · Training and replacement duty"],
          [source[10], "Army War College · Depot and detached artillery"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"],
          [source[14], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "81st Infantry Brigade",
        origin: "Headquarters detachments",
        stages: [
          {symbol: "DC+ND.48.hq.co", year: "Sept 1917", title: "Headquarters detachments", sub: "3rd District of Columbia and 2nd North Dakota", ref: source[1]},
          {symbol: "@brigade-1", year: "1918", title: "81st Infantry Brigade", sub: "41st Division", ref: source[0]},
          {symbol: "WA.48.inf.bde.81", year: "23 Feb 1924", title: "81st Infantry Brigade", sub: "Seattle · Washington", ref: source[15]}
        ],
        body: [
          ["Headquarters at Camp Greene", "The headquarters companies of two regiments furnished personnel. North Dakota’s legislative manual identifies two officers from the 2nd North Dakota. Washington and Oregon supplied the brigade’s infantry regiments."],
          ["Brest", "The brigade sailed with division headquarters from Hoboken on 13 December 1917. After service in France the Army demobilized its headquarters at Camp Dix on 3 March 1919."],
          ["1918 organization", "161st Infantry, 162nd Infantry and the 147th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[5], "North Dakota legislative manual · Reassignment table"],
          [source[13], "Army War College · Return"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"],
          [source[15], "81st Infantry Brigade · 23 Feb 1924"]
        ]
      },
      "161-inf": {
        name: "161st Infantry",
        origin: "1st and 2nd Infantry",
        stages: [
          {symbol: "WA.38.inf.reg.1+2", year: "1886–87", title: "1st and 2nd Infantry", sub: "Washington Territorial Militia", ref: source[16]},
          {symbol: "WA.45.inf.reg.1", year: "1898", title: "Washington Volunteers", sub: "Tacoma · Ten companies in the 1st", ref: source[16]},
          {symbol: "WA.45.inf.reg.2", year: "1903–17", title: "2nd Washington Infantry", sub: "Washington National Guard", ref: source[16]},
          {symbol: "@161-inf", year: "1918", title: "161st Infantry", sub: "81st Infantry Brigade", ref: source[0]},
          {symbol: "WA.48.inf.reg.161", year: "1921", title: "161st Infantry", sub: "Spokane · Washington", ref: source[16]}
        ],
        body: [
          ["Across the Cascades", "Washington’s two territorial regiments served on opposite sides of the Cascades. Their companies supplied the 1st Washington Volunteers and an independent battalion in 1898. A consolidation in 1899 produced the 1st Infantry, renumbered the 2nd in 1903."],
          ["September–October 1917", "The 2nd Washington combined with elements of the 3rd District of Columbia. The War Department lists District Companies A through D as contributors. It gives no matching letter for each receiving company."],
          ["A scattered regiment", "Companies took separate assignments on landing at Brest. Washington’s regimental journal records their August marches to three towns in the Loir-et-Cher. On 31 August the 161st absorbed the 1st Training Regiment."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "161-inf-hq",
            label: "HQ Company",
            station: "Pontlevoy · France",
            group: "Regimental companies",
            info: description["161-inf-hq"],
            history: "The regimental journal places Headquarters Company at Villey-sur-Tille during the initial dispersal. On 29 Aug 1918 it marched to Pontlevoy. These are wartime stations.",
            stages: [
                {symbol: "US.48.hq.co..161", year: "Winter 1917–18", title: "Headquarters Company", sub: "Villey-sur-Tille", ref: source[17]},
                {symbol: "US.48.hq.co..161", year: "29 Aug 1918", title: "Headquarters Company", sub: "Pontlevoy · Loir-et-Cher", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "161-inf-mg",
            label: "Machine Gun Company",
            station: "Pontlevoy · France",
            group: "Regimental companies",
            info: description["161-inf-mg"],
            history: "The regimental journal places Machine Gun Company at Neufchâteau during the initial dispersal. On 29 Aug 1918 it marched to Pontlevoy. These are wartime stations.",
            stages: [
                {symbol: "US.48.mg.co..161", year: "Winter 1917–18", title: "Machine Gun Company", sub: "Neufchâteau", ref: source[17]},
                {symbol: "US.48.mg.co..161", year: "29 Aug 1918", title: "Machine Gun Company", sub: "Pontlevoy · Loir-et-Cher", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "161-inf-supply",
            label: "Supply Company",
            station: "Pontlevoy · France",
            group: "Regimental companies",
            info: description["161-inf-supply"],
            history: "The regimental journal places Supply Company at Mourmont during the initial dispersal. On 31 Aug 1918 it marched to Pontlevoy. These are wartime stations.",
            stages: [
                {symbol: "US.48.sup.co..161", year: "Winter 1917–18", title: "Supply Company", sub: "Mourmont", ref: source[17]},
                {symbol: "US.48.sup.co..161", year: "31 Aug 1918", title: "Supply Company", sub: "Pontlevoy · Loir-et-Cher", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "1-161-a",
            label: "Company A",
            station: "Pontlevoy · France",
            group: "1st Battalion",
            info: description["1-161-a"],
            history: "The regimental journal places Company A at Villey-sur-Tille during the initial dispersal. On 29 Aug 1918 it marched to Pontlevoy. These are wartime stations.",
            stages: [
                {symbol: "US.48.inf.co.A.161", year: "Winter 1917–18", title: "Company A", sub: "Villey-sur-Tille", ref: source[17]},
                {symbol: "US.48.inf.co.A.161", year: "29 Aug 1918", title: "Company A", sub: "Pontlevoy · Loir-et-Cher", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "1-161-b",
            label: "Company B",
            station: "Pontlevoy · France",
            group: "1st Battalion",
            info: description["1-161-a"],
            history: "The regimental journal places Company B at Villey-sur-Tille during the initial dispersal. On 29 Aug 1918 it marched to Pontlevoy. These are wartime stations.",
            stages: [
                {symbol: "US.48.inf.co.B.161", year: "Winter 1917–18", title: "Company B", sub: "Villey-sur-Tille", ref: source[17]},
                {symbol: "US.48.inf.co.B.161", year: "29 Aug 1918", title: "Company B", sub: "Pontlevoy · Loir-et-Cher", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "1-161-c",
            label: "Company C",
            station: "Pontlevoy · France",
            group: "1st Battalion",
            info: description["1-161-a"],
            history: "The regimental journal places Company C at Is-sur-Tille during the initial dispersal. Its early billet was at Advance Depot No. 1. On 29 Aug 1918 it marched to Pontlevoy. These are wartime stations.",
            stages: [
                {symbol: "US.48.inf.co.C.161", year: "Winter 1917–18", title: "Company C", sub: "Is-sur-Tille", ref: source[17]},
                {symbol: "US.48.inf.co.C.161", year: "29 Aug 1918", title: "Company C", sub: "Pontlevoy · Loir-et-Cher", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "1-161-d",
            label: "Company D",
            station: "Pontlevoy · France",
            group: "1st Battalion",
            info: description["1-161-a"],
            history: "The regimental journal places Company D at Is-sur-Tille during the initial dispersal. Its early billet was at Advance Depot No. 1. On 29 Aug 1918 it marched to Pontlevoy. These are wartime stations.",
            stages: [
                {symbol: "US.48.inf.co.D.161", year: "Winter 1917–18", title: "Company D", sub: "Is-sur-Tille", ref: source[17]},
                {symbol: "US.48.inf.co.D.161", year: "29 Aug 1918", title: "Company D", sub: "Pontlevoy · Loir-et-Cher", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "2-161-e",
            label: "Company E",
            station: "Thenay · France",
            group: "2nd Battalion",
            info: description["1-161-a"],
            history: "The regimental journal places Company E at Vanvey during the initial dispersal. In January the company took up military police duties. On 29 Aug 1918 it marched to Thenay. These are wartime stations.",
            stages: [
                {symbol: "US.48.inf.co.E.161", year: "Winter 1917–18", title: "Company E", sub: "Vanvey", ref: source[17]},
                {symbol: "US.48.inf.co.E.161", year: "29 Aug 1918", title: "Company E", sub: "Thenay · Loir-et-Cher", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "2-161-f",
            label: "Company F",
            station: "Thenay · France",
            group: "2nd Battalion",
            info: description["1-161-a"],
            history: "The regimental journal places Company F at Éclaron during the initial dispersal. On 29 Aug 1918 it marched to Thenay. These are wartime stations.",
            stages: [
                {symbol: "US.48.inf.co.F.161", year: "Winter 1917–18", title: "Company F", sub: "Éclaron", ref: source[17]},
                {symbol: "US.48.inf.co.F.161", year: "29 Aug 1918", title: "Company F", sub: "Thenay · Loir-et-Cher", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "2-161-g",
            label: "Company G",
            station: "Thenay · France",
            group: "2nd Battalion",
            info: description["1-161-a"],
            history: "The regimental journal places Company G at Gièvres and Neufchâteau during the initial dispersal. In March it went via Rimaucourt to Valdahon. On 29 Aug 1918 it marched to Thenay. These are wartime stations.",
            stages: [
                {symbol: "US.48.inf.co.G.161", year: "Winter 1917–18", title: "Company G", sub: "Gièvres and Neufchâteau", ref: source[17]},
                {symbol: "US.48.inf.co.G.161", year: "29 Aug 1918", title: "Company G", sub: "Thenay · Loir-et-Cher", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "2-161-h",
            label: "Company H",
            station: "Thenay · France",
            group: "2nd Battalion",
            info: description["1-161-a"],
            history: "The regimental journal places Company H at Advance Ammunition Depot No. 4 during the initial dispersal. On 29 Aug 1918 it marched to Thenay. These are wartime stations.",
            stages: [
                {symbol: "US.48.inf.co.H.161", year: "Winter 1917–18", title: "Company H", sub: "Advance Ammunition Depot No. 4", ref: source[17]},
                {symbol: "US.48.inf.co.H.161", year: "29 Aug 1918", title: "Company H", sub: "Thenay · Loir-et-Cher", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "3-161-i",
            label: "Company I",
            station: "Sambin · France",
            group: "3rd Battalion",
            info: description["1-161-a"],
            history: "The regimental journal places Company I at Army Post Office 713 during the initial dispersal. On 29 Aug 1918 it marched to Sambin. These are wartime stations.",
            stages: [
                {symbol: "US.48.inf.co.I.161", year: "Winter 1917–18", title: "Company I", sub: "Army Post Office 713", ref: source[17]},
                {symbol: "US.48.inf.co.I.161", year: "29 Aug 1918", title: "Company I", sub: "Sambin · Loir-et-Cher", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "3-161-k",
            label: "Company K",
            station: "Sambin · France",
            group: "3rd Battalion",
            info: description["1-161-a"],
            history: "The regimental journal places Company K at Mehun during the initial dispersal. On 29 Aug 1918 it marched to Sambin. These are wartime stations.",
            stages: [
                {symbol: "US.48.inf.co.K.161", year: "Winter 1917–18", title: "Company K", sub: "Mehun", ref: source[17]},
                {symbol: "US.48.inf.co.K.161", year: "29 Aug 1918", title: "Company K", sub: "Sambin · Loir-et-Cher", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "3-161-l",
            label: "Company L",
            station: "Sambin · France",
            group: "3rd Battalion",
            info: description["1-161-a"],
            history: "The regimental journal places Company L at Camp Duquesne during the initial dispersal. On 29 Aug 1918 it marched to Sambin. These are wartime stations.",
            stages: [
                {symbol: "US.48.inf.co.L.161", year: "Winter 1917–18", title: "Company L", sub: "Camp Duquesne", ref: source[17]},
                {symbol: "US.48.inf.co.L.161", year: "29 Aug 1918", title: "Company L", sub: "Sambin · Loir-et-Cher", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "3-161-m",
            label: "Company M",
            station: "Sambin · France",
            group: "3rd Battalion",
            info: description["1-161-a"],
            history: "The regimental journal places Company M at Army Post Office 716 during the initial dispersal. On 29 Aug 1918 it marched to Sambin. These are wartime stations.",
            stages: [
                {symbol: "US.48.inf.co.M.161", year: "Winter 1917–18", title: "Company M", sub: "Army Post Office 716", ref: source[17]},
                {symbol: "US.48.inf.co.M.161", year: "29 Aug 1918", title: "Company M", sub: "Sambin · Loir-et-Cher", ref: source[18]}
              ],
            ref: source[18]
          }
        ],
        related: ["162-inf", "147-mg"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[16], "U.S. Army · 161st Infantry lineage"],
          [source[17], "Washington Military Department · 161st Infantry journal"],
          [source[9], "Army War College · Return to depot duty"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"],
          [source[19], "AEF organization tables · 1918"]
        ]
      },
      "162-inf": {
        name: "162nd Infantry",
        origin: "Oregon infantry regiments",
        stages: [
          {symbol: "OR.38.inf.reg", year: "1887", title: "Oregon infantry regiments", sub: "1st, 2nd and 3rd regiments", ref: source[4]},
          {symbol: "OR.48.inf.reg.3", year: "March 1917", title: "3rd Oregon Infantry", sub: "Oregon National Guard", ref: source[6]},
          {symbol: "OR+DC.48.inf.reg.3", year: "Sept 1917", title: "Oregon and District troops", sub: "Companies E–H of the 3rd District joined", ref: source[1]},
          {symbol: "@162-inf", year: "1918", title: "162nd Infantry", sub: "81st Infantry Brigade", ref: source[0]},
          {symbol: "OR.48.inf.reg.162", year: "7 Oct 1921", title: "162nd Infantry", sub: "Portland · Oregon", ref: source[20]}
        ],
        body: [
          ["Oregon National Guard", "The state Guard traces the regiment to the three infantry regiments organized under Oregon’s Summers Act. The 3rd assembled at Camp Withycombe in August 1917. The 2nd Battalion of the 3rd District of Columbia joined its ranks at Camp Mills."],
          ["Oregon recruiting return", "The Morning Oregonian printed the Third Oregon’s return on 29 March 1917. It listed the regimental companies and eight rifle companies in Portland. The last four came from Woodburn, Corvallis, Dallas and Salem."],
          ["Overseas service", "The regiment rejoined the depot organization in France in the spring of 1918, except for the 2nd Battalion, which served as military police in England. The 162nd demobilized on 1 March 1919 at Camp Dix. In 1921 Oregon gave the wartime designation to its 5th Infantry."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "162-inf-hq",
            label: "HQ Company",
            station: "Portland · Oregon",
            group: "Regimental companies",
            info: description["161-inf-hq"],
            history: "The March return lists 2 officers and 45 enlisted men in the Third Oregon’s Headquarters Company at Portland. The return predates the federal reorganization.",
            stages: [
                {symbol: "OR.48.hq.co..3", year: "March 1917", title: "Headquarters Company", sub: "3rd Oregon · Portland", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "162-inf-mg",
            label: "Machine Gun Company",
            station: "Portland · Oregon",
            group: "Regimental companies",
            info: description["161-inf-mg"],
            history: "Capt. Frank P. Tebbetts organized the company. Its early recruits included cadets from Jefferson High School. The March return lists 4 officers and 67 enlisted men in the Third Oregon’s Machine Gun Company at Portland. The return predates the federal reorganization.",
            stages: [
                {symbol: "OR.48.mg.co..3", year: "Sept 1915", title: "Machine Gun Company", sub: "3rd Oregon · Portland", ref: source[21]},
                {symbol: "OR.48.mg.co..3", year: "March 1917", title: "Machine Gun Company", sub: "3rd Oregon · Portland", ref: source[6]}
              ],
            ref: source[21]
          },
          {
            id: "162-inf-supply",
            label: "Supply Company",
            station: "Portland · Oregon",
            group: "Regimental companies",
            info: description["161-inf-supply"],
            history: "The March return lists 2 officers and 50 enlisted men in the Third Oregon’s Supply Company at Portland. The return predates the federal reorganization.",
            stages: [
                {symbol: "OR.48.sup.co..3", year: "March 1917", title: "Supply Company", sub: "3rd Oregon · Portland", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "1-162-a",
            label: "Company A",
            station: "Portland · Oregon",
            group: "1st Battalion",
            info: description["1-161-a"],
            history: "The March return lists 4 officers and 68 enlisted men in the Third Oregon’s Company A at Portland. The return predates the federal reorganization.",
            stages: [
                {symbol: "OR.48.inf.co.A.3", year: "March 1917", title: "Company A", sub: "3rd Oregon · Portland", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "1-162-b",
            label: "Company B",
            station: "Portland · Oregon",
            group: "1st Battalion",
            info: description["1-161-a"],
            history: "The March return lists 4 officers and 66 enlisted men in the Third Oregon’s Company B at Portland. The return predates the federal reorganization.",
            stages: [
                {symbol: "OR.48.inf.co.B.3", year: "March 1917", title: "Company B", sub: "3rd Oregon · Portland", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "1-162-c",
            label: "Company C",
            station: "Portland · Oregon",
            group: "1st Battalion",
            info: description["1-161-a"],
            history: "The March return lists 2 officers and 76 enlisted men in the Third Oregon’s Company C at Portland. The return predates the federal reorganization.",
            stages: [
                {symbol: "OR.48.inf.co.C.3", year: "March 1917", title: "Company C", sub: "3rd Oregon · Portland", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "1-162-d",
            label: "Company D",
            station: "Portland · Oregon",
            group: "1st Battalion",
            info: description["1-161-a"],
            history: "The March return lists 3 officers and 80 enlisted men in the Third Oregon’s Company D at Portland. The return predates the federal reorganization.",
            stages: [
                {symbol: "OR.48.inf.co.D.3", year: "March 1917", title: "Company D", sub: "3rd Oregon · Portland", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "2-162-e",
            label: "Company E",
            station: "Portland · Oregon",
            group: "2nd Battalion",
            info: description["1-161-a"],
            history: "The March return lists 3 officers and 61 enlisted men in the Third Oregon’s Company E at Portland. The return predates the federal reorganization. The 162nd’s 2nd Battalion later served in England.",
            stages: [
                {symbol: "OR.48.inf.co.E.3", year: "March 1917", title: "Company E", sub: "3rd Oregon · Portland", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "2-162-f",
            label: "Company F",
            station: "Portland · Oregon",
            group: "2nd Battalion",
            info: description["1-161-a"],
            history: "The March return lists 3 officers and 69 enlisted men in the Third Oregon’s Company F at Portland. The return predates the federal reorganization. The 162nd’s 2nd Battalion later served in England.",
            stages: [
                {symbol: "OR.48.inf.co.F.3", year: "March 1917", title: "Company F", sub: "3rd Oregon · Portland", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "2-162-g",
            label: "Company G",
            station: "Portland · Oregon",
            group: "2nd Battalion",
            info: description["1-161-a"],
            history: "The March return lists 2 officers and 105 enlisted men in the Third Oregon’s Company G at Portland. The return predates the federal reorganization. The 162nd’s 2nd Battalion later served in England.",
            stages: [
                {symbol: "OR.48.inf.co.G.3", year: "March 1917", title: "Company G", sub: "3rd Oregon · Portland", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "2-162-h",
            label: "Company H",
            station: "Portland · Oregon",
            group: "2nd Battalion",
            info: description["1-161-a"],
            history: "The March return lists 3 officers and 83 enlisted men in the Third Oregon’s Company H at Portland. The return predates the federal reorganization. The 162nd’s 2nd Battalion later served in England.",
            stages: [
                {symbol: "OR.48.inf.co.H.3", year: "March 1917", title: "Company H", sub: "3rd Oregon · Portland", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "3-162-i",
            label: "Company I",
            station: "Woodburn · Oregon",
            group: "3rd Battalion",
            info: description["1-161-a"],
            history: "Woodburn’s company and Hubbard’s Company E combined to serve in the Philippines. The Woodburn unit became Company I of the 3rd Oregon on 15 July 1903. The March return lists 3 officers and 73 enlisted men in the Third Oregon’s Company I at Woodburn. The return predates the federal reorganization.",
            stages: [
                {symbol: "OR.44.inf.co.H.2", year: "1895", title: "Company H", sub: "Woodburn · 2nd Oregon", ref: source[22]},
                {symbol: "OR.45.inf.co.M.2", year: "1898", title: "Company M", sub: "2nd Oregon Volunteers", ref: source[22]},
                {symbol: "OR.48.inf.co.I.3", year: "March 1917", title: "Company I", sub: "3rd Oregon · Woodburn", ref: source[6]}
              ],
            ref: source[22]
          },
          {
            id: "3-162-k",
            label: "Company K",
            station: "Corvallis · Oregon",
            group: "3rd Battalion",
            info: description["1-161-a"],
            history: "This company took the letter K in December 1913 and went to the Mexican border in 1916. The March return lists 3 officers and 70 enlisted men in the Third Oregon’s Company K at Corvallis. The return predates the federal reorganization.",
            stages: [
                {symbol: "OR.46.inf.co.D.3", year: "6 Jan 1912", title: "Company D", sub: "Corvallis · 3rd Oregon", ref: source[23]},
                {symbol: "OR.48.inf.co.K.3", year: "March 1917", title: "Company K", sub: "3rd Oregon · Corvallis", ref: source[6]}
              ],
            ref: source[23]
          },
          {
            id: "3-162-l",
            label: "Company L",
            station: "Dallas · Oregon",
            group: "3rd Battalion",
            info: description["1-161-a"],
            history: "The March return lists 3 officers and 64 enlisted men in the Third Oregon’s Company L at Dallas. The return predates the federal reorganization.",
            stages: [
                {symbol: "OR.48.inf.co.L.3", year: "March 1917", title: "Company L", sub: "3rd Oregon · Dallas", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "3-162-m",
            label: "Company M",
            station: "Salem · Oregon",
            group: "3rd Battalion",
            info: description["1-161-a"],
            history: "The March return lists 3 officers and 101 enlisted men in the Third Oregon’s Company M at Salem. The return predates the federal reorganization.",
            stages: [
                {symbol: "OR.48.inf.co.M.3", year: "March 1917", title: "Company M", sub: "3rd Oregon · Salem", ref: source[6]}
              ],
            ref: source[6]
          }
        ],
        related: ["161-inf", "147-mg"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[24], "Oregon Guard · 162nd Infantry mobilization"],
          [source[6], "The Morning Oregonian · 29 March 1917, page 11"],
          [source[9], "Army War College · 2nd Battalion in England"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"],
          [source[19], "AEF organization tables · 1918"],
          [source[4], "Oregon infantry regiments · 1887"],
          [source[20], "162nd Infantry · 7 Oct 1921"]
        ]
      },
      "147-mg": {
        name: "147th Machine Gun Battalion",
        origin: "Machine gun units",
        stages: [
          {symbol: "WA+ID+DC.48.mg.unit", year: "1917", title: "Machine gun units", sub: "Washington, Idaho and District of Columbia", ref: source[1]},
          {symbol: "ND.48.inf.co.H.2", year: "Sept 1917", title: "Company H also joined", sub: "2nd North Dakota Infantry", ref: source[25]},
          {symbol: "@147-mg", year: "1918", title: "147th Machine Gun Battalion", sub: "81st Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Four contributors", "The 3rd District of Columbia and 2nd Idaho Infantry furnished their machine gun companies. Washington furnished its cavalry machine gun troop. Company H of the 2nd North Dakota provided the fourth contribution."],
          ["Instruction in France", "Part of the battalion stayed with the reduced division in January. The Army later reassembled all three machine gun battalions to train replacements. The records identify the source units collectively."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "147-mg-a",
            label: "Company A",
            station: "147th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["161-inf-mg"],
            stages: [
                {symbol: "@147-mg", year: "1918", title: "147th Machine Gun Battalion", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "147-mg-b",
            label: "Company B",
            station: "147th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["161-inf-mg"],
            stages: [
                {symbol: "@147-mg", year: "1918", title: "147th Machine Gun Battalion", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "147-mg-c",
            label: "Company C",
            station: "147th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["161-inf-mg"],
            stages: [
                {symbol: "@147-mg", year: "1918", title: "147th Machine Gun Battalion", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "147-mg-d",
            label: "Company D",
            station: "147th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["161-inf-mg"],
            stages: [
                {symbol: "@147-mg", year: "1918", title: "147th Machine Gun Battalion", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[19]
          }
        ],
        related: ["161-inf", "162-inf"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[9], "Army War College · Training and replacement duty"],
          [source[10], "Army War College · Depot and detached artillery"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"],
          [source[19], "AEF organization tables · 1918"],
          [source[25], "Company H also joined · Sept 1917"]
        ]
      },
      "brigade-2": {
        name: "82nd Infantry Brigade",
        origin: "Headquarters Company",
        stages: [
          {symbol: "DC.48.hq.co..3", year: "Sept 1917", title: "Headquarters Company", sub: "3rd District of Columbia Infantry · Detachment", ref: source[1]},
          {symbol: "@brigade-2", year: "1918", title: "82nd Infantry Brigade", sub: "41st Division", ref: source[0]},
          {symbol: "OR.48.inf.bde.82", year: "23 July 1923", title: "82nd Infantry Brigade", sub: "Portland · Oregon", ref: source[26]}
        ],
        body: [
          ["An eastern headquarters contribution", "The 3rd District of Columbia supplied headquarters personnel to several brigades, including the 82nd. Montana and North Dakota formed its two infantry regiments."],
          ["Training cadre", "Brigade headquarters remained with the I Corps base and training division in January 1918. It demobilized at Camp Dix on 22 February 1919. The postwar brigade headquarters went to Oregon."],
          ["1918 organization", "163rd Infantry, 164th Infantry and the 148th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[9], "Army War College · Training and replacement duty"],
          [source[10], "Army War College · Depot and detached artillery"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"],
          [source[26], "82nd Infantry Brigade · 23 July 1923"]
        ]
      },
      "163-inf": {
        name: "163rd Infantry",
        origin: "1st Montana Infantry",
        stages: [
          {symbol: "MT.38.inf.reg.1", year: "1885", title: "1st Montana Infantry", sub: "Virginia City · First company", ref: source[27]},
          {symbol: "MT.45.inf.reg.1", year: "1898", title: "1st Montana Volunteers", sub: "Philippine service", ref: source[27]},
          {symbol: "MT.48.inf.reg.2", year: "1916–17", title: "2nd Montana Infantry", sub: "Mexican border · Arizona", ref: source[27]},
          {symbol: "@163-inf", year: "1918", title: "163rd Infantry", sub: "82nd Infantry Brigade", ref: source[0]},
          {symbol: "MT.48.inf.reg.163", year: "1924", title: "163rd Infantry", sub: "Bozeman · Montana", ref: source[28]}
        ],
        body: [
          ["Montana’s regiments", "Montana traces the regiment to its territorial Guard and to the 1st Montana Volunteers of 1898. The successor 2nd Montana patrolled the Arizona border. In 1917 men guarded utilities and transport facilities before leaving the state."],
          ["A divided regiment", "Companies I, K, L and M of the 3rd District of Columbia contributed to the 163rd. In January 1918 the regiment remained in the training organization with nine companies detached. The Army demobilized it on 21 February 1919 at Camp Dix."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "163-inf-hq",
            label: "HQ Company",
            station: "163rd Infantry",
            group: "Regimental companies",
            info: description["161-inf-hq"],
            stages: [
                {symbol: "@163-inf", year: "1918", title: "163rd Infantry", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "163-inf-mg",
            label: "Machine Gun Company",
            station: "163rd Infantry",
            group: "Regimental companies",
            info: description["161-inf-mg"],
            stages: [
                {symbol: "@163-inf", year: "1918", title: "163rd Infantry", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "163-inf-supply",
            label: "Supply Company",
            station: "163rd Infantry",
            group: "Regimental companies",
            info: description["161-inf-supply"],
            stages: [
                {symbol: "@163-inf", year: "1918", title: "163rd Infantry", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "1-163-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-161-a"],
            stages: [
                {symbol: "@163-inf", year: "1918", title: "163rd Infantry", sub: "Parent unit · 41st Division", ref: source[0]},
                {symbol: "@1-163-inf", year: "1918", title: "1st Battalion", sub: "163rd Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "1-163-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-161-a"],
            stages: [
                {symbol: "@163-inf", year: "1918", title: "163rd Infantry", sub: "Parent unit · 41st Division", ref: source[0]},
                {symbol: "@1-163-inf", year: "1918", title: "1st Battalion", sub: "163rd Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "1-163-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-161-a"],
            stages: [
                {symbol: "@163-inf", year: "1918", title: "163rd Infantry", sub: "Parent unit · 41st Division", ref: source[0]},
                {symbol: "@1-163-inf", year: "1918", title: "1st Battalion", sub: "163rd Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "1-163-d",
            label: "Company D",
            station: "Montana Guard",
            group: "1st Battalion",
            info: description["1-161-a"],
            history: "The Great Falls museum records Company D of the 2nd Montana guarding dams, utilities and the Anaconda Copper Mining Company before the regiment joined the 41st.",
            stages: [
                {symbol: "MT.48.inf.co.D.2", year: "1917", title: "Company D", sub: "2nd Montana · Great Falls", ref: source[29]}
              ],
            ref: source[29]
          },
          {
            id: "2-163-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-161-a"],
            stages: [
                {symbol: "@163-inf", year: "1918", title: "163rd Infantry", sub: "Parent unit · 41st Division", ref: source[0]},
                {symbol: "@2-163-inf", year: "1918", title: "2nd Battalion", sub: "163rd Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "2-163-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-161-a"],
            stages: [
                {symbol: "@163-inf", year: "1918", title: "163rd Infantry", sub: "Parent unit · 41st Division", ref: source[0]},
                {symbol: "@2-163-inf", year: "1918", title: "2nd Battalion", sub: "163rd Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "2-163-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-161-a"],
            stages: [
                {symbol: "@163-inf", year: "1918", title: "163rd Infantry", sub: "Parent unit · 41st Division", ref: source[0]},
                {symbol: "@2-163-inf", year: "1918", title: "2nd Battalion", sub: "163rd Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "2-163-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-161-a"],
            stages: [
                {symbol: "@163-inf", year: "1918", title: "163rd Infantry", sub: "Parent unit · 41st Division", ref: source[0]},
                {symbol: "@2-163-inf", year: "1918", title: "2nd Battalion", sub: "163rd Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "3-163-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-161-a"],
            stages: [
                {symbol: "@163-inf", year: "1918", title: "163rd Infantry", sub: "Parent unit · 41st Division", ref: source[0]},
                {symbol: "@3-163-inf", year: "1918", title: "3rd Battalion", sub: "163rd Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "3-163-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-161-a"],
            stages: [
                {symbol: "@163-inf", year: "1918", title: "163rd Infantry", sub: "Parent unit · 41st Division", ref: source[0]},
                {symbol: "@3-163-inf", year: "1918", title: "3rd Battalion", sub: "163rd Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "3-163-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-161-a"],
            stages: [
                {symbol: "@163-inf", year: "1918", title: "163rd Infantry", sub: "Parent unit · 41st Division", ref: source[0]},
                {symbol: "@3-163-inf", year: "1918", title: "3rd Battalion", sub: "163rd Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "3-163-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-161-a"],
            stages: [
                {symbol: "@163-inf", year: "1918", title: "163rd Infantry", sub: "Parent unit · 41st Division", ref: source[0]},
                {symbol: "@3-163-inf", year: "1918", title: "3rd Battalion", sub: "163rd Infantry", ref: source[0]}
              ],
            ref: source[19]
          }
        ],
        related: ["164-inf", "148-mg"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[27], "Montana Legislature · Infantry history"],
          [source[29], "The History Museum · Great Falls in 1917"],
          [source[9], "Army War College · Detached companies"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"],
          [source[19], "AEF organization tables · 1918"],
          [source[28], "163rd Infantry · 1924"]
        ]
      },
      "164-inf": {
        name: "164th Infantry",
        origin: "1st Regiment",
        stages: [
          {symbol: "ND.38.inf.reg.1", year: "1885", title: "1st Regiment", sub: "Dakota National Guard", ref: source[30]},
          {symbol: "ND.45.inf.reg.1", year: "May 1898", title: "1st North Dakota Volunteers", sub: "Spanish-American War", ref: source[30]},
          {symbol: "ND.48.inf.reg.1", year: "1916–17", title: "1st North Dakota Infantry", sub: "Border duty and Camp Greene", ref: source[5]},
          {symbol: "@164-inf", year: "1918", title: "164th Infantry", sub: "82nd Infantry Brigade", ref: source[0]},
          {symbol: "ND.48.inf.reg.164", year: "16 May 1923", title: "164th Infantry", sub: "Valley City · 34th Division", ref: source[28]}
        ],
        body: [
          ["North Dakota’s two regiments", "The territorial regiment became the 1st North Dakota at statehood in 1889. It served in the Philippines and returned to federal service for the Mexican border in 1916. Col. John H. Fraine took it to Camp Greene in September 1917."],
          ["4 October 1917", "The 1st became the 164th. The 2nd contributed Companies A through D and its machine gun company. Personnel from the District of Columbia also joined. The state manual names the contributing companies without specifying how the regiment distributed their men."],
          ["A different division after the war", "The regiment demobilized at Camp Dix on 28 February 1919. The North Dakota Guard reorganized it in 1923 and assigned it to the 34th Division."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "164-inf-hq",
            label: "HQ Company",
            station: "164th Infantry",
            group: "Regimental companies",
            info: description["161-inf-hq"],
            stages: [
                {symbol: "@164-inf", year: "1918", title: "164th Infantry", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "164-inf-mg",
            label: "Machine Gun Company",
            station: "164th Infantry",
            group: "Regimental companies",
            info: description["161-inf-mg"],
            stages: [
                {symbol: "@164-inf", year: "1918", title: "164th Infantry", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "164-inf-supply",
            label: "Supply Company",
            station: "164th Infantry",
            group: "Regimental companies",
            info: description["161-inf-supply"],
            stages: [
                {symbol: "@164-inf", year: "1918", title: "164th Infantry", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "1-164-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-161-a"],
            stages: [
                {symbol: "@164-inf", year: "1918", title: "164th Infantry", sub: "Parent unit · 41st Division", ref: source[0]},
                {symbol: "@1-164-inf", year: "1918", title: "1st Battalion", sub: "164th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "1-164-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-161-a"],
            stages: [
                {symbol: "@164-inf", year: "1918", title: "164th Infantry", sub: "Parent unit · 41st Division", ref: source[0]},
                {symbol: "@1-164-inf", year: "1918", title: "1st Battalion", sub: "164th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "1-164-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-161-a"],
            stages: [
                {symbol: "@164-inf", year: "1918", title: "164th Infantry", sub: "Parent unit · 41st Division", ref: source[0]},
                {symbol: "@1-164-inf", year: "1918", title: "1st Battalion", sub: "164th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "1-164-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-161-a"],
            stages: [
                {symbol: "@164-inf", year: "1918", title: "164th Infantry", sub: "Parent unit · 41st Division", ref: source[0]},
                {symbol: "@1-164-inf", year: "1918", title: "1st Battalion", sub: "164th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "2-164-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-161-a"],
            stages: [
                {symbol: "@164-inf", year: "1918", title: "164th Infantry", sub: "Parent unit · 41st Division", ref: source[0]},
                {symbol: "@2-164-inf", year: "1918", title: "2nd Battalion", sub: "164th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "2-164-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-161-a"],
            stages: [
                {symbol: "@164-inf", year: "1918", title: "164th Infantry", sub: "Parent unit · 41st Division", ref: source[0]},
                {symbol: "@2-164-inf", year: "1918", title: "2nd Battalion", sub: "164th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "2-164-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-161-a"],
            stages: [
                {symbol: "@164-inf", year: "1918", title: "164th Infantry", sub: "Parent unit · 41st Division", ref: source[0]},
                {symbol: "@2-164-inf", year: "1918", title: "2nd Battalion", sub: "164th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "2-164-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-161-a"],
            stages: [
                {symbol: "@164-inf", year: "1918", title: "164th Infantry", sub: "Parent unit · 41st Division", ref: source[0]},
                {symbol: "@2-164-inf", year: "1918", title: "2nd Battalion", sub: "164th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "3-164-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-161-a"],
            stages: [
                {symbol: "@164-inf", year: "1918", title: "164th Infantry", sub: "Parent unit · 41st Division", ref: source[0]},
                {symbol: "@3-164-inf", year: "1918", title: "3rd Battalion", sub: "164th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "3-164-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-161-a"],
            stages: [
                {symbol: "@164-inf", year: "1918", title: "164th Infantry", sub: "Parent unit · 41st Division", ref: source[0]},
                {symbol: "@3-164-inf", year: "1918", title: "3rd Battalion", sub: "164th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "3-164-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-161-a"],
            stages: [
                {symbol: "@164-inf", year: "1918", title: "164th Infantry", sub: "Parent unit · 41st Division", ref: source[0]},
                {symbol: "@3-164-inf", year: "1918", title: "3rd Battalion", sub: "164th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "3-164-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-161-a"],
            stages: [
                {symbol: "@164-inf", year: "1918", title: "164th Infantry", sub: "Parent unit · 41st Division", ref: source[0]},
                {symbol: "@3-164-inf", year: "1918", title: "3rd Battalion", sub: "164th Infantry", ref: source[0]}
              ],
            ref: source[19]
          }
        ],
        related: ["163-inf", "148-mg"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[30], "University of North Dakota · 164th Infantry Association records"],
          [source[25], "North Dakota · 1919 legislative manual"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"],
          [source[19], "AEF organization tables · 1918"],
          [source[5], "1st North Dakota Infantry · 1916–17"],
          [source[28], "164th Infantry · 16 May 1923"]
        ]
      },
      "148-mg": {
        name: "148th Machine Gun Battalion",
        origin: "Companies I, K and L",
        stages: [
          {symbol: "SD.48.inf.unit..4", year: "1917", title: "Companies I, K and L", sub: "4th South Dakota Infantry", ref: source[1]},
          {symbol: "@148-mg", year: "1918", title: "148th Machine Gun Battalion", sub: "82nd Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["South Dakota infantrymen", "Three companies of the 4th South Dakota furnished personnel. North Dakota’s manual also lists two officers from the 2nd North Dakota. The published table gives no one-to-one assignment of the former company letters."],
          ["Training duty", "The Army retained part of the battalion with the I Corps training cadre in January and reassembled it with the other machine gun battalions in the spring."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "148-mg-a",
            label: "Company A",
            station: "148th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["161-inf-mg"],
            stages: [
                {symbol: "@148-mg", year: "1918", title: "148th Machine Gun Battalion", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "148-mg-b",
            label: "Company B",
            station: "148th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["161-inf-mg"],
            stages: [
                {symbol: "@148-mg", year: "1918", title: "148th Machine Gun Battalion", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "148-mg-c",
            label: "Company C",
            station: "148th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["161-inf-mg"],
            stages: [
                {symbol: "@148-mg", year: "1918", title: "148th Machine Gun Battalion", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "148-mg-d",
            label: "Company D",
            station: "148th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["161-inf-mg"],
            stages: [
                {symbol: "@148-mg", year: "1918", title: "148th Machine Gun Battalion", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[19]
          }
        ],
        related: ["163-inf", "164-inf"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[5], "North Dakota · Two officers assigned to the 148th"],
          [source[9], "Army War College · Training and replacement duty"],
          [source[10], "Army War College · Depot and detached artillery"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"],
          [source[19], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "66th Field Artillery Brigade",
        origin: "Headquarters Company",
        stages: [
          {symbol: "DC.48.hq.co..3", year: "1917", title: "Headquarters Company", sub: "3rd District of Columbia · Detachment", ref: source[1]},
          {symbol: "@artillery", year: "1918", title: "66th Field Artillery Brigade", sub: "41st Division", ref: source[0]}
        ],
        body: [
          ["Several routes to the front", "Most of the brigade trained near Bordeaux. The 147th Field Artillery went to schools and replacement duty before joining the 32nd Division’s artillery. The mortar battery served at Langres."],
          ["Corps artillery", "The 146th and 148th fought in the Champagne-Marne and Aisne-Marne operations. They supported different corps at Saint-Mihiel, joined the Meuse-Argonne offensive and went to Germany in December."],
          ["1918 organization", "146th Field Artillery, 147th Field Artillery, 148th Field Artillery and the 116th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[9], "Army War College · Training and replacement duty"],
          [source[10], "Army War College · Depot and detached artillery"],
          [source[13], "Army War College · Return of the brigade"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"]
        ]
      },
      "146-fa": {
        name: "146th Field Artillery",
        origin: "155 mm GPF guns",
        stages: [
          {symbol: "ID+WA+NM.48.art.unit", year: "1917", title: "Idaho infantry and western batteries", sub: "2nd Idaho, Washington artillery and New Mexico Battery A", ref: source[1]},
          {symbol: "US.48.art.reg.146", year: "Sept–Oct 1917", title: "146th Field Artillery", sub: "Camp Greene · North Carolina", ref: source[3]},
          {symbol: "@146-fa", year: "1918", title: "146th Field Artillery", sub: "155 mm GPF guns · 66th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Formation", "The 2nd Idaho supplied headquarters, supply and 1st Battalion elements. Washington sent a field artillery battalion. New Mexico sent its Roswell battery. The Washington Guard’s battery histories identify the men who formed Batteries A and B."],
          ["French guns", "The regiment changed from 3-inch guns to French 155 mm GPF guns in France. At Saint-Mihiel in September 1918 it supported V Corps. The Army’s later 146th certificate also carries the Washington infantry branch through a postwar reorganization."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm GPF guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "146-fa-hq",
            label: "HQ Company",
            station: "146th Field Artillery",
            group: "Regimental companies",
            info: description["146-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.146", year: "Sept–Oct 1917", title: "146th Field Artillery", sub: "Camp Greene · North Carolina", ref: source[3]}
              ],
            ref: source[31]
          },
          {
            id: "146-fa-supply",
            label: "Supply Company",
            station: "146th Field Artillery",
            group: "Regimental companies",
            info: description["146-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.146", year: "Sept–Oct 1917", title: "146th Field Artillery", sub: "Camp Greene · North Carolina", ref: source[3]}
              ],
            ref: source[31]
          },
          {
            id: "1-146-fa-a",
            label: "Battery A",
            station: "Roswell · New Mexico",
            group: "1st Battalion",
            info: description["1-146-fa-a"],
            history: "Local residents supplied horses, equipment and storage for the original battery. It served on the Mexican border and retained the letter A at Camp Greene.",
            stages: [
                {symbol: "NM.46.art.co.A", year: "1909", title: "Battery A", sub: "Roswell · New Mexico", ref: source[32]},
                {symbol: "NM.48.art.co.A", year: "1916", title: "Battery A", sub: "Border duty · New Mexico", ref: source[32]}
              ],
            ref: source[32]
          },
          {
            id: "1-146-fa-b",
            label: "Battery B",
            station: "2nd Idaho Infantry",
            group: "1st Battalion",
            info: description["1-146-fa-a"],
            history: "Officers and men from the two Idaho infantry companies formed the wartime battery. Washington’s 1939 review distinguishes that unit from a later battery organized in 1921.",
            stages: [
                {symbol: "ID.48.inf.co.BC.2", year: "1917", title: "Companies B and C", sub: "2nd Idaho Infantry", ref: source[33]}
              ],
            ref: source[33]
          },
          {
            id: "2-146-fa-c",
            label: "Battery C",
            station: "155 mm GPF guns",
            group: "2nd Battalion",
            info: description["1-146-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.146", year: "Sept–Oct 1917", title: "146th Field Artillery", sub: "Camp Greene · North Carolina", ref: source[3]},
                {symbol: "@2-146-fa", year: "1918", title: "2nd Battalion", sub: "146th Field Artillery", ref: source[0]}
              ],
            ref: source[31]
          },
          {
            id: "2-146-fa-d",
            label: "Battery D",
            station: "155 mm GPF guns",
            group: "2nd Battalion",
            info: description["1-146-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.146", year: "Sept–Oct 1917", title: "146th Field Artillery", sub: "Camp Greene · North Carolina", ref: source[3]},
                {symbol: "@2-146-fa", year: "1918", title: "2nd Battalion", sub: "146th Field Artillery", ref: source[0]}
              ],
            ref: source[31]
          },
          {
            id: "3-146-fa-e",
            label: "Battery E",
            station: "155 mm GPF guns",
            group: "3rd Battalion",
            info: description["1-146-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.146", year: "Sept–Oct 1917", title: "146th Field Artillery", sub: "Camp Greene · North Carolina", ref: source[3]},
                {symbol: "@3-146-fa", year: "1918", title: "3rd Battalion", sub: "146th Field Artillery", ref: source[0]}
              ],
            ref: source[31]
          },
          {
            id: "3-146-fa-f",
            label: "Battery F",
            station: "Capt. Dale D. Drain",
            group: "3rd Battalion",
            info: description["1-146-fa-a"],
            history: "Capt. Drain, formerly a machine gun officer in the 2nd Washington, organized Battery F. Several of the men had served on the border.",
            stages: [
                {symbol: "WA.48.art.bn", year: "1917", title: "Washington field artillery", sub: "Eastern Washington recruits", ref: source[3]}
              ],
            ref: source[3]
          }
        ],
        related: ["147-fa", "148-fa", "116-mortar"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[32], "Washington Guard · Roswell battery"],
          [source[33], "Washington Guard · Battery B"],
          [source[10], "Army War College · Saint-Mihiel"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"],
          [source[31], "AEF organization tables · 1918"],
          [source[3], "146th Field Artillery · Sept–Oct 1917"]
        ]
      },
      "147-fa": {
        name: "147th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "SD.38.inf.reg.2", year: "1884–85", title: "2nd Regiment", sub: "Dakota Militia", ref: source[34]},
          {symbol: "SD.45.inf.reg.4", year: "16 May 1905", title: "4th South Dakota Infantry", sub: "2nd and 3rd Regiments consolidated", ref: source[34]},
          {symbol: "SD+OR.48.art.reg.147", year: "2 Oct 1917", title: "147th Field Artillery", sub: "South Dakota infantry and two Oregon batteries", ref: source[35]},
          {symbol: "@147-fa", year: "1918", title: "147th Field Artillery", sub: "75 mm guns · 66th Field Artillery Brigade", ref: source[0]},
          {symbol: "SD.48.art.reg.147", year: "11 May 1922", title: "147th Field Artillery", sub: "Headquarters · Pierre, South Dakota", ref: source[35]}
        ],
        body: [
          ["An infantry regiment divides", "The 4th South Dakota furnished headquarters, supply, the 1st Battalion and Companies H and M. Its other companies furnished elements of the machine gun and supply units. Oregon added Batteries A and B."],
          ["Detached from the 66th", "The 1st Battalion supported the 26th Division in June. By early July the regiment, except Battery F, had assembled at Belfort under the 32nd Division’s 57th Field Artillery Brigade."],
          ["Pierre", "The regiment demobilized at Camp Dodge in May 1919. South Dakota rebuilt part of the 4th Infantry as the 147th Field Artillery."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "147-fa-hq",
            label: "HQ Company",
            station: "South Dakota Guard",
            group: "Regimental companies",
            info: description["146-fa-hq"],
            history: "The reorganization table lists the 4th South Dakota’s Headquarters Company among the contributors to the regiment.",
            stages: [
                {symbol: "SD.48.hq.co..4", year: "1917", title: "Headquarters Company", sub: "4th South Dakota Infantry", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "147-fa-supply",
            label: "Supply Company",
            station: "South Dakota Guard",
            group: "Regimental companies",
            info: description["146-fa-supply"],
            history: "The reorganization table lists the 4th South Dakota’s Supply Company among the contributors to the regiment.",
            stages: [
                {symbol: "SD.48.sup.co..4", year: "1917", title: "Supply Company", sub: "4th South Dakota Infantry", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "1-147-fa-a",
            label: "Battery A",
            station: "Oregon Field Artillery",
            group: "1st Battalion",
            info: description["1-147-fa-a"],
            history: "After border service at Calexico, California, Oregon expanded its light battery into Batteries A and B. Both joined the 147th in October.",
            stages: [
                {symbol: "OR.36.art.co", year: "3 Feb 1866", title: "Portland Light Battery", sub: "Portland · Oregon", ref: source[36]},
                {symbol: "OR.48.art.co.A", year: "July 1917", title: "Battery A", sub: "Oregon Field Artillery", ref: source[36]}
              ],
            ref: source[35]
          },
          {
            id: "1-147-fa-b",
            label: "Battery B",
            station: "Oregon Field Artillery",
            group: "1st Battalion",
            info: description["1-147-fa-a"],
            history: "After border service at Calexico, California, Oregon expanded its light battery into Batteries A and B. Both joined the 147th in October.",
            stages: [
                {symbol: "OR.36.art.co", year: "3 Feb 1866", title: "Portland Light Battery", sub: "Portland · Oregon", ref: source[36]},
                {symbol: "OR.48.art.co.B", year: "July 1917", title: "Battery B", sub: "Oregon Field Artillery", ref: source[36]}
              ],
            ref: source[35]
          },
          {
            id: "1-147-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-147-fa-a"],
            stages: [
                {symbol: "SD+OR.48.art.reg.147", year: "2 Oct 1917", title: "147th Field Artillery", sub: "South Dakota infantry and two Oregon batteries", ref: source[35]},
                {symbol: "@1-147-fa", year: "1918", title: "1st Battalion", sub: "147th Field Artillery", ref: source[0]}
              ],
            ref: source[31]
          },
          {
            id: "2-147-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-147-fa-a"],
            stages: [
                {symbol: "SD+OR.48.art.reg.147", year: "2 Oct 1917", title: "147th Field Artillery", sub: "South Dakota infantry and two Oregon batteries", ref: source[35]},
                {symbol: "@2-147-fa", year: "1918", title: "2nd Battalion", sub: "147th Field Artillery", ref: source[0]}
              ],
            ref: source[31]
          },
          {
            id: "2-147-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-147-fa-a"],
            stages: [
                {symbol: "SD+OR.48.art.reg.147", year: "2 Oct 1917", title: "147th Field Artillery", sub: "South Dakota infantry and two Oregon batteries", ref: source[35]},
                {symbol: "@2-147-fa", year: "1918", title: "2nd Battalion", sub: "147th Field Artillery", ref: source[0]}
              ],
            ref: source[31]
          },
          {
            id: "2-147-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-147-fa-a"],
            stages: [
                {symbol: "SD+OR.48.art.reg.147", year: "2 Oct 1917", title: "147th Field Artillery", sub: "South Dakota infantry and two Oregon batteries", ref: source[35]},
                {symbol: "@2-147-fa", year: "1918", title: "2nd Battalion", sub: "147th Field Artillery", ref: source[0]}
              ],
            ref: source[31]
          }
        ],
        related: ["146-fa", "148-fa", "116-mortar"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[36], "Oregon Guard · Portland Light Battery"],
          [source[10], "Army War College · 147th Field Artillery assignments"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"],
          [source[31], "AEF organization tables · 1918"],
          [source[34], "2nd Regiment · 1884–85"],
          [source[35], "147th Field Artillery · 2 Oct 1917"]
        ]
      },
      "148-fa": {
        name: "148th Field Artillery",
        origin: "155 mm GPF guns",
        stages: [
          {symbol: "WY+OR.48.mixed.unit", year: "Sept 1917", title: "Wyoming infantry and Oregon cavalry", sub: "3rd Wyoming and Oregon’s separate squadron", ref: source[1]},
          {symbol: "CO.48.art.bn.1", year: "3 Oct 1917", title: "Colorado artillery joined", sub: "1st Separate Battalion · Camp Greene", ref: source[37]},
          {symbol: "@148-fa", year: "1918", title: "148th Field Artillery", sub: "155 mm GPF guns · 66th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Three states", "The 3rd Wyoming gave headquarters, supply and its 1st Battalion to the regiment. The Oregon squadron furnished cavalrymen. The 1st Separate Battalion of Colorado Field Artillery brought three batteries from Camp Baldwin."],
          ["From the Marne to Germany", "The 148th entered the Château-Thierry sector on 8 July 1918. Its 155 mm guns supported IV and I Corps at Saint-Mihiel. The brigade joined Third Army for occupation duty in December."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm GPF guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "148-fa-hq",
            label: "HQ Company",
            station: "148th Field Artillery",
            group: "Regimental companies",
            info: description["146-fa-hq"],
            stages: [
                {symbol: "@148-fa", year: "1918", title: "148th Field Artillery", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[31]
          },
          {
            id: "148-fa-supply",
            label: "Supply Company",
            station: "148th Field Artillery",
            group: "Regimental companies",
            info: description["146-fa-supply"],
            stages: [
                {symbol: "@148-fa", year: "1918", title: "148th Field Artillery", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[31]
          },
          {
            id: "1-148-fa-a",
            label: "Battery A",
            station: "Colorado artillery",
            group: "1st Battalion",
            info: description["1-146-fa-a"],
            history: "Colorado’s three batteries kept their letters on joining the 148th at Camp Greene.",
            stages: [
                {symbol: "CO.48.art.co.A.1", year: "3 Oct 1917", title: "Battery A", sub: "1st Colorado Field Artillery Battalion", ref: source[37]}
              ],
            ref: source[37]
          },
          {
            id: "1-148-fa-b",
            label: "Battery B",
            station: "Colorado artillery",
            group: "1st Battalion",
            info: description["1-146-fa-a"],
            history: "Colorado’s three batteries kept their letters on joining the 148th at Camp Greene.",
            stages: [
                {symbol: "CO.48.art.co.B.1", year: "3 Oct 1917", title: "Battery B", sub: "1st Colorado Field Artillery Battalion", ref: source[37]}
              ],
            ref: source[37]
          },
          {
            id: "2-148-fa-c",
            label: "Battery C",
            station: "Colorado artillery",
            group: "2nd Battalion",
            info: description["1-146-fa-a"],
            history: "Colorado’s three batteries kept their letters on joining the 148th at Camp Greene.",
            stages: [
                {symbol: "CO.48.art.co.C.1", year: "3 Oct 1917", title: "Battery C", sub: "1st Colorado Field Artillery Battalion", ref: source[37]}
              ],
            ref: source[37]
          },
          {
            id: "2-148-fa-d",
            label: "Battery D",
            station: "Wyoming infantry",
            group: "2nd Battalion",
            info: description["1-146-fa-a"],
            history: "The 148th formed its last three batteries from part of the 3rd Wyoming. The account gives no separate Wyoming company letter for this battery.",
            stages: [
                {symbol: "WY.48.inf.reg.3", year: "1917", title: "3rd Wyoming Infantry", sub: "Contributed to Batteries D, E and F", ref: source[37]}
              ],
            ref: source[37]
          },
          {
            id: "3-148-fa-e",
            label: "Battery E",
            station: "Wyoming infantry",
            group: "3rd Battalion",
            info: description["1-146-fa-a"],
            history: "The 148th formed its last three batteries from part of the 3rd Wyoming. The account gives no separate Wyoming company letter for this battery.",
            stages: [
                {symbol: "WY.48.inf.reg.3", year: "1917", title: "3rd Wyoming Infantry", sub: "Contributed to Batteries D, E and F", ref: source[37]}
              ],
            ref: source[37]
          },
          {
            id: "3-148-fa-f",
            label: "Battery F",
            station: "Wyoming infantry",
            group: "3rd Battalion",
            info: description["1-146-fa-a"],
            history: "The 148th formed its last three batteries from part of the 3rd Wyoming. The account gives no separate Wyoming company letter for this battery.",
            stages: [
                {symbol: "WY.48.inf.reg.3", year: "1917", title: "3rd Wyoming Infantry", sub: "Contributed to Batteries D, E and F", ref: source[37]}
              ],
            ref: source[37]
          }
        ],
        related: ["146-fa", "147-fa", "116-mortar"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[38], "Washington Guard · 148th Field Artillery"],
          [source[39], "Oregon Guard · Cavalry conversion"],
          [source[10], "Army War College · 66th Brigade in France"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"],
          [source[31], "AEF organization tables · 1918"],
          [source[37], "Colorado artillery joined · 3 Oct 1917"]
        ]
      },
      "116-mortar": {
        name: "116th Trench Mortar Battery",
        origin: "Company E",
        stages: [
          {symbol: "ND.48.inf.co.E.2", year: "1917", title: "Company E", sub: "2nd North Dakota Infantry", ref: source[25]},
          {symbol: "@116-mortar", year: "1918", title: "116th Trench Mortar Battery", sub: "66th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["From infantry to trench artillery", "When the 2nd North Dakota broke up, Company E became the brigade’s trench mortar battery. It landed at Saint-Nazaire and served at the Army Trench Artillery School at Langres."],
          ["September 1918", "The battery moved to the trench artillery center at Vitrey in September and then to Saint-Sébastien in December."]
        ],
        caption: "",
        rows: [
          {
            id: "116-mortar-battery",
            label: "Mortar Battery",
            station: "2nd North Dakota Infantry",
            group: "Wartime organization",
            info: description["116-mortar-battery"],
            history: "North Dakota’s 1919 manual identifies Company E as the source of the 116th Trench Mortar Battery.",
            stages: [
                {symbol: "ND.48.inf.co.E.2", year: "1917", title: "Company E", sub: "2nd North Dakota Infantry", ref: source[25]}
              ],
            ref: source[25]
          }
        ],
        related: ["146-fa", "147-fa", "148-fa"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[13], "Army War College · Mortar battery stations"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"],
          [source[31], "AEF organization tables · 1918"],
          [source[25], "Company E · 1917"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "41st Division",
        stages: [
          {symbol: "US.48.inf.div.41", year: "19 Sept 1917", title: "41st Division", sub: "Camp Greene · North Carolina", ref: source[11]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "41st Division · Support units", ref: source[0]}
        ],
        body: [
          ["Divisional units", "The machine gun battalion and signal troops formed part of the reduced training organization in January. The engineers established their own replacement depot at Angers."]
        ],
        rows: [],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[9], "Army War College · Training and replacement duty"],
          [source[10], "Army War College · Depot and detached artillery"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"]
        ]
      },
      "146-mg": {
        name: "146th Machine Gun Battalion",
        origin: "3rd Battalion",
        stages: [
          {symbol: "ID.48.inf.bn.3.2", year: "1917", title: "3rd Battalion", sub: "2nd Idaho Infantry", ref: source[1]},
          {symbol: "WY+SD.48.mg.co", year: "Sept 1917", title: "Machine gun companies", sub: "3rd Wyoming and 4th South Dakota", ref: source[1]},
          {symbol: "@146-mg", year: "1918", title: "146th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Idaho, Wyoming and South Dakota", "The 3rd Battalion of the 2nd Idaho and two regimental machine gun companies formed the divisional battalion. The reorganization table lists the contributors together."],
          ["Training role", "The 146th remained in the reduced division in January. The 147th and 148th later reassembled with it to train machine gun replacements."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "146-mg-a",
            label: "Company A",
            station: "146th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["146-mg-a"],
            stages: [
                {symbol: "@146-mg", year: "1918", title: "146th Machine Gun Battalion", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "146-mg-b",
            label: "Company B",
            station: "146th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["146-mg-a"],
            stages: [
                {symbol: "@146-mg", year: "1918", title: "146th Machine Gun Battalion", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[19]
          }
        ],
        related: ["116-eng", "116-sig"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[9], "Army War College · Training and replacement duty"],
          [source[10], "Army War College · Depot and detached artillery"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"],
          [source[19], "AEF organization tables · 1918"]
        ]
      },
      "116-eng": {
        name: "116th Engineers",
        origin: "Oregon Engineer Battalion",
        stages: [
          {symbol: "OR.48.eng.bn.1", year: "Aug 1917", title: "Oregon Engineer Battalion", sub: "Camp Withycombe · Oregon", ref: source[40]},
          {symbol: "OR+ID+ND.48.eng.reg.116", year: "Sept 1917", title: "Oregon engineers and Idaho infantry", sub: "2nd Battalion, 2nd Idaho · North Dakota HQ personnel", ref: source[1]},
          {symbol: "@116-eng", year: "1918", title: "116th Engineers", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Oregon and Idaho battalions", "Oregon’s separate engineer battalion formed Companies A through C. Idaho infantrymen furnished the second battalion. The 2nd North Dakota contributed headquarters personnel and furnished the separate engineer train."],
          ["Angers", "The engineers and train went first to Selles-sur-Cher and then to Angers. Their depot opened on 23 January 1918 and forwarded about 29,000 engineer replacements."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-116-eng-a",
            label: "Company A",
            station: "Camp Fremont",
            group: "1st Battalion",
            info: description["1-116-eng-a"],
            history: "The Oregon battalion entered federal service on 20 August. The company helped build Camp Fremont in California before its move east.",
            stages: [
                {symbol: "OR.48.eng.co.A.1", year: "Aug 1917", title: "Company A", sub: "Oregon Engineers · Camp Withycombe", ref: source[40]}
              ],
            ref: source[40]
          },
          {
            id: "1-116-eng-b",
            label: "Company B",
            station: "Camp Lewis",
            group: "1st Battalion",
            info: description["1-116-eng-a"],
            history: "The Oregon battalion entered federal service on 20 August. The company helped build Camp Lewis in Washington before its move east.",
            stages: [
                {symbol: "OR.48.eng.co.B.1", year: "Aug 1917", title: "Company B", sub: "Oregon Engineers · Camp Withycombe", ref: source[40]}
              ],
            ref: source[40]
          },
          {
            id: "1-116-eng-c",
            label: "Company C",
            station: "Camp Lewis",
            group: "1st Battalion",
            info: description["1-116-eng-a"],
            history: "The Oregon battalion entered federal service on 20 August. The company helped build Camp Lewis in Washington before its move east.",
            stages: [
                {symbol: "OR.48.eng.co.C.1", year: "Aug 1917", title: "Company C", sub: "Oregon Engineers · Camp Withycombe", ref: source[40]}
              ],
            ref: source[40]
          },
          {
            id: "2-116-eng-d",
            label: "Company D",
            station: "Idaho infantry",
            group: "2nd Battalion",
            info: description["1-116-eng-a"],
            history: "The company history identifies Company G of the 2nd Idaho as the source of Company D.",
            stages: [
                {symbol: "ID.48.inf.co.G.2", year: "1917", title: "Company G", sub: "2nd Idaho Infantry", ref: source[40]}
              ],
            ref: source[40]
          },
          {
            id: "2-116-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-116-eng-a"],
            stages: [
                {symbol: "@116-eng", year: "1918", title: "116th Engineers", sub: "Parent unit · 41st Division", ref: source[0]},
                {symbol: "@2-116-eng", year: "1918", title: "2nd Battalion", sub: "116th Engineers", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "2-116-eng-f",
            label: "Company F",
            station: "Lewiston · Idaho",
            group: "2nd Battalion",
            info: description["1-116-eng-a"],
            history: "The company recruited in Lewiston, Clarkston and Moscow. After border and guard duty it joined the regiment at Camp Mills on 29 October.",
            stages: [
                {symbol: "ID.48.inf.co.F.2", year: "1916", title: "Company F", sub: "Lewiston · 2nd Idaho Infantry", ref: source[40]},
                {symbol: "ID.48.eng.co.F.116", year: "Oct 1917", title: "Company F", sub: "Camp Mills · New York", ref: source[40]}
              ],
            ref: source[40]
          }
        ],
        related: ["116-eng-train"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[40], "Pacific Northwest Great War Project · Company F"],
          [source[25], "North Dakota · Engineer assignments"],
          [source[9], "Army War College · Angers depot"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"],
          [source[14], "AEF organization tables · 1918"]
        ]
      },
      "116-sig": {
        name: "116th Field Signal Battalion",
        origin: "Washington Signal Battalion",
        stages: [
          {symbol: "WA.48.sig.bn.1", year: "1917", title: "Washington Signal Battalion", sub: "1st Battalion · Signal Corps", ref: source[2]},
          {symbol: "WA+DC.48.sig.bn.116", year: "Sept 1917", title: "116th Field Signal Battalion", sub: "3rd District of Columbia Supply Company also contributed", ref: source[1]},
          {symbol: "@116-sig", year: "1918", title: "116th Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Signal replacements", "The Washington battalion supplied the core, with additional personnel from the 3rd District of Columbia Infantry. During the spring and early summer of 1918 the unit trained and forwarded about 4,000 signal replacements."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "116-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["116-sig-a"],
            stages: [
                {symbol: "@116-sig", year: "1918", title: "116th Field Signal Battalion", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "116-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["116-sig-b"],
            stages: [
                {symbol: "@116-sig", year: "1918", title: "116th Field Signal Battalion", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "116-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["116-sig-c"],
            stages: [
                {symbol: "@116-sig", year: "1918", title: "116th Field Signal Battalion", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          }
        ],
        related: ["146-mg", "116-eng"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[9], "Army War College · Training and replacement duty"],
          [source[10], "Army War College · Depot and detached artillery"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"],
          [source[14], "AEF organization tables · 1918"],
          [source[2], "Washington Signal Battalion · 1917"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "41st Division",
        stages: [
          {symbol: "US.48.inf.div.41", year: "19 Sept 1917", title: "41st Division", sub: "Camp Greene · North Carolina", ref: source[11]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "41st Division · Support units", ref: source[0]}
        ],
        body: [
          ["Supply and transport", "The trains sailed from Hoboken on 13 December 1917 except for the engineer train. The Army sent much of the transport and medical strength to other assignments. By September the depot division again had a supply train and an ammunition train."]
        ],
        rows: [],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[9], "Army War College · Training and replacement duty"],
          [source[10], "Army War College · Depot and detached artillery"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"]
        ]
      },
      "116-mp": {
        name: "116th Train Headquarters and Military Police",
        origin: "Washington Cavalry",
        stages: [
          {symbol: "WA.48.cav.bn.1", year: "1917", title: "Washington Cavalry", sub: "Troops A, B and D · 1st Separate Squadron", ref: source[1]},
          {symbol: "WA+ND.48.mp.unit.116", year: "Sept 1917", title: "Train headquarters", sub: "North Dakota headquarters personnel joined", ref: source[25]},
          {symbol: "@116-mp", year: "1918", title: "116th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Military police", "Washington’s cavalry squadron supplied three troops and part of the 2nd North Dakota headquarters company joined them. The official table does not assign a particular troop to either police company."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "116-mp-1",
            label: "1st MP Company",
            station: "116th Train Headquarters and Military Police",
            group: "Military police",
            info: description["116-mp-1"],
            stages: [
                {symbol: "@116-mp", year: "1918", title: "116th Train Headquarters and Military Police", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "116-mp-2",
            label: "2nd MP Company",
            station: "116th Train Headquarters and Military Police",
            group: "Military police",
            info: description["116-mp-1"],
            stages: [
                {symbol: "@116-mp", year: "1918", title: "116th Train Headquarters and Military Police", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          }
        ],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[2], "Washington Military Department · Cavalry assignments"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"],
          [source[14], "AEF organization tables · 1918"],
          [source[25], "Train headquarters · Sept 1917"]
        ]
      },
      "116-ammo": {
        name: "116th Ammunition Train",
        origin: "2nd and 3rd Battalions",
        stages: [
          {symbol: "WY.48.inf.unit..3", year: "1917", title: "2nd and 3rd Battalions", sub: "3rd Wyoming Infantry", ref: source[1]},
          {symbol: "WY+DC+ND.48.ammo.unit.116", year: "Sept 1917", title: "Ammunition train", sub: "North Dakota headquarters and District personnel", ref: source[1]},
          {symbol: "@116-ammo", year: "1918", title: "116th Ammunition Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["The Wyoming split", "The 3rd Wyoming’s 1st Battalion went to the artillery. Its 2nd and 3rd Battalions furnished the ammunition train with headquarters elements from North Dakota and men from the District of Columbia."],
          ["Depot service", "The train stayed with the base and training division in January 1918. It remained part of the replacement organization in September."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "116-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["116-ammo-a"],
            stages: [
                {symbol: "@116-ammo", year: "1918", title: "116th Ammunition Train", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "116-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["116-ammo-a"],
            stages: [
                {symbol: "@116-ammo", year: "1918", title: "116th Ammunition Train", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "116-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["116-ammo-a"],
            stages: [
                {symbol: "@116-ammo", year: "1918", title: "116th Ammunition Train", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "116-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["116-ammo-a"],
            stages: [
                {symbol: "@116-ammo", year: "1918", title: "116th Ammunition Train", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "116-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["116-ammo-e"],
            stages: [
                {symbol: "@116-ammo", year: "1918", title: "116th Ammunition Train", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "116-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["116-ammo-e"],
            stages: [
                {symbol: "@116-ammo", year: "1918", title: "116th Ammunition Train", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "116-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["116-ammo-g"],
            stages: [
                {symbol: "@116-ammo", year: "1918", title: "116th Ammunition Train", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          }
        ],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[9], "Army War College · Training and replacement duty"],
          [source[10], "Army War College · Depot and detached artillery"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"],
          [source[14], "AEF organization tables · 1918"]
        ]
      },
      "116-supply": {
        name: "116th Supply Train",
        origin: "Companies E, F and G",
        stages: [
          {symbol: "SD.48.inf.bn.2.4", year: "1917", title: "Companies E, F and G", sub: "4th South Dakota Infantry", ref: source[1]},
          {symbol: "@116-supply", year: "1918", title: "116th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["South Dakota transport", "Three rifle companies supplied the train. The roster lists the original companies together and does not match each to a specific truck company."],
          ["January 1918", "Headquarters and one company remained with the training cadre. The September roster again shows a supply train among the depot organizations."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "116-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["116-supply-a"],
            stages: [
                {symbol: "@116-supply", year: "1918", title: "116th Supply Train", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "116-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["116-supply-a"],
            stages: [
                {symbol: "@116-supply", year: "1918", title: "116th Supply Train", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "116-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["116-supply-a"],
            stages: [
                {symbol: "@116-supply", year: "1918", title: "116th Supply Train", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "116-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["116-supply-a"],
            stages: [
                {symbol: "@116-supply", year: "1918", title: "116th Supply Train", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "116-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["116-supply-a"],
            stages: [
                {symbol: "@116-supply", year: "1918", title: "116th Supply Train", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "116-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["116-supply-a"],
            stages: [
                {symbol: "@116-supply", year: "1918", title: "116th Supply Train", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          }
        ],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[9], "Army War College · Training and replacement duty"],
          [source[10], "Army War College · Depot and detached artillery"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"],
          [source[14], "AEF organization tables · 1918"]
        ]
      },
      "116-eng-train": {
        name: "116th Engineer Train",
        origin: "Supply Company",
        stages: [
          {symbol: "ND.48.sup.co..2", year: "1917", title: "Supply Company", sub: "2nd North Dakota Infantry", ref: source[25]},
          {symbol: "@116-eng-train", year: "1918", title: "116th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["North Dakota supply company", "The 2nd North Dakota left for Camp Greene on 1 October. Its supply company became the engineer train. The Army sent the train and the 116th Engineers to Angers for replacement work."]
        ],
        caption: "",
        rows: [
          {
            id: "116-eng-train-train",
            label: "Engineer Train",
            station: "North Dakota Guard",
            group: "Wartime organization",
            info: description["116-eng-train-train"],
            history: "The state’s reassignment table identifies the supply company as the source of this train. Other members of the regiment joined engineer headquarters.",
            stages: [
                {symbol: "ND.48.sup.co..2", year: "1917", title: "Supply Company", sub: "2nd North Dakota Infantry", ref: source[25]}
              ],
            ref: source[25]
          }
        ],
        related: ["116-eng"],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[5], "North Dakota · Departure for North Carolina"],
          [source[9], "Army War College · Training and replacement duty"],
          [source[10], "Army War College · Depot and detached artillery"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"],
          [source[14], "AEF organization tables · 1918"],
          [source[25], "Supply Company · 1917"]
        ]
      },
      "116-san": {
        name: "116th Sanitary Train",
        origin: "Guard hospitals and selected men",
        stages: [
          {symbol: "ID+WA.48.med.unit", year: "1917", title: "Guard hospitals and selected men", sub: "Idaho, Washington and other Guard contingents", ref: source[1]},
          {symbol: "@116-san", year: "1918", title: "116th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Staffing the train", "The Army selected ambulance personnel from Guard organizations in seven states and the District of Columbia. Idaho and Washington supplied field hospitals. Transfers and the draft filled the remaining hospital places."],
          ["Assignments in France", "One ambulance company and one hospital stayed with the reduced I Corps training division in January 1918. The Army lists the 164th Field Hospital as the first unit to sail for home in January 1919."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 164 and Field Hospital 164 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "116-san-amb-161",
            label: "Ambulance Co. 161",
            station: "116th Sanitary Train",
            group: "Ambulance companies",
            info: description["116-san-amb-161"],
            stages: [
                {symbol: "@116-san", year: "1918", title: "116th Sanitary Train", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "116-san-amb-162",
            label: "Ambulance Co. 162",
            station: "116th Sanitary Train",
            group: "Ambulance companies",
            info: description["116-san-amb-161"],
            stages: [
                {symbol: "@116-san", year: "1918", title: "116th Sanitary Train", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "116-san-amb-163",
            label: "Ambulance Co. 163",
            station: "116th Sanitary Train",
            group: "Ambulance companies",
            info: description["116-san-amb-161"],
            stages: [
                {symbol: "@116-san", year: "1918", title: "116th Sanitary Train", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "116-san-amb-164",
            label: "Ambulance Co. 164",
            station: "116th Sanitary Train",
            group: "Ambulance companies",
            info: description["116-san-amb-164"],
            stages: [
                {symbol: "@116-san", year: "1918", title: "116th Sanitary Train", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "116-hosp-fh-161",
            label: "Field Hospital 161",
            station: "116th Sanitary Train",
            group: "Field hospitals",
            info: description["116-hosp-fh-161"],
            stages: [
                {symbol: "@116-san", year: "1918", title: "116th Sanitary Train", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "116-hosp-fh-162",
            label: "Field Hospital 162",
            station: "116th Sanitary Train",
            group: "Field hospitals",
            info: description["116-hosp-fh-161"],
            stages: [
                {symbol: "@116-san", year: "1918", title: "116th Sanitary Train", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "116-hosp-fh-163",
            label: "Field Hospital 163",
            station: "116th Sanitary Train",
            group: "Field hospitals",
            info: description["116-hosp-fh-161"],
            stages: [
                {symbol: "@116-san", year: "1918", title: "116th Sanitary Train", sub: "Parent unit · 41st Division", ref: source[0]}
              ],
            ref: source[14]
          },
          {
            id: "116-hosp-fh-164",
            label: "Field Hospital 164",
            station: "Marseille · France",
            group: "Field hospitals",
            info: description["116-hosp-fh-164"],
            history: "Field Hospital 164 left Marseille on 28 January 1919, the first returning element of the 41st Division.",
            stages: [
                {symbol: "US.48.med.co.164.116", year: "1918", title: "Field Hospital 164", sub: "116th Sanitary Train", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        links: [
          [source[1], "Official Bulletin · National Guard reorganization"],
          [source[2], "Washington Guard · Field Hospital No. 1"],
          [source[13], "Army War College · Return from Marseille"],
          [source[9], "Army War College · Training and replacement duty"],
          [source[10], "Army War College · Depot and detached artillery"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"],
          [source[14], "AEF organization tables · 1918"],
          [source[41], "Army Medical Department · Sanitary train organization, chapter IV"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[42]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[42]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[42]}
              ],
            ref: source[42]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[11], "Army War College · Formation and movements"],
          [source[42], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
