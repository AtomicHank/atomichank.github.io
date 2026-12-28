// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=259",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=261",
    /* 2 */ "https://www.worldwar1centennial.org/images/official-bulletin/pdf/18-01/2-200-january-05-1918-ww1-official-bulletin.pdf#page=14",
    /* 3 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=265",
    /* 4 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=263",
    /* 5 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=265",
    /* 6 */ "https://arngmuseum.com/wp-content/uploads/2016/08/Vol-11-No-2-Summer-2017.pdf#page=7",
    /* 7 */ "https://arngmuseum.com/wp-content/uploads/2016/08/Vol-11-No-2-Summer-2017.pdf#page=9",
    /* 8 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/153d%20Infantry%20Regiment.pdf?ver=X5bJ6GQftkOk2QYKwidHnw%3D%3D#page=1",
    /* 9 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Mississippi-1938-PDF-Book.pdf#page=25",
    /* 10 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Louisiana-1938-PDF-Book.pdf#page=25",
    /* 11 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=488",
    /* 12 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 13 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 14 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=351",
    /* 15 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 16 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=462",
    /* 17 */ "https://arngmuseum.com/wp-content/uploads/2016/08/Vol-11-No-2-Summer-2017.pdf#page=8",
    /* 18 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=352",
    /* 19 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=463",
    /* 20 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Mississippi-1938-PDF-Book.pdf#page=73",
    /* 21 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Louisiana-1938-PDF-Book.pdf#page=165",
    /* 22 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=327",
    /* 23 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 24 */ "https://www.yalnews.com/2009/11/04/reflections-133/",
    /* 25 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=479",
    /* 26 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=480",
    /* 27 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=486",
    /* 28 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=487",
    /* 29 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Mississippi-1938-PDF-Book.pdf#page=131",
    /* 30 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Mississippi-1938-PDF-Book.pdf#page=122",
    /* 31 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Louisiana-1938-PDF-Book.pdf#page=93",
    /* 32 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 33 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "153-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "153-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "153-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-153-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "140-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "140-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-140-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-142-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "114-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "140-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-114-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "114-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "114-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "114-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "114-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "114-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "114-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "114-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "114-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "114-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "114-san-amb-153": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "114-san-amb-156": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "114-hosp-fh-153": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "114-hosp-fh-156": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 39,
    name: "39th Division",
    subtitle: "Delta Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "77th Infantry Brigade", ["153-inf", "154-inf", "141-mg"]],
        ["brigade-2", "78th Infantry Brigade", ["155-inf", "156-inf", "142-mg"]],
        ["artillery", "64th Field Artillery Brigade", ["140-fa", "141-fa", "142-fa", "114-mortar"]],
        ["troop-title", "Division troops", ["140-mg", "114-eng", "114-sig"]],
        ["trains", "Division trains", ["114-mp", "114-ammo", "114-supply", "114-eng-train", "114-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "77th Brigade", "78th Brigade", "64th Artillery", "Division troops", "Trains"],
    notes: [
        "Arkansas, Louisiana and Mississippi furnished the 39th Division. The Army assigned it to receive, equip and forward replacements in France. The engineers, artillery and other detached units had separate assignments.",
        "The Arkansas station lists show companies before reorganization. A town on a row identifies the state company or contributing battalion. The division’s later allotment changed the states responsible for several units.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Army War College · Organization and movement"],
        [source[2], "War Department · National Guard reorganization, 5 January 1918"],
        [source[3], "U.S. Army · Interwar division headquarters"],
        [source[4], "Army War College · Replacement service and detached units"],
        [source[5], "Army War College · Return and demobilization"],
        [source[6], "Arkansas National Guard Museum · 1917 company stations"],
        [source[7], "Arkansas National Guard Museum · Regimental reorganization"],
        [source[8], "Army lineage series · 153rd Infantry"],
        [source[9], "Mississippi Guard · 155th Infantry"],
        [source[10], "Louisiana Guard · 156th Infantry"],
        [source[11], "Army lineage series · Battery B, 142nd Field Artillery"],
        [source[12], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Divisions/1918/39ID/patch.png",
    markers: {
      "hq": "../US%20Divisions/1918/39ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/39ID/units/brigade-1.png",
      "153-inf": "../US%20Divisions/1918/39ID/units/153-inf.png",
      "1-153-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20153%20IN%20RGT.png",
      "2-153-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20153%20IN%20RGT.png",
      "3-153-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20153%20IN%20RGT.png",
      "154-inf": "../US%20Divisions/1918/39ID/units/154-inf.png",
      "1-154-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20154%20IN%20RGT.png",
      "2-154-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20154%20IN%20RGT.png",
      "3-154-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20154%20IN%20RGT.png",
      "141-mg": "../US%20Divisions/1918/39ID/units/141-mg.png",
      "brigade-2": "../US%20Divisions/1918/39ID/units/brigade-2.png",
      "155-inf": "../US%20Divisions/1918/39ID/units/155-inf.png",
      "1-155-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20155%20IN%20RGT.png",
      "2-155-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20155%20IN%20RGT.png",
      "3-155-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20155%20IN%20RGT.png",
      "156-inf": "../US%20Divisions/1918/39ID/units/156-inf.png",
      "1-156-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20156%20IN%20RGT.png",
      "2-156-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20156%20IN%20RGT.png",
      "3-156-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20156%20IN%20RGT.png",
      "142-mg": "../US%20Divisions/1918/39ID/units/142-mg.png",
      "artillery": "../US%20Divisions/1918/39ID/units/artillery.png",
      "140-fa": "../US%20Divisions/1918/39ID/units/140-fa.png",
      "1-140-fa": "../US%20Divisions/1918/39ID/units/1-140-fa.png",
      "2-140-fa": "../US%20Divisions/1918/39ID/units/2-140-fa.png",
      "141-fa": "../US%20Divisions/1918/39ID/units/141-fa.png",
      "1-141-fa": "../US%20Divisions/1918/39ID/units/1-141-fa.png",
      "2-141-fa": "../US%20Divisions/1918/39ID/units/2-141-fa.png",
      "142-fa": "../US%20Divisions/1918/39ID/units/142-fa.png",
      "1-142-fa": "../US%20Divisions/1918/39ID/units/1-142-fa.png",
      "2-142-fa": "../US%20Divisions/1918/39ID/units/2-142-fa.png",
      "3-142-fa": "../US%20Divisions/1918/39ID/units/3-142-fa.png",
      "114-mortar": "../US%20Divisions/1918/39ID/units/114-mortar.png",
      "trains": "../US%20Divisions/1918/39ID/units/trains.png",
      "114-mp": "../US%20Divisions/1918/39ID/units/114-mp.png",
      "114-ammo": "../US%20Divisions/1918/39ID/units/114-ammo.png",
      "114-supply": "../US%20Divisions/1918/39ID/units/114-supply.png",
      "114-eng-train": "../US%20Divisions/1918/39ID/units/114-eng-train.png",
      "114-san": "../US%20Divisions/1918/39ID/units/114-san.png",
      "troop-title": "../US%20Divisions/1918/39ID/units/troop-title.png",
      "140-mg": "../US%20Divisions/1918/39ID/units/140-mg.png",
      "114-eng": "../US%20Divisions/1918/39ID/units/114-eng.png",
      "1-114-eng": "../US%20Divisions/1918/39ID/units/1-114-eng.png",
      "2-114-eng": "../US%20Divisions/1918/39ID/units/2-114-eng.png",
      "114-sig": "../US%20Divisions/1918/39ID/units/114-sig.png",
      "hq-troop": "../US%20Divisions/1918/39ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "39th Division",
        origin: "Three state Guards",
        stages: [
          {symbol: "AR+LA+MS.48.inf.unit", year: "18 July 1917", title: "Three state Guards", sub: "Arkansas, Louisiana and Mississippi", ref: source[1]},
          {symbol: "AR+LA+MS.48.inf.div.39", year: "25 Aug 1917", title: "39th Division", sub: "Camp Beauregard · Alexandria, Louisiana", ref: source[1]},
          {symbol: "@hq", year: "1918", title: "39th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "US.48.hq.div.39", year: "23 Jan 1919", title: "39th Division record cadre", sub: "Demobilized at Camp Beauregard", ref: source[5]},
          {symbol: "US.48.inf.div.39", year: "1921–23", title: "39th Division allotment", sub: "Headquarters remained unorganized", ref: source[3]}
        ],
        body: [
          ["Camp Beauregard", "Maj. Gen. Henry C. Hodges Jr. took command on 25 August. The division reorganized on 27 September and received 9,000 men from the 87th Division in November."],
          ["5th Depot Division", "The Army designated the 39th as its 5th Depot Division on 14 August 1918. The division forwarded 10,156 replacements before orders reduced it to a record cadre."],
          ["The postwar allocation", "In 1921 the Army allotted the division to five states. On 1 July 1923 it reassigned the subordinate elements other than Arkansas units to the 31st Division. The 39th’s allotted headquarters had never formed."],
          ["1918 order of battle", "The 39th Division’s 114th Engineers and their train served with First Army in the Meuse-Argonne from 4 October through the Armistice."]
        ],
        rows: [],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Army War College · Replacement service and detached units"],
          [source[5], "Army War College · Return and demobilization"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[3], "39th Division allotment · 1921–23"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "2nd Separate Troop",
        stages: [
          {symbol: "LA.48.cav.co.2", year: "1917", title: "2nd Separate Troop", sub: "Louisiana Cavalry", ref: source[2]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "39th Division headquarters", ref: source[0]}
        ],
        body: [
          ["From Louisiana cavalry", "Louisiana’s 2nd Separate Troop became the headquarters troop. Division headquarters sailed on 18 August 1918 and reached Brest on 27 August."]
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
                {symbol: "LA.48.cav.co.2", year: "1917", title: "2nd Separate Troop", sub: "Louisiana Cavalry", ref: source[2]}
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
        name: "77th Infantry Brigade",
        origin: "Arkansas core · Camp Beauregard",
        stages: [
          {symbol: "AR.48.inf.bde.77", year: "25 Aug 1917", title: "77th Infantry Brigade", sub: "Arkansas core · Camp Beauregard", ref: source[1]},
          {symbol: "@brigade-1", year: "1918", title: "77th Infantry Brigade", sub: "39th Division", ref: source[0]},
          {symbol: "AL.48.inf.bde.77", year: "17 June 1922", title: "77th Infantry Brigade", sub: "Montgomery · Alabama", ref: source[14]},
          {symbol: "AL.48.inf.bde.61", year: "1 July 1923", title: "61st Infantry Brigade", sub: "31st Division", ref: source[14]}
        ],
        body: [
          ["The first brigade overseas", "The 1st and 3rd Arkansas furnished the two regiments. Louisiana and Mississippi contributed troops to the 154th. The brigade sailed on 6 August 1918 and reached Brest on 18 August."],
          ["1918 organization", "153rd Infantry, 154th Infantry and the 141st Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[14], "77th Infantry Brigade · 17 June 1922"]
        ]
      },
      "153-inf": {
        name: "153rd Infantry",
        origin: "1st Arkansas Infantry",
        stages: [
          {symbol: "AR.44.inf.reg.1", year: "1890–94", title: "1st Arkansas Infantry", sub: "Little Rock · State Guard", ref: source[8]},
          {symbol: "AR.45.inf.reg.1", year: "1899", title: "1st Arkansas Infantry", sub: "Reorganized at Helena", ref: source[8]},
          {symbol: "AR.48.inf.reg.153", year: "27 Sept 1917", title: "153rd Infantry", sub: "Camp Beauregard · Louisiana", ref: source[8]},
          {symbol: "@153-inf", year: "1918", title: "153rd Infantry", sub: "77th Infantry Brigade", ref: source[0]},
          {symbol: "AR.48.inf.reg.5", year: "1920–21", title: "5th Arkansas Infantry", sub: "Arkansas National Guard", ref: source[8]},
          {symbol: "AR.48.inf.reg.153", year: "25 Oct 1921", title: "153rd Infantry", sub: "Arkansas National Guard", ref: source[8]}
        ],
        body: [
          ["First Arkansas", "The Arkansas State Guard organized this regiment in the 1890s. Its elements served with the Arkansas volunteers in 1898. The regiment mustered at Fort Logan H. Roots in 1916, returned to federal service at Camp Pike in April 1917 and went to Camp Beauregard in September."],
          ["Reading the company list", "The Arkansas roster supplies the state letters, locations and strengths. The diagram at the right shows the corresponding wartime company position. These figures describe the Guard before the division took in replacements."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "153-inf-hq",
            label: "HQ Company",
            station: "Little Rock · Arkansas",
            group: "Regimental companies",
            info: description["153-inf-hq"],
            history: "The state roster lists 1 officer and 33 enlisted men in the Headquarters Company of the 1st Arkansas.",
            stages: [
                {symbol: "AR.48.hq.co..1", year: "1917", title: "Headquarters Company", sub: "1st Arkansas · Little Rock", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "153-inf-mg",
            label: "Machine Gun Company",
            station: "Little Rock · Arkansas",
            group: "Regimental companies",
            info: description["153-inf-mg"],
            history: "The state roster lists 3 officers and 53 enlisted men in the Machine Gun Company of the 1st Arkansas.",
            stages: [
                {symbol: "AR.48.mg.co..1", year: "1917", title: "Machine Gun Company", sub: "1st Arkansas · Little Rock", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "153-inf-supply",
            label: "Supply Company",
            station: "Little Rock · Arkansas",
            group: "Regimental companies",
            info: description["153-inf-supply"],
            history: "The state roster lists 2 officers and 53 enlisted men in the Supply Company of the 1st Arkansas.",
            stages: [
                {symbol: "AR.48.sup.co..1", year: "1917", title: "Supply Company", sub: "1st Arkansas · Little Rock", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "1-153-a",
            label: "Company A",
            station: "Heber Springs · Arkansas",
            group: "1st Battalion",
            info: description["1-153-a"],
            history: "The Arkansas Guard roster lists 3 officers and 166 enlisted men for Company A of the 1st Arkansas.",
            stages: [
                {symbol: "AR.48.inf.co.A.1", year: "1917", title: "Company A", sub: "1st Arkansas · Heber Springs", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "1-153-b",
            label: "Company B",
            station: "Beebe · Arkansas",
            group: "1st Battalion",
            info: description["1-153-a"],
            history: "The Arkansas Guard roster lists 3 officers and 149 enlisted men for Company B of the 1st Arkansas.",
            stages: [
                {symbol: "AR.48.inf.co.B.1", year: "1917", title: "Company B", sub: "1st Arkansas · Beebe", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "1-153-c",
            label: "Company C",
            station: "Arkadelphia · Arkansas",
            group: "1st Battalion",
            info: description["1-153-a"],
            history: "The Arkansas Guard roster lists 3 officers and 97 enlisted men for Company C of the 1st Arkansas.",
            stages: [
                {symbol: "AR.48.inf.co.C.1", year: "1917", title: "Company C", sub: "1st Arkansas · Arkadelphia", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "1-153-d",
            label: "Company D",
            station: "El Dorado · Arkansas",
            group: "1st Battalion",
            info: description["1-153-a"],
            history: "The Arkansas Guard roster lists 2 officers and 70 enlisted men for Company D of the 1st Arkansas.",
            stages: [
                {symbol: "AR.48.inf.co.D.1", year: "1917", title: "Company D", sub: "1st Arkansas · El Dorado", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "2-153-e",
            label: "Company E",
            station: "Little Rock · Arkansas",
            group: "2nd Battalion",
            info: description["1-153-a"],
            history: "The Arkansas Guard roster lists 3 officers and 167 enlisted men for Company E of the 1st Arkansas.",
            stages: [
                {symbol: "AR.48.inf.co.E.1", year: "1917", title: "Company E", sub: "1st Arkansas · Little Rock", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "2-153-f",
            label: "Company F",
            station: "Hope · Arkansas",
            group: "2nd Battalion",
            info: description["1-153-a"],
            history: "The Arkansas Guard roster lists 2 officers and 120 enlisted men for Company F of the 1st Arkansas.",
            stages: [
                {symbol: "AR.48.inf.co.F.1", year: "1917", title: "Company F", sub: "1st Arkansas · Hope", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "2-153-g",
            label: "Company G",
            station: "Jonesboro · Arkansas",
            group: "2nd Battalion",
            info: description["1-153-a"],
            history: "The Arkansas Guard roster lists 3 officers and 99 enlisted men for Company G of the 1st Arkansas.",
            stages: [
                {symbol: "AR.48.inf.co.G.1", year: "1917", title: "Company G", sub: "1st Arkansas · Jonesboro", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "2-153-h",
            label: "Company H",
            station: "Marvill · Arkansas",
            group: "2nd Battalion",
            info: description["1-153-a"],
            history: "The Arkansas Guard roster lists 2 officers and 98 enlisted men for Company H of the 1st Arkansas. The station spelling follows the printed roster.",
            stages: [
                {symbol: "AR.48.inf.co.H.1", year: "1917", title: "Company H", sub: "1st Arkansas · Marvill", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "3-153-i",
            label: "Company I",
            station: "Warren · Arkansas",
            group: "3rd Battalion",
            info: description["1-153-a"],
            history: "The Arkansas Guard roster lists 2 officers and 103 enlisted men for Company I of the 1st Arkansas.",
            stages: [
                {symbol: "AR.48.inf.co.I.1", year: "1917", title: "Company I", sub: "1st Arkansas · Warren", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "3-153-k",
            label: "Company K",
            station: "Dermott · Arkansas",
            group: "3rd Battalion",
            info: description["1-153-a"],
            history: "The Arkansas Guard roster lists 3 officers and 89 enlisted men for Company K of the 1st Arkansas.",
            stages: [
                {symbol: "AR.48.inf.co.K.1", year: "1917", title: "Company K", sub: "1st Arkansas · Dermott", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "3-153-l",
            label: "Company L",
            station: "Piggott · Arkansas",
            group: "3rd Battalion",
            info: description["1-153-a"],
            history: "The Arkansas Guard roster lists 3 officers and 74 enlisted men for Company L of the 1st Arkansas.",
            stages: [
                {symbol: "AR.48.inf.co.L.1", year: "1917", title: "Company L", sub: "1st Arkansas · Piggott", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "3-153-m",
            label: "Company M",
            station: "Blytheville · Arkansas",
            group: "3rd Battalion",
            info: description["1-153-a"],
            history: "The Arkansas Guard roster lists 3 officers and 196 enlisted men for Company M of the 1st Arkansas.",
            stages: [
                {symbol: "AR.48.inf.co.M.1", year: "1917", title: "Company M", sub: "1st Arkansas · Blytheville", ref: source[6]}
              ],
            ref: source[6]
          }
        ],
        related: ["154-inf", "141-mg"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[6], "Arkansas Military History Journal · 1917 station table"],
          [source[7], "Arkansas Military History Journal · Camp Beauregard"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"],
          [source[8], "1st Arkansas Infantry · 1890–94"]
        ]
      },
      "154-inf": {
        name: "154th Infantry",
        origin: "3rd Arkansas Infantry",
        stages: [
          {symbol: "AR.48.inf.reg.3", year: "1917", title: "3rd Arkansas Infantry", sub: "Less 3rd Battalion · Arkansas Guard", ref: source[7]},
          {symbol: "@154-inf", year: "1918", title: "154th Infantry", sub: "77th Infantry Brigade", ref: source[0]},
          {symbol: "FL.48.inf.reg.154", year: "19 Dec 1921", title: "154th Infantry", sub: "Jacksonville · Former 1st Florida", ref: source[16]},
          {symbol: "FL.48.inf.reg.124", year: "28 May 1924", title: "124th Infantry", sub: "Florida · 31st Division", ref: source[16]}
        ],
        body: [
          ["A regiment from three states", "The 3rd Arkansas supplied the regimental organizations and 1st Battalion. Three Louisiana companies furnished men for the 2nd Battalion. The 3rd Battalion came from the 2nd Mississippi. The former 3rd Battalion of the Arkansas regiment went instead to the 141st Machine Gun Battalion."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "154-inf-hq",
            label: "HQ Company",
            station: "Little Rock · Arkansas",
            group: "Regimental companies",
            info: description["153-inf-hq"],
            history: "The War Department lists the 3rd Arkansas as the source of the regiment’s headquarters company.",
            stages: [
                {symbol: "AR.48.hq.co..3", year: "1917", title: "Headquarters Company", sub: "3rd Arkansas · Little Rock", ref: source[17]}
              ],
            ref: source[2]
          },
          {
            id: "154-inf-mg",
            label: "Machine Gun Company",
            station: "Helena · Arkansas",
            group: "Regimental companies",
            info: description["153-inf-mg"],
            history: "The War Department lists the 3rd Arkansas as the source of the regiment’s machine gun company.",
            stages: [
                {symbol: "AR.48.mg.co..3", year: "1917", title: "Machine Gun Company", sub: "3rd Arkansas · Helena", ref: source[17]}
              ],
            ref: source[2]
          },
          {
            id: "154-inf-supply",
            label: "Supply Company",
            station: "Little Rock · Arkansas",
            group: "Regimental companies",
            info: description["153-inf-supply"],
            history: "The War Department lists the 3rd Arkansas as the source of the regiment’s supply company.",
            stages: [
                {symbol: "AR.48.sup.co..3", year: "1917", title: "Supply Company", sub: "3rd Arkansas · Little Rock", ref: source[17]}
              ],
            ref: source[2]
          },
          {
            id: "1-154-a",
            label: "Company A",
            station: "Arkansas battalion",
            group: "1st Battalion",
            info: description["1-153-a"],
            history: "The 3rd Arkansas furnished the 1st Battalion. The federal table identifies the battalion’s source without assigning a previous letter to this company.",
            stages: [
                {symbol: "AR.48.inf.reg.3", year: "1917", title: "3rd Arkansas Infantry", sub: "1st Battalion source", ref: source[2]},
                {symbol: "AR+LA+MS.48.inf.bn.1.154", year: "1917", title: "1st Battalion", sub: "154th Infantry", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "1-154-b",
            label: "Company B",
            station: "Arkansas battalion",
            group: "1st Battalion",
            info: description["1-153-a"],
            history: "The 3rd Arkansas furnished the 1st Battalion. The federal table identifies the battalion’s source without assigning a previous letter to this company.",
            stages: [
                {symbol: "AR.48.inf.reg.3", year: "1917", title: "3rd Arkansas Infantry", sub: "1st Battalion source", ref: source[2]},
                {symbol: "AR+LA+MS.48.inf.bn.1.154", year: "1917", title: "1st Battalion", sub: "154th Infantry", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "1-154-c",
            label: "Company C",
            station: "Arkansas battalion",
            group: "1st Battalion",
            info: description["1-153-a"],
            history: "The 3rd Arkansas furnished the 1st Battalion. The federal table identifies the battalion’s source without assigning a previous letter to this company.",
            stages: [
                {symbol: "AR.48.inf.reg.3", year: "1917", title: "3rd Arkansas Infantry", sub: "1st Battalion source", ref: source[2]},
                {symbol: "AR+LA+MS.48.inf.bn.1.154", year: "1917", title: "1st Battalion", sub: "154th Infantry", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "1-154-d",
            label: "Company D",
            station: "Arkansas battalion",
            group: "1st Battalion",
            info: description["1-153-a"],
            history: "The 3rd Arkansas furnished the 1st Battalion. The federal table identifies the battalion’s source without assigning a previous letter to this company.",
            stages: [
                {symbol: "AR.48.inf.reg.3", year: "1917", title: "3rd Arkansas Infantry", sub: "1st Battalion source", ref: source[2]},
                {symbol: "AR+LA+MS.48.inf.bn.1.154", year: "1917", title: "1st Battalion", sub: "154th Infantry", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "2-154-e",
            label: "Company E",
            station: "Louisiana battalion",
            group: "2nd Battalion",
            info: description["1-153-a"],
            history: "Three companies of the 1st Louisiana furnished two-thirds of their enlisted strength to the 2nd Battalion. The federal table identifies the battalion’s source without assigning a previous letter to this company.",
            stages: [
                {symbol: "LA.48.inf.reg.1", year: "1917", title: "1st Louisiana Infantry", sub: "2nd Battalion contributors", ref: source[2]},
                {symbol: "AR+LA+MS.48.inf.bn.2.154", year: "1917", title: "2nd Battalion", sub: "154th Infantry", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "2-154-f",
            label: "Company F",
            station: "Louisiana battalion",
            group: "2nd Battalion",
            info: description["1-153-a"],
            history: "Three companies of the 1st Louisiana furnished two-thirds of their enlisted strength to the 2nd Battalion. The federal table identifies the battalion’s source without assigning a previous letter to this company.",
            stages: [
                {symbol: "LA.48.inf.reg.1", year: "1917", title: "1st Louisiana Infantry", sub: "2nd Battalion contributors", ref: source[2]},
                {symbol: "AR+LA+MS.48.inf.bn.2.154", year: "1917", title: "2nd Battalion", sub: "154th Infantry", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "2-154-g",
            label: "Company G",
            station: "Louisiana battalion",
            group: "2nd Battalion",
            info: description["1-153-a"],
            history: "Three companies of the 1st Louisiana furnished two-thirds of their enlisted strength to the 2nd Battalion. The federal table identifies the battalion’s source without assigning a previous letter to this company.",
            stages: [
                {symbol: "LA.48.inf.reg.1", year: "1917", title: "1st Louisiana Infantry", sub: "2nd Battalion contributors", ref: source[2]},
                {symbol: "AR+LA+MS.48.inf.bn.2.154", year: "1917", title: "2nd Battalion", sub: "154th Infantry", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "2-154-h",
            label: "Company H",
            station: "Louisiana battalion",
            group: "2nd Battalion",
            info: description["1-153-a"],
            history: "Three companies of the 1st Louisiana furnished two-thirds of their enlisted strength to the 2nd Battalion. The federal table identifies the battalion’s source without assigning a previous letter to this company.",
            stages: [
                {symbol: "LA.48.inf.reg.1", year: "1917", title: "1st Louisiana Infantry", sub: "2nd Battalion contributors", ref: source[2]},
                {symbol: "AR+LA+MS.48.inf.bn.2.154", year: "1917", title: "2nd Battalion", sub: "154th Infantry", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "3-154-i",
            label: "Company I",
            station: "Mississippi battalion",
            group: "3rd Battalion",
            info: description["1-153-a"],
            history: "One battalion of the 2nd Mississippi supplied the 3rd Battalion. The federal table identifies the battalion’s source without assigning a previous letter to this company.",
            stages: [
                {symbol: "MS.48.inf.reg.2", year: "1917", title: "2nd Mississippi Infantry", sub: "3rd Battalion source", ref: source[2]},
                {symbol: "AR+LA+MS.48.inf.bn.3.154", year: "1917", title: "3rd Battalion", sub: "154th Infantry", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "3-154-k",
            label: "Company K",
            station: "Mississippi battalion",
            group: "3rd Battalion",
            info: description["1-153-a"],
            history: "One battalion of the 2nd Mississippi supplied the 3rd Battalion. The federal table identifies the battalion’s source without assigning a previous letter to this company.",
            stages: [
                {symbol: "MS.48.inf.reg.2", year: "1917", title: "2nd Mississippi Infantry", sub: "3rd Battalion source", ref: source[2]},
                {symbol: "AR+LA+MS.48.inf.bn.3.154", year: "1917", title: "3rd Battalion", sub: "154th Infantry", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "3-154-l",
            label: "Company L",
            station: "Mississippi battalion",
            group: "3rd Battalion",
            info: description["1-153-a"],
            history: "One battalion of the 2nd Mississippi supplied the 3rd Battalion. The federal table identifies the battalion’s source without assigning a previous letter to this company.",
            stages: [
                {symbol: "MS.48.inf.reg.2", year: "1917", title: "2nd Mississippi Infantry", sub: "3rd Battalion source", ref: source[2]},
                {symbol: "AR+LA+MS.48.inf.bn.3.154", year: "1917", title: "3rd Battalion", sub: "154th Infantry", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "3-154-m",
            label: "Company M",
            station: "Mississippi battalion",
            group: "3rd Battalion",
            info: description["1-153-a"],
            history: "One battalion of the 2nd Mississippi supplied the 3rd Battalion. The federal table identifies the battalion’s source without assigning a previous letter to this company.",
            stages: [
                {symbol: "MS.48.inf.reg.2", year: "1917", title: "2nd Mississippi Infantry", sub: "3rd Battalion source", ref: source[2]},
                {symbol: "AR+LA+MS.48.inf.bn.3.154", year: "1917", title: "3rd Battalion", sub: "154th Infantry", ref: source[2]}
              ],
            ref: source[2]
          }
        ],
        related: ["153-inf", "141-mg"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[17], "Arkansas Guard · 3rd Regiment company stations"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"],
          [source[7], "3rd Arkansas Infantry · 1917"],
          [source[16], "154th Infantry · 19 Dec 1921"]
        ]
      },
      "141-mg": {
        name: "141st Machine Gun Battalion",
        origin: "3rd Battalion and machine gunners",
        stages: [
          {symbol: "AR.48.mg.unit", year: "1917", title: "3rd Battalion and machine gunners", sub: "3rd and 2nd Arkansas Infantry", ref: source[7]},
          {symbol: "@141-mg", year: "1918", title: "141st Machine Gun Battalion", sub: "77th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["From infantry to air defense", "The 3rd Battalion of the 3rd Arkansas combined with the machine gun company of the 2nd Arkansas. The Army made the unit a corps antiaircraft machine gun battalion on 2 October 1918. It trained at Langres from 9 October until 29 November."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "141-mg-a",
            label: "Company A",
            station: "141st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["153-inf-mg"],
            stages: [
                {symbol: "@141-mg", year: "1918", title: "141st Machine Gun Battalion", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "141-mg-b",
            label: "Company B",
            station: "141st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["153-inf-mg"],
            stages: [
                {symbol: "@141-mg", year: "1918", title: "141st Machine Gun Battalion", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "141-mg-c",
            label: "Company C",
            station: "141st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["153-inf-mg"],
            stages: [
                {symbol: "@141-mg", year: "1918", title: "141st Machine Gun Battalion", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "141-mg-d",
            label: "Company D",
            station: "141st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["153-inf-mg"],
            stages: [
                {symbol: "@141-mg", year: "1918", title: "141st Machine Gun Battalion", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["153-inf", "154-inf"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Army War College · Replacement service and detached units"],
          [source[6], "Arkansas Guard · Fort Smith machine gun company"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"],
          [source[7], "3rd Battalion and machine gunners · 1917"]
        ]
      },
      "brigade-2": {
        name: "78th Infantry Brigade",
        origin: "Mississippi and Louisiana",
        stages: [
          {symbol: "MS+LA.48.inf.bde.78", year: "25 Aug 1917", title: "78th Infantry Brigade", sub: "Mississippi and Louisiana", ref: source[1]},
          {symbol: "@brigade-2", year: "1918", title: "78th Infantry Brigade", sub: "39th Division", ref: source[0]},
          {symbol: "LA.48.hq.bde.78", year: "1922–23", title: "78th Brigade allotment", sub: "New Orleans · Unrecognized headquarters", ref: source[18]}
        ],
        body: [
          ["Two state regiments", "The 1st Mississippi and part of the 1st Louisiana provided the brigade’s regiments. After the war a proposed headquarters at New Orleans lacked federal recognition when the Army withdrew the allotment."],
          ["1918 organization", "155th Infantry, 156th Infantry and the 142nd Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[18], "78th Brigade allotment · 1922–23"]
        ]
      },
      "155-inf": {
        name: "155th Infantry",
        origin: "Mississippi Rifles",
        stages: [
          {symbol: "MS.28.inf.reg.1", year: "1846", title: "Mississippi Rifles", sub: "Mexican War · Regimental tradition", ref: source[9]},
          {symbol: "MS.48.inf.reg.1", year: "1917", title: "1st Mississippi Infantry", sub: "Mississippi National Guard", ref: source[9]},
          {symbol: "@155-inf", year: "1918", title: "155th Infantry", sub: "78th Infantry Brigade", ref: source[0]},
          {symbol: "MS.48.inf.reg.155", year: "25 Apr 1923", title: "155th Infantry", sub: "Headquarters · Vicksburg", ref: source[19]},
          {symbol: "MS.48.inf.reg.155", year: "1 July 1923", title: "155th Infantry", sub: "31st Division", ref: source[19]}
        ],
        body: [
          ["The Mississippi regiment", "The 1st Mississippi took the number 155 on 27 September 1917. Maj. George E. Hogaboom took command when Col. George C. Hoskins left for Fort Sam Houston. The regiment supplied replacements to combat units in France."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "155-inf-hq",
            label: "HQ Company",
            station: "155th Infantry",
            group: "Regimental companies",
            info: description["153-inf-hq"],
            stages: [
                {symbol: "@155-inf", year: "1918", title: "155th Infantry", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "155-inf-mg",
            label: "Machine Gun Company",
            station: "155th Infantry",
            group: "Regimental companies",
            info: description["153-inf-mg"],
            stages: [
                {symbol: "@155-inf", year: "1918", title: "155th Infantry", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "155-inf-supply",
            label: "Supply Company",
            station: "155th Infantry",
            group: "Regimental companies",
            info: description["153-inf-supply"],
            stages: [
                {symbol: "@155-inf", year: "1918", title: "155th Infantry", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-155-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-153-a"],
            stages: [
                {symbol: "@155-inf", year: "1918", title: "155th Infantry", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@1-155-inf", year: "1918", title: "1st Battalion", sub: "155th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-155-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-153-a"],
            stages: [
                {symbol: "@155-inf", year: "1918", title: "155th Infantry", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@1-155-inf", year: "1918", title: "1st Battalion", sub: "155th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-155-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-153-a"],
            stages: [
                {symbol: "@155-inf", year: "1918", title: "155th Infantry", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@1-155-inf", year: "1918", title: "1st Battalion", sub: "155th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-155-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-153-a"],
            stages: [
                {symbol: "@155-inf", year: "1918", title: "155th Infantry", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@1-155-inf", year: "1918", title: "1st Battalion", sub: "155th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-155-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-153-a"],
            stages: [
                {symbol: "@155-inf", year: "1918", title: "155th Infantry", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@2-155-inf", year: "1918", title: "2nd Battalion", sub: "155th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-155-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-153-a"],
            stages: [
                {symbol: "@155-inf", year: "1918", title: "155th Infantry", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@2-155-inf", year: "1918", title: "2nd Battalion", sub: "155th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-155-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-153-a"],
            stages: [
                {symbol: "@155-inf", year: "1918", title: "155th Infantry", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@2-155-inf", year: "1918", title: "2nd Battalion", sub: "155th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-155-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-153-a"],
            stages: [
                {symbol: "@155-inf", year: "1918", title: "155th Infantry", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@2-155-inf", year: "1918", title: "2nd Battalion", sub: "155th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-155-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-153-a"],
            stages: [
                {symbol: "@155-inf", year: "1918", title: "155th Infantry", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@3-155-inf", year: "1918", title: "3rd Battalion", sub: "155th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-155-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-153-a"],
            stages: [
                {symbol: "@155-inf", year: "1918", title: "155th Infantry", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@3-155-inf", year: "1918", title: "3rd Battalion", sub: "155th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-155-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-153-a"],
            stages: [
                {symbol: "@155-inf", year: "1918", title: "155th Infantry", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@3-155-inf", year: "1918", title: "3rd Battalion", sub: "155th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-155-m",
            label: "Company M",
            station: "Laurel · Mississippi",
            group: "3rd Battalion",
            info: description["1-153-a"],
            history: "Laurel’s Company C combined with Company M for the border campaign. Capt. E. F. Bartlett led the unit in Texas and later in France.",
            stages: [
                {symbol: "MS.48.inf.co.C.2", year: "1914", title: "Company C", sub: "2nd Independent Battalion · Laurel", ref: source[20]},
                {symbol: "MS.48.inf.co.M.1", year: "1916", title: "Company M", sub: "1st Mississippi · Texas", ref: source[20]}
              ],
            ref: source[20]
          }
        ],
        related: ["156-inf", "142-mg"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[20], "Mississippi Guard · Laurel companies"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"],
          [source[9], "Mississippi Rifles · 1846"],
          [source[19], "155th Infantry · 25 Apr 1923"]
        ]
      },
      "156-inf": {
        name: "156th Infantry",
        origin: "1st Louisiana Infantry",
        stages: [
          {symbol: "LA.45.inf.reg.1", year: "1903", title: "1st Louisiana Infantry", sub: "Louisiana National Guard", ref: source[10]},
          {symbol: "LA.48.inf.reg.1", year: "April 1917", title: "1st Louisiana Infantry", sub: "Camp Nichols · New Orleans", ref: source[10]},
          {symbol: "@156-inf", year: "1918", title: "156th Infantry", sub: "78th Infantry Brigade", ref: source[0]},
          {symbol: "LA.48.inf.reg.156", year: "4 Aug 1922", title: "156th Infantry", sub: "Headquarters · New Orleans", ref: source[19]},
          {symbol: "LA.48.inf.reg.156", year: "1 July 1923", title: "156th Infantry", sub: "31st Division", ref: source[19]}
        ],
        body: [
          ["Guarding the levees", "After border duty the regiment guarded levees and bridges near New Orleans. It moved to Camp Beauregard in September. In October companies left for the 114th Engineers and 142nd Machine Gun Battalion. A draft from Camp Pike brought the regiment back toward full strength."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "156-inf-hq",
            label: "HQ Company",
            station: "156th Infantry",
            group: "Regimental companies",
            info: description["153-inf-hq"],
            stages: [
                {symbol: "@156-inf", year: "1918", title: "156th Infantry", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "156-inf-mg",
            label: "Machine Gun Company",
            station: "156th Infantry",
            group: "Regimental companies",
            info: description["153-inf-mg"],
            stages: [
                {symbol: "@156-inf", year: "1918", title: "156th Infantry", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "156-inf-supply",
            label: "Supply Company",
            station: "156th Infantry",
            group: "Regimental companies",
            info: description["153-inf-supply"],
            stages: [
                {symbol: "@156-inf", year: "1918", title: "156th Infantry", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-156-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-153-a"],
            stages: [
                {symbol: "@156-inf", year: "1918", title: "156th Infantry", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@1-156-inf", year: "1918", title: "1st Battalion", sub: "156th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-156-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-153-a"],
            stages: [
                {symbol: "@156-inf", year: "1918", title: "156th Infantry", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@1-156-inf", year: "1918", title: "1st Battalion", sub: "156th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-156-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-153-a"],
            stages: [
                {symbol: "@156-inf", year: "1918", title: "156th Infantry", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@1-156-inf", year: "1918", title: "1st Battalion", sub: "156th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-156-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-153-a"],
            stages: [
                {symbol: "@156-inf", year: "1918", title: "156th Infantry", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@1-156-inf", year: "1918", title: "1st Battalion", sub: "156th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-156-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-153-a"],
            stages: [
                {symbol: "@156-inf", year: "1918", title: "156th Infantry", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@2-156-inf", year: "1918", title: "2nd Battalion", sub: "156th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-156-f",
            label: "Company F",
            station: "Louisiana Guard",
            group: "2nd Battalion",
            info: description["1-153-a"],
            history: "The company served on flood duty in Louisiana. After a December personnel split, men from Camp Pike filled its ranks. Lt. Abe B. Harris took command.",
            stages: [
                {symbol: "LA.48.inf.co.F.1", year: "1916", title: "Company F", sub: "San Benito · Texas", ref: source[21]},
                {symbol: "LA.48.inf.co.F.1", year: "April 1917", title: "Company F", sub: "Camp Nichols · New Orleans", ref: source[21]}
              ],
            ref: source[21]
          },
          {
            id: "2-156-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-153-a"],
            stages: [
                {symbol: "@156-inf", year: "1918", title: "156th Infantry", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@2-156-inf", year: "1918", title: "2nd Battalion", sub: "156th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-156-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-153-a"],
            stages: [
                {symbol: "@156-inf", year: "1918", title: "156th Infantry", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@2-156-inf", year: "1918", title: "2nd Battalion", sub: "156th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-156-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-153-a"],
            stages: [
                {symbol: "@156-inf", year: "1918", title: "156th Infantry", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@3-156-inf", year: "1918", title: "3rd Battalion", sub: "156th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-156-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-153-a"],
            stages: [
                {symbol: "@156-inf", year: "1918", title: "156th Infantry", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@3-156-inf", year: "1918", title: "3rd Battalion", sub: "156th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-156-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-153-a"],
            stages: [
                {symbol: "@156-inf", year: "1918", title: "156th Infantry", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@3-156-inf", year: "1918", title: "3rd Battalion", sub: "156th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-156-m",
            label: "Company M",
            station: "Capt. Frank B. Mays",
            group: "3rd Battalion",
            info: description["1-153-a"],
            history: "Frank B. Mays left Company F on promotion to captain and took command of Company M. The officer’s transfer did not merge the two companies.",
            stages: [
                {symbol: "LA.48.inf.co.M.156", year: "Dec 1917", title: "Company M", sub: "156th Infantry · Camp Beauregard", ref: source[21]}
              ],
            ref: source[21]
          }
        ],
        related: ["155-inf", "142-mg"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[21], "Louisiana Guard · Company F"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"],
          [source[10], "1st Louisiana Infantry · 1903"],
          [source[19], "156th Infantry · 4 Aug 1922"]
        ]
      },
      "142-mg": {
        name: "142nd Machine Gun Battalion",
        origin: "1st Louisiana Infantry",
        stages: [
          {symbol: "LA.48.inf.bn..1", year: "1917", title: "1st Louisiana Infantry", sub: "Part of one battalion", ref: source[2]},
          {symbol: "@142-mg", year: "1918", title: "142nd Machine Gun Battalion", sub: "78th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["A Louisiana detachment", "The regiment furnished a battalion less two companies. The Louisiana history dates the transfer of troops to the engineers and machine gun battalion to 31 October. A division record cadre represented the battalion in November 1918."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "142-mg-a",
            label: "Company A",
            station: "142nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["153-inf-mg"],
            stages: [
                {symbol: "@142-mg", year: "1918", title: "142nd Machine Gun Battalion", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "142-mg-b",
            label: "Company B",
            station: "142nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["153-inf-mg"],
            stages: [
                {symbol: "@142-mg", year: "1918", title: "142nd Machine Gun Battalion", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "142-mg-c",
            label: "Company C",
            station: "142nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["153-inf-mg"],
            stages: [
                {symbol: "@142-mg", year: "1918", title: "142nd Machine Gun Battalion", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "142-mg-d",
            label: "Company D",
            station: "142nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["153-inf-mg"],
            stages: [
                {symbol: "@142-mg", year: "1918", title: "142nd Machine Gun Battalion", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["155-inf", "156-inf"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[10], "Louisiana Guard · Camp Beauregard transfers"],
          [source[4], "Army War College · Replacement service and detached units"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "64th Field Artillery Brigade",
        origin: "Camp Beauregard · Louisiana",
        stages: [
          {symbol: "AR+MS+LA.48.art.bde.64", year: "1 Sept 1917", title: "64th Field Artillery Brigade", sub: "Camp Beauregard · Louisiana", ref: source[1]},
          {symbol: "@artillery", year: "1918", title: "64th Field Artillery Brigade", sub: "39th Division", ref: source[0]},
          {symbol: "US.48.hq.bde.64", year: "1 May 1919", title: "Brigade headquarters", sub: "Demobilized · Camp Shelby", ref: source[5]}
        ],
        body: [
          ["Detached for artillery training", "Two state artillery regiments and one Arkansas infantry regiment formed the brigade. In France the artillery trained at Messac and then at Coëtquidan while the rest of the division supplied replacements."],
          ["1918 organization", "140th Field Artillery, 141st Field Artillery, 142nd Field Artillery and the 114th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Army War College · Replacement service and detached units"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[5], "Brigade headquarters · 1 May 1919"]
        ]
      },
      "140-fa": {
        name: "140th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "MS.48.art.reg.1", year: "1917", title: "1st Mississippi Field Artillery", sub: "Mississippi National Guard", ref: source[2]},
          {symbol: "@140-fa", year: "1918", title: "140th Field Artillery", sub: "75 mm guns · 64th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Mississippi batteries", "The 1st Mississippi became the 140th. The Army traces its headquarters battery to a company raised at Grenada. Water Valley supplied volunteers for Battery A."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "140-fa-hq",
            label: "HQ Company",
            station: "Grenada · Mississippi",
            group: "Regimental companies",
            info: description["140-fa-hq"],
            history: "The headquarters company became Headquarters Battery, 140th Field Artillery, on 27 September 1917.",
            stages: [
                {symbol: "MS.48.hq.co..1", year: "April 1917", title: "Headquarters Company", sub: "1st Mississippi Field Artillery", ref: source[22]}
              ],
            ref: source[22]
          },
          {
            id: "140-fa-supply",
            label: "Supply Company",
            station: "140th Field Artillery",
            group: "Regimental companies",
            info: description["140-fa-supply"],
            stages: [
                {symbol: "@140-fa", year: "1918", title: "140th Field Artillery", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "1-140-fa-a",
            label: "Battery A",
            station: "Water Valley · Mississippi",
            group: "1st Battalion",
            info: description["1-140-fa-a"],
            history: "The county history identifies Water Valley’s volunteer battery as Battery A and records its departure for Camp Beauregard in August 1917.",
            stages: [
                {symbol: "MS.48.art.co.A.1", year: "1917", title: "Water Valley volunteers", sub: "Mississippi Field Artillery", ref: source[24]}
              ],
            ref: source[24]
          },
          {
            id: "1-140-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-140-fa-a"],
            stages: [
                {symbol: "@140-fa", year: "1918", title: "140th Field Artillery", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@1-140-fa", year: "1918", title: "1st Battalion", sub: "140th Field Artillery", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "1-140-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-140-fa-a"],
            stages: [
                {symbol: "@140-fa", year: "1918", title: "140th Field Artillery", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@1-140-fa", year: "1918", title: "1st Battalion", sub: "140th Field Artillery", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "2-140-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-140-fa-a"],
            stages: [
                {symbol: "@140-fa", year: "1918", title: "140th Field Artillery", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@2-140-fa", year: "1918", title: "2nd Battalion", sub: "140th Field Artillery", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "2-140-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-140-fa-a"],
            stages: [
                {symbol: "@140-fa", year: "1918", title: "140th Field Artillery", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@2-140-fa", year: "1918", title: "2nd Battalion", sub: "140th Field Artillery", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "2-140-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-140-fa-a"],
            stages: [
                {symbol: "@140-fa", year: "1918", title: "140th Field Artillery", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@2-140-fa", year: "1918", title: "2nd Battalion", sub: "140th Field Artillery", ref: source[0]}
              ],
            ref: source[23]
          }
        ],
        related: ["141-fa", "142-fa", "114-mortar"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[22], "Army lineage series · Grenada headquarters battery"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[23], "AEF organization tables · 1918"]
        ]
      },
      "141-fa": {
        name: "141st Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "LA.26.art.co", year: "7 Sept 1838", title: "Washington Artillery", sub: "New Orleans · Louisiana militia", ref: source[25]},
          {symbol: "LA.48.art.bn.1", year: "1916", title: "1st Battalion", sub: "Louisiana Field Artillery", ref: source[26]},
          {symbol: "LA.48.art.reg.1", year: "20 Apr 1917", title: "1st Louisiana Field Artillery", sub: "New Orleans · Louisiana", ref: source[26]},
          {symbol: "@141-fa", year: "1918", title: "141st Field Artillery", sub: "75 mm guns · 64th Field Artillery Brigade", ref: source[0]},
          {symbol: "LA.48.art.co.A", year: "4 Nov 1920", title: "Battery A", sub: "New Orleans · Louisiana Field Artillery", ref: source[26]},
          {symbol: "LA.48.art.bn.1.141", year: "18 July 1922", title: "1st Battalion", sub: "141st Field Artillery", ref: source[26]}
        ],
        body: [
          ["Washington Artillery", "The New Orleans battery served with Major Gally’s light artillery in 1845. The later Louisiana battalion expanded into a regiment in April 1917. On 27 September it became the 141st. Two officers and 120 men went to the trench mortar battery."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "141-fa-hq",
            label: "HQ Company",
            station: "141st Field Artillery",
            group: "Regimental companies",
            info: description["140-fa-hq"],
            stages: [
                {symbol: "@141-fa", year: "1918", title: "141st Field Artillery", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "141-fa-supply",
            label: "Supply Company",
            station: "141st Field Artillery",
            group: "Regimental companies",
            info: description["140-fa-supply"],
            stages: [
                {symbol: "@141-fa", year: "1918", title: "141st Field Artillery", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "1-141-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-140-fa-a"],
            stages: [
                {symbol: "@141-fa", year: "1918", title: "141st Field Artillery", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@1-141-fa", year: "1918", title: "1st Battalion", sub: "141st Field Artillery", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "1-141-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-140-fa-a"],
            stages: [
                {symbol: "@141-fa", year: "1918", title: "141st Field Artillery", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@1-141-fa", year: "1918", title: "1st Battalion", sub: "141st Field Artillery", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "1-141-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-140-fa-a"],
            stages: [
                {symbol: "@141-fa", year: "1918", title: "141st Field Artillery", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@1-141-fa", year: "1918", title: "1st Battalion", sub: "141st Field Artillery", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "2-141-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-140-fa-a"],
            stages: [
                {symbol: "@141-fa", year: "1918", title: "141st Field Artillery", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@2-141-fa", year: "1918", title: "2nd Battalion", sub: "141st Field Artillery", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "2-141-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-140-fa-a"],
            stages: [
                {symbol: "@141-fa", year: "1918", title: "141st Field Artillery", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@2-141-fa", year: "1918", title: "2nd Battalion", sub: "141st Field Artillery", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "2-141-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-140-fa-a"],
            stages: [
                {symbol: "@141-fa", year: "1918", title: "141st Field Artillery", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@2-141-fa", year: "1918", title: "2nd Battalion", sub: "141st Field Artillery", ref: source[0]}
              ],
            ref: source[23]
          }
        ],
        related: ["140-fa", "142-fa", "114-mortar"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[23], "AEF organization tables · 1918"],
          [source[25], "Washington Artillery · 7 Sept 1838"],
          [source[26], "1st Battalion · 1916"]
        ]
      },
      "142-fa": {
        name: "142nd Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "AR.44.inf.reg.2", year: "1893–94", title: "2nd Arkansas Infantry", sub: "Newport · State Guard", ref: source[27]},
          {symbol: "AR.48.inf.reg.2", year: "1916", title: "2nd Arkansas Infantry", sub: "Fort Logan H. Roots", ref: source[28]},
          {symbol: "AR.48.art.reg.142", year: "1 Nov 1917", title: "142nd Field Artillery", sub: "Camp Beauregard · Louisiana", ref: source[28]},
          {symbol: "@142-fa", year: "1918", title: "142nd Field Artillery", sub: "155 mm howitzers · 64th Field Artillery Brigade", ref: source[0]},
          {symbol: "AR.48.art.reg.142", year: "21 Apr 1936", title: "142nd Field Artillery", sub: "Headquarters · El Dorado, Arkansas", ref: source[28]}
        ],
        body: [
          ["Arkansas infantrymen become gunners", "The regiment left its machine gun company with the 141st Machine Gun Battalion. In France its first battalion went to Le Valdahon in November 1918. The regiment demobilized at Camp Pike on 26 June 1919."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "142-fa-hq",
            label: "HQ Company",
            station: "142nd Field Artillery",
            group: "Regimental companies",
            info: description["140-fa-hq"],
            stages: [
                {symbol: "AR.48.art.reg.142", year: "1 Nov 1917", title: "142nd Field Artillery", sub: "Camp Beauregard · Louisiana", ref: source[28]}
              ],
            ref: source[23]
          },
          {
            id: "142-fa-supply",
            label: "Supply Company",
            station: "142nd Field Artillery",
            group: "Regimental companies",
            info: description["140-fa-supply"],
            stages: [
                {symbol: "AR.48.art.reg.142", year: "1 Nov 1917", title: "142nd Field Artillery", sub: "Camp Beauregard · Louisiana", ref: source[28]}
              ],
            ref: source[23]
          },
          {
            id: "1-142-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-142-fa-a"],
            stages: [
                {symbol: "AR.48.art.reg.142", year: "1 Nov 1917", title: "142nd Field Artillery", sub: "Camp Beauregard · Louisiana", ref: source[28]},
                {symbol: "@1-142-fa", year: "1918", title: "1st Battalion", sub: "142nd Field Artillery", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "1-142-fa-b",
            label: "Battery B",
            station: "Fayetteville and Harrison",
            group: "1st Battalion",
            info: description["1-142-fa-a"],
            history: "The Harrison company served as Company K of the 2nd Arkansas Volunteers in 1898. After several changes it became Company M and joined Fayetteville’s Company B to form Battery B.",
            stages: [
                {symbol: "AR.45.inf.co.A.4", year: "1897", title: "Clendenin Rifles", sub: "Harrison · Company A, 4th Arkansas", ref: source[11]},
                {symbol: "AR.48.inf.co.M.2", year: "1911", title: "Company M", sub: "2nd Arkansas Infantry", ref: source[11]},
                {symbol: "AR.48.inf.co.BM.2", year: "1 Nov 1917", title: "Companies B and M", sub: "Fayetteville and Harrison", ref: source[11]}
              ],
            ref: source[11]
          },
          {
            id: "2-142-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-142-fa-a"],
            stages: [
                {symbol: "AR.48.art.reg.142", year: "1 Nov 1917", title: "142nd Field Artillery", sub: "Camp Beauregard · Louisiana", ref: source[28]},
                {symbol: "@2-142-fa", year: "1918", title: "2nd Battalion", sub: "142nd Field Artillery", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "2-142-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-142-fa-a"],
            stages: [
                {symbol: "AR.48.art.reg.142", year: "1 Nov 1917", title: "142nd Field Artillery", sub: "Camp Beauregard · Louisiana", ref: source[28]},
                {symbol: "@2-142-fa", year: "1918", title: "2nd Battalion", sub: "142nd Field Artillery", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "3-142-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-142-fa-a"],
            stages: [
                {symbol: "AR.48.art.reg.142", year: "1 Nov 1917", title: "142nd Field Artillery", sub: "Camp Beauregard · Louisiana", ref: source[28]},
                {symbol: "@3-142-fa", year: "1918", title: "3rd Battalion", sub: "142nd Field Artillery", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "3-142-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-142-fa-a"],
            stages: [
                {symbol: "AR.48.art.reg.142", year: "1 Nov 1917", title: "142nd Field Artillery", sub: "Camp Beauregard · Louisiana", ref: source[28]},
                {symbol: "@3-142-fa", year: "1918", title: "3rd Battalion", sub: "142nd Field Artillery", ref: source[0]}
              ],
            ref: source[23]
          }
        ],
        related: ["140-fa", "141-fa", "114-mortar"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Army War College · Replacement service and detached units"],
          [source[11], "Army lineage series · Harrison and Fayetteville companies"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[23], "AEF organization tables · 1918"],
          [source[27], "2nd Arkansas Infantry · 1893–94"],
          [source[28], "2nd Arkansas Infantry · 1916"]
        ]
      },
      "114-mortar": {
        name: "114th Trench Mortar Battery",
        origin: "1st Louisiana Field Artillery",
        stages: [
          {symbol: "LA.48.art.reg.1", year: "1917", title: "1st Louisiana Field Artillery", sub: "Two officers and 120 men", ref: source[2]},
          {symbol: "@114-mortar", year: "1918", title: "114th Trench Mortar Battery", sub: "64th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["A new battery", "A detachment of the Louisiana regiment furnished the battery. It remained outside the brigade group that moved to Le Valdahon on 8 November and sailed home from Brest on 9 January 1919."]
        ],
        caption: "",
        rows: [
          {
            id: "114-mortar-battery",
            label: "Mortar Battery",
            station: "64th Field Artillery Brigade",
            group: "Wartime organization",
            info: description["114-mortar-battery"],
            stages: [
                {symbol: "LA.48.art.reg.1", year: "1917", title: "1st Louisiana Field Artillery", sub: "Two officers and 120 men", ref: source[2]}
              ],
            ref: source[23]
          }
        ],
        related: ["140-fa", "141-fa", "142-fa"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Army War College · Replacement service and detached units"],
          [source[5], "Army War College · Return and demobilization"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[23], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "Three state Guards",
        stages: [
          {symbol: "AR+LA+MS.48.inf.unit", year: "18 July 1917", title: "Three state Guards", sub: "Arkansas, Louisiana and Mississippi", ref: source[1]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "39th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Different assignments", "The divisional machine gun battalion went into the replacement system. The engineers worked with First Army and the signal battalion first served the 1st Depot Division."]
        ],
        rows: [],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Army War College · Replacement service and detached units"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"]
        ]
      },
      "140-mg": {
        name: "140th Machine Gun Battalion",
        origin: "Mississippi cavalry and infantry",
        stages: [
          {symbol: "MS.48.mg.unit", year: "1917", title: "Mississippi cavalry and infantry", sub: "Machine gun troop and 2nd Infantry", ref: source[2]},
          {symbol: "@140-mg", year: "1918", title: "140th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Mississippi machine gunners", "The cavalry machine gun troop joined the 2nd Mississippi’s machine gun company, a battalion and another company. The division record cadre represented the battalion from 18 November."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "140-mg-a",
            label: "Company A",
            station: "140th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["140-mg-a"],
            stages: [
                {symbol: "@140-mg", year: "1918", title: "140th Machine Gun Battalion", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "140-mg-b",
            label: "Company B",
            station: "140th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["140-mg-a"],
            stages: [
                {symbol: "@140-mg", year: "1918", title: "140th Machine Gun Battalion", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["114-eng", "114-sig"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Army War College · Replacement service and detached units"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"]
        ]
      },
      "114-eng": {
        name: "114th Engineers",
        origin: "Company A",
        stages: [
          {symbol: "MS.48.eng.co.A", year: "22 Mar 1917", title: "Company A", sub: "Mississippi Engineers · Indianola", ref: source[29]},
          {symbol: "MS+LA.48.eng.reg.114", year: "27 Sept 1917", title: "114th Engineers", sub: "Mississippi and Louisiana", ref: source[30]},
          {symbol: "@114-eng", year: "1918", title: "114th Engineers", sub: "Division troops", ref: source[0]},
          {symbol: "MS.48.eng.reg.106", year: "29 Jan 1924", title: "106th Engineers", sub: "Reorganized 114th Engineers", ref: source[30]}
        ],
        body: [
          ["From Indianola to the Argonne", "Company A joined men from Louisiana and Mississippi infantry units. The engineers built roads around Camp Beauregard and later worked with First Army and I and V Corps. They built roads in the Meuse-Argonne from 4 October through 11 November."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-114-eng-a",
            label: "Company A",
            station: "Indianola · Mississippi",
            group: "1st Battalion",
            info: description["1-114-eng-a"],
            history: "Capt. Jacob Stein led the company. It trained with the 1st Mississippi Infantry and received orders for Camp Beauregard on 27 August.",
            stages: [
                {symbol: "MS.48.eng.co.A", year: "22 Mar 1917", title: "Company A", sub: "Indianola · Mississippi Engineers", ref: source[29]},
                {symbol: "MS.48.eng.co.A", year: "June 1917", title: "Company A", sub: "Training at Jackson", ref: source[29]}
              ],
            ref: source[29]
          },
          {
            id: "1-114-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-114-eng-a"],
            stages: [
                {symbol: "@114-eng", year: "1918", title: "114th Engineers", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@1-114-eng", year: "1918", title: "1st Battalion", sub: "114th Engineers", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-114-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-114-eng-a"],
            stages: [
                {symbol: "@114-eng", year: "1918", title: "114th Engineers", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@1-114-eng", year: "1918", title: "1st Battalion", sub: "114th Engineers", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-114-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-114-eng-a"],
            stages: [
                {symbol: "@114-eng", year: "1918", title: "114th Engineers", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@2-114-eng", year: "1918", title: "2nd Battalion", sub: "114th Engineers", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-114-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-114-eng-a"],
            stages: [
                {symbol: "@114-eng", year: "1918", title: "114th Engineers", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@2-114-eng", year: "1918", title: "2nd Battalion", sub: "114th Engineers", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-114-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-114-eng-a"],
            stages: [
                {symbol: "@114-eng", year: "1918", title: "114th Engineers", sub: "Parent unit · 39th Division", ref: source[0]},
                {symbol: "@2-114-eng", year: "1918", title: "2nd Battalion", sub: "114th Engineers", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["114-eng-train"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Army War College · Replacement service and detached units"],
          [source[7], "Arkansas Guard · Roads at Camp Beauregard"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"],
          [source[29], "Company A · 22 Mar 1917"],
          [source[30], "114th Engineers · 27 Sept 1917"]
        ]
      },
      "114-sig": {
        name: "114th Field Signal Battalion",
        origin: "Infantry detachments",
        stages: [
          {symbol: "LA+MS.48.inf.unit", year: "1917", title: "Infantry detachments", sub: "1st Louisiana and 2nd Mississippi", ref: source[2]},
          {symbol: "@114-sig", year: "1918", title: "114th Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Personnel from two companies", "The states each provided half the enlisted strength of an infantry company. The signal battalion went to Saint-Aignan and Chitenay for duty with the 1st Depot Division, then moved to the First Army area near Ippécourt on 9 November."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "114-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["114-sig-a"],
            stages: [
                {symbol: "@114-sig", year: "1918", title: "114th Field Signal Battalion", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "114-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["114-sig-b"],
            stages: [
                {symbol: "@114-sig", year: "1918", title: "114th Field Signal Battalion", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "114-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["114-sig-c"],
            stages: [
                {symbol: "@114-sig", year: "1918", title: "114th Field Signal Battalion", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["140-mg", "114-eng"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Army War College · Replacement service and detached units"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "Three state Guards",
        stages: [
          {symbol: "AR+LA+MS.48.inf.unit", year: "18 July 1917", title: "Three state Guards", sub: "Arkansas, Louisiana and Mississippi", ref: source[1]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "39th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Transport and medical troops", "The trains followed several paths. The ammunition train accompanied the artillery. The engineer train worked with First Army and most of the sanitary train supported VII Corps."]
        ],
        rows: [],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Army War College · Replacement service and detached units"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"]
        ]
      },
      "114-mp": {
        name: "114th Train Headquarters and Military Police",
        origin: "2nd Mississippi Infantry",
        stages: [
          {symbol: "MS.48.inf.reg.2", year: "1917", title: "2nd Mississippi Infantry", sub: "Headquarters, supply and line troops", ref: source[2]},
          {symbol: "@114-mp", year: "1918", title: "114th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Headquarters and military police", "The 2nd Mississippi supplied its headquarters, headquarters company without the band, supply company and elements of a battalion. Men from a Louisiana infantry company also joined."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "114-mp-1",
            label: "1st MP Company",
            station: "114th Train Headquarters and Military Police",
            group: "Military police",
            info: description["114-mp-1"],
            stages: [
                {symbol: "@114-mp", year: "1918", title: "114th Train Headquarters and Military Police", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "114-mp-2",
            label: "2nd MP Company",
            station: "114th Train Headquarters and Military Police",
            group: "Military police",
            info: description["114-mp-1"],
            stages: [
                {symbol: "@114-mp", year: "1918", title: "114th Train Headquarters and Military Police", sub: "Parent unit · 39th Division", ref: source[0]}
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
      "114-ammo": {
        name: "114th Ammunition Train",
        origin: "Arkansas Ammunition Train",
        stages: [
          {symbol: "AR.48.ammo.unit", year: "1917", title: "Arkansas Ammunition Train", sub: "Motor and animal transport", ref: source[2]},
          {symbol: "@114-ammo", year: "1918", title: "114th Ammunition Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["An additional caisson company", "The Arkansas train supplied headquarters, the motor section and all but one caisson company of the horse-drawn section. Transfers or drafted men filled the remaining company. The Army’s table gives no letter for that exception."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "114-ammo-a",
            label: "Company A",
            station: "Motor section",
            group: "Ammunition companies",
            info: description["114-ammo-a"],
            history: "The Arkansas train supplied the motor section as a group. Its state roster used numbers and the War Department gives no individual number-to-letter assignments.",
            stages: [
                {symbol: "AR.48.trk.bn", year: "1917", title: "Motor section", sub: "Arkansas Ammunition Train", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "114-ammo-b",
            label: "Company B",
            station: "Motor section",
            group: "Ammunition companies",
            info: description["114-ammo-a"],
            history: "The Arkansas train supplied the motor section as a group. Its state roster used numbers and the War Department gives no individual number-to-letter assignments.",
            stages: [
                {symbol: "AR.48.trk.bn", year: "1917", title: "Motor section", sub: "Arkansas Ammunition Train", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "114-ammo-c",
            label: "Company C",
            station: "Motor section",
            group: "Ammunition companies",
            info: description["114-ammo-a"],
            history: "The Arkansas train supplied the motor section as a group. Its state roster used numbers and the War Department gives no individual number-to-letter assignments.",
            stages: [
                {symbol: "AR.48.trk.bn", year: "1917", title: "Motor section", sub: "Arkansas Ammunition Train", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "114-ammo-d",
            label: "Company D",
            station: "Motor section",
            group: "Ammunition companies",
            info: description["114-ammo-a"],
            history: "The Arkansas train supplied the motor section as a group. Its state roster used numbers and the War Department gives no individual number-to-letter assignments.",
            stages: [
                {symbol: "AR.48.trk.bn", year: "1917", title: "Motor section", sub: "Arkansas Ammunition Train", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "114-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["114-ammo-e"],
            stages: [
                {symbol: "@114-ammo", year: "1918", title: "114th Ammunition Train", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "114-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["114-ammo-e"],
            stages: [
                {symbol: "@114-ammo", year: "1918", title: "114th Ammunition Train", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "114-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["114-ammo-g"],
            stages: [
                {symbol: "@114-ammo", year: "1918", title: "114th Ammunition Train", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[17], "Arkansas Guard · Train stations"],
          [source[4], "Army War College · Replacement service and detached units"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "114-supply": {
        name: "114th Supply Train",
        origin: "1st Squadron",
        stages: [
          {symbol: "MS.48.cav.bn.1", year: "1917", title: "1st Squadron", sub: "Mississippi Cavalry", ref: source[2]},
          {symbol: "@114-supply", year: "1918", title: "114th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["From cavalry to transport", "Mississippi’s cavalry squadron furnished the supply train. Its replacement duties ended when the division reduced its organization to a record cadre in November."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "114-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["114-supply-a"],
            stages: [
                {symbol: "@114-supply", year: "1918", title: "114th Supply Train", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "114-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["114-supply-a"],
            stages: [
                {symbol: "@114-supply", year: "1918", title: "114th Supply Train", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "114-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["114-supply-a"],
            stages: [
                {symbol: "@114-supply", year: "1918", title: "114th Supply Train", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "114-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["114-supply-a"],
            stages: [
                {symbol: "@114-supply", year: "1918", title: "114th Supply Train", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "114-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["114-supply-a"],
            stages: [
                {symbol: "@114-supply", year: "1918", title: "114th Supply Train", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "114-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["114-supply-a"],
            stages: [
                {symbol: "@114-supply", year: "1918", title: "114th Supply Train", sub: "Parent unit · 39th Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Army War College · Replacement service and detached units"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "114-eng-train": {
        name: "114th Engineer Train",
        origin: "114th Engineers",
        stages: [
          {symbol: "MS+LA.48.eng.reg.114", year: "1917", title: "114th Engineers", sub: "Transfers and drafted men", ref: source[2]},
          {symbol: "@114-eng-train", year: "1918", title: "114th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Transport for the engineers", "The Army drew on transfers from the regiment and drafted men. The train joined the engineers in First Army’s area in October and supported road work through the Armistice."]
        ],
        caption: "",
        rows: [
          {
            id: "114-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["114-eng-train-train"],
            stages: [
                {symbol: "MS+LA.48.eng.reg.114", year: "1917", title: "114th Engineers", sub: "Transfers and drafted men", ref: source[2]}
              ],
            ref: source[13]
          }
        ],
        related: ["114-eng"],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Army War College · Replacement service and detached units"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "114-san": {
        name: "114th Sanitary Train",
        origin: "State ambulance and hospital units",
        stages: [
          {symbol: "AR+MS+LA.48.med.unit", year: "1917", title: "State ambulance and hospital units", sub: "Arkansas, Mississippi and Louisiana", ref: source[2]},
          {symbol: "@114-san", year: "1918", title: "114th Sanitary Train", sub: "Division trains", ref: source[0]},
          {symbol: "US.48.med.unit.VII", year: "20 Jan 1919", title: "VII Corps Sanitary Train", sub: "Occupation duty · Germany", ref: source[4]}
        ],
        body: [
          ["Medical detachments", "Arkansas furnished an ambulance company and a field hospital. Louisiana and Mississippi also contributed field hospitals. On 9 November the train went to Souilly for duty with VII Corps, leaving Ambulance Company 156 and Field Hospital 156 detached."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 156 and Field Hospital 156 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "114-san-amb-153",
            label: "Ambulance Co. 153",
            station: "VII Corps · November",
            group: "Ambulance companies",
            info: description["114-san-amb-153"],
            history: "Ambulance Company 153 moved with the train to support VII Corps and the advance into Germany.",
            stages: [
                {symbol: "US.48.med.co.153.114", year: "1918", title: "Ambulance Company 153", sub: "114th Sanitary Train", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "114-san-amb-154",
            label: "Ambulance Co. 154",
            station: "VII Corps · November",
            group: "Ambulance companies",
            info: description["114-san-amb-153"],
            history: "Ambulance Company 154 moved with the train to support VII Corps and the advance into Germany.",
            stages: [
                {symbol: "US.48.med.co.154.114", year: "1918", title: "Ambulance Company 154", sub: "114th Sanitary Train", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "114-san-amb-155",
            label: "Ambulance Co. 155",
            station: "VII Corps · November",
            group: "Ambulance companies",
            info: description["114-san-amb-153"],
            history: "Ambulance Company 155 moved with the train to support VII Corps and the advance into Germany.",
            stages: [
                {symbol: "US.48.med.co.155.114", year: "1918", title: "Ambulance Company 155", sub: "114th Sanitary Train", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "114-san-amb-156",
            label: "Ambulance Co. 156",
            station: "Detached",
            group: "Ambulance companies",
            info: description["114-san-amb-156"],
            history: "Ambulance Company 156 remained outside the train’s move to VII Corps on 9 November.",
            stages: [
                {symbol: "US.48.med.co.156.114", year: "1918", title: "Ambulance Company 156", sub: "114th Sanitary Train", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "114-hosp-fh-153",
            label: "Field Hospital 153",
            station: "VII Corps · November",
            group: "Field hospitals",
            info: description["114-hosp-fh-153"],
            history: "Field Hospital 153 moved with the train to support VII Corps and the advance into Germany.",
            stages: [
                {symbol: "US.48.med.co.153.114", year: "1918", title: "Field Hospital 153", sub: "114th Sanitary Train", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "114-hosp-fh-154",
            label: "Field Hospital 154",
            station: "VII Corps · November",
            group: "Field hospitals",
            info: description["114-hosp-fh-153"],
            history: "Field Hospital 154 moved with the train to support VII Corps and the advance into Germany.",
            stages: [
                {symbol: "US.48.med.co.154.114", year: "1918", title: "Field Hospital 154", sub: "114th Sanitary Train", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "114-hosp-fh-155",
            label: "Field Hospital 155",
            station: "VII Corps · November",
            group: "Field hospitals",
            info: description["114-hosp-fh-153"],
            history: "Field Hospital 155 moved with the train to support VII Corps and the advance into Germany.",
            stages: [
                {symbol: "US.48.med.co.155.114", year: "1918", title: "Field Hospital 155", sub: "114th Sanitary Train", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "114-hosp-fh-156",
            label: "Field Hospital 156",
            station: "Detached",
            group: "Field hospitals",
            info: description["114-hosp-fh-156"],
            history: "Field Hospital 156 remained outside the train’s move to VII Corps on 9 November.",
            stages: [
                {symbol: "US.48.med.co.156.114", year: "1918", title: "Field Hospital 156", sub: "114th Sanitary Train", ref: source[4]}
              ],
            ref: source[4]
          }
        ],
        links: [
          [source[2], "War Department · State units and transfers"],
          [source[4], "Army War College · Replacement service and detached units"],
          [source[5], "Army War College · Return and demobilization"],
          [source[31], "Louisiana Guard · Field Hospital No. 1"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[13], "AEF organization tables · 1918"],
          [source[32], "Army Medical Department · Sanitary train organization, chapter IV"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[33]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[33]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[33]}
              ],
            ref: source[33]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[33], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
