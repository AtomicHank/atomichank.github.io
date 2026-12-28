// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=102",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=105",
    /* 2 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=107",
    /* 3 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=243",
    /* 4 */ "https://www.schistory.net/campwadsworth/units6th.html",
    /* 5 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 6 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=244",
    /* 7 */ "https://www.army.mil/article/163011/USARAK_History/",
    /* 8 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 9 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=330",
    /* 10 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=425",
    /* 11 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 12 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=426",
    /* 13 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=109",
    /* 14 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=331",
    /* 15 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=427",
    /* 16 */ "https://history.army.mil/LinkClick.aspx?fileticket=H6PrCCnms5U%3D&portalid=143#page=1",
    /* 17 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=103",
    /* 18 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=395",
    /* 19 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=398",
    /* 20 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 21 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=403",
    /* 22 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=401",
    /* 23 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=405",
    /* 24 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=409",
    /* 25 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=542",
    /* 26 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=544",
    /* 27 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=546",
    /* 28 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=547",
    /* 29 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=549",
    /* 30 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=551",
    /* 31 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=228",
    /* 32 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=230",
    /* 33 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=232",
    /* 34 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=234",
    /* 35 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=235",
    /* 36 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=237",
    /* 37 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-combatdivs/",
    /* 38 */ "https://achh.army.mil/history/book-wwi-fieldoperations-combatdivs/",
    /* 39 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 40 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "51-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "51-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "51-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-51-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "3-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "3-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-3-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-11-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "6-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "16-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-318-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "6-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "6-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "6-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "6-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "6-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "6-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "6-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "6-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "318-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "6-san-amb-20": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "6-san-amb-40": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "6-hosp-fh-20": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "6-hosp-fh-40": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 6,
    name: "6th Division",
    subtitle: "Sight-Seeing Sixth · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "11th Infantry Brigade", ["51-inf", "52-inf", "17-mg"]],
        ["brigade-2", "12th Infantry Brigade", ["53-inf", "54-inf", "18-mg"]],
        ["artillery", "6th Field Artillery Brigade", ["3-fa", "11-fa", "78-fa", "6-mortar"]],
        ["troop-title", "Division troops", ["16-mg", "318-eng", "6-sig"]],
        ["trains", "Division trains", ["6-mp", "6-ammo", "6-supply", "318-eng-train", "6-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "11th Brigade", "12th Brigade", "6th Artillery", "Division troops", "Trains"],
    notes: [
        "The Regular Army supplied the cadres. Some 15,000 draftees arrived in May and June 1918. The division took over most of the Gérardmer sector in September while its artillery trained elsewhere.",
        "A personnel transfer identifies the source of recruits. The cards identify direct changes of designation separately, including the 20th Cavalry’s conversion to the 78th Field Artillery.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Army War College · Organization"],
        [source[2], "Gérardmer sector"],
        [source[3], "Interwar division history"],
        [source[4], "Spartanburg County Historical Association · Training camps"],
        [source[5], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/6th-infantry.svg",
    markers: {
      "hq": "../US%20Divisions/BLU%206ID%20short%20v1.png",
      "brigade-1": "../US%20Infantry%20Brigades/WWI%20Brigades/BLU%20USA%2011%20IN%20BDE%206ID%201918.png",
      "51-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2051%20IN%20RGT.png",
      "1-51-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2051%20IN%20RGT.png",
      "2-51-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2051%20IN%20RGT.png",
      "3-51-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2051%20IN%20RGT.png",
      "52-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2052%20IN%20RGT.png",
      "1-52-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2052%20IN%20RGT.png",
      "2-52-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2052%20IN%20RGT.png",
      "3-52-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2052%20IN%20RGT.png",
      "17-mg": "../US%20Machine%20Gun%20Battalions/BLU%20USA%2017%20MG%20BN%206ID%201918.png",
      "brigade-2": "../US%20Infantry%20Brigades/WWI%20Brigades/BLU%20USA%2012%20IN%20BDE%206ID%201918.png",
      "53-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2053%20IN%20RGT.png",
      "1-53-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2053%20IN%20RGT.png",
      "2-53-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2053%20IN%20RGT.png",
      "3-53-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2053%20IN%20RGT.png",
      "54-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2054%20IN%20RGT.png",
      "1-54-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2054%20IN%20RGT.png",
      "2-54-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2054%20IN%20RGT.png",
      "3-54-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2054%20IN%20RGT.png",
      "18-mg": "../US%20Machine%20Gun%20Battalions/BLU%20USA%2018%20MG%20BN%206ID%201918.png",
      "artillery": "../US%20Artillery%20Brigades/BLU%20USA%206%20FA%20BDE%206ID%201918.png",
      "3-fa": "../US%20Artillery%20Regiments/BLU%20USA%203%20FA%20RGT.png",
      "1-3-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%201%20BN%203%20FA%20RGT.png",
      "2-3-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%202%20BN%203%20FA%20RGT.png",
      "11-fa": "../US%20Artillery%20Regiments/BLU%20USA%2011%20FA%20RGT.png",
      "1-11-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%201%20BN%2011%20FA%20RGT.png",
      "2-11-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%202%20BN%2011%20FA%20RGT.png",
      "3-11-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%203%20BN%2011%20FA%20RGT.png",
      "78-fa": "../US%20Artillery%20Regiments/BLU%20USA%2078%20FA%20RGT.png",
      "1-78-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%201%20BN%2078%20FA%20RGT.png",
      "2-78-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%202%20BN%2078%20FA%20RGT.png",
      "6-mortar": "../US%20Mortar%20Batteries/BLU%20USA%206%20MORT%20BTY%206ID%201918.png",
      "trains": "../US%20Sustainment%20Brigades/BLU%20SB-6ID%20short%20v1.png",
      "6-mp": "../US%20Sustainment%20Brigades/BLU%20USA%206%20TRAIN%20HQ%20and%20MP%20CO%201918.png",
      "6-ammo": "../US%20Sustainment%20Brigades/BLU%20USA%206%20AMMO%20TRAIN%201918.png",
      "6-supply": "../US%20Sustainment%20Brigades/BLU%20USA%206%20SPT%20TRAIN%201918.png",
      "318-eng-train": "../US%20Sustainment%20Brigades/BLU%20USA%206%20ENG%20TRAIN%201918.png",
      "6-san": "../US%20Sustainment%20Brigades/BLU-USA-6-SANITARY-BN-1918.png",
      "troop-title": "../US%20Special%20Troops/BLU%20USA%20HQ%20TROOPS%20BDE%206ID%201918.png",
      "16-mg": "../US%20Machine%20Gun%20Battalions/BLU%20USA%2016%20MG%20BN%206ID%201918.png",
      "318-eng": "../US%20Engineer%20Regiments/BLU%20318%20ENG%20RGT.png",
      "1-318-eng": "../US%20Divisions/1918/6ID/units/1-318-eng.png",
      "2-318-eng": "../US%20Divisions/1918/6ID/units/2-318-eng.png",
      "6-sig": "../US%20Signal%20Battalions/BLU%20USA%206%20SIG%20BN%201918.png",
      "hq-troop": "../US%20C2%20Units/BLU%20USA%20HQ%20CO%206ID%201918.png"
    },
    entries: {
      "hq": {
        name: "6th Division",
        origin: "Division headquarters",
        stages: [
          {symbol: "US.48.hq.div.6", year: "26 Nov 1917", title: "Division headquarters", sub: "Camp McClellan · Alabama", ref: source[1]},
          {symbol: "@hq", year: "1918", title: "6th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "US.48.inf.div.6", year: "10 Oct 1939", title: "6th Division", sub: "Reactivated · Fort Lewis", ref: source[6]},
          {symbol: "US.50.light.div.6", year: "1986–July 1994", title: "6th Infantry Division (Light)", sub: "Fort Wainwright · Inactivated", ref: source[7]}
        ],
        body: [
          ["Regular Army and draft", "Col. Charles Tayman began organizing the division at Camp McClellan. About 15,000 men arrived by draft in May and June 1918. Most units sailed in July, two months after the engineers."],
          ["1919–39", "The division returned to Camp Grant, Illinois, in June 1919. Most units went inactive in September 1921. The Army reactivated the division at Fort Lewis, Washington, in October 1939."],
          ["Alaska · 1986–94", "In 1986 the Army activated the 6th Infantry Division (Light) at Fort Richardson to replace the 172nd Infantry Brigade (Separate). The division trained for Arctic operations and moved its headquarters to Fort Wainwright in 1990. The Army inactivated the division there in July 1994."],
          ["1918 order of battle", "The 6th Division held a sector in the Vosges under French command in 1918. Its infantry moved to the Gérardmer area in August while the artillery brigade trained separately."]
        ],
        rows: [],
        links: [
          [source[1], "Division headquarters · 26 Nov 1917"],
          [source[3], "Camp Grant · 1919–21"],
          [source[6], "6th Division · 10 Oct 1939"],
          [source[7], "6th Infantry Division (Light) · 1986–July 1994"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "Cavalry detachments",
        stages: [
          {symbol: "US.48.cav.unit", year: "Dec 1917", title: "Cavalry detachments", sub: "6th, 8th, 14th and 16th", ref: source[4]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "6th Division headquarters", ref: source[0]}
        ],
        body: [
          ["San Antonio", "The headquarters troop formed from four cavalry regiments in Texas. It moved to Camp Forrest in March 1918, then to Camp Wadsworth in May."]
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
                {symbol: "US.48.cav.unit", year: "Dec 1917", title: "Cavalry detachments", sub: "6th, 8th, 14th and 16th", ref: source[4]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[4], "Cavalry detachments · Dec 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "11th Infantry Brigade",
        origin: "11th Brigade HQ",
        stages: [
          {symbol: "US.48.inf.bde.11", year: "Dec 1917", title: "11th Brigade HQ", sub: "Camp Forrest · Georgia", ref: source[1]},
          {symbol: "@brigade-1", year: "1918", title: "11th Infantry Brigade", sub: "6th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.11", year: "1926", title: "11th Brigade", sub: "Reserve officers · Chicago", ref: source[9]}
        ],
        body: [
          ["Two regiments from one", "The 51st and 52nd Infantry each drew men from the 11th Infantry. Both trained at Camp Forrest and furnished personnel for the 17th Machine Gun Battalion."],
          ["1918 organization", "51st Infantry, 52nd Infantry and the 17th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "11th Brigade HQ · Dec 1917"],
          [source[4], "Camp Forrest and Camp Wadsworth"],
          [source[9], "11th Brigade · 1926"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "51-inf": {
        name: "51st Infantry",
        origin: "11th Infantry",
        stages: [
          {symbol: "US.48.inf.reg.11", year: "June 1917", title: "11th Infantry", sub: "Personnel for the 51st", ref: source[1]},
          {symbol: "US.48.inf.reg.51", year: "June 1917", title: "51st Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
          {symbol: "@51-inf", year: "1918", title: "51st Infantry", sub: "11th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.mech.reg.51", year: "15 Apr 1941", title: "51st Infantry (Armored)", sub: "4th Armored Division", ref: source[10]}
        ],
        body: [
          ["Regimental origins", "The 51st trained at Camp Forrest and went to Camp Mills for embarkation. When the regiment went inactive at Camp Grant in 1921, its personnel transferred to the 53rd. In 1941 the Army activated the armored regiment at Pine Camp."],
          ["Personnel and lineage", "The earlier regiments contributed soldiers. A company letter alone does not establish that the earlier company transferred intact."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "51-inf-hq",
            label: "HQ Company",
            station: "51st Infantry",
            group: "Regimental companies",
            info: description["51-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.51", year: "June 1917", title: "51st Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "51-inf-mg",
            label: "Machine Gun Company",
            station: "51st Infantry",
            group: "Regimental companies",
            info: description["51-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.51", year: "June 1917", title: "51st Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "51-inf-supply",
            label: "Supply Company",
            station: "51st Infantry",
            group: "Regimental companies",
            info: description["51-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.51", year: "June 1917", title: "51st Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "1-51-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.51", year: "June 1917", title: "51st Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@1-51-inf", year: "1918", title: "1st Battalion", sub: "51st Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-51-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.51", year: "June 1917", title: "51st Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@1-51-inf", year: "1918", title: "1st Battalion", sub: "51st Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-51-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.51", year: "June 1917", title: "51st Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@1-51-inf", year: "1918", title: "1st Battalion", sub: "51st Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-51-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.51", year: "June 1917", title: "51st Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@1-51-inf", year: "1918", title: "1st Battalion", sub: "51st Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-51-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.51", year: "June 1917", title: "51st Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@2-51-inf", year: "1918", title: "2nd Battalion", sub: "51st Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-51-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.51", year: "June 1917", title: "51st Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@2-51-inf", year: "1918", title: "2nd Battalion", sub: "51st Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-51-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.51", year: "June 1917", title: "51st Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@2-51-inf", year: "1918", title: "2nd Battalion", sub: "51st Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-51-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.51", year: "June 1917", title: "51st Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@2-51-inf", year: "1918", title: "2nd Battalion", sub: "51st Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-51-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.51", year: "June 1917", title: "51st Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@3-51-inf", year: "1918", title: "3rd Battalion", sub: "51st Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-51-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.51", year: "June 1917", title: "51st Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@3-51-inf", year: "1918", title: "3rd Battalion", sub: "51st Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-51-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.51", year: "June 1917", title: "51st Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@3-51-inf", year: "1918", title: "3rd Battalion", sub: "51st Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-51-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.51", year: "June 1917", title: "51st Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@3-51-inf", year: "1918", title: "3rd Battalion", sub: "51st Infantry", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["52-inf", "17-mg"],
        links: [
          [source[1], "11th Infantry · June 1917"],
          [source[10], "51st Infantry (Armored) · 15 Apr 1941"],
          [source[4], "Training and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "52-inf": {
        name: "52nd Infantry",
        origin: "11th Infantry",
        stages: [
          {symbol: "US.48.inf.reg.11", year: "June 1917", title: "11th Infantry", sub: "Personnel for the 52nd", ref: source[1]},
          {symbol: "US.48.inf.reg.52", year: "June 1917", title: "52nd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
          {symbol: "@52-inf", year: "1918", title: "52nd Infantry", sub: "11th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.52", year: "April 1926", title: "52nd Infantry", sub: "Urbana · Illinois", ref: source[12]}
        ],
        body: [
          ["Regimental origins", "The 52nd sailed via Camp Upton. It returned aboard Leviathan in June 1919. Its men went to the 54th upon inactivation in September 1921. Reserve officers later staffed its inactive headquarters."],
          ["Personnel and lineage", "The earlier regiments contributed soldiers. A company letter alone does not establish that the earlier company transferred intact."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "52-inf-hq",
            label: "HQ Company",
            station: "52nd Infantry",
            group: "Regimental companies",
            info: description["51-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.52", year: "June 1917", title: "52nd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "52-inf-mg",
            label: "Machine Gun Company",
            station: "52nd Infantry",
            group: "Regimental companies",
            info: description["51-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.52", year: "June 1917", title: "52nd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "52-inf-supply",
            label: "Supply Company",
            station: "52nd Infantry",
            group: "Regimental companies",
            info: description["51-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.52", year: "June 1917", title: "52nd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "1-52-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.52", year: "June 1917", title: "52nd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@1-52-inf", year: "1918", title: "1st Battalion", sub: "52nd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-52-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.52", year: "June 1917", title: "52nd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@1-52-inf", year: "1918", title: "1st Battalion", sub: "52nd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-52-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.52", year: "June 1917", title: "52nd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@1-52-inf", year: "1918", title: "1st Battalion", sub: "52nd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-52-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.52", year: "June 1917", title: "52nd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@1-52-inf", year: "1918", title: "1st Battalion", sub: "52nd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-52-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.52", year: "June 1917", title: "52nd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@2-52-inf", year: "1918", title: "2nd Battalion", sub: "52nd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-52-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.52", year: "June 1917", title: "52nd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@2-52-inf", year: "1918", title: "2nd Battalion", sub: "52nd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-52-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.52", year: "June 1917", title: "52nd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@2-52-inf", year: "1918", title: "2nd Battalion", sub: "52nd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-52-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.52", year: "June 1917", title: "52nd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@2-52-inf", year: "1918", title: "2nd Battalion", sub: "52nd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-52-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.52", year: "June 1917", title: "52nd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@3-52-inf", year: "1918", title: "3rd Battalion", sub: "52nd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-52-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.52", year: "June 1917", title: "52nd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@3-52-inf", year: "1918", title: "3rd Battalion", sub: "52nd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-52-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.52", year: "June 1917", title: "52nd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@3-52-inf", year: "1918", title: "3rd Battalion", sub: "52nd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-52-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.52", year: "June 1917", title: "52nd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@3-52-inf", year: "1918", title: "3rd Battalion", sub: "52nd Infantry", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["51-inf", "17-mg"],
        links: [
          [source[1], "11th Infantry · June 1917"],
          [source[12], "52nd Infantry · April 1926"],
          [source[4], "Training and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "17-mg": {
        name: "17th Machine Gun Battalion",
        origin: "51st and 52nd Infantry",
        stages: [
          {symbol: "US.48.inf.reg", year: "Before June 1918", title: "51st and 52nd Infantry", sub: "Personnel at Camp Forrest", ref: source[4]},
          {symbol: "@17-mg", year: "1918", title: "17th Machine Gun Battalion", sub: "11th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.mg.bn.17", year: "2 June 1919", title: "17th Machine Gun Battalion", sub: "Sailed from France", ref: source[13]}
        ],
        body: [
          ["Machine gun personnel", "Soldiers of the 51st and 52nd Infantry formed the battalion at Camp Forrest. It took on draftees at Camp Wadsworth in June 1918."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "17-mg-a",
            label: "Company A",
            station: "17th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["51-inf-mg"],
            stages: [
                {symbol: "@17-mg", year: "1918", title: "17th Machine Gun Battalion", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "17-mg-b",
            label: "Company B",
            station: "17th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["51-inf-mg"],
            stages: [
                {symbol: "@17-mg", year: "1918", title: "17th Machine Gun Battalion", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "17-mg-c",
            label: "Company C",
            station: "17th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["51-inf-mg"],
            stages: [
                {symbol: "@17-mg", year: "1918", title: "17th Machine Gun Battalion", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "17-mg-d",
            label: "Company D",
            station: "17th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["51-inf-mg"],
            stages: [
                {symbol: "@17-mg", year: "1918", title: "17th Machine Gun Battalion", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["51-inf", "52-inf"],
        links: [
          [source[4], "51st and 52nd Infantry · Before June 1918"],
          [source[13], "17th Machine Gun Battalion · 2 June 1919"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "12th Infantry Brigade",
        origin: "12th Brigade HQ",
        stages: [
          {symbol: "US.48.inf.bde.12", year: "Nov 1917", title: "12th Brigade HQ", sub: "Camp Forrest · Georgia", ref: source[1]},
          {symbol: "@brigade-2", year: "1918", title: "12th Infantry Brigade", sub: "6th Division", ref: source[0]},
          {symbol: "US.48.inf.bde.12", year: "1923", title: "12th Infantry Brigade", sub: "2nd and 6th Infantry", ref: source[14]}
        ],
        body: [
          ["From Georgia to South Carolina", "The 53rd and 54th Infantry drew men from the 6th Infantry. Both regiments moved to Camp Wadsworth in May 1918 to fill out their ranks."],
          ["1918 organization", "53rd Infantry, 54th Infantry and the 18th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "12th Brigade HQ · Nov 1917"],
          [source[4], "Camp Wadsworth · Brigade units"],
          [source[14], "12th Infantry Brigade · 1923"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "53-inf": {
        name: "53rd Infantry",
        origin: "6th Infantry",
        stages: [
          {symbol: "US.48.inf.reg.6", year: "June 1917", title: "6th Infantry", sub: "Personnel for the 53rd", ref: source[1]},
          {symbol: "US.48.inf.reg.53", year: "June 1917", title: "53rd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
          {symbol: "@53-inf", year: "1918", title: "53rd Infantry", sub: "12th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.53", year: "24 Mar 1923", title: "53rd Infantry", sub: "Assigned to 7th Division", ref: source[12]}
        ],
        body: [
          ["Regimental origins", "The 53rd moved to Camp Wadsworth on 2 May 1918. After service in France, it moved from Camp Grant to Fort D. A. Russell, Wyoming. In 1923 it changed divisions while inactive."],
          ["Personnel and lineage", "The earlier regiments contributed soldiers. A company letter alone does not establish that the earlier company transferred intact."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "53-inf-hq",
            label: "HQ Company",
            station: "53rd Infantry",
            group: "Regimental companies",
            info: description["51-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.53", year: "June 1917", title: "53rd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "53-inf-mg",
            label: "Machine Gun Company",
            station: "53rd Infantry",
            group: "Regimental companies",
            info: description["51-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.53", year: "June 1917", title: "53rd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "53-inf-supply",
            label: "Supply Company",
            station: "53rd Infantry",
            group: "Regimental companies",
            info: description["51-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.53", year: "June 1917", title: "53rd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "1-53-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.53", year: "June 1917", title: "53rd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@1-53-inf", year: "1918", title: "1st Battalion", sub: "53rd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-53-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.53", year: "June 1917", title: "53rd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@1-53-inf", year: "1918", title: "1st Battalion", sub: "53rd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-53-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.53", year: "June 1917", title: "53rd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@1-53-inf", year: "1918", title: "1st Battalion", sub: "53rd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-53-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.53", year: "June 1917", title: "53rd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@1-53-inf", year: "1918", title: "1st Battalion", sub: "53rd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-53-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.53", year: "June 1917", title: "53rd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@2-53-inf", year: "1918", title: "2nd Battalion", sub: "53rd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-53-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.53", year: "June 1917", title: "53rd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@2-53-inf", year: "1918", title: "2nd Battalion", sub: "53rd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-53-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.53", year: "June 1917", title: "53rd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@2-53-inf", year: "1918", title: "2nd Battalion", sub: "53rd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-53-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.53", year: "June 1917", title: "53rd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@2-53-inf", year: "1918", title: "2nd Battalion", sub: "53rd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-53-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.53", year: "June 1917", title: "53rd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@3-53-inf", year: "1918", title: "3rd Battalion", sub: "53rd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-53-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.53", year: "June 1917", title: "53rd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@3-53-inf", year: "1918", title: "3rd Battalion", sub: "53rd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-53-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.53", year: "June 1917", title: "53rd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@3-53-inf", year: "1918", title: "3rd Battalion", sub: "53rd Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-53-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.53", year: "June 1917", title: "53rd Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@3-53-inf", year: "1918", title: "3rd Battalion", sub: "53rd Infantry", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["54-inf", "18-mg"],
        links: [
          [source[1], "6th Infantry · June 1917"],
          [source[12], "53rd Infantry · 24 Mar 1923"],
          [source[4], "Training and embarkation"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "54-inf": {
        name: "54th Infantry",
        origin: "6th Infantry",
        stages: [
          {symbol: "US.48.inf.reg.6", year: "June 1917", title: "6th Infantry", sub: "Personnel for the 54th", ref: source[1]},
          {symbol: "US.48.inf.reg.54", year: "June 1917", title: "54th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
          {symbol: "@54-inf", year: "1918", title: "54th Infantry", sub: "12th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.inf.reg.54", year: "24 Mar 1923", title: "54th Infantry", sub: "Assigned to 7th Division", ref: source[15]}
        ],
        body: [
          ["Regimental origins", "The 54th moved to Camp Wadsworth on 7 May 1918. After the war its headquarters moved from Illinois to Michigan. It changed divisions while inactive."],
          ["Personnel and lineage", "The earlier regiments contributed soldiers. A company letter alone does not establish that the earlier company transferred intact."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "54-inf-hq",
            label: "HQ Company",
            station: "54th Infantry",
            group: "Regimental companies",
            info: description["51-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.54", year: "June 1917", title: "54th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "54-inf-mg",
            label: "Machine Gun Company",
            station: "54th Infantry",
            group: "Regimental companies",
            info: description["51-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.54", year: "June 1917", title: "54th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "54-inf-supply",
            label: "Supply Company",
            station: "54th Infantry",
            group: "Regimental companies",
            info: description["51-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.54", year: "June 1917", title: "54th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]}
              ],
            ref: source[11]
          },
          {
            id: "1-54-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.54", year: "June 1917", title: "54th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@1-54-inf", year: "1918", title: "1st Battalion", sub: "54th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-54-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-51-a"],
            history: "Company B organized at Chickamauga Park on 16 June 1917. The Army traces the later 2nd Battalion through this company.",
            stages: [
                {symbol: "US.48.inf.co.B.54", year: "16 June 1917", title: "Company B", sub: "Chickamauga Park · Georgia", ref: source[16]}
              ],
            ref: source[16]
          },
          {
            id: "1-54-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.54", year: "June 1917", title: "54th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@1-54-inf", year: "1918", title: "1st Battalion", sub: "54th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-54-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.54", year: "June 1917", title: "54th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@1-54-inf", year: "1918", title: "1st Battalion", sub: "54th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-54-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.54", year: "June 1917", title: "54th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@2-54-inf", year: "1918", title: "2nd Battalion", sub: "54th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-54-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.54", year: "June 1917", title: "54th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@2-54-inf", year: "1918", title: "2nd Battalion", sub: "54th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-54-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.54", year: "June 1917", title: "54th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@2-54-inf", year: "1918", title: "2nd Battalion", sub: "54th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-54-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.54", year: "June 1917", title: "54th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@2-54-inf", year: "1918", title: "2nd Battalion", sub: "54th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-54-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.54", year: "June 1917", title: "54th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@3-54-inf", year: "1918", title: "3rd Battalion", sub: "54th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-54-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.54", year: "June 1917", title: "54th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@3-54-inf", year: "1918", title: "3rd Battalion", sub: "54th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-54-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.54", year: "June 1917", title: "54th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@3-54-inf", year: "1918", title: "3rd Battalion", sub: "54th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-54-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-51-a"],
            stages: [
                {symbol: "US.48.inf.reg.54", year: "June 1917", title: "54th Infantry", sub: "Chickamauga Park · Georgia", ref: source[1]},
                {symbol: "@3-54-inf", year: "1918", title: "3rd Battalion", sub: "54th Infantry", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["53-inf", "18-mg"],
        links: [
          [source[1], "6th Infantry · June 1917"],
          [source[15], "54th Infantry · 24 Mar 1923"],
          [source[4], "Training and embarkation"],
          [source[16], "Company B · 2nd Battalion lineage"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "18-mg": {
        name: "18th Machine Gun Battalion",
        origin: "53rd and 54th Infantry",
        stages: [
          {symbol: "US.48.inf.reg", year: "Dec 1917", title: "53rd and 54th Infantry", sub: "Personnel at Camp Forrest", ref: source[4]},
          {symbol: "@18-mg", year: "1918", title: "18th Machine Gun Battalion", sub: "12th Infantry Brigade", ref: source[0]},
          {symbol: "US.48.mg.bn.18", year: "30 June 1919", title: "18th Machine Gun Battalion", sub: "Last detachment · New York", ref: source[13]}
        ],
        body: [
          ["Machine gun personnel", "Soldiers of the 53rd and 54th Infantry formed the battalion at Camp Forrest. It took on draftees at Camp Wadsworth in May 1918."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "18-mg-a",
            label: "Company A",
            station: "18th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["51-inf-mg"],
            stages: [
                {symbol: "@18-mg", year: "1918", title: "18th Machine Gun Battalion", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "18-mg-b",
            label: "Company B",
            station: "18th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["51-inf-mg"],
            stages: [
                {symbol: "@18-mg", year: "1918", title: "18th Machine Gun Battalion", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "18-mg-c",
            label: "Company C",
            station: "18th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["51-inf-mg"],
            stages: [
                {symbol: "@18-mg", year: "1918", title: "18th Machine Gun Battalion", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "18-mg-d",
            label: "Company D",
            station: "18th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["51-inf-mg"],
            stages: [
                {symbol: "@18-mg", year: "1918", title: "18th Machine Gun Battalion", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["53-inf", "54-inf"],
        links: [
          [source[4], "53rd and 54th Infantry · Dec 1917"],
          [source[13], "18th Machine Gun Battalion · 30 June 1919"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "6th Field Artillery Brigade",
        origin: "6th Artillery Brigade HQ",
        stages: [
          {symbol: "US.48.art.bde.6", year: "April 1918", title: "6th Artillery Brigade HQ", sub: "Camp Doniphan · Training", ref: source[1]},
          {symbol: "@artillery", year: "1918", title: "6th Field Artillery Brigade", sub: "6th Division", ref: source[0]},
          {symbol: "US.48.art.bde.6", year: "6 Dec 1918", title: "6th Field Artillery Brigade", sub: "Returned to the division", ref: source[13]}
        ],
        body: [
          ["Separate commands", "The brigade trained at Le Valdahon. Its 11th Field Artillery supported the 89th Division in the Meuse-Argonne. The other regiments continued training at Liffol-le-Grand."],
          ["1918 organization", "3rd Field Artillery, 11th Field Artillery, 78th Field Artillery and the 6th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "6th Artillery Brigade HQ · April 1918"],
          [source[17], "Artillery detachments"],
          [source[13], "6th Field Artillery Brigade · 6 Dec 1918"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "3-fa": {
        name: "3rd Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.13.art.co", year: "June 1794", title: "Thompson’s company", sub: "Battery E branch · New York", ref: source[18]},
          {symbol: "US.45.art.reg.3", year: "31 May 1907", title: "3rd Field Artillery", sub: "Six lettered batteries", ref: source[19]},
          {symbol: "@3-fa", year: "1918", title: "3rd Field Artillery", sub: "75 mm guns · 6th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Six battery histories", "The six batteries acquired their 3rd Field Artillery letters on 31 May 1907. The earliest branch shown here belongs to Battery E. The regiment joined the division on 17 November 1917."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "3-fa-hq",
            label: "HQ Company",
            station: "3rd Field Artillery",
            group: "Regimental companies",
            info: description["3-fa-hq"],
            stages: [
                {symbol: "US.45.art.reg.3", year: "31 May 1907", title: "3rd Field Artillery", sub: "Six lettered batteries", ref: source[19]}
              ],
            ref: source[20]
          },
          {
            id: "3-fa-supply",
            label: "Supply Company",
            station: "3rd Field Artillery",
            group: "Regimental companies",
            info: description["3-fa-supply"],
            stages: [
                {symbol: "US.45.art.reg.3", year: "31 May 1907", title: "3rd Field Artillery", sub: "Six lettered batteries", ref: source[19]}
              ],
            ref: source[20]
          },
          {
            id: "1-3-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-3-fa-a"],
            history: "The 6th Battery became Battery A, 3rd Field Artillery, on 31 May 1907. The first card identifies an early branch of its lineage.",
            stages: [
                {symbol: "US.15.art.co", year: "July 1812", title: "Donoho’s company", sub: "Salisbury · North Carolina", ref: source[19]},
                {symbol: "US.45.art.co.6", year: "13 Feb 1901", title: "6th Battery", sub: "Artillery Corps", ref: source[19]}
              ],
            ref: source[19]
          },
          {
            id: "1-3-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-3-fa-a"],
            history: "The 15th Battery became Battery B, 3rd Field Artillery, on 31 May 1907. The first card identifies an early branch of its lineage.",
            stages: [
                {symbol: "US.45.art.co", year: "29 Mar 1898", title: "Battery M · 7th Artillery", sub: "Fort Slocum · New York", ref: source[21]},
                {symbol: "US.45.art.co.15", year: "13 Feb 1901", title: "15th Battery", sub: "Artillery Corps", ref: source[21]}
              ],
            ref: source[21]
          },
          {
            id: "1-3-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-3-fa-a"],
            history: "The 10th Battery became Battery C, 3rd Field Artillery, on 31 May 1907. The first card identifies an early branch of its lineage.",
            stages: [
                {symbol: "US.34.art.co", year: "10 Aug 1861", title: "Battery F · 5th Artillery", sub: "Fort Greble · Pennsylvania", ref: source[22]},
                {symbol: "US.45.art.co.10", year: "13 Feb 1901", title: "10th Battery", sub: "Artillery Corps", ref: source[22]}
              ],
            ref: source[22]
          },
          {
            id: "2-3-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-3-fa-a"],
            history: "The 3rd Battery became Battery D, 3rd Field Artillery, on 31 May 1907. The first card identifies an early branch of its lineage.",
            stages: [
                {symbol: "US.15.art.co", year: "June 1798", title: "McRea’s company", sub: "Alexandria · Virginia", ref: source[23]},
                {symbol: "US.45.art.co.3", year: "13 Feb 1901", title: "3rd Battery", sub: "Artillery Corps", ref: source[23]}
              ],
            ref: source[23]
          },
          {
            id: "2-3-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-3-fa-a"],
            history: "The 4th Battery became Battery E, 3rd Field Artillery, on 31 May 1907. The first card identifies an early branch of its lineage.",
            stages: [
                {symbol: "US.13.art.co", year: "30 June 1794", title: "Thompson’s company", sub: "Governor’s Island · New York", ref: source[18]},
                {symbol: "US.45.art.co.4", year: "13 Feb 1901", title: "4th Battery", sub: "Artillery Corps", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "2-3-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-3-fa-a"],
            history: "The 14th Battery became Battery F, 3rd Field Artillery, on 31 May 1907. The first card identifies an early branch of its lineage.",
            stages: [
                {symbol: "US.45.art.co", year: "April 1898", title: "Battery C · 7th Artillery", sub: "Fort Slocum · New York", ref: source[24]},
                {symbol: "US.45.art.co.14", year: "13 Feb 1901", title: "14th Battery", sub: "Artillery Corps", ref: source[24]}
              ],
            ref: source[24]
          }
        ],
        related: ["11-fa", "78-fa", "6-mortar"],
        links: [
          [source[18], "Thompson’s company · June 1794"],
          [source[19], "Field Artillery · Regimental assignment"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[20], "AEF organization tables · 1918"]
        ]
      },
      "11-fa": {
        name: "11th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "US.48.art.reg.6", year: "1917", title: "6th Field Artillery", sub: "Source of personnel", ref: source[1]},
          {symbol: "US.48.art.reg.11", year: "1 June 1917", title: "11th Field Artillery", sub: "Douglas · Arizona", ref: source[25]},
          {symbol: "@11-fa", year: "1918", title: "11th Field Artillery", sub: "155 mm howitzers · 6th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.11", year: "1 Mar 1921", title: "11th Field Artillery", sub: "Hawaiian Division", ref: source[25]}
        ],
        body: [
          ["1 June 1917", "The 11th Field Artillery organized its six firing batteries at Douglas, Arizona with men from the 6th Field Artillery."],
          ["26 October – 11 November 1918", "The regiment fought with the 58th Field Artillery Brigade in support of the 89th Division."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "11-fa-hq",
            label: "HQ Company",
            station: "11th Field Artillery",
            group: "Regimental companies",
            info: description["3-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.11", year: "1 June 1917", title: "11th Field Artillery", sub: "Douglas · Arizona", ref: source[25]}
              ],
            ref: source[20]
          },
          {
            id: "11-fa-supply",
            label: "Supply Company",
            station: "11th Field Artillery",
            group: "Regimental companies",
            info: description["3-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.11", year: "1 June 1917", title: "11th Field Artillery", sub: "Douglas · Arizona", ref: source[25]}
              ],
            ref: source[20]
          },
          {
            id: "1-11-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-11-fa-a"],
            history: "The Army constituted Battery A on 1 July 1916. It organized at Douglas, Arizona on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.A.11", year: "1 July 1916", title: "Battery A", sub: "Constituted · 11th Field Artillery", ref: source[25]},
                {symbol: "US.48.art.co.A.11", year: "1 June 1917", title: "Battery A", sub: "Douglas · Arizona", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "1-11-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-11-fa-a"],
            history: "The Army constituted Battery B on 1 July 1916. It organized at Douglas, Arizona on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.B.11", year: "1 July 1916", title: "Battery B", sub: "Constituted · 11th Field Artillery", ref: source[26]},
                {symbol: "US.48.art.co.B.11", year: "1 June 1917", title: "Battery B", sub: "Douglas · Arizona", ref: source[26]}
              ],
            ref: source[26]
          },
          {
            id: "2-11-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-11-fa-a"],
            history: "The Army constituted Battery C on 1 July 1916. It organized at Douglas, Arizona on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.C.11", year: "1 July 1916", title: "Battery C", sub: "Constituted · 11th Field Artillery", ref: source[27]},
                {symbol: "US.48.art.co.C.11", year: "1 June 1917", title: "Battery C", sub: "Douglas · Arizona", ref: source[27]}
              ],
            ref: source[27]
          },
          {
            id: "2-11-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-11-fa-a"],
            history: "The Army constituted Battery D on 1 July 1916. It organized at Douglas, Arizona on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.D.11", year: "1 July 1916", title: "Battery D", sub: "Constituted · 11th Field Artillery", ref: source[28]},
                {symbol: "US.48.art.co.D.11", year: "1 June 1917", title: "Battery D", sub: "Douglas · Arizona", ref: source[28]}
              ],
            ref: source[28]
          },
          {
            id: "3-11-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-11-fa-a"],
            history: "The Army constituted Battery E on 1 July 1916. It organized at Douglas, Arizona on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.E.11", year: "1 July 1916", title: "Battery E", sub: "Constituted · 11th Field Artillery", ref: source[29]},
                {symbol: "US.48.art.co.E.11", year: "1 June 1917", title: "Battery E", sub: "Douglas · Arizona", ref: source[29]}
              ],
            ref: source[29]
          },
          {
            id: "3-11-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-11-fa-a"],
            history: "The Army constituted Battery F on 1 July 1916. It organized at Douglas, Arizona on 1 June 1917.",
            stages: [
                {symbol: "US.48.art.co.F.11", year: "1 July 1916", title: "Battery F", sub: "Constituted · 11th Field Artillery", ref: source[30]},
                {symbol: "US.48.art.co.F.11", year: "1 June 1917", title: "Battery F", sub: "Douglas · Arizona", ref: source[30]}
              ],
            ref: source[30]
          }
        ],
        related: ["3-fa", "78-fa", "6-mortar"],
        links: [
          [source[1], "6th Field Artillery · 1917"],
          [source[25], "11th Field Artillery · 1 Mar 1921"],
          [source[17], "Meuse-Argonne attachment"],
          [source[0], "Army War College · Assigned units"],
          [source[20], "AEF organization tables · 1918"]
        ]
      },
      "78-fa": {
        name: "78th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.cav.reg.20", year: "1 June 1917", title: "20th Cavalry", sub: "Fort Riley · Kansas", ref: source[31]},
          {symbol: "US.48.art.reg.78", year: "18 Nov 1917", title: "78th Field Artillery", sub: "Conversion to field artillery", ref: source[31]},
          {symbol: "@78-fa", year: "1918", title: "78th Field Artillery", sub: "75 mm guns · 6th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["18 Nov 1917", "The Army combined pairs of cavalry troops to create six firing batteries of the 78th Field Artillery."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "78-fa-hq",
            label: "HQ Company",
            station: "78th Field Artillery",
            group: "Regimental companies",
            info: description["3-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.78", year: "18 Nov 1917", title: "78th Field Artillery", sub: "Conversion to field artillery", ref: source[31]}
              ],
            ref: source[20]
          },
          {
            id: "78-fa-supply",
            label: "Supply Company",
            station: "78th Field Artillery",
            group: "Regimental companies",
            info: description["3-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.78", year: "18 Nov 1917", title: "78th Field Artillery", sub: "Conversion to field artillery", ref: source[31]}
              ],
            ref: source[20]
          },
          {
            id: "1-78-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-3-fa-a"],
            history: "Troops A and B of the 20th Cavalry combined to form Battery A on 18 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.AB.20", year: "1 June 1917", title: "Troops A and B", sub: "20th Cavalry", ref: source[31]},
                {symbol: "US.48.art.co.A.78", year: "18 Nov 1917", title: "Battery A", sub: "78th Field Artillery", ref: source[31]}
              ],
            ref: source[31]
          },
          {
            id: "1-78-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-3-fa-a"],
            history: "Troops C and D of the 20th Cavalry combined to form Battery B on 18 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.CD.20", year: "1 June 1917", title: "Troops C and D", sub: "20th Cavalry", ref: source[32]},
                {symbol: "US.48.art.co.B.78", year: "18 Nov 1917", title: "Battery B", sub: "78th Field Artillery", ref: source[32]}
              ],
            ref: source[32]
          },
          {
            id: "1-78-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-3-fa-a"],
            history: "Troops E and F of the 20th Cavalry combined to form Battery C on 18 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.EF.20", year: "1 June 1917", title: "Troops E and F", sub: "20th Cavalry", ref: source[33]},
                {symbol: "US.48.art.co.C.78", year: "18 Nov 1917", title: "Battery C", sub: "78th Field Artillery", ref: source[33]}
              ],
            ref: source[33]
          },
          {
            id: "2-78-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-3-fa-a"],
            history: "Troops G and H of the 20th Cavalry combined to form Battery D on 18 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.GH.20", year: "1 June 1917", title: "Troops G and H", sub: "20th Cavalry", ref: source[34]},
                {symbol: "US.48.art.co.D.78", year: "18 Nov 1917", title: "Battery D", sub: "78th Field Artillery", ref: source[34]}
              ],
            ref: source[34]
          },
          {
            id: "2-78-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-3-fa-a"],
            history: "Troops I and K of the 20th Cavalry combined to form Battery E on 18 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.IK.20", year: "1 June 1917", title: "Troops I and K", sub: "20th Cavalry", ref: source[35]},
                {symbol: "US.48.art.co.E.78", year: "18 Nov 1917", title: "Battery E", sub: "78th Field Artillery", ref: source[35]}
              ],
            ref: source[35]
          },
          {
            id: "2-78-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-3-fa-a"],
            history: "Troops L and M of the 20th Cavalry combined to form Battery F on 18 Nov 1917.",
            stages: [
                {symbol: "US.48.cav.co.LM.20", year: "1 June 1917", title: "Troops L and M", sub: "20th Cavalry", ref: source[36]},
                {symbol: "US.48.art.co.F.78", year: "18 Nov 1917", title: "Battery F", sub: "78th Field Artillery", ref: source[36]}
              ],
            ref: source[36]
          }
        ],
        related: ["3-fa", "11-fa", "6-mortar"],
        links: [
          [source[31], "20th Cavalry · 1 June 1917"],
          [source[1], "Army War College · Division formation"],
          [source[0], "Army War College · Assigned units"],
          [source[20], "AEF organization tables · 1918"]
        ]
      },
      "6-mortar": {
        name: "6th Trench Mortar Battery",
        origin: "6th Field Artillery Brigade",
        stages: [
          {symbol: "US.48.art.bde.6", year: "1918", title: "6th Field Artillery Brigade", sub: "Trench mortar component", ref: source[0]},
          {symbol: "@6-mortar", year: "1918", title: "6th Trench Mortar Battery", sub: "6th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.co.6", year: "9 Apr 1919", title: "6th Trench Mortar Battery", sub: "Sailed from Saint-Nazaire", ref: source[13]}
        ],
        body: [
          ["Return", "The battery returned independently of most of the division."]
        ],
        caption: "",
        rows: [
          {
            id: "6-mortar-battery",
            label: "Mortar Battery",
            station: "6th Field Artillery Brigade",
            group: "Wartime organization",
            info: description["6-mortar-battery"],
            stages: [
                {symbol: "US.48.art.bde.6", year: "1918", title: "6th Field Artillery Brigade", sub: "Trench mortar component", ref: source[0]}
              ],
            ref: source[20]
          }
        ],
        related: ["3-fa", "11-fa", "78-fa"],
        links: [
          [source[0], "6th Field Artillery Brigade · 1918"],
          [source[13], "6th Trench Mortar Battery · 9 Apr 1919"],
          [source[1], "Army War College · Formation and movements"],
          [source[20], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "Specialist units",
        stages: [
          {symbol: "US.48.hq.unit", year: "1917–18", title: "Specialist units", sub: "Georgia, Washington and Kansas", ref: source[4]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "6th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Separate posts", "The machine gun battalion, engineers and signal battalion trained at different posts. The engineers were the first to reach France."]
        ],
        rows: [],
        links: [
          [source[4], "Specialist units · 1917–18"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"]
        ]
      },
      "16-mg": {
        name: "16th Machine Gun Battalion",
        origin: "6th and 11th Infantry",
        stages: [
          {symbol: "US.48.inf.reg", year: "25 Dec 1917", title: "6th and 11th Infantry", sub: "Personnel at Camp Forrest", ref: source[4]},
          {symbol: "@16-mg", year: "1918", title: "16th Machine Gun Battalion", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.mg.bn.16", year: "May 1919", title: "16th Machine Gun Battalion", sub: "14th Training Area · France", ref: source[13]}
        ],
        body: [
          ["Machine gun personnel", "Soldiers of the 6th and 11th Infantry formed the battalion at Camp Forrest. It took on draftees at Camp Wadsworth in May 1918."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "16-mg-a",
            label: "Company A",
            station: "16th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["16-mg-a"],
            stages: [
                {symbol: "@16-mg", year: "1918", title: "16th Machine Gun Battalion", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "16-mg-b",
            label: "Company B",
            station: "16th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["16-mg-a"],
            stages: [
                {symbol: "@16-mg", year: "1918", title: "16th Machine Gun Battalion", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["318-eng", "6-sig"],
        links: [
          [source[4], "6th and 11th Infantry · 25 Dec 1917"],
          [source[13], "16th Machine Gun Battalion · May 1919"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "318-eng": {
        name: "318th Engineers",
        origin: "Vancouver Barracks · Washington",
        stages: [
          {symbol: "US.48.eng.reg.318", year: "Before May 1918", title: "318th Engineers", sub: "Vancouver Barracks · Washington", ref: source[4]},
          {symbol: "@318-eng", year: "1918", title: "318th Engineers", sub: "Division troops", ref: source[0]},
          {symbol: "US.48.eng.reg.318", year: "2 June 1919", title: "318th Engineers", sub: "Sailed for home with train", ref: source[13]}
        ],
        body: [
          ["First overseas", "The engineers and their train sailed on 8 May and landed at Brest ten days later."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-318-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-318-eng-a"],
            stages: [
                {symbol: "@318-eng", year: "1918", title: "318th Engineers", sub: "Parent unit · 6th Division", ref: source[0]},
                {symbol: "@1-318-eng", year: "1918", title: "1st Battalion", sub: "318th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-318-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-318-eng-a"],
            stages: [
                {symbol: "@318-eng", year: "1918", title: "318th Engineers", sub: "Parent unit · 6th Division", ref: source[0]},
                {symbol: "@1-318-eng", year: "1918", title: "1st Battalion", sub: "318th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-318-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-318-eng-a"],
            stages: [
                {symbol: "@318-eng", year: "1918", title: "318th Engineers", sub: "Parent unit · 6th Division", ref: source[0]},
                {symbol: "@1-318-eng", year: "1918", title: "1st Battalion", sub: "318th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-318-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-318-eng-a"],
            stages: [
                {symbol: "@318-eng", year: "1918", title: "318th Engineers", sub: "Parent unit · 6th Division", ref: source[0]},
                {symbol: "@2-318-eng", year: "1918", title: "2nd Battalion", sub: "318th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-318-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-318-eng-a"],
            stages: [
                {symbol: "@318-eng", year: "1918", title: "318th Engineers", sub: "Parent unit · 6th Division", ref: source[0]},
                {symbol: "@2-318-eng", year: "1918", title: "2nd Battalion", sub: "318th Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-318-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-318-eng-a"],
            stages: [
                {symbol: "@318-eng", year: "1918", title: "318th Engineers", sub: "Parent unit · 6th Division", ref: source[0]},
                {symbol: "@2-318-eng", year: "1918", title: "2nd Battalion", sub: "318th Engineers", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["318-eng-train"],
        links: [
          [source[4], "318th Engineers · Before May 1918"],
          [source[1], "Departure and landing"],
          [source[13], "318th Engineers · 2 June 1919"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "6-sig": {
        name: "6th Field Signal Battalion",
        origin: "Fort Leavenworth · Kansas",
        stages: [
          {symbol: "US.48.sig.bn.6", year: "26 June 1917", title: "6th Field Signal Battalion", sub: "Fort Leavenworth · Kansas", ref: source[4]},
          {symbol: "@6-sig", year: "1918", title: "6th Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["From Kansas to France", "The battalion joined the training concentration at Camp Wadsworth on 21 May 1918. It landed at Le Havre on 19 July."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "6-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["6-sig-a"],
            stages: [
                {symbol: "@6-sig", year: "1918", title: "6th Field Signal Battalion", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "6-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["6-sig-b"],
            stages: [
                {symbol: "@6-sig", year: "1918", title: "6th Field Signal Battalion", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "6-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["6-sig-c"],
            stages: [
                {symbol: "@6-sig", year: "1918", title: "6th Field Signal Battalion", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["16-mg", "318-eng"],
        links: [
          [source[4], "6th Field Signal Battalion · 26 June 1917"],
          [source[1], "Overseas movement"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "Camp Forrest",
        stages: [
          {symbol: "US.48.trn.unit", year: "Spring 1918", title: "Camp Forrest", sub: "Transport and military police", ref: source[1]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "6th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Separate origins", "Military police, supply and ammunition units assembled in Georgia. The medical companies came together at Camp Wadsworth."]
        ],
        rows: [],
        links: [
          [source[1], "Camp Forrest · Spring 1918"],
          [source[4], "Camp Wadsworth units"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "6-mp": {
        name: "6th Train Headquarters and Military Police",
        origin: "Train HQ and Military Police",
        stages: [
          {symbol: "US.48.mp.unit.6", year: "Dec 1917", title: "Train HQ and Military Police", sub: "Camp Forrest · Georgia", ref: source[4]},
          {symbol: "@6-mp", year: "1918", title: "6th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Assembly and deployment", "The train headquarters and military police moved to Camp Wadsworth in May. Both landed at Le Havre on 22 July."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "6-mp-1",
            label: "1st MP Company",
            station: "6th Train Headquarters and Military Police",
            group: "Military police",
            info: description["6-mp-1"],
            stages: [
                {symbol: "@6-mp", year: "1918", title: "6th Train Headquarters and Military Police", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "6-mp-2",
            label: "2nd MP Company",
            station: "6th Train Headquarters and Military Police",
            group: "Military police",
            info: description["6-mp-1"],
            stages: [
                {symbol: "@6-mp", year: "1918", title: "6th Train Headquarters and Military Police", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[4], "Train HQ and Military Police · Dec 1917"],
          [source[1], "Deployment"],
          [source[2], "Training in France"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "6-ammo": {
        name: "6th Ammunition Train",
        origin: "Camp McClellan · Alabama",
        stages: [
          {symbol: "US.48.ammo.unit.6", year: "Feb 1918", title: "6th Ammunition Train", sub: "Camp McClellan · Alabama", ref: source[4]},
          {symbol: "@6-ammo", year: "1918", title: "6th Ammunition Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Assembly and deployment", "The train moved to Camp Forrest in March and to Wadsworth in May. It trained with the artillery at Le Valdahon."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "6-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["6-ammo-a"],
            stages: [
                {symbol: "@6-ammo", year: "1918", title: "6th Ammunition Train", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "6-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["6-ammo-a"],
            stages: [
                {symbol: "@6-ammo", year: "1918", title: "6th Ammunition Train", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "6-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["6-ammo-a"],
            stages: [
                {symbol: "@6-ammo", year: "1918", title: "6th Ammunition Train", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "6-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["6-ammo-a"],
            stages: [
                {symbol: "@6-ammo", year: "1918", title: "6th Ammunition Train", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "6-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["6-ammo-e"],
            stages: [
                {symbol: "@6-ammo", year: "1918", title: "6th Ammunition Train", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "6-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["6-ammo-e"],
            stages: [
                {symbol: "@6-ammo", year: "1918", title: "6th Ammunition Train", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "6-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["6-ammo-g"],
            stages: [
                {symbol: "@6-ammo", year: "1918", title: "6th Ammunition Train", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[4], "6th Ammunition Train · Feb 1918"],
          [source[1], "Deployment"],
          [source[2], "Training in France"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "6-supply": {
        name: "6th Supply Train",
        origin: "Camp Forrest · Georgia",
        stages: [
          {symbol: "US.48.sup.unit.6", year: "April 1918", title: "6th Supply Train", sub: "Camp Forrest · Georgia", ref: source[4]},
          {symbol: "@6-supply", year: "1918", title: "6th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Assembly and deployment", "The train moved to Camp Wadsworth in May. It sailed in July with the artillery and ammunition train."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "6-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["6-supply-a"],
            stages: [
                {symbol: "@6-supply", year: "1918", title: "6th Supply Train", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "6-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["6-supply-a"],
            stages: [
                {symbol: "@6-supply", year: "1918", title: "6th Supply Train", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "6-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["6-supply-a"],
            stages: [
                {symbol: "@6-supply", year: "1918", title: "6th Supply Train", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "6-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["6-supply-a"],
            stages: [
                {symbol: "@6-supply", year: "1918", title: "6th Supply Train", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "6-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["6-supply-a"],
            stages: [
                {symbol: "@6-supply", year: "1918", title: "6th Supply Train", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "6-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["6-supply-a"],
            stages: [
                {symbol: "@6-supply", year: "1918", title: "6th Supply Train", sub: "Parent unit · 6th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[4], "6th Supply Train · April 1918"],
          [source[1], "Deployment"],
          [source[2], "Training in France"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "318-eng-train": {
        name: "318th Engineer Train",
        origin: "318th Engineers",
        stages: [
          {symbol: "US.48.eng.reg.318", year: "8 May 1918", title: "318th Engineers", sub: "Train sailed with regiment", ref: source[1]},
          {symbol: "@318-eng-train", year: "1918", title: "318th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Atlantic crossings", "The train reached Brest on 18 May. It sailed home with the 318th Engineers on 2 June 1919."]
        ],
        caption: "",
        rows: [
          {
            id: "318-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["318-eng-train-train"],
            stages: [
                {symbol: "US.48.eng.reg.318", year: "8 May 1918", title: "318th Engineers", sub: "Train sailed with regiment", ref: source[1]}
              ],
            ref: source[8]
          }
        ],
        related: ["318-eng"],
        links: [
          [source[1], "318th Engineers · 8 May 1918"],
          [source[13], "Return voyage"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "6-san": {
        name: "6th Sanitary Train",
        origin: "Greenleaf and Funston",
        stages: [
          {symbol: "US.48.med.unit", year: "1917–18", title: "Greenleaf and Funston", sub: "Ambulances and hospitals", ref: source[4]},
          {symbol: "@6-san", year: "1918", title: "6th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Organization", "The four ambulance companies and four field hospitals assembled as the sanitary train at Camp Wadsworth in May 1918."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 40 and Field Hospital 40 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "6-san-amb-20",
            label: "Ambulance Co. 20",
            station: "6th Sanitary Train",
            group: "Ambulance companies",
            info: description["6-san-amb-20"],
            history: "Ambulance Company 20 came from Camp Greenleaf, Georgia.",
            stages: [
                {symbol: "US.48.med.co.20", year: "June 1917", title: "Ambulance Company 20", sub: "Camp Greenleaf · Georgia", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "6-san-amb-37",
            label: "Ambulance Co. 37",
            station: "6th Sanitary Train",
            group: "Ambulance companies",
            info: description["6-san-amb-20"],
            history: "Ambulance Company 37 came from Camp Funston, Kansas.",
            stages: [
                {symbol: "US.48.med.co.37", year: "Before May 1918", title: "Ambulance Company 37", sub: "Camp Funston · Kansas", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "6-san-amb-38",
            label: "Ambulance Co. 38",
            station: "6th Sanitary Train",
            group: "Ambulance companies",
            info: description["6-san-amb-20"],
            history: "Ambulance Company 38 came from Camp Funston, Kansas.",
            stages: [
                {symbol: "US.48.med.co.38", year: "Before May 1918", title: "Ambulance Company 38", sub: "Camp Funston · Kansas", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "6-san-amb-40",
            label: "Ambulance Co. 40",
            station: "6th Sanitary Train",
            group: "Ambulance companies",
            info: description["6-san-amb-40"],
            history: "Ambulance Company 40 came from Camp Funston, Kansas.",
            stages: [
                {symbol: "US.48.med.co.40", year: "Before May 1918", title: "Ambulance Company 40", sub: "Camp Funston · Kansas", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "6-hosp-fh-20",
            label: "Field Hospital 20",
            station: "6th Sanitary Train",
            group: "Field hospitals",
            info: description["6-hosp-fh-20"],
            history: "Field Hospital 20 came from Camp Greenleaf, Georgia.",
            stages: [
                {symbol: "US.48.med.co.20", year: "June 1917", title: "Field Hospital 20", sub: "Camp Greenleaf · Georgia", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "6-hosp-fh-37",
            label: "Field Hospital 37",
            station: "6th Sanitary Train",
            group: "Field hospitals",
            info: description["6-hosp-fh-20"],
            history: "Field Hospital 37 came from Camp Funston, Kansas.",
            stages: [
                {symbol: "US.48.med.co.37", year: "Before May 1918", title: "Field Hospital 37", sub: "Camp Funston · Kansas", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "6-hosp-fh-38",
            label: "Field Hospital 38",
            station: "6th Sanitary Train",
            group: "Field hospitals",
            info: description["6-hosp-fh-20"],
            history: "Field Hospital 38 came from Camp Funston, Kansas.",
            stages: [
                {symbol: "US.48.med.co.38", year: "Before May 1918", title: "Field Hospital 38", sub: "Camp Funston · Kansas", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "6-hosp-fh-40",
            label: "Field Hospital 40",
            station: "6th Sanitary Train",
            group: "Field hospitals",
            info: description["6-hosp-fh-40"],
            history: "Field Hospital 40 came from Camp Funston, Kansas.",
            stages: [
                {symbol: "US.48.med.co.40", year: "Before May 1918", title: "Field Hospital 40", sub: "Camp Funston · Kansas", ref: source[4]}
              ],
            ref: source[4]
          }
        ],
        links: [
          [source[4], "Greenleaf and Funston · 1917–18"],
          [source[37], "Medical Department · Combat divisions"],
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[8], "AEF organization tables · 1918"],
          [source[38], "U.S. Army Medical Department · U.S. Army Medical Department, combat divisions, 6th Division"],
          [source[39], "U.S. Army Medical Department · U.S. Army Medical Department, divisional medical service, chapter IV"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[40]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[40]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[40]}
              ],
            ref: source[40]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[40], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
