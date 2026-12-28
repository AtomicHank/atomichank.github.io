// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=253",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=255",
    /* 2 */ "https://www.worldwar1centennial.org/images/official-bulletin/pdf/18-01/2-198-january-03-1918-ww1-official-bulletin.pdf#page=7",
    /* 3 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=264",
    /* 4 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=257",
    /* 5 */ "https://www.in.gov/indiana-national-guard/about/history-and-museums/",
    /* 6 */ "https://www.in.gov/indiana-national-guard/indiana-army-national-guard/38th-infantry-division/",
    /* 7 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/FieldArtillery/201st%20Field%20Artillery%20Regiment.pdf?ver=c64usHAVNTGGgwSlZVviiA%3D%3D#page=3",
    /* 8 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Indiana-1938-Part-1-of-2-wm.pdf#page=27",
    /* 9 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Indiana-1938-Part-2-of-2-wm.pdf#page=73",
    /* 10 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Kentucky-1938-PDF-Book.pdf#page=94",
    /* 11 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=472",
    /* 12 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 13 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 14 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=350",
    /* 15 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=470",
    /* 16 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=471",
    /* 17 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=459",
    /* 18 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 19 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=460",
    /* 20 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=351",
    /* 21 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Indiana-1938-Part-1-of-2-wm.pdf#page=62",
    /* 22 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Indiana-1938-Part-1-of-2-wm.pdf#page=70",
    /* 23 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Indiana-1938-Part-1-of-2-wm.pdf#page=87",
    /* 24 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Indiana-1938-Part-1-of-2-wm.pdf#page=96",
    /* 25 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=461",
    /* 26 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Indiana-1938-Part-1-of-2-wm.pdf#page=129",
    /* 27 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 28 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=468",
    /* 29 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=469",
    /* 30 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Kentucky-1938-PDF-Book.pdf#page=108",
    /* 31 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Kentucky-1938-PDF-Book.pdf#page=112",
    /* 32 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Kentucky-1938-PDF-Book.pdf#page=126",
    /* 33 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=476",
    /* 34 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Indiana-1938-Part-2-of-2-wm.pdf#page=81",
    /* 35 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Kentucky-1938-PDF-Book.pdf#page=86",
    /* 36 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Kentucky-1938-PDF-Book.pdf#page=55",
    /* 37 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Kentucky-1938-PDF-Book.pdf#page=172",
    /* 38 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Indiana-1938-Part-2-of-2-wm.pdf#page=115",
    /* 39 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/SupportSustainment/113th%20Support%20Battalion.pdf?ver=eSwjWowDOEI%3D#page=1",
    /* 40 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 41 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "149-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "149-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "149-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-149-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "137-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "137-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-137-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-139-fa-a": "Battery headquarters, special details, two firing platoons with two 6-inch howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "113-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "137-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-113-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "113-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "113-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "113-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "113-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "113-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "113-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "113-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "113-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "113-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "113-san-amb-149": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "113-san-amb-152": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "113-hosp-fh-149": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "113-hosp-fh-152": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 38,
    name: "38th Division",
    subtitle: "Cyclone Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "75th Infantry Brigade", ["149-inf", "150-inf", "138-mg"]],
        ["brigade-2", "76th Infantry Brigade", ["151-inf", "152-inf", "139-mg"]],
        ["artillery", "63rd Field Artillery Brigade", ["137-fa", "138-fa", "139-fa", "113-mortar"]],
        ["troop-title", "Division troops", ["137-mg", "113-eng", "113-sig"]],
        ["trains", "Division trains", ["113-mp", "113-ammo", "113-supply", "113-eng-train", "113-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "75th Brigade", "76th Brigade", "63rd Artillery", "Division troops", "Trains"],
    notes: [
        "Indiana, Kentucky and West Virginia furnished the Guard units at Camp Shelby, Mississippi. Several infantry regiments supplied artillery, engineer, machine gun and transport organizations.",
        "The roster shows the division as organized. In France the Army sent most of the men to other assignments and kept a small staff to maintain the division’s records. The 139th Field Artillery diagrams use the existing 155 mm silhouette to represent the 6-inch piece.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Army War College · Organization and movement"],
        [source[2], "War Department · National Guard reorganization, 3 January 1918"],
        [source[3], "U.S. Army · Interwar division headquarters"],
        [source[4], "Army War College · Detached units and the record cadre"],
        [source[5], "Indiana Guard · Division history"],
        [source[6], "Indiana Guard · 38th Infantry Division"],
        [source[7], "Army lineage series · Distribution of the 1st West Virginia"],
        [source[8], "Indiana Guard · Signal and infantry companies"],
        [source[9], "Indiana Guard · Engineers and supply train"],
        [source[10], "Kentucky Guard · Louisville Legion"],
        [source[11], "Army lineage series · 3rd Kentucky Infantry"],
        [source[12], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/d38-division.svg",
    markers: {
      "hq": "../US%20Divisions/1918/38ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/38ID/units/brigade-1.png",
      "149-inf": "../US%20Divisions/1918/38ID/units/149-inf.png",
      "1-149-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20149%20IN%20RGT.png",
      "2-149-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20149%20IN%20RGT.png",
      "3-149-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20149%20IN%20RGT.png",
      "150-inf": "../US%20Divisions/1918/38ID/units/150-inf.png",
      "1-150-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20150%20IN%20RGT.png",
      "2-150-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20150%20IN%20RGT.png",
      "3-150-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20150%20IN%20RGT.png",
      "138-mg": "../US%20Divisions/1918/38ID/units/138-mg.png",
      "brigade-2": "../US%20Divisions/1918/38ID/units/brigade-2.png",
      "151-inf": "../US%20Divisions/1918/38ID/units/151-inf.png",
      "1-151-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20151%20IN%20RGT.png",
      "2-151-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20151%20IN%20RGT.png",
      "3-151-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20151%20IN%20RGT.png",
      "152-inf": "../US%20Divisions/1918/38ID/units/152-inf.png",
      "1-152-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20152%20IN%20RGT.png",
      "2-152-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20152%20IN%20RGT.png",
      "3-152-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20152%20IN%20RGT.png",
      "139-mg": "../US%20Divisions/1918/38ID/units/139-mg.png",
      "artillery": "../US%20Divisions/1918/38ID/units/artillery.png",
      "137-fa": "../US%20Divisions/1918/38ID/units/137-fa.png",
      "1-137-fa": "../US%20Divisions/1918/38ID/units/1-137-fa.png",
      "2-137-fa": "../US%20Divisions/1918/38ID/units/2-137-fa.png",
      "138-fa": "../US%20Divisions/1918/38ID/units/138-fa.png",
      "1-138-fa": "../US%20Divisions/1918/38ID/units/1-138-fa.png",
      "2-138-fa": "../US%20Divisions/1918/38ID/units/2-138-fa.png",
      "139-fa": "../US%20Divisions/1918/38ID/units/139-fa.png",
      "1-139-fa": "../US%20Divisions/1918/38ID/units/1-139-fa.png",
      "2-139-fa": "../US%20Divisions/1918/38ID/units/2-139-fa.png",
      "3-139-fa": "../US%20Divisions/1918/38ID/units/3-139-fa.png",
      "113-mortar": "../US%20Divisions/1918/38ID/units/113-mortar.png",
      "trains": "../US%20Divisions/1918/38ID/units/trains.png",
      "113-mp": "../US%20Divisions/1918/38ID/units/113-mp.png",
      "113-ammo": "../US%20Divisions/1918/38ID/units/113-ammo.png",
      "113-supply": "../US%20Divisions/1918/38ID/units/113-supply.png",
      "113-eng-train": "../US%20Divisions/1918/38ID/units/113-eng-train.png",
      "113-san": "../US%20Divisions/1918/38ID/units/113-san.png",
      "troop-title": "../US%20Divisions/1918/38ID/units/troop-title.png",
      "137-mg": "../US%20Divisions/1918/38ID/units/137-mg.png",
      "113-eng": "../US%20Divisions/1918/38ID/units/113-eng.png",
      "1-113-eng": "../US%20Divisions/1918/38ID/units/1-113-eng.png",
      "2-113-eng": "../US%20Divisions/1918/38ID/units/2-113-eng.png",
      "113-sig": "../US%20Divisions/1918/38ID/units/113-sig.png",
      "hq-troop": "../US%20Divisions/1918/38ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "38th Division",
        origin: "Indiana and Kentucky",
        stages: [
          {symbol: "IN+KY.48.inf.unit", year: "18 July 1917", title: "Indiana and Kentucky", sub: "Initial National Guard allocation", ref: source[1]},
          {symbol: "IN+KY+WV.48.inf.div.38", year: "25 Aug 1917", title: "38th Division", sub: "Camp Shelby · West Virginia included", ref: source[1]},
          {symbol: "@hq", year: "1918", title: "38th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "IN.48.hq.div.38", year: "16 Mar 1923", title: "38th Division", sub: "Indianapolis · Indiana", ref: source[3]},
          {symbol: "IN.50.inf.div.38", year: "Today", title: "38th Infantry Division", sub: "Stout Field · Indianapolis", ref: source[6]}
        ],
        body: [
          ["Hattiesburg, Mississippi", "Maj. Gen. William H. Sage assumed command on 25 August. The division reorganized on 19 September and took in 2,000 men and 100 officers from the 84th Division that November."],
          ["Le Mans", "The Army ordered the division reduced to a record cadre on 29 October 1918. Eight officers and 102 men represented headquarters and the other units dissolved at Le Mans. They returned through Newport News in December and demobilized at Camp Zachary Taylor on 8 January 1919."],
          ["1918 order of battle", "The 38th Division’s 113th Engineers and their train worked across France. In November 1918 the motorized companies of the 113th Ammunition Train moved to Marseille."]
        ],
        rows: [],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Army War College · Detached units and the record cadre"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[3], "38th Division · 16 Mar 1923"],
          [source[6], "38th Infantry Division · Today"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "38th Division",
        stages: [
          {symbol: "IN+KY+WV.48.inf.div.38", year: "Aug 1917", title: "38th Division", sub: "Camp Shelby · Mississippi", ref: source[1]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "38th Division headquarters", ref: source[0]}
        ],
        body: [
          ["Personnel transfers", "The War Department lists transfers as the source of the headquarters troop. Division headquarters sailed from New York on 2 October 1918 and reached Southampton on 9 October."]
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
                {symbol: "IN+KY+WV.48.inf.div.38", year: "Aug 1917", title: "38th Division", sub: "Camp Shelby · Mississippi", ref: source[1]}
              ],
            ref: source[13]
          }
        ],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "75th Infantry Brigade",
        origin: "Kentucky and West Virginia",
        stages: [
          {symbol: "KY+WV.48.inf.bde.75", year: "4 Sept 1917", title: "75th Infantry Brigade", sub: "Kentucky and West Virginia", ref: source[1]},
          {symbol: "@brigade-1", year: "1918", title: "75th Infantry Brigade", sub: "38th Division", ref: source[0]},
          {symbol: "KY.48.inf.bde.75", year: "1 Mar 1923", title: "75th Infantry Brigade", sub: "Bowling Green · Kentucky", ref: source[14]}
        ],
        body: [
          ["Two states", "The 2nd Kentucky and 2nd West Virginia provided the principal regiments. Brigade headquarters crossed with the 149th Infantry and 138th Machine Gun Battalion to Southampton."],
          ["1918 organization", "149th Infantry, 150th Infantry and the 138th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[14], "75th Infantry Brigade · 1 Mar 1923"]
        ]
      },
      "149-inf": {
        name: "149th Infantry",
        origin: "Kentucky volunteers",
        stages: [
          {symbol: "KY.28.mixed.unit", year: "1846", title: "Kentucky volunteers", sub: "Cavalry and infantry · Lexington branch", ref: source[15]},
          {symbol: "KY.38.inf.reg.2", year: "1883", title: "2nd Kentucky Infantry", sub: "Lexington · Kentucky State Guard", ref: source[16]},
          {symbol: "KY.48.inf.reg.2+3", year: "1 Oct 1917", title: "2nd and 3rd Kentucky", sub: "Consolidation at Camp Shelby", ref: source[16]},
          {symbol: "@149-inf", year: "1918", title: "149th Infantry", sub: "75th Infantry Brigade", ref: source[0]},
          {symbol: "KY.48.inf.reg.149", year: "1 July 1922", title: "149th Infantry", sub: "Headquarters · Frankfort, Kentucky", ref: source[17]}
        ],
        body: [
          ["Lexington and Bowling Green", "Kentucky’s 2nd Infantry combined with the 3rd, less the latter’s 3rd Battalion. The 3rd traced its Bowling Green organization to the 4th Battalion raised in May 1882. The Lexington and Bowling Green regiments both served in the Spanish-American War."],
          ["A divided company", "The War Department assigned Company M’s officers from the 3rd Kentucky to this regiment. Its enlisted men entered the 113th Engineers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "149-inf-hq",
            label: "HQ Company",
            station: "149th Infantry",
            group: "Regimental companies",
            info: description["149-inf-hq"],
            stages: [
                {symbol: "@149-inf", year: "1918", title: "149th Infantry", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "149-inf-mg",
            label: "Machine Gun Company",
            station: "149th Infantry",
            group: "Regimental companies",
            info: description["149-inf-mg"],
            stages: [
                {symbol: "@149-inf", year: "1918", title: "149th Infantry", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "149-inf-supply",
            label: "Supply Company",
            station: "149th Infantry",
            group: "Regimental companies",
            info: description["149-inf-supply"],
            stages: [
                {symbol: "@149-inf", year: "1918", title: "149th Infantry", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-149-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@149-inf", year: "1918", title: "149th Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@1-149-inf", year: "1918", title: "1st Battalion", sub: "149th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-149-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@149-inf", year: "1918", title: "149th Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@1-149-inf", year: "1918", title: "1st Battalion", sub: "149th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-149-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@149-inf", year: "1918", title: "149th Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@1-149-inf", year: "1918", title: "1st Battalion", sub: "149th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-149-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@149-inf", year: "1918", title: "149th Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@1-149-inf", year: "1918", title: "1st Battalion", sub: "149th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "2-149-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@149-inf", year: "1918", title: "149th Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@2-149-inf", year: "1918", title: "2nd Battalion", sub: "149th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "2-149-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@149-inf", year: "1918", title: "149th Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@2-149-inf", year: "1918", title: "2nd Battalion", sub: "149th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "2-149-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@149-inf", year: "1918", title: "149th Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@2-149-inf", year: "1918", title: "2nd Battalion", sub: "149th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "2-149-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@149-inf", year: "1918", title: "149th Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@2-149-inf", year: "1918", title: "2nd Battalion", sub: "149th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "3-149-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@149-inf", year: "1918", title: "149th Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@3-149-inf", year: "1918", title: "3rd Battalion", sub: "149th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "3-149-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@149-inf", year: "1918", title: "149th Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@3-149-inf", year: "1918", title: "3rd Battalion", sub: "149th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "3-149-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@149-inf", year: "1918", title: "149th Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@3-149-inf", year: "1918", title: "3rd Battalion", sub: "149th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "3-149-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@149-inf", year: "1918", title: "149th Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@3-149-inf", year: "1918", title: "3rd Battalion", sub: "149th Infantry", ref: source[0]}
              ],
            ref: source[18]
          }
        ],
        related: ["150-inf", "138-mg"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[11], "Army lineage series · Bowling Green branch"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[18], "AEF organization tables · 1918"],
          [source[15], "Kentucky volunteers · 1846"],
          [source[16], "2nd Kentucky Infantry · 1883"],
          [source[17], "149th Infantry · 1 July 1922"]
        ]
      },
      "150-inf": {
        name: "150th Infantry",
        origin: "2nd West Virginia Infantry",
        stages: [
          {symbol: "WV.48.inf.reg.2", year: "1917", title: "2nd West Virginia Infantry", sub: "West Virginia National Guard", ref: source[2]},
          {symbol: "@150-inf", year: "1918", title: "150th Infantry", sub: "75th Infantry Brigade", ref: source[0]},
          {symbol: "WV.48.inf.reg.150", year: "13 July 1922", title: "150th Infantry", sub: "Welch · West Virginia", ref: source[19]}
        ],
        body: [
          ["West Virginia in the 75th Brigade", "The 2nd West Virginia provided the regiment. When the Army divided the 1st West Virginia in September, its 3rd Battalion supplied the 5th through 8th Companies of the 150th’s Training Battalion. These training companies had separate numbers from the lettered rifle companies."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "150-inf-hq",
            label: "HQ Company",
            station: "150th Infantry",
            group: "Regimental companies",
            info: description["149-inf-hq"],
            stages: [
                {symbol: "@150-inf", year: "1918", title: "150th Infantry", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "150-inf-mg",
            label: "Machine Gun Company",
            station: "150th Infantry",
            group: "Regimental companies",
            info: description["149-inf-mg"],
            stages: [
                {symbol: "@150-inf", year: "1918", title: "150th Infantry", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "150-inf-supply",
            label: "Supply Company",
            station: "150th Infantry",
            group: "Regimental companies",
            info: description["149-inf-supply"],
            stages: [
                {symbol: "@150-inf", year: "1918", title: "150th Infantry", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-150-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@150-inf", year: "1918", title: "150th Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@1-150-inf", year: "1918", title: "1st Battalion", sub: "150th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-150-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@150-inf", year: "1918", title: "150th Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@1-150-inf", year: "1918", title: "1st Battalion", sub: "150th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-150-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@150-inf", year: "1918", title: "150th Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@1-150-inf", year: "1918", title: "1st Battalion", sub: "150th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-150-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@150-inf", year: "1918", title: "150th Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@1-150-inf", year: "1918", title: "1st Battalion", sub: "150th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "2-150-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@150-inf", year: "1918", title: "150th Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@2-150-inf", year: "1918", title: "2nd Battalion", sub: "150th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "2-150-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@150-inf", year: "1918", title: "150th Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@2-150-inf", year: "1918", title: "2nd Battalion", sub: "150th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "2-150-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@150-inf", year: "1918", title: "150th Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@2-150-inf", year: "1918", title: "2nd Battalion", sub: "150th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "2-150-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@150-inf", year: "1918", title: "150th Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@2-150-inf", year: "1918", title: "2nd Battalion", sub: "150th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "3-150-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@150-inf", year: "1918", title: "150th Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@3-150-inf", year: "1918", title: "3rd Battalion", sub: "150th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "3-150-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@150-inf", year: "1918", title: "150th Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@3-150-inf", year: "1918", title: "3rd Battalion", sub: "150th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "3-150-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@150-inf", year: "1918", title: "150th Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@3-150-inf", year: "1918", title: "3rd Battalion", sub: "150th Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "3-150-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@150-inf", year: "1918", title: "150th Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@3-150-inf", year: "1918", title: "3rd Battalion", sub: "150th Infantry", ref: source[0]}
              ],
            ref: source[18]
          }
        ],
        related: ["149-inf", "138-mg"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[7], "Army lineage series · Training Battalion, 150th Infantry"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[18], "AEF organization tables · 1918"],
          [source[19], "150th Infantry · 13 July 1922"]
        ]
      },
      "138-mg": {
        name: "138th Machine Gun Battalion",
        origin: "Kentucky machine gun units",
        stages: [
          {symbol: "KY.48.mg.unit", year: "1917", title: "Kentucky machine gun units", sub: "1st and 3rd Kentucky Infantry", ref: source[2]},
          {symbol: "@138-mg", year: "1918", title: "138th Machine Gun Battalion", sub: "75th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Company transfers", "The 1st and 3rd Kentucky each furnished a machine gun company. The 3rd Kentucky also supplied Companies I and K, a battalion major and an adjutant. The Army traces Companies A and B together to the 3rd Battalion."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "138-mg-a",
            label: "Company A",
            station: "Kentucky National Guard",
            group: "Machine gun companies",
            info: description["149-inf-mg"],
            history: "The Army traces both Companies A and B to the 3rd Battalion. The source gives no individual pairing of predecessor letters.",
            stages: [
                {symbol: "KY.48.inf.bn.3.3", year: "1917", title: "3rd Battalion", sub: "3rd Kentucky · Source of A and B", ref: source[11]}
              ],
            ref: source[11]
          },
          {
            id: "138-mg-b",
            label: "Company B",
            station: "Kentucky National Guard",
            group: "Machine gun companies",
            info: description["149-inf-mg"],
            history: "The Army traces both Companies A and B to the 3rd Battalion. The source gives no individual pairing of predecessor letters.",
            stages: [
                {symbol: "KY.48.inf.bn.3.3", year: "1917", title: "3rd Battalion", sub: "3rd Kentucky · Source of A and B", ref: source[11]}
              ],
            ref: source[11]
          },
          {
            id: "138-mg-c",
            label: "Company C",
            station: "138th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["149-inf-mg"],
            stages: [
                {symbol: "@138-mg", year: "1918", title: "138th Machine Gun Battalion", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "138-mg-d",
            label: "Company D",
            station: "138th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["149-inf-mg"],
            stages: [
                {symbol: "@138-mg", year: "1918", title: "138th Machine Gun Battalion", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[18]
          }
        ],
        related: ["149-inf", "150-inf"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[11], "Army lineage series · 3rd Battalion, 3rd Kentucky"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[18], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "76th Infantry Brigade",
        origin: "1st Indiana Brigade",
        stages: [
          {symbol: "IN.48.hq.bde.1", year: "1917", title: "1st Indiana Brigade", sub: "Headquarters detachment", ref: source[2]},
          {symbol: "IN.48.inf.bde.76", year: "18 Sept 1917", title: "76th Infantry Brigade", sub: "Camp Shelby · Mississippi", ref: source[1]},
          {symbol: "@brigade-2", year: "1918", title: "76th Infantry Brigade", sub: "38th Division", ref: source[0]},
          {symbol: "IN.48.inf.bde.76", year: "24 Nov 1922", title: "76th Infantry Brigade", sub: "Muncie · Indiana", ref: source[20]}
        ],
        body: [
          ["Indiana’s brigade", "The Guard sent its headquarters detachment and additional personnel. The 1st and 2nd Indiana Infantry formed the core of the brigade. The 3rd and 4th Indiana and cavalry troops also contributed."],
          ["1918 organization", "151st Infantry, 152nd Infantry and the 139th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[20], "76th Infantry Brigade · 24 Nov 1922"]
        ]
      },
      "151-inf": {
        name: "151st Infantry",
        origin: "Indiana militia",
        stages: [
          {symbol: "IN.15.inf.unit", year: "1811", title: "Indiana militia", sub: "Tippecanoe · Regimental tradition", ref: source[5]},
          {symbol: "IN.38.inf.reg.1", year: "1888", title: "1st Regiment", sub: "Indiana Legion · Company D branch", ref: source[21]},
          {symbol: "IN.48.inf.reg.1", year: "1917", title: "1st Indiana Infantry", sub: "Joined by Troop A, Indiana Cavalry", ref: source[2]},
          {symbol: "@151-inf", year: "1918", title: "151st Infantry", sub: "76th Infantry Brigade", ref: source[0]},
          {symbol: "IN.48.inf.reg.151", year: "30 June 1921", title: "151st Infantry", sub: "Shelbyville · Indiana", ref: source[19]}
        ],
        body: [
          ["Indiana traditions", "The Indiana Guard traces the regiment’s roots to militia at Tippecanoe. In 1917 the War Department combined the 1st Indiana and Troop A of the 1st Indiana Cavalry. The last part of the regiment reached England on 25 October 1918."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "151-inf-hq",
            label: "HQ Company",
            station: "151st Infantry",
            group: "Regimental companies",
            info: description["149-inf-hq"],
            stages: [
                {symbol: "@151-inf", year: "1918", title: "151st Infantry", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "151-inf-mg",
            label: "Machine Gun Company",
            station: "151st Infantry",
            group: "Regimental companies",
            info: description["149-inf-mg"],
            stages: [
                {symbol: "@151-inf", year: "1918", title: "151st Infantry", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "151-inf-supply",
            label: "Supply Company",
            station: "151st Infantry",
            group: "Regimental companies",
            info: description["149-inf-supply"],
            stages: [
                {symbol: "@151-inf", year: "1918", title: "151st Infantry", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-151-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@151-inf", year: "1918", title: "151st Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@1-151-inf", year: "1918", title: "1st Battalion", sub: "151st Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-151-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@151-inf", year: "1918", title: "151st Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@1-151-inf", year: "1918", title: "1st Battalion", sub: "151st Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-151-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@151-inf", year: "1918", title: "151st Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@1-151-inf", year: "1918", title: "1st Battalion", sub: "151st Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-151-d",
            label: "Company D",
            station: "Capt. James W. Hurt",
            group: "1st Battalion",
            info: description["1-149-a"],
            history: "The company reached 250 men at Camp Shelby. In June 1918 it sent 69 men to the 1st Division as replacements.",
            stages: [
                {symbol: "IN.38.inf.co.D.1", year: "1888", title: "Company D", sub: "1st Regiment · Indiana Legion", ref: source[21]},
                {symbol: "IN.48.inf.co.D.1", year: "1916", title: "Company D", sub: "Llano Grande · Texas", ref: source[21]}
              ],
            ref: source[21]
          },
          {
            id: "2-151-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@151-inf", year: "1918", title: "151st Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@2-151-inf", year: "1918", title: "2nd Battalion", sub: "151st Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "2-151-f",
            label: "Company F",
            station: "Indiana National Guard",
            group: "2nd Battalion",
            info: description["1-149-a"],
            history: "The company traces its roots to Kokomo’s Howard Veterans. After border duty it kept the letter F when the 1st Indiana became the 151st.",
            stages: [
                {symbol: "IN.38.inf.co", year: "1881", title: "Howard Veterans", sub: "Kokomo · Indiana", ref: source[22]},
                {symbol: "IN.45.inf.co.F.1", year: "1898", title: "Company F", sub: "Federal muster · Indianapolis", ref: source[22]},
                {symbol: "IN.48.inf.co.F.1", year: "1916", title: "Company F", sub: "1st Indiana · Llano Grande", ref: source[22]}
              ],
            ref: source[22]
          },
          {
            id: "2-151-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@151-inf", year: "1918", title: "151st Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@2-151-inf", year: "1918", title: "2nd Battalion", sub: "151st Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "2-151-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@151-inf", year: "1918", title: "151st Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@2-151-inf", year: "1918", title: "2nd Battalion", sub: "151st Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "3-151-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@151-inf", year: "1918", title: "151st Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@3-151-inf", year: "1918", title: "3rd Battalion", sub: "151st Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "3-151-k",
            label: "Company K",
            station: "Martinsville · Indiana",
            group: "3rd Battalion",
            info: description["1-149-a"],
            history: "The company formed at the Martinsville courthouse. It served nine months on the border and went overseas with Capt. William Waters in command.",
            stages: [
                {symbol: "IN.45.inf.co.K", year: "April 1898", title: "Company K", sub: "Martinsville · Indiana", ref: source[23]},
                {symbol: "IN.48.inf.co.K.1", year: "1916", title: "Company K", sub: "1st Indiana Infantry", ref: source[23]}
              ],
            ref: source[23]
          },
          {
            id: "3-151-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@151-inf", year: "1918", title: "151st Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@3-151-inf", year: "1918", title: "3rd Battalion", sub: "151st Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "3-151-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@151-inf", year: "1918", title: "151st Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@3-151-inf", year: "1918", title: "3rd Battalion", sub: "151st Infantry", ref: source[0]}
              ],
            ref: source[18]
          }
        ],
        related: ["152-inf", "139-mg"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[22], "Indiana Guard · Company F"],
          [source[23], "Indiana Guard · Company K"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[18], "AEF organization tables · 1918"],
          [source[5], "Indiana militia · 1811"],
          [source[21], "1st Regiment · 1888"],
          [source[19], "151st Infantry · 30 June 1921"]
        ]
      },
      "152-inf": {
        name: "152nd Infantry",
        origin: "2nd Regiment",
        stages: [
          {symbol: "IN.38.inf.reg.2", year: "1882", title: "2nd Regiment", sub: "Indiana Legion", ref: source[24]},
          {symbol: "IN.45.inf.reg.158", year: "May 1898", title: "158th Indiana Volunteers", sub: "Spanish-American War", ref: source[24]},
          {symbol: "IN.48.inf.reg.2", year: "1916–17", title: "2nd Indiana Infantry", sub: "Mexican border service", ref: source[24]},
          {symbol: "@152-inf", year: "1918", title: "152nd Infantry", sub: "76th Infantry Brigade", ref: source[0]},
          {symbol: "IN.48.inf.reg.152", year: "15 Nov 1921", title: "152nd Infantry", sub: "Indianapolis · Indiana", ref: source[25]}
        ],
        body: [
          ["From independent companies", "The Indianapolis Light Infantry, McKeen Cadets, Evansville Rifles and nine other companies formed the 2nd Indiana Legion. Its successor joined Troops C and D of the 1st Indiana Cavalry to form the 152nd on 1 October 1917."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "152-inf-hq",
            label: "HQ Company",
            station: "152nd Infantry",
            group: "Regimental companies",
            info: description["149-inf-hq"],
            stages: [
                {symbol: "@152-inf", year: "1918", title: "152nd Infantry", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "152-inf-mg",
            label: "Machine Gun Company",
            station: "152nd Infantry",
            group: "Regimental companies",
            info: description["149-inf-mg"],
            stages: [
                {symbol: "@152-inf", year: "1918", title: "152nd Infantry", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "152-inf-supply",
            label: "Supply Company",
            station: "152nd Infantry",
            group: "Regimental companies",
            info: description["149-inf-supply"],
            stages: [
                {symbol: "@152-inf", year: "1918", title: "152nd Infantry", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-152-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@152-inf", year: "1918", title: "152nd Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@1-152-inf", year: "1918", title: "1st Battalion", sub: "152nd Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-152-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@152-inf", year: "1918", title: "152nd Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@1-152-inf", year: "1918", title: "1st Battalion", sub: "152nd Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-152-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@152-inf", year: "1918", title: "152nd Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@1-152-inf", year: "1918", title: "1st Battalion", sub: "152nd Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "1-152-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@152-inf", year: "1918", title: "152nd Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@1-152-inf", year: "1918", title: "1st Battalion", sub: "152nd Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "2-152-e",
            label: "Company E",
            station: "Kokomo · Indiana",
            group: "2nd Battalion",
            info: description["1-149-a"],
            history: "The company returned from the border before its wartime call. After the war Indiana reorganized it at Lafayette in 1921.",
            stages: [
                {symbol: "IN.45.inf.co.E.2", year: "1903", title: "Company E", sub: "Kokomo · 2nd Indiana Infantry", ref: source[26]},
                {symbol: "IN.48.inf.co.E.2", year: "1916", title: "Company E", sub: "Mexican border service", ref: source[26]}
              ],
            ref: source[26]
          },
          {
            id: "2-152-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@152-inf", year: "1918", title: "152nd Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@2-152-inf", year: "1918", title: "2nd Battalion", sub: "152nd Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "2-152-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@152-inf", year: "1918", title: "152nd Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@2-152-inf", year: "1918", title: "2nd Battalion", sub: "152nd Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "2-152-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@152-inf", year: "1918", title: "152nd Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@2-152-inf", year: "1918", title: "2nd Battalion", sub: "152nd Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "3-152-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@152-inf", year: "1918", title: "152nd Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@3-152-inf", year: "1918", title: "3rd Battalion", sub: "152nd Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "3-152-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@152-inf", year: "1918", title: "152nd Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@3-152-inf", year: "1918", title: "3rd Battalion", sub: "152nd Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "3-152-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@152-inf", year: "1918", title: "152nd Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@3-152-inf", year: "1918", title: "3rd Battalion", sub: "152nd Infantry", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "3-152-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-149-a"],
            stages: [
                {symbol: "@152-inf", year: "1918", title: "152nd Infantry", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@3-152-inf", year: "1918", title: "3rd Battalion", sub: "152nd Infantry", ref: source[0]}
              ],
            ref: source[18]
          }
        ],
        related: ["151-inf", "139-mg"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[18], "AEF organization tables · 1918"],
          [source[24], "2nd Regiment · 1882"],
          [source[25], "152nd Infantry · 15 Nov 1921"]
        ]
      },
      "139-mg": {
        name: "139th Machine Gun Battalion",
        origin: "Indiana infantry detachments",
        stages: [
          {symbol: "IN.48.inf.unit", year: "1917", title: "Indiana infantry detachments", sub: "3rd and 4th Indiana", ref: source[2]},
          {symbol: "@139-mg", year: "1918", title: "139th Machine Gun Battalion", sub: "76th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Two machine gun companies", "Each regiment supplied its machine gun company. The 4th Indiana also supplied Companies L and M. The balance of both infantry regiments went chiefly to the field artillery."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "139-mg-a",
            label: "Company A",
            station: "139th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["149-inf-mg"],
            stages: [
                {symbol: "@139-mg", year: "1918", title: "139th Machine Gun Battalion", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "139-mg-b",
            label: "Company B",
            station: "139th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["149-inf-mg"],
            stages: [
                {symbol: "@139-mg", year: "1918", title: "139th Machine Gun Battalion", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "139-mg-c",
            label: "Company C",
            station: "139th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["149-inf-mg"],
            stages: [
                {symbol: "@139-mg", year: "1918", title: "139th Machine Gun Battalion", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "139-mg-d",
            label: "Company D",
            station: "139th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["149-inf-mg"],
            stages: [
                {symbol: "@139-mg", year: "1918", title: "139th Machine Gun Battalion", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[18]
          }
        ],
        related: ["151-inf", "152-inf"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[18], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "63rd Field Artillery Brigade",
        origin: "Indiana and Kentucky infantry",
        stages: [
          {symbol: "IN+KY.48.art.bde.63", year: "1 Oct 1917", title: "63rd Field Artillery Brigade", sub: "Indiana and Kentucky infantry", ref: source[1]},
          {symbol: "@artillery", year: "1918", title: "63rd Field Artillery Brigade", sub: "38th Division", ref: source[0]}
        ],
        body: [
          ["Infantry to artillery", "The 3rd and 4th Indiana and 1st Kentucky furnished most of the brigade. In October 1918 the artillery went to Ploërmel, then trained at Camp de Meucon. The mortar battery took a separate route."],
          ["1918 organization", "137th Field Artillery, 138th Field Artillery, 139th Field Artillery and the 113th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Army War College · Detached units and the record cadre"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"]
        ]
      },
      "137-fa": {
        name: "137th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "IN.48.inf.reg.3", year: "1917", title: "3rd Indiana Infantry", sub: "Headquarters, supply and three battalions", ref: source[2]},
          {symbol: "@137-fa", year: "1918", title: "137th Field Artillery", sub: "75 mm guns · 63rd Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["One regiment changes branch", "All three battalions, the headquarters company and the supply company provided the personnel for the 137th. The machine gun company went instead to the 139th Machine Gun Battalion."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "137-fa-hq",
            label: "HQ Company",
            station: "Indiana National Guard",
            group: "Regimental companies",
            info: description["137-fa-hq"],
            history: "The headquarters company transferred with all three infantry battalions. The table names the contributor at regimental level.",
            stages: [
                {symbol: "IN.48.hq.co..3", year: "1917", title: "Headquarters Company", sub: "3rd Indiana Infantry · Contributor", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "137-fa-supply",
            label: "Supply Company",
            station: "Indiana National Guard",
            group: "Regimental companies",
            info: description["137-fa-supply"],
            history: "The supply company transferred with all three infantry battalions. The table names the contributor at regimental level.",
            stages: [
                {symbol: "IN.48.sup.co..3", year: "1917", title: "Supply Company", sub: "3rd Indiana Infantry · Contributor", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "1-137-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-137-fa-a"],
            stages: [
                {symbol: "@137-fa", year: "1918", title: "137th Field Artillery", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@1-137-fa", year: "1918", title: "1st Battalion", sub: "137th Field Artillery", ref: source[0]}
              ],
            ref: source[27]
          },
          {
            id: "1-137-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-137-fa-a"],
            stages: [
                {symbol: "@137-fa", year: "1918", title: "137th Field Artillery", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@1-137-fa", year: "1918", title: "1st Battalion", sub: "137th Field Artillery", ref: source[0]}
              ],
            ref: source[27]
          },
          {
            id: "1-137-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-137-fa-a"],
            stages: [
                {symbol: "@137-fa", year: "1918", title: "137th Field Artillery", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@1-137-fa", year: "1918", title: "1st Battalion", sub: "137th Field Artillery", ref: source[0]}
              ],
            ref: source[27]
          },
          {
            id: "2-137-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-137-fa-a"],
            stages: [
                {symbol: "@137-fa", year: "1918", title: "137th Field Artillery", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@2-137-fa", year: "1918", title: "2nd Battalion", sub: "137th Field Artillery", ref: source[0]}
              ],
            ref: source[27]
          },
          {
            id: "2-137-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-137-fa-a"],
            stages: [
                {symbol: "@137-fa", year: "1918", title: "137th Field Artillery", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@2-137-fa", year: "1918", title: "2nd Battalion", sub: "137th Field Artillery", ref: source[0]}
              ],
            ref: source[27]
          },
          {
            id: "2-137-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-137-fa-a"],
            stages: [
                {symbol: "@137-fa", year: "1918", title: "137th Field Artillery", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@2-137-fa", year: "1918", title: "2nd Battalion", sub: "137th Field Artillery", ref: source[0]}
              ],
            ref: source[27]
          }
        ],
        related: ["138-fa", "139-fa", "113-mortar"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[27], "AEF organization tables · 1918"]
        ]
      },
      "138-fa": {
        name: "138th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "KY.26.inf.unit", year: "1839", title: "Louisville Legion", sub: "Kentucky militia", ref: source[28]},
          {symbol: "KY.28.inf.reg.1", year: "1846", title: "1st Kentucky Volunteers", sub: "Mexican War", ref: source[28]},
          {symbol: "KY.33.inf.reg.1", year: "1860", title: "1st Kentucky Infantry", sub: "Louisville and Marion Rifle battalions", ref: source[28]},
          {symbol: "KY.48.art.reg.138", year: "9 Oct 1917", title: "138th Field Artillery", sub: "Conversion at Camp Shelby", ref: source[29]},
          {symbol: "@138-fa", year: "1918", title: "138th Field Artillery", sub: "75 mm guns · 63rd Field Artillery Brigade", ref: source[0]},
          {symbol: "KY.48.art.reg.138", year: "30 June 1922", title: "138th Field Artillery", sub: "Louisville · Kentucky", ref: source[29]}
        ],
        body: [
          ["Louisville Legion", "Headquarters, supply and the first two battalions of the 1st Kentucky provided the main organization. The regiment had served near El Paso before moving to Mississippi. It sailed from New York in October 1918."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "138-fa-hq",
            label: "HQ Company",
            station: "138th Field Artillery",
            group: "Regimental companies",
            info: description["137-fa-hq"],
            stages: [
                {symbol: "KY.48.art.reg.138", year: "9 Oct 1917", title: "138th Field Artillery", sub: "Conversion at Camp Shelby", ref: source[29]}
              ],
            ref: source[27]
          },
          {
            id: "138-fa-supply",
            label: "Supply Company",
            station: "138th Field Artillery",
            group: "Regimental companies",
            info: description["137-fa-supply"],
            stages: [
                {symbol: "KY.48.art.reg.138", year: "9 Oct 1917", title: "138th Field Artillery", sub: "Conversion at Camp Shelby", ref: source[29]}
              ],
            ref: source[27]
          },
          {
            id: "1-138-fa-a",
            label: "Battery A",
            station: "Louisville · Kentucky",
            group: "1st Battalion",
            info: description["1-137-fa-a"],
            history: "Capt. J. B. Castleman first commanded the company. Capt. Pinkney Varble led the battery overseas.",
            stages: [
                {symbol: "KY.38.inf.co.A", year: "1878", title: "Company A", sub: "Louisville Legion", ref: source[30]},
                {symbol: "KY.45.inf.co.A.1", year: "1898", title: "Company A", sub: "1st Kentucky Volunteers", ref: source[30]}
              ],
            ref: source[30]
          },
          {
            id: "1-138-fa-b",
            label: "Battery B",
            station: "Louisville · Kentucky",
            group: "1st Battalion",
            info: description["1-137-fa-a"],
            history: "Capt. Leo Medley commanded Company B during service on the Mexican border.",
            stages: [
                {symbol: "KY.48.inf.co.B.1", year: "1916", title: "Company B", sub: "1st Kentucky Infantry", ref: source[31]}
              ],
            ref: source[31]
          },
          {
            id: "1-138-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-137-fa-a"],
            stages: [
                {symbol: "KY.48.art.reg.138", year: "9 Oct 1917", title: "138th Field Artillery", sub: "Conversion at Camp Shelby", ref: source[29]},
                {symbol: "@1-138-fa", year: "1918", title: "1st Battalion", sub: "138th Field Artillery", ref: source[0]}
              ],
            ref: source[27]
          },
          {
            id: "2-138-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-137-fa-a"],
            stages: [
                {symbol: "KY.48.art.reg.138", year: "9 Oct 1917", title: "138th Field Artillery", sub: "Conversion at Camp Shelby", ref: source[29]},
                {symbol: "@2-138-fa", year: "1918", title: "2nd Battalion", sub: "138th Field Artillery", ref: source[0]}
              ],
            ref: source[27]
          },
          {
            id: "2-138-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-137-fa-a"],
            stages: [
                {symbol: "KY.48.art.reg.138", year: "9 Oct 1917", title: "138th Field Artillery", sub: "Conversion at Camp Shelby", ref: source[29]},
                {symbol: "@2-138-fa", year: "1918", title: "2nd Battalion", sub: "138th Field Artillery", ref: source[0]}
              ],
            ref: source[27]
          },
          {
            id: "2-138-fa-f",
            label: "Battery F",
            station: "Capt. George M. Chescheir",
            group: "2nd Battalion",
            info: description["1-137-fa-a"],
            history: "The battery history also identifies enlisted men from the regimental machine gun company. Its former commander led the battery.",
            stages: [
                {symbol: "KY.48.inf.co.GH.1", year: "1917", title: "Companies G and H", sub: "1st Kentucky · Enlisted personnel", ref: source[32]}
              ],
            ref: source[32]
          }
        ],
        related: ["137-fa", "139-fa", "113-mortar"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[10], "Kentucky Guard · Louisville Legion"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[27], "AEF organization tables · 1918"],
          [source[28], "Louisville Legion · 1839"],
          [source[29], "138th Field Artillery · 9 Oct 1917"]
        ]
      },
      "139-fa": {
        name: "139th Field Artillery",
        origin: "6-inch howitzers",
        stages: [
          {symbol: "IN.48.inf.reg.4", year: "1 May 1917", title: "4th Indiana Infantry", sub: "Headquarters · Indianapolis", ref: source[33]},
          {symbol: "IN.48.art.reg.139", year: "1 Oct 1917", title: "139th Field Artillery", sub: "Indiana National Guard", ref: source[33]},
          {symbol: "@139-fa", year: "1918", title: "139th Field Artillery", sub: "6-inch howitzers · 63rd Field Artillery Brigade", ref: source[0]},
          {symbol: "IN.48.art.reg.139", year: "13 Nov 1922", title: "139th Field Artillery", sub: "Indianapolis · Indiana", ref: source[33]}
        ],
        body: [
          ["Indianapolis to Camp Shelby", "The 4th Indiana furnished Companies A through I and K, plus headquarters and supply companies. Indiana Cavalry Troop B joined them. The Army lists 6-inch weapons for this regiment."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 6-inch howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "139-fa-hq",
            label: "HQ Company",
            station: "139th Field Artillery",
            group: "Regimental companies",
            info: description["137-fa-hq"],
            stages: [
                {symbol: "IN.48.art.reg.139", year: "1 Oct 1917", title: "139th Field Artillery", sub: "Indiana National Guard", ref: source[33]}
              ],
            ref: source[27]
          },
          {
            id: "139-fa-supply",
            label: "Supply Company",
            station: "139th Field Artillery",
            group: "Regimental companies",
            info: description["137-fa-supply"],
            stages: [
                {symbol: "IN.48.art.reg.139", year: "1 Oct 1917", title: "139th Field Artillery", sub: "Indiana National Guard", ref: source[33]}
              ],
            ref: source[27]
          },
          {
            id: "1-139-fa-a",
            label: "Battery A",
            station: "6-inch howitzers",
            group: "1st Battalion",
            info: description["1-139-fa-a"],
            stages: [
                {symbol: "IN.48.art.reg.139", year: "1 Oct 1917", title: "139th Field Artillery", sub: "Indiana National Guard", ref: source[33]},
                {symbol: "@1-139-fa", year: "1918", title: "1st Battalion", sub: "139th Field Artillery", ref: source[0]}
              ],
            ref: source[27]
          },
          {
            id: "1-139-fa-b",
            label: "Battery B",
            station: "6-inch howitzers",
            group: "1st Battalion",
            info: description["1-139-fa-a"],
            stages: [
                {symbol: "IN.48.art.reg.139", year: "1 Oct 1917", title: "139th Field Artillery", sub: "Indiana National Guard", ref: source[33]},
                {symbol: "@1-139-fa", year: "1918", title: "1st Battalion", sub: "139th Field Artillery", ref: source[0]}
              ],
            ref: source[27]
          },
          {
            id: "2-139-fa-c",
            label: "Battery C",
            station: "6-inch howitzers",
            group: "2nd Battalion",
            info: description["1-139-fa-a"],
            stages: [
                {symbol: "IN.48.art.reg.139", year: "1 Oct 1917", title: "139th Field Artillery", sub: "Indiana National Guard", ref: source[33]},
                {symbol: "@2-139-fa", year: "1918", title: "2nd Battalion", sub: "139th Field Artillery", ref: source[0]}
              ],
            ref: source[27]
          },
          {
            id: "2-139-fa-d",
            label: "Battery D",
            station: "6-inch howitzers",
            group: "2nd Battalion",
            info: description["1-139-fa-a"],
            stages: [
                {symbol: "IN.48.art.reg.139", year: "1 Oct 1917", title: "139th Field Artillery", sub: "Indiana National Guard", ref: source[33]},
                {symbol: "@2-139-fa", year: "1918", title: "2nd Battalion", sub: "139th Field Artillery", ref: source[0]}
              ],
            ref: source[27]
          },
          {
            id: "3-139-fa-e",
            label: "Battery E",
            station: "6-inch howitzers",
            group: "3rd Battalion",
            info: description["1-139-fa-a"],
            stages: [
                {symbol: "IN.48.art.reg.139", year: "1 Oct 1917", title: "139th Field Artillery", sub: "Indiana National Guard", ref: source[33]},
                {symbol: "@3-139-fa", year: "1918", title: "3rd Battalion", sub: "139th Field Artillery", ref: source[0]}
              ],
            ref: source[27]
          },
          {
            id: "3-139-fa-f",
            label: "Battery F",
            station: "6-inch howitzers",
            group: "3rd Battalion",
            info: description["1-139-fa-a"],
            stages: [
                {symbol: "IN.48.art.reg.139", year: "1 Oct 1917", title: "139th Field Artillery", sub: "Indiana National Guard", ref: source[33]},
                {symbol: "@3-139-fa", year: "1918", title: "3rd Battalion", sub: "139th Field Artillery", ref: source[0]}
              ],
            ref: source[27]
          }
        ],
        related: ["137-fa", "138-fa", "113-mortar"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[27], "AEF organization tables · 1918"],
          [source[33], "4th Indiana Infantry · 1 May 1917"]
        ]
      },
      "113-mortar": {
        name: "113th Trench Mortar Battery",
        origin: "Company L",
        stages: [
          {symbol: "KY.48.inf.co.L.1", year: "1917", title: "Company L", sub: "1st Kentucky Infantry", ref: source[2]},
          {symbol: "@113-mortar", year: "1918", title: "113th Trench Mortar Battery", sub: "63rd Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Separate duty", "The company became the trench mortar battery of the 63rd Brigade. It went to Vitrey while the other artillery units moved to Ploërmel. The battery sailed for home on 4 January 1919."]
        ],
        caption: "",
        rows: [
          {
            id: "113-mortar-battery",
            label: "Mortar Battery",
            station: "63rd Field Artillery Brigade",
            group: "Wartime organization",
            info: description["113-mortar-battery"],
            stages: [
                {symbol: "KY.48.inf.co.L.1", year: "1917", title: "Company L", sub: "1st Kentucky Infantry", ref: source[2]}
              ],
            ref: source[27]
          }
        ],
        related: ["137-fa", "138-fa", "139-fa"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Army War College · Detached units and the record cadre"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[27], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "38th Division",
        stages: [
          {symbol: "IN+KY+WV.48.inf.div.38", year: "Aug 1917", title: "38th Division", sub: "Camp Shelby · Mississippi", ref: source[1]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "38th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Three assignments in France", "The engineers worked for the Services of Supply. The signal battalion moved to a replacement depot and the divisional machine gun battalion contributed to the division record cadre."]
        ],
        rows: [],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Army War College · Detached units and the record cadre"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"]
        ]
      },
      "137-mg": {
        name: "137th Machine Gun Battalion",
        origin: "1st West Virginia Infantry",
        stages: [
          {symbol: "WV.45.inf.reg.1", year: "1899", title: "1st West Virginia Infantry", sub: "Reorganized after service in 1898", ref: source[7]},
          {symbol: "WV.48.inf.bn.1.1", year: "15 Sept 1917", title: "1st Battalion", sub: "1st West Virginia and machine gun company", ref: source[7]},
          {symbol: "@137-mg", year: "1918", title: "137th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["West Virginia companies", "Companies A through D and the machine gun company of the 1st West Virginia furnished the battalion. At Le Mans a small record cadre represented it alongside both infantry brigades."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "137-mg-a",
            label: "Company A",
            station: "137th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["137-mg-a"],
            stages: [
                {symbol: "@137-mg", year: "1918", title: "137th Machine Gun Battalion", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[18]
          },
          {
            id: "137-mg-b",
            label: "Company B",
            station: "137th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["137-mg-a"],
            stages: [
                {symbol: "@137-mg", year: "1918", title: "137th Machine Gun Battalion", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[18]
          }
        ],
        related: ["113-eng", "113-sig"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Army War College · Detached units and the record cadre"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[18], "AEF organization tables · 1918"],
          [source[7], "1st West Virginia Infantry · 1899"]
        ]
      },
      "113-eng": {
        name: "113th Engineers",
        origin: "1st Separate Battalion",
        stages: [
          {symbol: "IN.48.eng.bn.1", year: "March 1917", title: "1st Separate Battalion", sub: "Indiana Engineers · Terre Haute", ref: source[9]},
          {symbol: "IN+KY+WV.48.eng.reg.113", year: "19 Sept 1917", title: "113th Engineers", sub: "Indiana, Kentucky and West Virginia", ref: source[9]},
          {symbol: "@113-eng", year: "1918", title: "113th Engineers", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Engineers and infantrymen", "The Indiana battalion joined men from Company M of the 3rd Kentucky and Companies E and F of the 1st West Virginia. The Army’s West Virginia lineage also names headquarters company as a contributor."],
          ["Detached service", "The engineers sailed on 15 September 1918. They established headquarters at Latrecey under the Services of Supply. In April 1919 the 1st Battalion moved to Konz for duty with the 89th Division."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-113-eng-a",
            label: "Company A",
            station: "Terre Haute · Indiana",
            group: "1st Battalion",
            info: description["1-113-eng-a"],
            history: "Indiana’s history identifies the company organized at Terre Haute as the first to bear the designation Company A, 113th Engineers.",
            stages: [
                {symbol: "IN.48.eng.bn.1", year: "1917", title: "Indiana Engineers", sub: "1st Separate Battalion · Terre Haute", ref: source[34]}
              ],
            ref: source[34]
          },
          {
            id: "1-113-eng-b",
            label: "Company B",
            station: "Russellville · Kentucky",
            group: "1st Battalion",
            info: description["1-113-eng-a"],
            history: "The company disbanded in 1905 and reformed in 1916. Its enlisted men transferred to Company B. Its officers went to the 149th Infantry.",
            stages: [
                {symbol: "KY.45.inf.co.M.3", year: "1902", title: "Company M", sub: "Russellville · 3rd Kentucky", ref: source[35]},
                {symbol: "KY.48.inf.co.M.3", year: "1916", title: "Company M", sub: "Reorganized for border duty", ref: source[35]}
              ],
            ref: source[35]
          },
          {
            id: "1-113-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-113-eng-a"],
            stages: [
                {symbol: "@113-eng", year: "1918", title: "113th Engineers", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@1-113-eng", year: "1918", title: "1st Battalion", sub: "113th Engineers", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-113-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-113-eng-a"],
            stages: [
                {symbol: "@113-eng", year: "1918", title: "113th Engineers", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@2-113-eng", year: "1918", title: "2nd Battalion", sub: "113th Engineers", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-113-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-113-eng-a"],
            stages: [
                {symbol: "@113-eng", year: "1918", title: "113th Engineers", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@2-113-eng", year: "1918", title: "2nd Battalion", sub: "113th Engineers", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-113-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-113-eng-a"],
            stages: [
                {symbol: "@113-eng", year: "1918", title: "113th Engineers", sub: "Parent unit · 38th Division", ref: source[0]},
                {symbol: "@2-113-eng", year: "1918", title: "2nd Battalion", sub: "113th Engineers", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["113-eng-train"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[7], "Army lineage series · West Virginia engineers"],
          [source[4], "Army War College · Detached units and the record cadre"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"],
          [source[9], "1st Separate Battalion · March 1917"]
        ]
      },
      "113-sig": {
        name: "113th Field Signal Battalion",
        origin: "State signal troops",
        stages: [
          {symbol: "IN+KY.48.sig.unit", year: "1917", title: "State signal troops", sub: "Indiana and Kentucky", ref: source[8]},
          {symbol: "@113-sig", year: "1918", title: "113th Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Two companies supplied a third", "Indiana’s Company A and Kentucky’s Company B provided the basis for Company C. The battalion moved to the Signal Corps Replacement Depot at Cour-Cheverny on 8 November 1918."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "113-sig-a",
            label: "Company A",
            station: "Capt. Norman A. Nicolai",
            group: "Signal companies",
            info: description["113-sig-a"],
            history: "Indiana’s first signal company served on the Mexican border. Capt. Norman Nicolai commanded Company A when the battalion formed.",
            stages: [
                {symbol: "IN.45.sig.co", year: "c. 1903", title: "Indiana Signal Company", sub: "Indianapolis · Indiana", ref: source[8]},
                {symbol: "IN.48.sig.co.A", year: "1917", title: "Signal Company A", sub: "Indiana National Guard", ref: source[8]}
              ],
            ref: source[8]
          },
          {
            id: "113-sig-b",
            label: "Company B",
            station: "Kentucky National Guard",
            group: "Signal companies",
            info: description["113-sig-b"],
            history: "Kentucky’s company combined with Indiana signal troops in September 1917.",
            stages: [
                {symbol: "KY.48.sig.co.B", year: "1917", title: "Field Signal Company B", sub: "Kentucky National Guard", ref: source[8]}
              ],
            ref: source[8]
          },
          {
            id: "113-sig-c",
            label: "Company C",
            station: "New organization",
            group: "Signal companies",
            info: description["113-sig-c"],
            history: "The first two companies supplied the nucleus of Company C.",
            stages: [
                {symbol: "IN+KY.48.sig.co.AB", year: "1917", title: "Companies A and B", sub: "Staff for a new company", ref: source[8]}
              ],
            ref: source[8]
          }
        ],
        related: ["137-mg", "113-eng"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Army War College · Detached units and the record cadre"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"],
          [source[8], "State signal troops · 1917"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "38th Division",
        stages: [
          {symbol: "IN+KY+WV.48.inf.div.38", year: "Aug 1917", title: "38th Division", sub: "Camp Shelby · Mississippi", ref: source[1]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "38th Division · Support units", ref: source[0]}
        ],
        body: [
          ["The trains split in France", "The ammunition train divided by mode of transport. Supply companies served at Bordeaux. The engineer train went with its regiment, while military police and medical units left small groups to maintain their records."]
        ],
        rows: [],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Army War College · Detached units and the record cadre"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"]
        ]
      },
      "113-mp": {
        name: "113th Train Headquarters and Military Police",
        origin: "38th Division",
        stages: [
          {symbol: "IN+KY+WV.48.inf.div.38", year: "Aug 1917", title: "38th Division", sub: "Camp Shelby · Mississippi", ref: source[1]},
          {symbol: "@113-mp", year: "1918", title: "113th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Transferred personnel", "The War Department lists transfers as the source for the train headquarters and military police. The division record cadre represented them at Le Mans."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "113-mp-1",
            label: "1st MP Company",
            station: "113th Train Headquarters and Military Police",
            group: "Military police",
            info: description["113-mp-1"],
            stages: [
                {symbol: "@113-mp", year: "1918", title: "113th Train Headquarters and Military Police", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "113-mp-2",
            label: "2nd MP Company",
            station: "113th Train Headquarters and Military Police",
            group: "Military police",
            info: description["113-mp-1"],
            stages: [
                {symbol: "@113-mp", year: "1918", title: "113th Train Headquarters and Military Police", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Army War College · Detached units and the record cadre"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "113-ammo": {
        name: "113th Ammunition Train",
        origin: "Guard infantry companies",
        stages: [
          {symbol: "WV+KY.48.inf.unit", year: "1917", title: "Guard infantry companies", sub: "West Virginia and Kentucky", ref: source[2]},
          {symbol: "@113-ammo", year: "1918", title: "113th Ammunition Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Six source companies", "The train drew on G and H of the 1st West Virginia, L of the 3rd Kentucky and I, K and M of the 1st Kentucky. Its motor companies reached Marseille on 24 November 1918. The animal section sailed from Brest on 26 December."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "113-ammo-a",
            label: "Company A",
            station: "Motor transport",
            group: "Ammunition companies",
            info: description["113-ammo-a"],
            history: "Company A belonged to the motor section sent to Marseille.",
            stages: [
                {symbol: "US.48.trk.bn.1.113", year: "Nov 1918", title: "Motor section", sub: "113th Ammunition Train", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "113-ammo-b",
            label: "Company B",
            station: "Motor transport",
            group: "Ammunition companies",
            info: description["113-ammo-a"],
            history: "Company B belonged to the motor section sent to Marseille.",
            stages: [
                {symbol: "US.48.trk.bn.1.113", year: "Nov 1918", title: "Motor section", sub: "113th Ammunition Train", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "113-ammo-c",
            label: "Company C",
            station: "Motor transport",
            group: "Ammunition companies",
            info: description["113-ammo-a"],
            history: "Company C belonged to the motor section sent to Marseille. The Barbourville company had served as Company M on the Mexican border.",
            stages: [
                {symbol: "KY.48.inf.co.M.1", year: "1916", title: "Company M", sub: "1st Kentucky · Knox County", ref: source[36]},
                {symbol: "US.48.trk.bn.1.113", year: "Nov 1918", title: "Motor section", sub: "113th Ammunition Train", ref: source[4]}
              ],
            ref: source[36]
          },
          {
            id: "113-ammo-d",
            label: "Company D",
            station: "Motor transport",
            group: "Ammunition companies",
            info: description["113-ammo-a"],
            history: "Company D belonged to the motor section sent to Marseille.",
            stages: [
                {symbol: "US.48.trk.bn.1.113", year: "Nov 1918", title: "Motor section", sub: "113th Ammunition Train", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "113-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["113-ammo-e"],
            stages: [
                {symbol: "@113-ammo", year: "1918", title: "113th Ammunition Train", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "113-ammo-f",
            label: "Company F",
            station: "Animal transport",
            group: "Ammunition companies",
            info: description["113-ammo-e"],
            history: "The Army traces Company F to the 3rd Kentucky’s 3rd Battalion. Its Company L appears among the train’s contributors.",
            stages: [
                {symbol: "KY.48.inf.bn.3.3", year: "1917", title: "3rd Battalion", sub: "3rd Kentucky Infantry", ref: source[11]}
              ],
            ref: source[11]
          },
          {
            id: "113-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["113-ammo-g"],
            stages: [
                {symbol: "@113-ammo", year: "1918", title: "113th Ammunition Train", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[7], "Army lineage series · West Virginia Companies G and H"],
          [source[11], "Army lineage series · 3rd Kentucky Infantry"],
          [source[4], "Army War College · Detached units and the record cadre"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "113-supply": {
        name: "113th Supply Train",
        origin: "Transferred personnel",
        stages: [
          {symbol: "IN+KY.48.sup.unit", year: "Oct 1917", title: "Transferred personnel", sub: "Supply train · Camp Shelby", ref: source[37]},
          {symbol: "@113-supply", year: "1918", title: "113th Supply Train", sub: "Division trains", ref: source[0]},
          {symbol: "IN+KY.48.sup.reg.113", year: "1936", title: "113th Quartermaster Regiment", sub: "Indiana and Kentucky", ref: source[38]}
        ],
        body: [
          ["Convoy service", "Individuals from units already in federal service formed the train. It went to Bordeaux on 19 November for convoy duty. In 1927 the Army combined the wartime organization with the division quartermaster train."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "113-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["113-supply-a"],
            stages: [
                {symbol: "@113-supply", year: "1918", title: "113th Supply Train", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "113-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["113-supply-a"],
            stages: [
                {symbol: "@113-supply", year: "1918", title: "113th Supply Train", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "113-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["113-supply-a"],
            stages: [
                {symbol: "@113-supply", year: "1918", title: "113th Supply Train", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "113-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["113-supply-a"],
            stages: [
                {symbol: "@113-supply", year: "1918", title: "113th Supply Train", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "113-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["113-supply-a"],
            stages: [
                {symbol: "@113-supply", year: "1918", title: "113th Supply Train", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "113-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["113-supply-a"],
            stages: [
                {symbol: "@113-supply", year: "1918", title: "113th Supply Train", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Army War College · Detached units and the record cadre"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"],
          [source[37], "Transferred personnel · Oct 1917"],
          [source[38], "113th Quartermaster Regiment · 1936"]
        ]
      },
      "113-eng-train": {
        name: "113th Engineer Train",
        origin: "1st West Virginia Infantry",
        stages: [
          {symbol: "WV.45.inf.reg.1", year: "1899", title: "1st West Virginia Infantry", sub: "Reorganized after service in 1898", ref: source[7]},
          {symbol: "WV.48.sup.co..1", year: "15 Sept 1917", title: "Supply Company", sub: "1st West Virginia Infantry", ref: source[7]},
          {symbol: "@113-eng-train", year: "1918", title: "113th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["West Virginia engineer transport", "The supply company became the separate engineer train and moved with the 113th Engineers. They landed at Brest on 28 September 1918 and joined the Services of Supply."]
        ],
        caption: "",
        rows: [
          {
            id: "113-eng-train-train",
            label: "Engineer Train",
            station: "West Virginia Guard",
            group: "Wartime organization",
            info: description["113-eng-train-train"],
            history: "The Army records the company’s conversion when the 1st West Virginia divided in September 1917.",
            stages: [
                {symbol: "WV.48.sup.co..1", year: "15 Sept 1917", title: "Supply Company", sub: "1st West Virginia Infantry", ref: source[7]}
              ],
            ref: source[7]
          }
        ],
        related: ["113-eng"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Army War College · Detached units and the record cadre"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"],
          [source[7], "1st West Virginia Infantry · 1899"]
        ]
      },
      "113-san": {
        name: "113th Sanitary Train",
        origin: "Indiana and Kentucky medical units",
        stages: [
          {symbol: "IN+KY.48.med.unit", year: "19 Sept 1917", title: "Indiana and Kentucky medical units", sub: "Camp Shelby · Mississippi", ref: source[39]},
          {symbol: "@113-san", year: "1918", title: "113th Sanitary Train", sub: "Division trains", ref: source[0]},
          {symbol: "IN.48.med.reg.113", year: "16 Feb 1923", title: "113th Medical Regiment", sub: "Indianapolis · Indiana", ref: source[39]}
        ],
        body: [
          ["Eight medical organizations", "Indiana furnished three ambulance companies and Kentucky one. Each state sent two field hospitals. On 11 November 1918 the train moved to Saint-Aignan-des-Noyers and reduced its strength. Its record cadre sailed on 8 January 1919."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 152 and Field Hospital 152 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "113-san-amb-149",
            label: "Ambulance Co. 149",
            station: "113th Sanitary Train",
            group: "Ambulance companies",
            info: description["113-san-amb-149"],
            stages: [
                {symbol: "@113-san", year: "1918", title: "113th Sanitary Train", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "113-san-amb-150",
            label: "Ambulance Co. 150",
            station: "113th Sanitary Train",
            group: "Ambulance companies",
            info: description["113-san-amb-149"],
            stages: [
                {symbol: "@113-san", year: "1918", title: "113th Sanitary Train", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "113-san-amb-151",
            label: "Ambulance Co. 151",
            station: "113th Sanitary Train",
            group: "Ambulance companies",
            info: description["113-san-amb-149"],
            stages: [
                {symbol: "@113-san", year: "1918", title: "113th Sanitary Train", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "113-san-amb-152",
            label: "Ambulance Co. 152",
            station: "113th Sanitary Train",
            group: "Ambulance companies",
            info: description["113-san-amb-152"],
            stages: [
                {symbol: "@113-san", year: "1918", title: "113th Sanitary Train", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "113-hosp-fh-149",
            label: "Field Hospital 149",
            station: "113th Sanitary Train",
            group: "Field hospitals",
            info: description["113-hosp-fh-149"],
            stages: [
                {symbol: "@113-san", year: "1918", title: "113th Sanitary Train", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "113-hosp-fh-150",
            label: "Field Hospital 150",
            station: "113th Sanitary Train",
            group: "Field hospitals",
            info: description["113-hosp-fh-149"],
            stages: [
                {symbol: "@113-san", year: "1918", title: "113th Sanitary Train", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "113-hosp-fh-151",
            label: "Field Hospital 151",
            station: "113th Sanitary Train",
            group: "Field hospitals",
            info: description["113-hosp-fh-149"],
            stages: [
                {symbol: "@113-san", year: "1918", title: "113th Sanitary Train", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "113-hosp-fh-152",
            label: "Field Hospital 152",
            station: "113th Sanitary Train",
            group: "Field hospitals",
            info: description["113-hosp-fh-152"],
            stages: [
                {symbol: "@113-san", year: "1918", title: "113th Sanitary Train", sub: "Parent unit · 38th Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Army War College · Detached units and the record cadre"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"],
          [source[39], "Indiana and Kentucky medical units · 19 Sept 1917"],
          [source[40], "Army Medical Department · Sanitary train organization, chapter IV"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[41]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[41]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[41]}
              ],
            ref: source[41]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[41], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
