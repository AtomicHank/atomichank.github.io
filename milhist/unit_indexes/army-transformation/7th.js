// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=110",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=113",
    /* 2 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=115",
    /* 3 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=117",
    /* 4 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=245",
    /* 5 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/DivisionAndCombinedArmsBrigades/7th%20Infantry%20Division/Headquarters%20and%20Headquarters%20Company%207th%20Infantry%20Division.pdf?ver=tx_9NZpf-j3UfT2CsJYIJA%3D%3D#page=1",
    /* 6 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 7 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=111",
    /* 8 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 9 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=331",
    /* 10 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=428",
    /* 11 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 12 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=332",
    /* 13 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=415",
    /* 14 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/1st%20Battalion%2034th%20Infantry%20Regiment.pdf?ver=6e0OUZaYDJ9EsEax-bs5QA%3D%3D#page=1",
    /* 15 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=432",
    /* 16 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=489",
    /* 17 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 18 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=491",
    /* 19 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=493",
    /* 20 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=495",
    /* 21 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=497",
    /* 22 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=499",
    /* 23 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=241",
    /* 24 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=243",
    /* 25 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=245",
    /* 26 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=247",
    /* 27 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=249",
    /* 28 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=251",
    /* 29 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=255",
    /* 30 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=256",
    /* 31 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=257",
    /* 32 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=258",
    /* 33 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=259",
    /* 34 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=260",
    /* 35 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/Engineers/5th%20Engineer%20Battalion.pdf?ver=rHZlvlzCHb0XkddYr1KHIQ%3D%3D#page=1",
    /* 36 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-15.pdf#page=403",
    /* 37 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle4.pdf#page=40",
    /* 38 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-combatdivs/",
    /* 39 */ "https://achh.army.mil/history/book-wwi-fieldoperations-combatdivs/",
    /* 40 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 41 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "55-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "55-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "55-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-55-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "8-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "8-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-8-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-79-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "7-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "19-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-5-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "10-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "10-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "10-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "7-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "7-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "7-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "7-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "7-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "5-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "7-san-amb-22": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "7-san-amb-36": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "7-hosp-fh-22": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "7-hosp-fh-36": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 7,
    name: "7th Division",
    subtitle: "Bayonet Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "13th Infantry Brigade", ["55-inf", "56-inf", "20-mg"]],
        ["brigade-2", "14th Infantry Brigade", ["34-inf", "64-inf", "21-mg"]],
        ["artillery", "7th Field Artillery Brigade", ["8-fa", "79-fa", "80-fa", "7-mortar"]],
        ["troop-title", "Division troops", ["19-mg", "5-eng", "10-sig"]],
        ["trains", "Division trains", ["7-mp", "7-ammo", "7-supply", "5-eng-train", "7-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "13th Brigade", "14th Brigade", "7th Artillery", "Division troops", "Trains"],
    notes: [
        "The Army organized the 7th Division across several posts. Its 13th Brigade drew on the 17th Infantry. The 14th Brigade included both the 34th Infantry and the regiment it helped form, the 64th.",
        "The 7th Division held the Puvenelle sector from 10 October to the Armistice. The cards show its assigned artillery, which trained separately in Brittany.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Army War College · Organization"],
        [source[2], "Puvenelle sector"],
        [source[3], "Return from France"],
        [source[4], "Interwar division history"],
        [source[5], "Army headquarters lineage"],
        [source[6], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/7th-infantry.png",
    markers: {
      "hq": "../US%20Divisions/BLU%207ID%20short%20v1.png",
      "brigade-1": "../US%20Infantry%20Brigades/WWI%20Brigades/BLU%20USA%2013%20IN%20BDE%207ID%201918.png",
      "55-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2055%20IN%20RGT.png",
      "1-55-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2055%20IN%20RGT.png",
      "2-55-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2055%20IN%20RGT.png",
      "3-55-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2055%20IN%20RGT.png",
      "56-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2056%20IN%20RGT.png",
      "1-56-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2056%20IN%20RGT.png",
      "2-56-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2056%20IN%20RGT.png",
      "3-56-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2056%20IN%20RGT.png",
      "20-mg": "../US%20Machine%20Gun%20Battalions/BLU%20USA%2020%20MG%20BN%207ID%201918.png",
      "brigade-2": "../US%20Infantry%20Brigades/WWI%20Brigades/BLU%20USA%2014%20IN%20BDE%207ID%201918.png",
      "34-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2034%20IN%20RGT.png",
      "1-34-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2034%20IN%20RGT.png",
      "2-34-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2034%20IN%20RGT.png",
      "3-34-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2034%20IN%20RGT.png",
      "64-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2064%20IN%20RGT.png",
      "1-64-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2064%20IN%20RGT.png",
      "2-64-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2064%20IN%20RGT.png",
      "3-64-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2064%20IN%20RGT.png",
      "21-mg": "../US%20Machine%20Gun%20Battalions/BLU%20USA%2021%20MG%20BN%207ID%201918.png",
      "artillery": "../US%20Artillery%20Brigades/BLU%20USA%207%20FA%20BDE%207ID%201918.png",
      "8-fa": "../US%20Artillery%20Regiments/BLU%20USA%208%20FA%20RGT.png",
      "1-8-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%201%20BN%208%20FA%20RGT.png",
      "2-8-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%202%20BN%208%20FA%20RGT.png",
      "3-8-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%203%20BN%208%20FA%20RGT.png",
      "79-fa": "../US%20Artillery%20Regiments/BLU%20USA%2079%20FA%20RGT.png",
      "1-79-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%201%20BN%2079%20FA%20RGT.png",
      "2-79-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%202%20BN%2079%20FA%20RGT.png",
      "80-fa": "../US%20Artillery%20Regiments/BLU%20USA%2080%20FA%20RGT.png",
      "1-80-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%201%20BN%2080%20FA%20RGT.png",
      "2-80-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%202%20BN%2080%20FA%20RGT.png",
      "7-mortar": "../US%20Mortar%20Batteries/BLU%20USA%207%20MORT%20BTY%207ID%201918.png",
      "trains": "../US%20Sustainment%20Brigades/BLU%20SB-7ID%20short%20v1.png",
      "7-mp": "../US%20Sustainment%20Brigades/BLU%20USA%207%20TRAIN%20HQ%20and%20MP%20CO%201918.png",
      "7-ammo": "../US%20Sustainment%20Brigades/BLU%20USA%207%20AMMO%20TRAIN%201918.png",
      "7-supply": "../US%20Sustainment%20Brigades/BLU%20USA%207%20SPT%20TRAIN%201918.png",
      "5-eng-train": "../US%20Sustainment%20Brigades/BLU%20USA%207%20ENG%20TRAIN%201918.png",
      "7-san": "../US%20Sustainment%20Brigades/BLU-USA-7-SANITARY-BN-1918.png",
      "troop-title": "../US%20Special%20Troops/BLU%20USA%20HQ%20TROOPS%20BDE%207ID%201918.png",
      "19-mg": "../US%20Machine%20Gun%20Battalions/BLU%20USA%2019%20MG%20BN%207ID%201918.png",
      "5-eng": "../US%20Engineer%20Regiments/BLU%205%20ENG%20RGT.png",
      "1-5-eng": "../US%20Divisions/1918/7ID/units/1-5-eng.png",
      "2-5-eng": "../US%20Divisions/1918/7ID/units/2-5-eng.png",
      "10-sig": "../US%20Signal%20Battalions/BLU%20USA%2010%20SIG%20BN%201918.png",
      "hq-troop": "../US%20C2%20Units/BLU%20USA%20HQ%20CO%207ID%201918.png"
    },
    entries: {
      "hq": {
        name: "7th Division",
        origin: "Division headquarters",
        stages: [
          {symbol: "US.48.hq.div.7", year: "1 Jan 1918", title: "Division headquarters", sub: "Camp Wheeler · Georgia", ref: source[1]},
          {symbol: "@hq", year: "1918", title: "7th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "US.48.inf.div.7", year: "1 Jan 1943", title: "7th Infantry Division", sub: "Headquarters redesignated", ref: source[5]},
          {symbol: "US.50.inf.div.7", year: "1 Oct 2012", title: "7th Infantry Division", sub: "Headquarters · Joint Base Lewis-McChord", ref: source[5]}
        ],
        body: [
          ["Two headquarters locations", "The Army constituted headquarters on 6 December 1917. An adjutant opened the administrative office at Camp Wheeler while Brig. Gen. Charles Barth commanded from Chickamauga Park. Headquarters moved to Camp MacArthur, Texas, on 5 May."],
          ["1918 order of battle", "The 7th Division’s infantry brigades trained at Camp MacArthur, Texas. On 10 October 1918, the division relieved the 90th Division in the Puvenelle sector of Lorraine while its artillery trained separately."]
        ],
        rows: [],
        links: [
          [source[1], "Division headquarters · 1 Jan 1918"],
          [source[5], "7th Infantry Division · 1 Jan 1943"],
          [source[2], "Army War College · Puvenelle sector"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "7th Division",
        stages: [
          {symbol: "US.48.hq.div.7", year: "1918", title: "7th Division", sub: "Headquarters establishment", ref: source[7]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "7th Division headquarters", ref: source[0]}
        ],
        body: [
          ["Headquarters troop", "The Army listed the troop among division troops. The division record identifies no earlier cavalry troop for this entry."]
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
                {symbol: "US.48.hq.div.7", year: "1918", title: "7th Division", sub: "Headquarters establishment", ref: source[7]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[7], "7th Division · 1918"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "13th Infantry Brigade",
        origin: "13th Brigade HQ",
        stages: [
          {symbol: "US.48.inf.bde.13", year: "18 Dec 1917", title: "13th Brigade HQ", sub: "Chickamauga Park · Georgia", ref: source[1]},
          {symbol: "@brigade-1", year: "1918", title: "13th Infantry Brigade", sub: "7th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.13", year: "1927", title: "13th Brigade", sub: "Minneapolis · Reserve officers", ref: source[9]}
        ],
        body: [
          ["Two regiments from the 17th", "The brigade moved to Camp MacArthur with the 80th Field Artillery in February. It landed at Brest on 11 August and sent 2,000 replacements to the 4th and 26th Divisions on 23 August."],
          ["1918 organization", "55th Infantry, 56th Infantry and the 20th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "13th Brigade HQ · 18 Dec 1917"],
          [source[2], "Brest and replacement transfers"],
          [source[9], "13th Brigade · 1927"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "55-inf": {
        name: "55th Infantry",
        origin: "17th Infantry",
        stages: [
          {symbol: "US.48.inf.reg.17", year: "1917", title: "17th Infantry", sub: "Personnel for the 55th", ref: source[1]},
          {symbol: "US.48.inf.reg.55", year: "1917", title: "55th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
          {symbol: "@55-inf", year: "1918", title: "55th Infantry", sub: "13th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.mech.bn.55", year: "Later designation", title: "55th Armored Infantry Battalion", sub: "Regular Army · Inactive", ref: source[10]}
        ],
        body: [
          ["Regimental origins", "The regiment contributed to the 13th Brigade at Chickamauga Park. It returned to Camp Funston in 1919 and moved to Camp Meade the next year. Its soldiers transferred to the 34th Infantry on 22 September 1921. The Army demobilized the regiment on 31 July 1922."],
          ["Personnel and lineage", "The earlier regiments contributed soldiers. A company letter alone does not establish that the earlier company transferred intact."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "55-inf-hq",
            label: "HQ Company",
            station: "55th Infantry",
            group: "Regimental companies",
            info: description["55-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.55", year: "1917", title: "55th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "55-inf-mg",
            label: "Machine Gun Company",
            station: "55th Infantry",
            group: "Regimental companies",
            info: description["55-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.55", year: "1917", title: "55th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "55-inf-supply",
            label: "Supply Company",
            station: "55th Infantry",
            group: "Regimental companies",
            info: description["55-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.55", year: "1917", title: "55th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "1-55-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.55", year: "1917", title: "55th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@1-55-inf", year: "1918", title: "1st Battalion", sub: "55th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-55-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.55", year: "1917", title: "55th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@1-55-inf", year: "1918", title: "1st Battalion", sub: "55th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-55-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.55", year: "1917", title: "55th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@1-55-inf", year: "1918", title: "1st Battalion", sub: "55th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-55-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.55", year: "1917", title: "55th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@1-55-inf", year: "1918", title: "1st Battalion", sub: "55th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-55-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.55", year: "1917", title: "55th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@2-55-inf", year: "1918", title: "2nd Battalion", sub: "55th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-55-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.55", year: "1917", title: "55th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@2-55-inf", year: "1918", title: "2nd Battalion", sub: "55th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-55-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.55", year: "1917", title: "55th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@2-55-inf", year: "1918", title: "2nd Battalion", sub: "55th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-55-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.55", year: "1917", title: "55th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@2-55-inf", year: "1918", title: "2nd Battalion", sub: "55th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-55-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.55", year: "1917", title: "55th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@3-55-inf", year: "1918", title: "3rd Battalion", sub: "55th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-55-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.55", year: "1917", title: "55th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@3-55-inf", year: "1918", title: "3rd Battalion", sub: "55th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-55-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.55", year: "1917", title: "55th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@3-55-inf", year: "1918", title: "3rd Battalion", sub: "55th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-55-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.55", year: "1917", title: "55th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@3-55-inf", year: "1918", title: "3rd Battalion", sub: "55th Infantry", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["56-inf", "20-mg"],
        links: [
          [source[1], "17th Infantry · 1917"],
          [source[10], "55th Armored Infantry Battalion · Later designation"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "56-inf": {
        name: "56th Infantry",
        origin: "17th Infantry",
        stages: [
          {symbol: "US.48.inf.reg.17", year: "1917", title: "17th Infantry", sub: "Personnel for the 56th", ref: source[1]},
          {symbol: "US.48.inf.reg.56", year: "1917", title: "56th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
          {symbol: "@56-inf", year: "1918", title: "56th Infantry", sub: "13th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.mech.bn.56", year: "Later designation", title: "56th Armored Infantry Battalion", sub: "Regular Army · Inactive", ref: source[10]}
        ],
        body: [
          ["Regimental origins", "The regiment contributed to the 13th Brigade at Chickamauga Park. It returned to Camp Funston in 1919 and moved to Camp Meade the next year. Its soldiers transferred to units of the 1st Division on 21 September 1921. The Army demobilized the regiment on 31 July 1922."],
          ["Personnel and lineage", "The earlier regiments contributed soldiers. A company letter alone does not establish that the earlier company transferred intact."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "56-inf-hq",
            label: "HQ Company",
            station: "56th Infantry",
            group: "Regimental companies",
            info: description["55-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.56", year: "1917", title: "56th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "56-inf-mg",
            label: "Machine Gun Company",
            station: "56th Infantry",
            group: "Regimental companies",
            info: description["55-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.56", year: "1917", title: "56th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "56-inf-supply",
            label: "Supply Company",
            station: "56th Infantry",
            group: "Regimental companies",
            info: description["55-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.56", year: "1917", title: "56th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "1-56-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.56", year: "1917", title: "56th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@1-56-inf", year: "1918", title: "1st Battalion", sub: "56th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-56-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.56", year: "1917", title: "56th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@1-56-inf", year: "1918", title: "1st Battalion", sub: "56th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-56-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.56", year: "1917", title: "56th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@1-56-inf", year: "1918", title: "1st Battalion", sub: "56th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-56-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.56", year: "1917", title: "56th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@1-56-inf", year: "1918", title: "1st Battalion", sub: "56th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-56-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.56", year: "1917", title: "56th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@2-56-inf", year: "1918", title: "2nd Battalion", sub: "56th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-56-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.56", year: "1917", title: "56th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@2-56-inf", year: "1918", title: "2nd Battalion", sub: "56th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-56-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.56", year: "1917", title: "56th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@2-56-inf", year: "1918", title: "2nd Battalion", sub: "56th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-56-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.56", year: "1917", title: "56th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@2-56-inf", year: "1918", title: "2nd Battalion", sub: "56th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-56-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.56", year: "1917", title: "56th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@3-56-inf", year: "1918", title: "3rd Battalion", sub: "56th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-56-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.56", year: "1917", title: "56th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@3-56-inf", year: "1918", title: "3rd Battalion", sub: "56th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-56-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.56", year: "1917", title: "56th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@3-56-inf", year: "1918", title: "3rd Battalion", sub: "56th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-56-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.56", year: "1917", title: "56th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@3-56-inf", year: "1918", title: "3rd Battalion", sub: "56th Infantry", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["55-inf", "20-mg"],
        links: [
          [source[1], "17th Infantry · 1917"],
          [source[10], "56th Armored Infantry Battalion · Later designation"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "20-mg": {
        name: "20th Machine Gun Battalion",
        origin: "Infantry personnel",
        stages: [
          {symbol: "US.48.inf.reg", year: "Jan 1918", title: "Infantry personnel", sub: "7th Division regiments", ref: source[1]},
          {symbol: "@20-mg", year: "1918", title: "20th Machine Gun Battalion", sub: "13th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Formation", "The division drew men from its infantry regiments to organize the machine gun battalions. The 20th served with the 55th and 56th Infantry in the 13th Brigade."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "20-mg-a",
            label: "Company A",
            station: "20th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["55-inf-mg"],
            stages: [
                {symbol: "@20-mg", year: "1918", title: "20th Machine Gun Battalion", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "20-mg-b",
            label: "Company B",
            station: "20th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["55-inf-mg"],
            stages: [
                {symbol: "@20-mg", year: "1918", title: "20th Machine Gun Battalion", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "20-mg-c",
            label: "Company C",
            station: "20th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["55-inf-mg"],
            stages: [
                {symbol: "@20-mg", year: "1918", title: "20th Machine Gun Battalion", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "20-mg-d",
            label: "Company D",
            station: "20th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["55-inf-mg"],
            stages: [
                {symbol: "@20-mg", year: "1918", title: "20th Machine Gun Battalion", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["55-inf", "56-inf"],
        links: [
          [source[1], "Infantry personnel · Jan 1918"],
          [source[0], "Infantry brigades"],
          [source[7], "Division troops"],
          [source[2], "Transports"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "14th Infantry Brigade",
        origin: "14th Brigade HQ",
        stages: [
          {symbol: "US.48.inf.bde.14", year: "20 Dec 1917", title: "14th Brigade HQ", sub: "Camp Bliss · Texas", ref: source[1]},
          {symbol: "@brigade-2", year: "1918", title: "14th Infantry Brigade", sub: "7th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.14", year: "1923", title: "14th Infantry Brigade", sub: "3rd and 17th Infantry", ref: source[12]}
        ],
        body: [
          ["A regiment and its offshoot", "The 34th Infantry helped form the 64th. Both came under the new brigade headquarters in Texas. The brigade moved to Camp MacArthur on 16 June."],
          ["1918 organization", "34th Infantry, 64th Infantry and the 21st Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "14th Brigade HQ · 20 Dec 1917"],
          [source[12], "14th Infantry Brigade · 1923"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "34-inf": {
        name: "34th Infantry",
        origin: "7th, 20th and 23rd Infantry",
        stages: [
          {symbol: "US.48.inf.reg", year: "1916", title: "7th, 20th and 23rd Infantry", sub: "Personnel for the 34th", ref: source[1]},
          {symbol: "US.48.inf.reg.34", year: "1916", title: "34th Infantry", sub: "El Paso · Texas", ref: source[1]},
          {symbol: "@34-inf", year: "1918", title: "34th Infantry", sub: "14th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.34", year: "1923", title: "34th Infantry", sub: "Assigned to the 8th Division", ref: source[13]}
        ],
        body: [
          ["Regimental origins", "Three regiments provided personnel for the 34th. In turn it furnished men for the 64th Infantry the next year. The two served side by side in the 14th Brigade."],
          ["Personnel and lineage", "The earlier regiments contributed soldiers. A company letter alone does not establish that the earlier company transferred intact."],
          ["10 December 1918", "Headquarters and the 2nd Battalion moved to Longuyon to guard railways and abandoned matériel. In January the regiment concentrated in the Briey Basin."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "34-inf-hq",
            label: "HQ Company",
            station: "34th Infantry",
            group: "Regimental companies",
            info: description["55-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.34", year: "1916", title: "34th Infantry", sub: "El Paso · Texas", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "34-inf-mg",
            label: "Machine Gun Company",
            station: "34th Infantry",
            group: "Regimental companies",
            info: description["55-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.34", year: "1916", title: "34th Infantry", sub: "El Paso · Texas", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "34-inf-supply",
            label: "Supply Company",
            station: "34th Infantry",
            group: "Regimental companies",
            info: description["55-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.34", year: "1916", title: "34th Infantry", sub: "El Paso · Texas", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "1-34-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-55-a"],
            history: "The Army traces the 1st Battalion’s lineage through Company A of the 34th Infantry.",
            stages: [
                {symbol: "US.48.inf.co.A.34", year: "1 July 1916", title: "Company A", sub: "Constituted · 34th Infantry", ref: source[14]}
              ],
            ref: source[14]
          },
          {
            id: "1-34-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.34", year: "1916", title: "34th Infantry", sub: "El Paso · Texas", ref: source[1]},
                {symbol: "@1-34-inf", year: "1918", title: "1st Battalion", sub: "34th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-34-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.34", year: "1916", title: "34th Infantry", sub: "El Paso · Texas", ref: source[1]},
                {symbol: "@1-34-inf", year: "1918", title: "1st Battalion", sub: "34th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-34-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.34", year: "1916", title: "34th Infantry", sub: "El Paso · Texas", ref: source[1]},
                {symbol: "@1-34-inf", year: "1918", title: "1st Battalion", sub: "34th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-34-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.34", year: "1916", title: "34th Infantry", sub: "El Paso · Texas", ref: source[1]},
                {symbol: "@2-34-inf", year: "1918", title: "2nd Battalion", sub: "34th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-34-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.34", year: "1916", title: "34th Infantry", sub: "El Paso · Texas", ref: source[1]},
                {symbol: "@2-34-inf", year: "1918", title: "2nd Battalion", sub: "34th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-34-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.34", year: "1916", title: "34th Infantry", sub: "El Paso · Texas", ref: source[1]},
                {symbol: "@2-34-inf", year: "1918", title: "2nd Battalion", sub: "34th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-34-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.34", year: "1916", title: "34th Infantry", sub: "El Paso · Texas", ref: source[1]},
                {symbol: "@2-34-inf", year: "1918", title: "2nd Battalion", sub: "34th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-34-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.34", year: "1916", title: "34th Infantry", sub: "El Paso · Texas", ref: source[1]},
                {symbol: "@3-34-inf", year: "1918", title: "3rd Battalion", sub: "34th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-34-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.34", year: "1916", title: "34th Infantry", sub: "El Paso · Texas", ref: source[1]},
                {symbol: "@3-34-inf", year: "1918", title: "3rd Battalion", sub: "34th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-34-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.34", year: "1916", title: "34th Infantry", sub: "El Paso · Texas", ref: source[1]},
                {symbol: "@3-34-inf", year: "1918", title: "3rd Battalion", sub: "34th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-34-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.34", year: "1916", title: "34th Infantry", sub: "El Paso · Texas", ref: source[1]},
                {symbol: "@3-34-inf", year: "1918", title: "3rd Battalion", sub: "34th Infantry", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["64-inf", "21-mg"],
        links: [
          [source[1], "7th, 20th and 23rd Infantry · 1916"],
          [source[13], "34th Infantry · 1923"],
          [source[3], "2nd Battalion · Longuyon"],
          [source[14], "Company A · 1st Battalion lineage"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "64-inf": {
        name: "64th Infantry",
        origin: "34th Infantry",
        stages: [
          {symbol: "US.48.inf.reg.34", year: "1917", title: "34th Infantry", sub: "Personnel for the 64th", ref: source[1]},
          {symbol: "US.48.inf.reg.64", year: "1917", title: "64th Infantry", sub: "Fort Bliss · Division assignment", ref: source[1]},
          {symbol: "@64-inf", year: "1918", title: "64th Infantry", sub: "14th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.64", year: "18 July 1941", title: "64th Infantry", sub: "Reconstituted · Inactive", ref: source[15]}
        ],
        body: [
          ["Regimental origins", "The 34th provided personnel for the 64th. The regiment returned on the transport America in June 1919. It disbanded at Plattsburg Barracks in July 1922. The Army reconstituted the regiment in 1941 and disbanded it again in 1952."],
          ["Personnel and lineage", "The earlier regiments contributed soldiers. A company letter alone does not establish that the earlier company transferred intact."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "64-inf-hq",
            label: "HQ Company",
            station: "64th Infantry",
            group: "Regimental companies",
            info: description["55-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.64", year: "1917", title: "64th Infantry", sub: "Fort Bliss · Division assignment", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "64-inf-mg",
            label: "Machine Gun Company",
            station: "64th Infantry",
            group: "Regimental companies",
            info: description["55-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.64", year: "1917", title: "64th Infantry", sub: "Fort Bliss · Division assignment", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "64-inf-supply",
            label: "Supply Company",
            station: "64th Infantry",
            group: "Regimental companies",
            info: description["55-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.64", year: "1917", title: "64th Infantry", sub: "Fort Bliss · Division assignment", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "1-64-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.64", year: "1917", title: "64th Infantry", sub: "Fort Bliss · Division assignment", ref: source[1]},
                {symbol: "@1-64-inf", year: "1918", title: "1st Battalion", sub: "64th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-64-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.64", year: "1917", title: "64th Infantry", sub: "Fort Bliss · Division assignment", ref: source[1]},
                {symbol: "@1-64-inf", year: "1918", title: "1st Battalion", sub: "64th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-64-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.64", year: "1917", title: "64th Infantry", sub: "Fort Bliss · Division assignment", ref: source[1]},
                {symbol: "@1-64-inf", year: "1918", title: "1st Battalion", sub: "64th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-64-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.64", year: "1917", title: "64th Infantry", sub: "Fort Bliss · Division assignment", ref: source[1]},
                {symbol: "@1-64-inf", year: "1918", title: "1st Battalion", sub: "64th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-64-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.64", year: "1917", title: "64th Infantry", sub: "Fort Bliss · Division assignment", ref: source[1]},
                {symbol: "@2-64-inf", year: "1918", title: "2nd Battalion", sub: "64th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-64-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.64", year: "1917", title: "64th Infantry", sub: "Fort Bliss · Division assignment", ref: source[1]},
                {symbol: "@2-64-inf", year: "1918", title: "2nd Battalion", sub: "64th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-64-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.64", year: "1917", title: "64th Infantry", sub: "Fort Bliss · Division assignment", ref: source[1]},
                {symbol: "@2-64-inf", year: "1918", title: "2nd Battalion", sub: "64th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-64-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.64", year: "1917", title: "64th Infantry", sub: "Fort Bliss · Division assignment", ref: source[1]},
                {symbol: "@2-64-inf", year: "1918", title: "2nd Battalion", sub: "64th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-64-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.64", year: "1917", title: "64th Infantry", sub: "Fort Bliss · Division assignment", ref: source[1]},
                {symbol: "@3-64-inf", year: "1918", title: "3rd Battalion", sub: "64th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-64-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.64", year: "1917", title: "64th Infantry", sub: "Fort Bliss · Division assignment", ref: source[1]},
                {symbol: "@3-64-inf", year: "1918", title: "3rd Battalion", sub: "64th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-64-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.64", year: "1917", title: "64th Infantry", sub: "Fort Bliss · Division assignment", ref: source[1]},
                {symbol: "@3-64-inf", year: "1918", title: "3rd Battalion", sub: "64th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-64-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-55-a"],
            stages: [
                {symbol: "US.48.inf.reg.64", year: "1917", title: "64th Infantry", sub: "Fort Bliss · Division assignment", ref: source[1]},
                {symbol: "@3-64-inf", year: "1918", title: "3rd Battalion", sub: "64th Infantry", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["34-inf", "21-mg"],
        links: [
          [source[1], "34th Infantry · 1917"],
          [source[15], "64th Infantry · 18 July 1941"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "21-mg": {
        name: "21st Machine Gun Battalion",
        origin: "Infantry personnel",
        stages: [
          {symbol: "US.48.inf.reg", year: "Jan 1918", title: "Infantry personnel", sub: "7th Division regiments", ref: source[1]},
          {symbol: "@21-mg", year: "1918", title: "21st Machine Gun Battalion", sub: "14th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Formation", "The division drew men from its infantry regiments to organize the machine gun battalions. The 21st sailed for Liverpool while most of the division went to Brest."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "21-mg-a",
            label: "Company A",
            station: "21st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["55-inf-mg"],
            stages: [
                {symbol: "@21-mg", year: "1918", title: "21st Machine Gun Battalion", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "21-mg-b",
            label: "Company B",
            station: "21st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["55-inf-mg"],
            stages: [
                {symbol: "@21-mg", year: "1918", title: "21st Machine Gun Battalion", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "21-mg-c",
            label: "Company C",
            station: "21st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["55-inf-mg"],
            stages: [
                {symbol: "@21-mg", year: "1918", title: "21st Machine Gun Battalion", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "21-mg-d",
            label: "Company D",
            station: "21st Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["55-inf-mg"],
            stages: [
                {symbol: "@21-mg", year: "1918", title: "21st Machine Gun Battalion", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["34-inf", "64-inf"],
        links: [
          [source[1], "Infantry personnel · Jan 1918"],
          [source[0], "Infantry brigades"],
          [source[7], "Division troops"],
          [source[2], "Transports"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "7th Field Artillery Brigade",
        origin: "7th Artillery Brigade HQ",
        stages: [
          {symbol: "US.48.art.bde.7", year: "8 Jan 1918", title: "7th Artillery Brigade HQ", sub: "Camp Wheeler · Georgia", ref: source[1]},
          {symbol: "@artillery", year: "1918", title: "7th Field Artillery Brigade", sub: "7th Division", ref: source[0]},
          {symbol: "US.48.art.bde.7", year: "16 Feb 1919", title: "7th Field Artillery Brigade", sub: "Rejoined · Pont-à-Mousson", ref: source[3]}
        ],
        body: [
          ["Artillery detached", "The brigade trained at Camp McClellan in June and later at Ploërmel and Camp de Meucon in France. The 5th Division supplied the artillery that supported the infantry at Puvenelle."],
          ["1918 organization", "8th Field Artillery, 79th Field Artillery, 80th Field Artillery and the 7th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "7th Artillery Brigade HQ · 8 Jan 1918"],
          [source[7], "Artillery attachments"],
          [source[3], "7th Field Artillery Brigade · 16 Feb 1919"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "8-fa": {
        name: "8th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "US.48.art.reg.", year: "1916", title: "5th and 6th Field Artillery", sub: "Source of personnel", ref: source[1]},
          {symbol: "US.48.art.reg.8", year: "7 July 1916", title: "8th Field Artillery", sub: "Fort Bliss · Texas", ref: source[16]},
          {symbol: "@8-fa", year: "1918", title: "8th Field Artillery", sub: "155 mm howitzers · 7th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.8", year: "1 Mar 1921", title: "8th Field Artillery", sub: "Hawaiian Division", ref: source[16]}
        ],
        body: [
          ["7 July 1916", "The 8th Field Artillery organized its six firing batteries at Fort Bliss, Texas with men from the 5th and 6th Field Artillery."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "8-fa-hq",
            label: "HQ Company",
            station: "8th Field Artillery",
            group: "Regimental companies",
            info: description["8-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.8", year: "7 July 1916", title: "8th Field Artillery", sub: "Fort Bliss · Texas", ref: source[16]}
              ],
            ref: source[17]
          },
          {
            id: "8-fa-supply",
            label: "Supply Company",
            station: "8th Field Artillery",
            group: "Regimental companies",
            info: description["8-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.8", year: "7 July 1916", title: "8th Field Artillery", sub: "Fort Bliss · Texas", ref: source[16]}
              ],
            ref: source[17]
          },
          {
            id: "1-8-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-8-fa-a"],
            history: "The Army constituted Battery A on 1 July 1916. It organized at Fort Bliss, Texas on 7 July 1916.",
            stages: [
                {symbol: "US.48.art.co.A.8", year: "1 July 1916", title: "Battery A", sub: "Constituted · 8th Field Artillery", ref: source[16]},
                {symbol: "US.48.art.co.A.8", year: "7 July 1916", title: "Battery A", sub: "Fort Bliss · Texas", ref: source[16]}
              ],
            ref: source[16]
          },
          {
            id: "1-8-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-8-fa-a"],
            history: "The Army constituted Battery B on 1 July 1916. It organized at Fort Bliss, Texas on 7 July 1916.",
            stages: [
                {symbol: "US.48.art.co.B.8", year: "1 July 1916", title: "Battery B", sub: "Constituted · 8th Field Artillery", ref: source[18]},
                {symbol: "US.48.art.co.B.8", year: "7 July 1916", title: "Battery B", sub: "Fort Bliss · Texas", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "2-8-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-8-fa-a"],
            history: "The Army constituted Battery C on 1 July 1916. It organized at Fort Bliss, Texas on 7 July 1916.",
            stages: [
                {symbol: "US.48.art.co.C.8", year: "1 July 1916", title: "Battery C", sub: "Constituted · 8th Field Artillery", ref: source[19]},
                {symbol: "US.48.art.co.C.8", year: "7 July 1916", title: "Battery C", sub: "Fort Bliss · Texas", ref: source[19]}
              ],
            ref: source[19]
          },
          {
            id: "2-8-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-8-fa-a"],
            history: "The Army constituted Battery D on 1 July 1916. It organized at Fort Bliss, Texas on 7 July 1916.",
            stages: [
                {symbol: "US.48.art.co.D.8", year: "1 July 1916", title: "Battery D", sub: "Constituted · 8th Field Artillery", ref: source[20]},
                {symbol: "US.48.art.co.D.8", year: "7 July 1916", title: "Battery D", sub: "Fort Bliss · Texas", ref: source[20]}
              ],
            ref: source[20]
          },
          {
            id: "3-8-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-8-fa-a"],
            history: "The Army constituted Battery E on 1 July 1916. It organized at Fort Bliss, Texas on 7 July 1916.",
            stages: [
                {symbol: "US.48.art.co.E.8", year: "1 July 1916", title: "Battery E", sub: "Constituted · 8th Field Artillery", ref: source[21]},
                {symbol: "US.48.art.co.E.8", year: "7 July 1916", title: "Battery E", sub: "Fort Bliss · Texas", ref: source[21]}
              ],
            ref: source[21]
          },
          {
            id: "3-8-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-8-fa-a"],
            history: "The Army constituted Battery F on 1 July 1916. It organized at Fort Bliss, Texas on 7 July 1916.",
            stages: [
                {symbol: "US.48.art.co.F.8", year: "1 July 1916", title: "Battery F", sub: "Constituted · 8th Field Artillery", ref: source[22]},
                {symbol: "US.48.art.co.F.8", year: "7 July 1916", title: "Battery F", sub: "Fort Bliss · Texas", ref: source[22]}
              ],
            ref: source[22]
          }
        ],
        related: ["79-fa", "80-fa", "7-mortar"],
        links: [
          [source[1], "5th and 6th Field Artillery · 1916"],
          [source[16], "8th Field Artillery · 1 Mar 1921"],
          [source[0], "Army War College · Assigned units"],
          [source[17], "AEF organization tables · 1918"]
        ]
      },
      "79-fa": {
        name: "79th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.cav.reg.21", year: "1 June 1917", title: "21st Cavalry", sub: "Fort Riley · Kansas", ref: source[23]},
          {symbol: "US.48.art.reg.79", year: "1 Nov 1917", title: "79th Field Artillery", sub: "Conversion to field artillery", ref: source[23]},
          {symbol: "@79-fa", year: "1918", title: "79th Field Artillery", sub: "75 mm guns · 7th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["1 Nov 1917", "The Army combined pairs of cavalry troops to create six firing batteries of the 79th Field Artillery."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "79-fa-hq",
            label: "HQ Company",
            station: "79th Field Artillery",
            group: "Regimental companies",
            info: description["8-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.79", year: "1 Nov 1917", title: "79th Field Artillery", sub: "Conversion to field artillery", ref: source[23]}
              ],
            ref: source[17]
          },
          {
            id: "79-fa-supply",
            label: "Supply Company",
            station: "79th Field Artillery",
            group: "Regimental companies",
            info: description["8-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.79", year: "1 Nov 1917", title: "79th Field Artillery", sub: "Conversion to field artillery", ref: source[23]}
              ],
            ref: source[17]
          },
          {
            id: "1-79-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-79-fa-a"],
            history: "Troops A and B of the 21st Cavalry combined to form Battery A on 1 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.AB.21", year: "1 June 1917", title: "Troops A and B", sub: "21st Cavalry", ref: source[23]},
                {symbol: "US.48.art.co.A.79", year: "1 Nov 1917", title: "Battery A", sub: "79th Field Artillery", ref: source[23]}
              ],
            ref: source[23]
          },
          {
            id: "1-79-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-79-fa-a"],
            history: "Troops C and D of the 21st Cavalry combined to form Battery B on 1 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.CD.21", year: "1 June 1917", title: "Troops C and D", sub: "21st Cavalry", ref: source[24]},
                {symbol: "US.48.art.co.B.79", year: "1 Nov 1917", title: "Battery B", sub: "79th Field Artillery", ref: source[24]}
              ],
            ref: source[24]
          },
          {
            id: "1-79-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-79-fa-a"],
            history: "Troops E and F of the 21st Cavalry combined to form Battery C on 1 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.EF.21", year: "1 June 1917", title: "Troops E and F", sub: "21st Cavalry", ref: source[25]},
                {symbol: "US.48.art.co.C.79", year: "1 Nov 1917", title: "Battery C", sub: "79th Field Artillery", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "2-79-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-79-fa-a"],
            history: "Troops G and H of the 21st Cavalry combined to form Battery D on 1 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.GH.21", year: "1 June 1917", title: "Troops G and H", sub: "21st Cavalry", ref: source[26]},
                {symbol: "US.48.art.co.D.79", year: "1 Nov 1917", title: "Battery D", sub: "79th Field Artillery", ref: source[26]}
              ],
            ref: source[26]
          },
          {
            id: "2-79-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-79-fa-a"],
            history: "Troops I and K of the 21st Cavalry combined to form Battery E on 1 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.IK.21", year: "1 June 1917", title: "Troops I and K", sub: "21st Cavalry", ref: source[27]},
                {symbol: "US.48.art.co.E.79", year: "1 Nov 1917", title: "Battery E", sub: "79th Field Artillery", ref: source[27]}
              ],
            ref: source[27]
          },
          {
            id: "2-79-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-79-fa-a"],
            history: "Troops L and M of the 21st Cavalry combined to form Battery F on 1 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.LM.21", year: "1 June 1917", title: "Troops L and M", sub: "21st Cavalry", ref: source[28]},
                {symbol: "US.48.art.co.F.79", year: "1 Nov 1917", title: "Battery F", sub: "79th Field Artillery", ref: source[28]}
              ],
            ref: source[28]
          }
        ],
        related: ["8-fa", "80-fa", "7-mortar"],
        links: [
          [source[23], "21st Cavalry · 1 June 1917"],
          [source[1], "Army War College · Division formation"],
          [source[0], "Army War College · Assigned units"],
          [source[17], "AEF organization tables · 1918"]
        ]
      },
      "80-fa": {
        name: "80th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.cav.reg.22", year: "21 June 1917", title: "22nd Cavalry", sub: "Fort Oglethorpe · Georgia", ref: source[29]},
          {symbol: "US.48.art.reg.80", year: "1 Nov 1917", title: "80th Field Artillery", sub: "Conversion to field artillery", ref: source[29]},
          {symbol: "@80-fa", year: "1918", title: "80th Field Artillery", sub: "75 mm guns · 7th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["1 Nov 1917", "The Army combined pairs of cavalry troops to create six firing batteries of the 80th Field Artillery. Troops G and H became Battery C, while E and F became Battery D. The last two pairs also departed from alphabetical order."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "80-fa-hq",
            label: "HQ Company",
            station: "80th Field Artillery",
            group: "Regimental companies",
            info: description["8-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.80", year: "1 Nov 1917", title: "80th Field Artillery", sub: "Conversion to field artillery", ref: source[29]}
              ],
            ref: source[17]
          },
          {
            id: "80-fa-supply",
            label: "Supply Company",
            station: "80th Field Artillery",
            group: "Regimental companies",
            info: description["8-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.80", year: "1 Nov 1917", title: "80th Field Artillery", sub: "Conversion to field artillery", ref: source[29]}
              ],
            ref: source[17]
          },
          {
            id: "1-80-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-79-fa-a"],
            history: "Troops A and B of the 22nd Cavalry combined to form Battery A on 1 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.AB.22", year: "21 June 1917", title: "Troops A and B", sub: "22nd Cavalry", ref: source[29]},
                {symbol: "US.48.art.co.A.80", year: "1 Nov 1917", title: "Battery A", sub: "80th Field Artillery", ref: source[29]}
              ],
            ref: source[29]
          },
          {
            id: "1-80-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-79-fa-a"],
            history: "Troops C and D of the 22nd Cavalry combined to form Battery B on 1 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.CD.22", year: "21 June 1917", title: "Troops C and D", sub: "22nd Cavalry", ref: source[30]},
                {symbol: "US.48.art.co.B.80", year: "1 Nov 1917", title: "Battery B", sub: "80th Field Artillery", ref: source[30]}
              ],
            ref: source[30]
          },
          {
            id: "1-80-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-79-fa-a"],
            history: "Troops G and H of the 22nd Cavalry combined to form Battery C on 1 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.GH.22", year: "21 June 1917", title: "Troops G and H", sub: "22nd Cavalry", ref: source[31]},
                {symbol: "US.48.art.co.C.80", year: "1 Nov 1917", title: "Battery C", sub: "80th Field Artillery", ref: source[31]}
              ],
            ref: source[31]
          },
          {
            id: "2-80-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-79-fa-a"],
            history: "Troops E and F of the 22nd Cavalry combined to form Battery D on 1 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.EF.22", year: "21 June 1917", title: "Troops E and F", sub: "22nd Cavalry", ref: source[32]},
                {symbol: "US.48.art.co.D.80", year: "1 Nov 1917", title: "Battery D", sub: "80th Field Artillery", ref: source[32]}
              ],
            ref: source[32]
          },
          {
            id: "2-80-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-79-fa-a"],
            history: "Troops I and L of the 22nd Cavalry combined to form Battery E on 1 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.IL.22", year: "21 June 1917", title: "Troops I and L", sub: "22nd Cavalry", ref: source[33]},
                {symbol: "US.48.art.co.E.80", year: "1 Nov 1917", title: "Battery E", sub: "80th Field Artillery", ref: source[33]}
              ],
            ref: source[33]
          },
          {
            id: "2-80-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-79-fa-a"],
            history: "Troops K and M of the 22nd Cavalry combined to form Battery F on 1 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.KM.22", year: "21 June 1917", title: "Troops K and M", sub: "22nd Cavalry", ref: source[34]},
                {symbol: "US.48.art.co.F.80", year: "1 Nov 1917", title: "Battery F", sub: "80th Field Artillery", ref: source[34]}
              ],
            ref: source[34]
          }
        ],
        related: ["8-fa", "79-fa", "7-mortar"],
        links: [
          [source[29], "22nd Cavalry · 21 June 1917"],
          [source[1], "Army War College · Division formation"],
          [source[0], "Army War College · Assigned units"],
          [source[17], "AEF organization tables · 1918"]
        ]
      },
      "7-mortar": {
        name: "7th Trench Mortar Battery",
        origin: "7th Field Artillery Brigade",
        stages: [
          {symbol: "US.48.art.bde.7", year: "1918", title: "7th Field Artillery Brigade", sub: "Trench mortar component", ref: source[0]},
          {symbol: "@7-mortar", year: "1918", title: "7th Trench Mortar Battery", sub: "7th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.co.7", year: "10 Jan 1919", title: "7th Trench Mortar Battery", sub: "Sailed from Saint-Nazaire", ref: source[3]}
        ],
        body: [
          ["Separate departure", "The battery left France before the brigade rejoined the division."]
        ],
        caption: "",
        rows: [
          {
            id: "7-mortar-battery",
            label: "Mortar Battery",
            station: "7th Field Artillery Brigade",
            group: "Wartime organization",
            info: description["7-mortar-battery"],
            stages: [
                {symbol: "US.48.art.bde.7", year: "1918", title: "7th Field Artillery Brigade", sub: "Trench mortar component", ref: source[0]}
              ],
            ref: source[17]
          }
        ],
        related: ["8-fa", "79-fa", "80-fa"],
        links: [
          [source[0], "7th Field Artillery Brigade · 1918"],
          [source[3], "7th Trench Mortar Battery · 10 Jan 1919"],
          [source[1], "Army War College · Formation and movements"],
          [source[17], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "Specialist units",
        stages: [
          {symbol: "US.48.hq.unit", year: "1917–18", title: "Specialist units", sub: "Texas and New Jersey", ref: source[1]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "7th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Division troops", "The engineers came from Texas and the signal battalion from Camp Vail. The 19th Machine Gun Battalion drew men from the infantry in January."]
        ],
        rows: [],
        links: [
          [source[1], "Specialist units · 1917–18"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "19-mg": {
        name: "19th Machine Gun Battalion",
        origin: "Infantry personnel",
        stages: [
          {symbol: "US.48.inf.reg", year: "Jan 1918", title: "Infantry personnel", sub: "7th Division regiments", ref: source[1]},
          {symbol: "@19-mg", year: "1918", title: "19th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Formation", "The division drew men from its infantry regiments to organize the machine gun battalions. The 19th reported directly to division headquarters."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "19-mg-a",
            label: "Company A",
            station: "19th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["19-mg-a"],
            stages: [
                {symbol: "@19-mg", year: "1918", title: "19th Machine Gun Battalion", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "19-mg-b",
            label: "Company B",
            station: "19th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["19-mg-a"],
            stages: [
                {symbol: "@19-mg", year: "1918", title: "19th Machine Gun Battalion", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["5-eng", "10-sig"],
        links: [
          [source[1], "Infantry personnel · Jan 1918"],
          [source[0], "Infantry brigades"],
          [source[7], "Division troops"],
          [source[2], "Transports"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "5-eng": {
        name: "5th Engineers",
        origin: "Provisional engineer battalion",
        stages: [
          {symbol: "US.34.eng.bn", year: "31 Dec 1861", title: "Provisional engineer battalion", sub: "Washington · District of Columbia", ref: source[35]},
          {symbol: "US.48.eng.reg.2", year: "May–June 1917", title: "2nd Regiment of Engineers", sub: "Expanded into 2nd, 4th and 5th", ref: source[35]},
          {symbol: "@5-eng", year: "1918", title: "5th Engineers", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.eng.reg.5", year: "1 Aug 1942", title: "5th Engineer Combat Regiment", sub: "Redesignated", ref: source[35]}
        ],
        body: [
          ["Expansion", "The Army expanded the Battalion of Engineers in 1901. The 2nd Regiment of Engineers split into three regiments in 1917. The 5th took personnel from the 2nd in Texas."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-5-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-5-eng-a"],
            stages: [
                {symbol: "@5-eng", year: "1918", title: "5th Engineers", sub: "Parent unit · 7th Division", ref: source[0]},
                {symbol: "@1-5-eng", year: "1918", title: "1st Battalion", sub: "5th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-5-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-5-eng-a"],
            stages: [
                {symbol: "@5-eng", year: "1918", title: "5th Engineers", sub: "Parent unit · 7th Division", ref: source[0]},
                {symbol: "@1-5-eng", year: "1918", title: "1st Battalion", sub: "5th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-5-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-5-eng-a"],
            stages: [
                {symbol: "@5-eng", year: "1918", title: "5th Engineers", sub: "Parent unit · 7th Division", ref: source[0]},
                {symbol: "@1-5-eng", year: "1918", title: "1st Battalion", sub: "5th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-5-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-5-eng-a"],
            stages: [
                {symbol: "@5-eng", year: "1918", title: "5th Engineers", sub: "Parent unit · 7th Division", ref: source[0]},
                {symbol: "@2-5-eng", year: "1918", title: "2nd Battalion", sub: "5th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-5-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-5-eng-a"],
            stages: [
                {symbol: "@5-eng", year: "1918", title: "5th Engineers", sub: "Parent unit · 7th Division", ref: source[0]},
                {symbol: "@2-5-eng", year: "1918", title: "2nd Battalion", sub: "5th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-5-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-5-eng-a"],
            stages: [
                {symbol: "@5-eng", year: "1918", title: "5th Engineers", sub: "Parent unit · 7th Division", ref: source[0]},
                {symbol: "@2-5-eng", year: "1918", title: "2nd Battalion", sub: "5th Engineers", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["5-eng-train"],
        links: [
          [source[35], "Provisional engineer battalion · 31 Dec 1861"],
          [source[1], "Texas personnel"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "10-sig": {
        name: "10th Field Signal Battalion",
        origin: "10th Field Battalion",
        stages: [
          {symbol: "US.48.sig.bn.10", year: "10 July 1917", title: "10th Field Battalion", sub: "Camp Alfred Vail · New Jersey", ref: source[36]},
          {symbol: "@10-sig", year: "1918", title: "10th Field Signal Battalion", sub: "Division troops", ref: source[0]},
          {symbol: "US.50.sig.bn.127", year: "Later branch", title: "127th Signal Battalion", sub: "7th Infantry Division", ref: source[36]}
        ],
        body: [
          ["Signal Corps", "The battalion became the 10th Field Signal Battalion on 3 August 1917. The 127th Signal Battalion’s heraldry commemorates this earlier service in Lorraine."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "10-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["10-sig-a"],
            stages: [
                {symbol: "@10-sig", year: "1918", title: "10th Field Signal Battalion", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "10-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["10-sig-b"],
            stages: [
                {symbol: "@10-sig", year: "1918", title: "10th Field Signal Battalion", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "10-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["10-sig-c"],
            stages: [
                {symbol: "@10-sig", year: "1918", title: "10th Field Signal Battalion", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["19-mg", "5-eng"],
        links: [
          [source[36], "10th Field Battalion · 10 July 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "Medical units",
        stages: [
          {symbol: "US.48.med.unit", year: "Dec 1917", title: "Medical units", sub: "Camp Greenleaf · Georgia", ref: source[1]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "7th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Separate routes", "The supply train and military police landed at Bordeaux. The ammunition train stayed with the artillery in Brittany."]
        ],
        rows: [],
        links: [
          [source[1], "Medical units · Dec 1917"],
          [source[2], "Ports and deployment"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "7-mp": {
        name: "7th Train Headquarters and Military Police",
        origin: "7th Division trains",
        stages: [
          {symbol: "US.48.trn.unit.7", year: "Aug 1918", title: "7th Division trains", sub: "Bordeaux contingent", ref: source[2]},
          {symbol: "@7-mp", year: "1918", title: "7th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Destination Bordeaux", "The headquarters and military police went to Bordeaux alongside the supply train. Most of the division disembarked at Brest."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "7-mp-1",
            label: "1st MP Company",
            station: "7th Train Headquarters and Military Police",
            group: "Military police",
            info: description["7-mp-1"],
            stages: [
                {symbol: "@7-mp", year: "1918", title: "7th Train Headquarters and Military Police", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "7-mp-2",
            label: "2nd MP Company",
            station: "7th Train Headquarters and Military Police",
            group: "Military police",
            info: description["7-mp-1"],
            stages: [
                {symbol: "@7-mp", year: "1918", title: "7th Train Headquarters and Military Police", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[2], "7th Division trains · Aug 1918"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "7-ammo": {
        name: "7th Ammunition Train",
        origin: "Ammunition train",
        stages: [
          {symbol: "US.48.ammo.unit.7", year: "31 Aug 1918", title: "Ammunition train", sub: "Ploërmel · Artillery training", ref: source[2]},
          {symbol: "@7-ammo", year: "1918", title: "7th Ammunition Train", sub: "Division trains", ref: source[0]},
          {symbol: "US.48.ammo.unit.7", year: "16 Feb 1919", title: "7th Ammunition Train", sub: "Rejoined · Pont-à-Mousson", ref: source[3]}
        ],
        body: [
          ["Separate training", "The train accompanied the artillery to Camp de Meucon. The 5th Division supplied ammunition transport in the Puvenelle sector."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "7-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["7-ammo-a"],
            stages: [
                {symbol: "@7-ammo", year: "1918", title: "7th Ammunition Train", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "7-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["7-ammo-a"],
            stages: [
                {symbol: "@7-ammo", year: "1918", title: "7th Ammunition Train", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "7-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["7-ammo-a"],
            stages: [
                {symbol: "@7-ammo", year: "1918", title: "7th Ammunition Train", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "7-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["7-ammo-a"],
            stages: [
                {symbol: "@7-ammo", year: "1918", title: "7th Ammunition Train", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "7-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["7-ammo-e"],
            stages: [
                {symbol: "@7-ammo", year: "1918", title: "7th Ammunition Train", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "7-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["7-ammo-e"],
            stages: [
                {symbol: "@7-ammo", year: "1918", title: "7th Ammunition Train", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "7-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["7-ammo-g"],
            stages: [
                {symbol: "@7-ammo", year: "1918", title: "7th Ammunition Train", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[2], "Ammunition train · 31 Aug 1918"],
          [source[7], "Temporary attachments"],
          [source[3], "7th Ammunition Train · 16 Feb 1919"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "7-supply": {
        name: "7th Supply Train",
        origin: "Camp MacArthur · Texas",
        stages: [
          {symbol: "US.48.sup.unit.7", year: "10 May 1918", title: "7th Supply Train", sub: "Camp MacArthur · Texas", ref: source[37]},
          {symbol: "@7-supply", year: "1918", title: "7th Supply Train", sub: "Division trains", ref: source[0]},
          {symbol: "US.48.sup.unit.7", year: "1926", title: "Quartermaster train", sub: "Consolidation", ref: source[37]}
        ],
        body: [
          ["After the war", "The 7th Division Train took personnel and equipment from the supply train and Motor Command No. 13 at Camp Meade in 1921. The Army consolidated the wartime supply train with the later formation in 1926."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "7-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["7-supply-a"],
            stages: [
                {symbol: "@7-supply", year: "1918", title: "7th Supply Train", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "7-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["7-supply-a"],
            stages: [
                {symbol: "@7-supply", year: "1918", title: "7th Supply Train", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "7-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["7-supply-a"],
            stages: [
                {symbol: "@7-supply", year: "1918", title: "7th Supply Train", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "7-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["7-supply-a"],
            stages: [
                {symbol: "@7-supply", year: "1918", title: "7th Supply Train", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "7-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["7-supply-a"],
            stages: [
                {symbol: "@7-supply", year: "1918", title: "7th Supply Train", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "7-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["7-supply-a"],
            stages: [
                {symbol: "@7-supply", year: "1918", title: "7th Supply Train", sub: "Parent unit · 7th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[37], "7th Supply Train · 10 May 1918"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "5-eng-train": {
        name: "5th Engineer Train",
        origin: "5th Engineers",
        stages: [
          {symbol: "US.48.eng.reg.5", year: "1918", title: "5th Engineers", sub: "Regimental train", ref: source[7]},
          {symbol: "@5-eng-train", year: "1918", title: "5th Engineer Train", sub: "Division trains", ref: source[0]},
          {symbol: "US.48.trn.unit.5", year: "15 Feb 1919", title: "5th Engineer Train", sub: "Sailed from Brest", ref: source[3]}
        ],
        body: [
          ["Corps service", "The 5th Engineers and train worked under IV and III Corps from 25 September to 13 November."]
        ],
        caption: "",
        rows: [
          {
            id: "5-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["5-eng-train-train"],
            stages: [
                {symbol: "US.48.eng.reg.5", year: "1918", title: "5th Engineers", sub: "Regimental train", ref: source[7]}
              ],
            ref: source[8]
          }
        ],
        related: ["5-eng"],
        links: [
          [source[7], "5th Engineers · 1918"],
          [source[3], "5th Engineer Train · 15 Feb 1919"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "7-san": {
        name: "7th Sanitary Train",
        origin: "Camp Greenleaf",
        stages: [
          {symbol: "US.48.med.unit", year: "Dec 1917", title: "Camp Greenleaf", sub: "Ambulances and hospitals", ref: source[1]},
          {symbol: "@7-san", year: "1918", title: "7th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Organization", "The division drew four ambulance companies and four field hospitals from Camp Greenleaf, Georgia."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 36 and Field Hospital 36 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "7-san-amb-22",
            label: "Ambulance Co. 22",
            station: "7th Sanitary Train",
            group: "Ambulance companies",
            info: description["7-san-amb-22"],
            history: "Ambulance Company 22 came from Camp Greenleaf, Georgia.",
            stages: [
                {symbol: "US.48.med.co.22", year: "Dec 1917", title: "Ambulance Company 22", sub: "Camp Greenleaf · Georgia", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "7-san-amb-34",
            label: "Ambulance Co. 34",
            station: "7th Sanitary Train",
            group: "Ambulance companies",
            info: description["7-san-amb-22"],
            history: "Ambulance Company 34 came from Camp Greenleaf, Georgia.",
            stages: [
                {symbol: "US.48.med.co.34", year: "Dec 1917", title: "Ambulance Company 34", sub: "Camp Greenleaf · Georgia", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "7-san-amb-35",
            label: "Ambulance Co. 35",
            station: "7th Sanitary Train",
            group: "Ambulance companies",
            info: description["7-san-amb-22"],
            history: "Ambulance Company 35 came from Camp Greenleaf, Georgia.",
            stages: [
                {symbol: "US.48.med.co.35", year: "Dec 1917", title: "Ambulance Company 35", sub: "Camp Greenleaf · Georgia", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "7-san-amb-36",
            label: "Ambulance Co. 36",
            station: "7th Sanitary Train",
            group: "Ambulance companies",
            info: description["7-san-amb-36"],
            history: "Ambulance Company 36 came from Camp Greenleaf, Georgia.",
            stages: [
                {symbol: "US.48.med.co.36", year: "Dec 1917", title: "Ambulance Company 36", sub: "Camp Greenleaf · Georgia", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "7-hosp-fh-22",
            label: "Field Hospital 22",
            station: "7th Sanitary Train",
            group: "Field hospitals",
            info: description["7-hosp-fh-22"],
            history: "Field Hospital 22 came from Camp Greenleaf, Georgia.",
            stages: [
                {symbol: "US.48.med.co.22", year: "Dec 1917", title: "Field Hospital 22", sub: "Camp Greenleaf · Georgia", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "7-hosp-fh-34",
            label: "Field Hospital 34",
            station: "7th Sanitary Train",
            group: "Field hospitals",
            info: description["7-hosp-fh-22"],
            history: "Field Hospital 34 came from Camp Greenleaf, Georgia.",
            stages: [
                {symbol: "US.48.med.co.34", year: "Dec 1917", title: "Field Hospital 34", sub: "Camp Greenleaf · Georgia", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "7-hosp-fh-35",
            label: "Field Hospital 35",
            station: "7th Sanitary Train",
            group: "Field hospitals",
            info: description["7-hosp-fh-22"],
            history: "Field Hospital 35 came from Camp Greenleaf, Georgia.",
            stages: [
                {symbol: "US.48.med.co.35", year: "Dec 1917", title: "Field Hospital 35", sub: "Camp Greenleaf · Georgia", ref: source[1]}
              ],
            ref: source[1]
          },
          {
            id: "7-hosp-fh-36",
            label: "Field Hospital 36",
            station: "7th Sanitary Train",
            group: "Field hospitals",
            info: description["7-hosp-fh-36"],
            history: "Field Hospital 36 came from Camp Greenleaf, Georgia.",
            stages: [
                {symbol: "US.48.med.co.36", year: "Dec 1917", title: "Field Hospital 36", sub: "Camp Greenleaf · Georgia", ref: source[1]}
              ],
            ref: source[1]
          }
        ],
        links: [
          [source[1], "Camp Greenleaf · Dec 1917"],
          [source[38], "Medical Department · Combat divisions"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"],
          [source[39], "U.S. Army Medical Department · U.S. Army Medical Department, combat divisions, 7th Division"],
          [source[40], "U.S. Army Medical Department · U.S. Army Medical Department, divisional medical service, chapter IV"]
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
