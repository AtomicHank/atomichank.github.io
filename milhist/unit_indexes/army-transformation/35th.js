// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=223",
    /* 1 */ "https://www.worldwar1centennial.org/images/official-bulletin/pdf/17-12/1-178-December-07-1917-ww1-official-bulletin.pdf#page=7",
    /* 2 */ "https://ksngmuseum.wordpress.com/2013/07/19/the-35th-infantry-division-in-the-great-war/",
    /* 3 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/137th%20Infantry%20Regiment.pdf?ver=4JkgcWt2SCjq4ytJ1Su3FA%3D%3D#page=1",
    /* 4 */ "https://www.trumanlibrary.gov/education/student-resources/military-service/captain-of-battery-d",
    /* 5 */ "https://kgi.contentdm.oclc.org/digital/api/collection/p16884coll9/id/724/download#page=12",
    /* 6 */ "https://www.gutenberg.org/files/33841/33841-h/33841-h.htm",
    /* 7 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=229",
    /* 8 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=260",
    /* 9 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=225",
    /* 10 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 11 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=441",
    /* 12 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 13 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=347",
    /* 14 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=454",
    /* 15 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 16 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=348",
    /* 17 */ "https://www.kancoll.org/khq/1945/45_6_trickett.htm",
    /* 18 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/MilitaryPolice/2175th%20Military%20Police%20Company.pdf?ver=Tqu9e_n64R1ra1mYf5PLkw%3D%3D#page=2",
    /* 19 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=455",
    /* 20 */ "https://tcmoghs.org/our-history/military-history/140th-infantry-history/",
    /* 21 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=227",
    /* 22 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=443",
    /* 23 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 24 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=446",
    /* 25 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=447",
    /* 26 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=449",
    /* 27 */ "https://upload.wikimedia.org/wikipedia/commons/5/50/My_story_of_the_130th_F._A.,_A._E._F._(IA_mystoryof130thfa00macliala).pdf#page=15",
    /* 28 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=231",
    /* 29 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 30 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter21/",
    /* 31 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "137-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "137-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "137-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-137-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "128-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "128-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-128-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-130-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "110-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "128-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-110-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "110-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "110-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "110-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "110-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "110-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "110-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "110-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "110-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "110-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "110-san-amb-137": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "110-san-amb-140": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "110-hosp-fh-137": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "110-hosp-fh-140": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 35,
    name: "35th Division",
    subtitle: "Santa Fe Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "69th Infantry Brigade", ["137-inf", "138-inf", "129-mg"]],
        ["brigade-2", "70th Infantry Brigade", ["139-inf", "140-inf", "130-mg"]],
        ["artillery", "60th Field Artillery Brigade", ["128-fa", "129-fa", "130-fa", "110-mortar"]],
        ["troop-title", "Division troops", ["128-mg", "110-eng", "110-sig"]],
        ["trains", "Division trains", ["110-mp", "110-ammo", "110-supply", "110-eng-train", "110-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "69th Brigade", "70th Brigade", "60th Artillery", "Division troops", "Trains"],
    notes: [
        "The wartime division drew Guard units from Kansas and Missouri. Nebraska joined the interwar division. The same company letter can refer to different units before and after consolidation.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
        [source[2], "Kansas National Guard Museum · The Great War"],
        [source[3], "Army lineage certificate · 137th Infantry"],
        [source[4], "Truman Library · Battery D"],
        [source[5], "Kansas Field Artillery · Station roster"],
        [source[6], "Ambulance Company 139 · Company history"],
        [source[7], "Army War College · Meuse-Argonne"],
        [source[8], "Army order of battle · Interwar headquarters"],
        [source[9], "Army War College · Formation and movements"],
        [source[10], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/d35-division.svg",
    markers: {
      "hq": "../US%20Divisions/1918/35ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/35ID/units/brigade-1.png",
      "137-inf": "../US%20Divisions/1918/35ID/units/137-inf.png",
      "1-137-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20137%20IN%20RGT.png",
      "2-137-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20137%20IN%20RGT.png",
      "3-137-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20137%20IN%20RGT.png",
      "138-inf": "../US%20Divisions/1918/35ID/units/138-inf.png",
      "1-138-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20138%20IN%20RGT.png",
      "2-138-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20138%20IN%20RGT.png",
      "3-138-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20138%20IN%20RGT.png",
      "129-mg": "../US%20Divisions/1918/35ID/units/129-mg.png",
      "brigade-2": "../US%20Divisions/1918/35ID/units/brigade-2.png",
      "139-inf": "../US%20Divisions/1918/35ID/units/139-inf.png",
      "1-139-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20139%20IN%20RGT.png",
      "2-139-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20139%20IN%20RGT.png",
      "3-139-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20139%20IN%20RGT.png",
      "140-inf": "../US%20Divisions/1918/35ID/units/140-inf.png",
      "1-140-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20140%20IN%20RGT.png",
      "2-140-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20140%20IN%20RGT.png",
      "3-140-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20140%20IN%20RGT.png",
      "130-mg": "../US%20Divisions/1918/35ID/units/130-mg.png",
      "artillery": "../US%20Divisions/1918/35ID/units/artillery.png",
      "128-fa": "../US%20Divisions/1918/35ID/units/128-fa.png",
      "1-128-fa": "../US%20Divisions/1918/35ID/units/1-128-fa.png",
      "2-128-fa": "../US%20Divisions/1918/35ID/units/2-128-fa.png",
      "129-fa": "../US%20Divisions/1918/35ID/units/129-fa.png",
      "1-129-fa": "../US%20Divisions/1918/35ID/units/1-129-fa.png",
      "2-129-fa": "../US%20Divisions/1918/35ID/units/2-129-fa.png",
      "130-fa": "../US%20Divisions/1918/35ID/units/130-fa.png",
      "1-130-fa": "../US%20Divisions/1918/35ID/units/1-130-fa.png",
      "2-130-fa": "../US%20Divisions/1918/35ID/units/2-130-fa.png",
      "3-130-fa": "../US%20Divisions/1918/35ID/units/3-130-fa.png",
      "110-mortar": "../US%20Divisions/1918/35ID/units/110-mortar.png",
      "trains": "../US%20Divisions/1918/35ID/units/trains.png",
      "110-mp": "../US%20Divisions/1918/35ID/units/110-mp.png",
      "110-ammo": "../US%20Divisions/1918/35ID/units/110-ammo.png",
      "110-supply": "../US%20Divisions/1918/35ID/units/110-supply.png",
      "110-eng-train": "../US%20Divisions/1918/35ID/units/110-eng-train.png",
      "110-san": "../US%20Divisions/1918/35ID/units/110-san.png",
      "troop-title": "../US%20Divisions/1918/35ID/units/troop-title.png",
      "128-mg": "../US%20Divisions/1918/35ID/units/128-mg.png",
      "110-eng": "../US%20Divisions/1918/35ID/units/110-eng.png",
      "1-110-eng": "../US%20Divisions/1918/35ID/units/1-110-eng.png",
      "2-110-eng": "../US%20Divisions/1918/35ID/units/2-110-eng.png",
      "110-sig": "../US%20Divisions/1918/35ID/units/110-sig.png",
      "hq-troop": "../US%20Divisions/1918/35ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "35th Division",
        origin: "Kansas and Missouri",
        stages: [
          {symbol: "KS+MO.48.inf.unit", year: "18 July 1917", title: "Kansas and Missouri", sub: "National Guard", ref: source[9]},
          {symbol: "KS+MO.48.inf.div.35", year: "Aug 1917", title: "35th Division", sub: "Camp Doniphan · Fort Sill, Oklahoma", ref: source[9]},
          {symbol: "@hq", year: "1918", title: "35th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "MO.48.hq.div.35", year: "13 Sept 1935", title: "35th Division", sub: "Kansas City · Missouri", ref: source[8]}
        ],
        body: [
          ["Fort Sill", "Maj. Gen. William M. Wright took command on 25 August. The Army reorganized the division at Camp Doniphan in September. A draft of three thousand men from Camp Funston joined in October."],
          ["From the Vosges to the Argonne", "The division trained with the British in Picardy and the French in the Vosges. Its field artillery rejoined in August. After service in reserve at Saint-Mihiel, the division attacked in the Meuse-Argonne on 26 September 1918."],
          ["Nebraska joins the allocation", "Headquarters demobilized at Camp Funston on 26 May 1919. In 1921 the Army assigned the division to Missouri, Kansas and Nebraska. The headquarters waited until 1935 for federal recognition."],
          ["1918 order of battle", "Most of the 344th Tank Battalion joined the 35th Division during the opening days of the Meuse-Argonne offensive in September 1918."]
        ],
        rows: [],
        links: [
          [source[7], "Army War College · Meuse-Argonne"],
          [source[2], "Kansas National Guard Museum · Santa Fe Division"],
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[8], "35th Division · 13 Sept 1935"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "2nd Separate Company",
        stages: [
          {symbol: "KS.48.inf.co.2", year: "12 Apr 1916", title: "2nd Separate Company", sub: "Eureka · Kansas Infantry", ref: source[11]},
          {symbol: "KS.48.cav.co.A", year: "7 July 1916", title: "Troop A", sub: "Kansas Cavalry", ref: source[11]},
          {symbol: "KS.48.cav.bn.1", year: "24 July 1917", title: "1st Squadron", sub: "Kansas Cavalry", ref: source[11]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "35th Division headquarters", ref: source[0]},
          {symbol: "KS.48.cav.bn.1", year: "27 Sept 1919", title: "1st Squadron", sub: "Kansas Cavalry · Reorganized", ref: source[11]}
        ],
        body: [
          ["Eureka cavalrymen", "The separate infantry company converted to cavalry in 1916. It expanded to a squadron in July 1917. On 13 September Troop A became the division headquarters troop. Troops B, C and D joined the trains."]
        ],
        caption: "",
        rows: [
          {
            id: "hq-troop-troop",
            label: "HQ Troop",
            station: "Eureka · Kansas",
            group: "Wartime organization",
            info: description["hq-troop-troop"],
            history: "The Army detached Troop A from the 1st Kansas Squadron to serve directly with division headquarters.",
            stages: [
                {symbol: "KS.48.inf.co.2", year: "12 Apr 1916", title: "2nd Separate Company", sub: "Eureka · Kansas Infantry", ref: source[11]},
                {symbol: "KS.48.cav.co.A", year: "7 July 1916", title: "Troop A", sub: "Kansas Cavalry", ref: source[11]}
              ],
            ref: source[11]
          }
        ],
        links: [
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"],
          [source[11], "2nd Separate Company · 12 Apr 1916"]
        ]
      },
      "brigade-1": {
        name: "69th Infantry Brigade",
        origin: "1st Missouri Brigade",
        stages: [
          {symbol: "MO.48.hq.bde.1", year: "1917", title: "1st Missouri Brigade", sub: "Missouri National Guard", ref: source[1]},
          {symbol: "@brigade-1", year: "1918", title: "69th Infantry Brigade", sub: "35th Division", ref: source[0]},
          {symbol: "KS.48.inf.bde.69", year: "1922", title: "69th Infantry Brigade", sub: "Topeka · Kansas", ref: source[13]}
        ],
        body: [
          ["25 August 1917", "The 1st Missouri Brigade staff formed headquarters. The brigade combined four state infantry regiments in two new regiments. On 26 September 1918 the 69th led the divisional advance with a battalion of the 70th attached."],
          ["1918 organization", "137th Infantry, 138th Infantry and the 129th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[7], "Army War College · Meuse-Argonne"],
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[13], "69th Infantry Brigade · 1922"]
        ]
      },
      "137-inf": {
        name: "137th Infantry",
        origin: "1st Kansas Infantry",
        stages: [
          {symbol: "KS.38.inf.reg.1", year: "17 May 1879", title: "1st Kansas Infantry", sub: "Kansas Volunteer Militia", ref: source[3]},
          {symbol: "KS.45.inf.reg.20", year: "May 1898", title: "20th Kansas Volunteers", sub: "Federal muster · Topeka", ref: source[3]},
          {symbol: "KS.48.inf.reg.1+2", year: "1 Oct 1917", title: "1st and 2nd Kansas", sub: "Consolidation at Camp Doniphan", ref: source[3]},
          {symbol: "@137-inf", year: "1918", title: "137th Infantry", sub: "69th Infantry Brigade", ref: source[0]},
          {symbol: "KS.48.inf.reg.137", year: "1 May 1921", title: "137th Infantry", sub: "Horton · Kansas", ref: source[14]}
        ],
        body: [
          ["First Kansas", "The 1st Kansas returned to state service after its 1898–99 mobilization. It mustered at Fort Riley in June 1916 and entered the federal draft in August 1917. The 2nd Kansas, organized in 1880, joined it to form the 137th."],
          ["Return to Kansas", "The Manchuria brought the regiment back to New York in April 1919. Kansas restored the designation through consolidation with the 4th Infantry."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "137-inf-hq",
            label: "HQ Company",
            station: "137th Infantry",
            group: "Regimental companies",
            info: description["137-inf-hq"],
            stages: [
                {symbol: "@137-inf", year: "1918", title: "137th Infantry", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "137-inf-mg",
            label: "Machine Gun Company",
            station: "137th Infantry",
            group: "Regimental companies",
            info: description["137-inf-mg"],
            stages: [
                {symbol: "@137-inf", year: "1918", title: "137th Infantry", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "137-inf-supply",
            label: "Supply Company",
            station: "137th Infantry",
            group: "Regimental companies",
            info: description["137-inf-supply"],
            stages: [
                {symbol: "@137-inf", year: "1918", title: "137th Infantry", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-137-a",
            label: "Company A",
            station: "Camp Hoel · Kansas",
            group: "1st Battalion",
            info: description["1-137-a"],
            history: "The ambulance company history describes a July exercise with Company A, 1st Kansas. It later lists the future Company A of the 137th among the units in camp at Kansas City.",
            stages: [
                {symbol: "KS.48.inf.co.A.1", year: "4 July 1917", title: "Company A", sub: "1st Kansas · Kansas City", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "1-137-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@137-inf", year: "1918", title: "137th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@1-137-inf", year: "1918", title: "1st Battalion", sub: "137th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-137-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@137-inf", year: "1918", title: "137th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@1-137-inf", year: "1918", title: "1st Battalion", sub: "137th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-137-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@137-inf", year: "1918", title: "137th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@1-137-inf", year: "1918", title: "1st Battalion", sub: "137th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-137-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@137-inf", year: "1918", title: "137th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@2-137-inf", year: "1918", title: "2nd Battalion", sub: "137th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-137-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@137-inf", year: "1918", title: "137th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@2-137-inf", year: "1918", title: "2nd Battalion", sub: "137th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-137-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@137-inf", year: "1918", title: "137th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@2-137-inf", year: "1918", title: "2nd Battalion", sub: "137th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-137-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@137-inf", year: "1918", title: "137th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@2-137-inf", year: "1918", title: "2nd Battalion", sub: "137th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-137-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@137-inf", year: "1918", title: "137th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@3-137-inf", year: "1918", title: "3rd Battalion", sub: "137th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-137-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@137-inf", year: "1918", title: "137th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@3-137-inf", year: "1918", title: "3rd Battalion", sub: "137th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-137-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@137-inf", year: "1918", title: "137th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@3-137-inf", year: "1918", title: "3rd Battalion", sub: "137th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-137-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@137-inf", year: "1918", title: "137th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@3-137-inf", year: "1918", title: "3rd Battalion", sub: "137th Infantry", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["138-inf", "129-mg"],
        links: [
          [source[6], "Ambulance Company 139 · Company history"],
          [source[3], "Army lineage certificate · First Kansas"],
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"],
          [source[14], "137th Infantry · 1 May 1921"]
        ]
      },
      "138-inf": {
        name: "138th Infantry",
        origin: "1st and 5th Missouri",
        stages: [
          {symbol: "MO.48.inf.reg.1+5", year: "1917", title: "1st and 5th Missouri", sub: "Missouri National Guard", ref: source[1]},
          {symbol: "@138-inf", year: "1918", title: "138th Infantry", sub: "69th Infantry Brigade", ref: source[0]},
          {symbol: "MO.48.inf.reg.138", year: "1 Oct 1921", title: "138th Infantry", sub: "St. Louis · Missouri", ref: source[14]}
        ],
        body: [
          ["Two Missouri regiments", "The 1st and the newly raised 5th Missouri provided the infantry. Most infantry landed at Liverpool in May 1918, while Company F reached London on 25 May. The regiment demobilized at Camp Grant in May 1919. The postwar 1st Missouri took the 138th designation in 1921."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "138-inf-hq",
            label: "HQ Company",
            station: "138th Infantry",
            group: "Regimental companies",
            info: description["137-inf-hq"],
            stages: [
                {symbol: "@138-inf", year: "1918", title: "138th Infantry", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "138-inf-mg",
            label: "Machine Gun Company",
            station: "138th Infantry",
            group: "Regimental companies",
            info: description["137-inf-mg"],
            stages: [
                {symbol: "@138-inf", year: "1918", title: "138th Infantry", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "138-inf-supply",
            label: "Supply Company",
            station: "138th Infantry",
            group: "Regimental companies",
            info: description["137-inf-supply"],
            stages: [
                {symbol: "@138-inf", year: "1918", title: "138th Infantry", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-138-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@138-inf", year: "1918", title: "138th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@1-138-inf", year: "1918", title: "1st Battalion", sub: "138th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-138-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@138-inf", year: "1918", title: "138th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@1-138-inf", year: "1918", title: "1st Battalion", sub: "138th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-138-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@138-inf", year: "1918", title: "138th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@1-138-inf", year: "1918", title: "1st Battalion", sub: "138th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-138-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@138-inf", year: "1918", title: "138th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@1-138-inf", year: "1918", title: "1st Battalion", sub: "138th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-138-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@138-inf", year: "1918", title: "138th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@2-138-inf", year: "1918", title: "2nd Battalion", sub: "138th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-138-f",
            label: "Company F",
            station: "London · 25 May 1918",
            group: "2nd Battalion",
            info: description["1-137-a"],
            history: "The division movement record singles out Company F. Its soldiers landed in London after the rest of the infantry reached Liverpool.",
            stages: [
                {symbol: "MO.48.inf.co.F.138", year: "May 1918", title: "Company F", sub: "138th Infantry · Atlantic crossing", ref: source[9]}
              ],
            ref: source[9]
          },
          {
            id: "2-138-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@138-inf", year: "1918", title: "138th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@2-138-inf", year: "1918", title: "2nd Battalion", sub: "138th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-138-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@138-inf", year: "1918", title: "138th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@2-138-inf", year: "1918", title: "2nd Battalion", sub: "138th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-138-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@138-inf", year: "1918", title: "138th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@3-138-inf", year: "1918", title: "3rd Battalion", sub: "138th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-138-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@138-inf", year: "1918", title: "138th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@3-138-inf", year: "1918", title: "3rd Battalion", sub: "138th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-138-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@138-inf", year: "1918", title: "138th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@3-138-inf", year: "1918", title: "3rd Battalion", sub: "138th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-138-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@138-inf", year: "1918", title: "138th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@3-138-inf", year: "1918", title: "3rd Battalion", sub: "138th Infantry", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["137-inf", "129-mg"],
        links: [
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"],
          [source[14], "138th Infantry · 1 Oct 1921"]
        ]
      },
      "129-mg": {
        name: "129th Machine Gun Battalion",
        origin: "2nd Battalion",
        stages: [
          {symbol: "MO.48.inf.bn.2.2", year: "1917", title: "2nd Battalion", sub: "2nd Missouri Infantry", ref: source[1]},
          {symbol: "@129-mg", year: "1918", title: "129th Machine Gun Battalion", sub: "69th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Division of the 2nd Missouri", "The 2nd Battalion of the 2nd Missouri supplied the 129th Machine Gun Battalion under the 69th Infantry Brigade. The other battalions went to the 128th and 130th. The 129th served alongside the 137th and 138th Infantry."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "129-mg-a",
            label: "Company A",
            station: "129th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["137-inf-mg"],
            stages: [
                {symbol: "@129-mg", year: "1918", title: "129th Machine Gun Battalion", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "129-mg-b",
            label: "Company B",
            station: "129th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["137-inf-mg"],
            stages: [
                {symbol: "@129-mg", year: "1918", title: "129th Machine Gun Battalion", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "129-mg-c",
            label: "Company C",
            station: "129th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["137-inf-mg"],
            stages: [
                {symbol: "@129-mg", year: "1918", title: "129th Machine Gun Battalion", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "129-mg-d",
            label: "Company D",
            station: "129th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["137-inf-mg"],
            stages: [
                {symbol: "@129-mg", year: "1918", title: "129th Machine Gun Battalion", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["137-inf", "138-inf"],
        links: [
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "70th Infantry Brigade",
        origin: "1st Kansas Brigade",
        stages: [
          {symbol: "KS.48.hq.bde.1", year: "1917", title: "1st Kansas Brigade", sub: "Kansas National Guard", ref: source[1]},
          {symbol: "@brigade-2", year: "1918", title: "70th Infantry Brigade", sub: "35th Division", ref: source[0]},
          {symbol: "MO.48.inf.bde.70", year: "1920", title: "70th Infantry Brigade", sub: "Jefferson City · Missouri", ref: source[16]}
        ],
        body: [
          ["18 September 1917", "The 1st Kansas Brigade headquarters became the 70th. It drew its infantry from the 3rd Kansas and three Missouri regiments. On 27 September 1918 the brigade took over the advance as the 69th moved into support."],
          ["1918 organization", "139th Infantry, 140th Infantry and the 130th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[7], "Army War College · Meuse-Argonne"],
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[16], "70th Infantry Brigade · 1920"]
        ]
      },
      "139-inf": {
        name: "139th Infantry",
        origin: "3rd Kansas and 4th Missouri",
        stages: [
          {symbol: "KS+MO.48.inf.reg.3+4", year: "1917", title: "3rd Kansas and 4th Missouri", sub: "Two state infantry regiments", ref: source[1]},
          {symbol: "@139-inf", year: "1918", title: "139th Infantry", sub: "70th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Two states in one regiment", "The 139th consolidated the 3rd Kansas and 4th Missouri. The regimental change reached down to individual companies. Company A received Missouri men from Tarkio, while Hannibal’s Company E formed part of the new Company E."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "139-inf-hq",
            label: "HQ Company",
            station: "139th Infantry",
            group: "Regimental companies",
            info: description["137-inf-hq"],
            stages: [
                {symbol: "@139-inf", year: "1918", title: "139th Infantry", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "139-inf-mg",
            label: "Machine Gun Company",
            station: "139th Infantry",
            group: "Regimental companies",
            info: description["137-inf-mg"],
            stages: [
                {symbol: "@139-inf", year: "1918", title: "139th Infantry", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "139-inf-supply",
            label: "Supply Company",
            station: "139th Infantry",
            group: "Regimental companies",
            info: description["137-inf-supply"],
            stages: [
                {symbol: "@139-inf", year: "1918", title: "139th Infantry", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-139-a",
            label: "Company A",
            station: "Kansas and Missouri",
            group: "1st Battalion",
            info: description["1-137-a"],
            history: "Men from Tarkio, Missouri, many with Mexican border experience, joined the Kansas company when the Army enlarged it at Camp Doniphan.",
            stages: [
                {symbol: "KS.48.inf.co.A.3", year: "1917", title: "Company A", sub: "3rd Kansas Infantry", ref: source[17]}
              ],
            ref: source[17]
          },
          {
            id: "1-139-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@139-inf", year: "1918", title: "139th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@1-139-inf", year: "1918", title: "1st Battalion", sub: "139th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-139-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@139-inf", year: "1918", title: "139th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@1-139-inf", year: "1918", title: "1st Battalion", sub: "139th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-139-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@139-inf", year: "1918", title: "139th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@1-139-inf", year: "1918", title: "1st Battalion", sub: "139th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-139-e",
            label: "Company E",
            station: "Hannibal · Missouri",
            group: "2nd Battalion",
            info: description["1-137-a"],
            history: "The Hannibal company served under several letters before the Guard designated it Company E. It formed part of Company E, 139th Infantry on 1 October 1917.",
            stages: [
                {symbol: "MO.44.inf.co.F.4", year: "1896", title: "Company F", sub: "4th Missouri · Hannibal", ref: source[18]},
                {symbol: "MO.45.inf.co.F.4", year: "1898", title: "Company F", sub: "4th Missouri Volunteers", ref: source[18]},
                {symbol: "MO.46.inf.co.E.4", year: "Dec 1907", title: "Company E", sub: "4th Missouri Infantry", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "2-139-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@139-inf", year: "1918", title: "139th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@2-139-inf", year: "1918", title: "2nd Battalion", sub: "139th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-139-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@139-inf", year: "1918", title: "139th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@2-139-inf", year: "1918", title: "2nd Battalion", sub: "139th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-139-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@139-inf", year: "1918", title: "139th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@2-139-inf", year: "1918", title: "2nd Battalion", sub: "139th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-139-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@139-inf", year: "1918", title: "139th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@3-139-inf", year: "1918", title: "3rd Battalion", sub: "139th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-139-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@139-inf", year: "1918", title: "139th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@3-139-inf", year: "1918", title: "3rd Battalion", sub: "139th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-139-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@139-inf", year: "1918", title: "139th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@3-139-inf", year: "1918", title: "3rd Battalion", sub: "139th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-139-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@139-inf", year: "1918", title: "139th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@3-139-inf", year: "1918", title: "3rd Battalion", sub: "139th Infantry", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["140-inf", "130-mg"],
        links: [
          [source[17], "Kansas Historical Quarterly · Company A, Third Kansas"],
          [source[18], "Army lineage certificate · Hannibal company"],
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"]
        ]
      },
      "140-inf": {
        name: "140th Infantry",
        origin: "3rd and 6th Missouri",
        stages: [
          {symbol: "MO.48.inf.reg.3+6", year: "1917", title: "3rd and 6th Missouri", sub: "Missouri National Guard", ref: source[1]},
          {symbol: "@140-inf", year: "1918", title: "140th Infantry", sub: "70th Infantry Brigade", ref: source[0]},
          {symbol: "MO.48.inf.reg.140", year: "1 Oct 1921", title: "140th Infantry", sub: "Cape Girardeau · Missouri", ref: source[19]}
        ],
        body: [
          ["Two companies with the same letter", "The regiment combined the 3rd Missouri from Kansas City and the 6th Missouri. The Willow Springs account describes the merger of their two F companies. In 1921 the state restored the 140th designation by renumbering the postwar 6th."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "140-inf-hq",
            label: "HQ Company",
            station: "140th Infantry",
            group: "Regimental companies",
            info: description["137-inf-hq"],
            stages: [
                {symbol: "@140-inf", year: "1918", title: "140th Infantry", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "140-inf-mg",
            label: "Machine Gun Company",
            station: "140th Infantry",
            group: "Regimental companies",
            info: description["137-inf-mg"],
            stages: [
                {symbol: "@140-inf", year: "1918", title: "140th Infantry", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "140-inf-supply",
            label: "Supply Company",
            station: "140th Infantry",
            group: "Regimental companies",
            info: description["137-inf-supply"],
            stages: [
                {symbol: "@140-inf", year: "1918", title: "140th Infantry", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-140-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@140-inf", year: "1918", title: "140th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@1-140-inf", year: "1918", title: "1st Battalion", sub: "140th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-140-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@140-inf", year: "1918", title: "140th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@1-140-inf", year: "1918", title: "1st Battalion", sub: "140th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-140-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@140-inf", year: "1918", title: "140th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@1-140-inf", year: "1918", title: "1st Battalion", sub: "140th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "1-140-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@140-inf", year: "1918", title: "140th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@1-140-inf", year: "1918", title: "1st Battalion", sub: "140th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-140-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@140-inf", year: "1918", title: "140th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@2-140-inf", year: "1918", title: "2nd Battalion", sub: "140th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-140-f",
            label: "Company F",
            station: "Camp Doniphan",
            group: "2nd Battalion",
            info: description["1-137-a"],
            history: "Volunteer groups from Cabool and Willow Springs formed a single company under Walter Durnell. Their company combined with Company F of the 3rd Missouri at Camp Doniphan.",
            stages: [
                {symbol: "MO.48.inf.co.F.6", year: "4 June 1917", title: "Company F", sub: "6th Missouri · Cabool and Willow Springs", ref: source[20]},
                {symbol: "MO.48.inf.co.F.3+6", year: "1917", title: "Two F companies", sub: "3rd and 6th Missouri Infantry", ref: source[20]}
              ],
            ref: source[20]
          },
          {
            id: "2-140-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@140-inf", year: "1918", title: "140th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@2-140-inf", year: "1918", title: "2nd Battalion", sub: "140th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-140-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@140-inf", year: "1918", title: "140th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@2-140-inf", year: "1918", title: "2nd Battalion", sub: "140th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-140-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@140-inf", year: "1918", title: "140th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@3-140-inf", year: "1918", title: "3rd Battalion", sub: "140th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-140-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@140-inf", year: "1918", title: "140th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@3-140-inf", year: "1918", title: "3rd Battalion", sub: "140th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-140-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@140-inf", year: "1918", title: "140th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@3-140-inf", year: "1918", title: "3rd Battalion", sub: "140th Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "3-140-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-137-a"],
            stages: [
                {symbol: "@140-inf", year: "1918", title: "140th Infantry", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@3-140-inf", year: "1918", title: "3rd Battalion", sub: "140th Infantry", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["139-inf", "130-mg"],
        links: [
          [source[20], "Texas County, Missouri · History of Company F"],
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"],
          [source[19], "140th Infantry · 1 Oct 1921"]
        ]
      },
      "130-mg": {
        name: "130th Machine Gun Battalion",
        origin: "3rd Battalion",
        stages: [
          {symbol: "MO.48.inf.bn.3.2", year: "1917", title: "3rd Battalion", sub: "2nd Missouri Infantry", ref: source[1]},
          {symbol: "@130-mg", year: "1918", title: "130th Machine Gun Battalion", sub: "70th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Division of the 2nd Missouri", "The 3rd Battalion of the 2nd Missouri supplied the 130th Machine Gun Battalion under the 70th Infantry Brigade. The new battalion served alongside the 139th and 140th Infantry in the second brigade. Its former regiment’s support companies went into the trench mortar battery."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "130-mg-a",
            label: "Company A",
            station: "130th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["137-inf-mg"],
            stages: [
                {symbol: "@130-mg", year: "1918", title: "130th Machine Gun Battalion", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "130-mg-b",
            label: "Company B",
            station: "130th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["137-inf-mg"],
            stages: [
                {symbol: "@130-mg", year: "1918", title: "130th Machine Gun Battalion", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "130-mg-c",
            label: "Company C",
            station: "130th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["137-inf-mg"],
            stages: [
                {symbol: "@130-mg", year: "1918", title: "130th Machine Gun Battalion", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "130-mg-d",
            label: "Company D",
            station: "130th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["137-inf-mg"],
            stages: [
                {symbol: "@130-mg", year: "1918", title: "130th Machine Gun Battalion", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["139-inf", "140-inf"],
        links: [
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "60th Field Artillery Brigade",
        origin: "Camp Doniphan · Fort Sill, Oklahoma",
        stages: [
          {symbol: "KS+MO.48.art.bde.60", year: "22 Sept 1917", title: "60th Field Artillery Brigade", sub: "Camp Doniphan · Fort Sill, Oklahoma", ref: source[9]},
          {symbol: "@artillery", year: "1918", title: "60th Field Artillery Brigade", sub: "35th Division", ref: source[0]}
        ],
        body: [
          ["Training on French guns", "Two Missouri regiments and one Kansas regiment formed the brigade. The artillery and ammunition train went to Angers in June 1918 and to Coëtquidan in July. They rejoined the division on 15 August."],
          ["1918 organization", "128th Field Artillery, 129th Field Artillery, 130th Field Artillery and the 110th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[21], "Army War College · Artillery training"],
          [source[7], "Army War College · Meuse-Argonne"],
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"]
        ]
      },
      "128-fa": {
        name: "128th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "MO.48.art.reg.1", year: "29 June 1917", title: "1st Missouri Field Artillery", sub: "New and existing Guard units", ref: source[22]},
          {symbol: "@128-fa", year: "1918", title: "128th Field Artillery", sub: "75 mm guns · 60th Field Artillery Brigade", ref: source[0]},
          {symbol: "MO.48.art.reg.128", year: "21 Apr 1923", title: "128th Field Artillery", sub: "Headquarters · Columbia, Missouri", ref: source[22]}
        ],
        body: [
          ["Missouri’s first regiment", "The Army renamed the 1st Missouri Field Artillery on 1 October 1917. The War Department also lists Troop B of the Missouri Cavalry as a contributor. Missouri restored the 128th designation in October 1921."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "128-fa-hq",
            label: "HQ Company",
            station: "128th Field Artillery",
            group: "Regimental companies",
            info: description["128-fa-hq"],
            stages: [
                {symbol: "@128-fa", year: "1918", title: "128th Field Artillery", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "128-fa-supply",
            label: "Supply Company",
            station: "128th Field Artillery",
            group: "Regimental companies",
            info: description["128-fa-supply"],
            stages: [
                {symbol: "@128-fa", year: "1918", title: "128th Field Artillery", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "1-128-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-128-fa-a"],
            stages: [
                {symbol: "@128-fa", year: "1918", title: "128th Field Artillery", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@1-128-fa", year: "1918", title: "1st Battalion", sub: "128th Field Artillery", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "1-128-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-128-fa-a"],
            stages: [
                {symbol: "@128-fa", year: "1918", title: "128th Field Artillery", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@1-128-fa", year: "1918", title: "1st Battalion", sub: "128th Field Artillery", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "1-128-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-128-fa-a"],
            stages: [
                {symbol: "@128-fa", year: "1918", title: "128th Field Artillery", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@1-128-fa", year: "1918", title: "1st Battalion", sub: "128th Field Artillery", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "2-128-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-128-fa-a"],
            stages: [
                {symbol: "@128-fa", year: "1918", title: "128th Field Artillery", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@2-128-fa", year: "1918", title: "2nd Battalion", sub: "128th Field Artillery", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "2-128-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-128-fa-a"],
            stages: [
                {symbol: "@128-fa", year: "1918", title: "128th Field Artillery", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@2-128-fa", year: "1918", title: "2nd Battalion", sub: "128th Field Artillery", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "2-128-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-128-fa-a"],
            stages: [
                {symbol: "@128-fa", year: "1918", title: "128th Field Artillery", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@2-128-fa", year: "1918", title: "2nd Battalion", sub: "128th Field Artillery", ref: source[0]}
              ],
            ref: source[23]
          }
        ],
        related: ["129-fa", "130-fa", "110-mortar"],
        links: [
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[23], "AEF organization tables · 1918"],
          [source[22], "1st Missouri Field Artillery · 29 June 1917"]
        ]
      },
      "129-fa": {
        name: "129th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "MO.36.inf.co", year: "1866", title: "Kansas City Guards", sub: "Missouri militia", ref: source[24]},
          {symbol: "MO.38.art.co", year: "1887", title: "Kansas City Light Battery", sub: "Missouri National Guard", ref: source[24]},
          {symbol: "MO.48.art.reg.2", year: "29 June 1917", title: "2nd Missouri Field Artillery", sub: "Expanded from 1st Separate Battalion", ref: source[24]},
          {symbol: "@129-fa", year: "1918", title: "129th Field Artillery", sub: "75 mm guns · 60th Field Artillery Brigade", ref: source[0]},
          {symbol: "MO.48.art.bn.129", year: "20 Oct 1947", title: "129th Field Artillery Battalion", sub: "Maryville · Missouri", ref: source[25]}
        ],
        body: [
          ["A Missouri artillery line", "The Kansas City Guards disbanded in 1873. The state reconstituted the line as artillery in 1887. Battery B joined A and C in the separate battalion in 1915. The expanded regiment became the 129th on 1 October 1917."],
          ["Battery letters", "Kansas City’s original Battery D became Battery A on 6 June 1917. A later Battery D served under Harry Truman in France. His service with Batteries B and F belongs to his personal record."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "129-fa-hq",
            label: "HQ Company",
            station: "129th Field Artillery",
            group: "Regimental companies",
            info: description["128-fa-hq"],
            stages: [
                {symbol: "@129-fa", year: "1918", title: "129th Field Artillery", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "129-fa-supply",
            label: "Supply Company",
            station: "129th Field Artillery",
            group: "Regimental companies",
            info: description["128-fa-supply"],
            stages: [
                {symbol: "@129-fa", year: "1918", title: "129th Field Artillery", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "1-129-fa-a",
            label: "Battery A",
            station: "Kansas City · Missouri",
            group: "1st Battalion",
            info: description["1-128-fa-a"],
            history: "The old St. Louis Battery A left the battalion. The newly organized Kansas City Battery D took its letter one day after the new battery formed.",
            stages: [
                {symbol: "MO.48.art.co.D", year: "5 June 1917", title: "Battery D", sub: "Kansas City · Missouri", ref: source[24]},
                {symbol: "MO.48.art.co.A.1", year: "6 June 1917", title: "Battery A", sub: "1st Separate Battalion", ref: source[24]}
              ],
            ref: source[24]
          },
          {
            id: "1-129-fa-b",
            label: "Battery B",
            station: "Kansas City · Missouri",
            group: "1st Battalion",
            info: description["1-128-fa-a"],
            history: "The battery first received the B designation in 1888. It disbanded in 1899 and returned in 1905. Harry Truman enlisted in the reconstituted battery that June.",
            stages: [
                {symbol: "MO.38.art.co", year: "1887", title: "Kansas City Light Battery", sub: "Missouri National Guard", ref: source[24]},
                {symbol: "MO.45.art.co.B", year: "June 1905", title: "Battery B", sub: "Reconstituted at Kansas City", ref: source[24]},
                {symbol: "MO.48.art.co.B.1", year: "1915", title: "Battery B", sub: "1st Separate Battalion", ref: source[24]}
              ],
            ref: source[24]
          },
          {
            id: "1-129-fa-c",
            label: "Battery C",
            station: "Independence · Missouri",
            group: "1st Battalion",
            info: description["1-128-fa-a"],
            history: "The Independence company left the infantry for artillery in 1914. It joined the separate artillery battalion the following February.",
            stages: [
                {symbol: "MO.38.inf.co.F.3", year: "1886", title: "Company F", sub: "3rd Missouri · Independence", ref: source[25]},
                {symbol: "MO.45.inf.co.F.3", year: "1898", title: "Company F", sub: "3rd Missouri Volunteers", ref: source[25]},
                {symbol: "MO.48.art.co.C", year: "23 Nov 1914", title: "Battery C", sub: "Missouri Field Artillery", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "2-129-fa-d",
            label: "Battery D",
            station: "Capt. Harry S. Truman",
            group: "2nd Battalion",
            info: description["1-128-fa-a"],
            history: "Truman took command on 11 July 1918 after attending artillery school in France. The battery remained in action through the Armistice.",
            stages: [
                {symbol: "MO.48.art.co.D.129", year: "1917", title: "Battery D", sub: "Kansas City · Missouri", ref: source[4]}
              ],
            ref: source[4]
          },
          {
            id: "2-129-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-128-fa-a"],
            stages: [
                {symbol: "@129-fa", year: "1918", title: "129th Field Artillery", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@2-129-fa", year: "1918", title: "2nd Battalion", sub: "129th Field Artillery", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "2-129-fa-f",
            label: "Battery F",
            station: "Missouri Guard",
            group: "2nd Battalion",
            info: description["1-128-fa-a"],
            history: "The men elected Harry Truman first lieutenant when Battery F organized. He later commanded Battery D.",
            stages: [
                {symbol: "MO.48.art.co.F", year: "22 May 1917", title: "Battery F", sub: "Missouri National Guard", ref: source[4]}
              ],
            ref: source[4]
          }
        ],
        related: ["128-fa", "130-fa", "110-mortar"],
        links: [
          [source[4], "Truman Library · Battery D and its commander"],
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[23], "AEF organization tables · 1918"],
          [source[24], "Kansas City Guards · 1866"],
          [source[25], "129th Field Artillery Battalion · 20 Oct 1947"]
        ]
      },
      "130-fa": {
        name: "130th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "KS.48.art.reg.1", year: "5 May 1917", title: "1st Kansas Field Artillery", sub: "Eastern Kansas", ref: source[26]},
          {symbol: "KS.48.art.reg.130", year: "1 Oct 1917", title: "130th Field Artillery", sub: "Camp Doniphan · Fort Sill, Oklahoma", ref: source[26]},
          {symbol: "@130-fa", year: "1918", title: "130th Field Artillery", sub: "155 mm howitzers · 60th Field Artillery Brigade", ref: source[0]},
          {symbol: "KS.48.art.reg.130", year: "18 Apr 1922", title: "130th Field Artillery", sub: "Topeka · Kansas", ref: source[26]}
        ],
        body: [
          ["Topeka headquarters", "The regiment grew from new and existing Kansas units. Headquarters received recognition on 13 July 1917. The six batteries trained on heavy howitzers in the 60th Brigade. The regiment demobilized on 11 May 1919 at Camp Funston."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "130-fa-hq",
            label: "HQ Company",
            station: "Topeka · Kansas",
            group: "Regimental companies",
            info: description["128-fa-hq"],
            history: "The Kansas roster lists Headquarters Company at Topeka under Capt. Arthur M. Mills.",
            stages: [
                {symbol: "KS.48.hq.co..1", year: "5 Aug 1917", title: "Headquarters Company", sub: "1st Kansas · Topeka", ref: source[5]}
              ],
            ref: source[5]
          },
          {
            id: "130-fa-supply",
            label: "Supply Company",
            station: "Topeka · Kansas",
            group: "Regimental companies",
            info: description["128-fa-supply"],
            history: "The Kansas roster lists Supply Company at Topeka under Capt. Thomas A. Mayhew.",
            stages: [
                {symbol: "KS.48.sup.co..1", year: "5 Aug 1917", title: "Supply Company", sub: "1st Kansas · Topeka", ref: source[5]}
              ],
            ref: source[5]
          },
          {
            id: "1-130-fa-a",
            label: "Battery A",
            station: "Topeka · Kansas",
            group: "1st Battalion",
            info: description["1-130-fa-a"],
            history: "The Kansas roster lists Battery A at Topeka under Capt. William P. McLean. Battery A served on the Rio Grande in 1916 before the regiment formed.",
            stages: [
                {symbol: "KS.48.art.co.A", year: "1916", title: "Battery A", sub: "Eagle Pass · Texas", ref: source[27]},
                {symbol: "KS.48.art.co.A.1", year: "5 Aug 1917", title: "Battery A", sub: "1st Kansas · Topeka", ref: source[5]}
              ],
            ref: source[5]
          },
          {
            id: "1-130-fa-b",
            label: "Battery B",
            station: "Lawrence · Kansas",
            group: "1st Battalion",
            info: description["1-130-fa-a"],
            history: "The Kansas roster lists Battery B at Lawrence under Capt. John S. Amick.",
            stages: [
                {symbol: "KS.48.art.co.B.1", year: "5 Aug 1917", title: "Battery B", sub: "1st Kansas · Lawrence", ref: source[5]}
              ],
            ref: source[5]
          },
          {
            id: "2-130-fa-c",
            label: "Battery C",
            station: "Pittsburg · Kansas",
            group: "2nd Battalion",
            info: description["1-130-fa-a"],
            history: "The Kansas roster lists Battery C at Pittsburg under Capt. James C. Hughes.",
            stages: [
                {symbol: "KS.48.art.co.C.1", year: "5 Aug 1917", title: "Battery C", sub: "1st Kansas · Pittsburg", ref: source[5]}
              ],
            ref: source[5]
          },
          {
            id: "2-130-fa-d",
            label: "Battery D",
            station: "Pittsburg · Kansas",
            group: "2nd Battalion",
            info: description["1-130-fa-a"],
            history: "The Kansas roster lists Battery D at Pittsburg under Capt. William H. Brody.",
            stages: [
                {symbol: "KS.48.art.co.D.1", year: "5 Aug 1917", title: "Battery D", sub: "1st Kansas · Pittsburg", ref: source[5]}
              ],
            ref: source[5]
          },
          {
            id: "3-130-fa-e",
            label: "Battery E",
            station: "Kansas City · Kansas",
            group: "3rd Battalion",
            info: description["1-130-fa-a"],
            history: "The Kansas roster lists Battery E at Kansas City under Capt. Phil S. Hoyt.",
            stages: [
                {symbol: "KS.48.art.co.E.1", year: "5 Aug 1917", title: "Battery E", sub: "1st Kansas · Kansas City", ref: source[5]}
              ],
            ref: source[5]
          },
          {
            id: "3-130-fa-f",
            label: "Battery F",
            station: "Wichita · Kansas",
            group: "3rd Battalion",
            info: description["1-130-fa-a"],
            history: "The Kansas roster lists Battery F at Wichita under Capt. B. E. Sauers. The Wichita battery organized last and left for Camp Doniphan first, on 26 August.",
            stages: [
                {symbol: "KS.48.art.co.F.1", year: "5 Aug 1917", title: "Battery F", sub: "1st Kansas · Wichita", ref: source[5]}
              ],
            ref: source[5]
          }
        ],
        related: ["128-fa", "129-fa", "110-mortar"],
        links: [
          [source[5], "Kansas artillery history · Officer and station roster"],
          [source[27], "My Story of the 130th Field Artillery · Topeka volunteers"],
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[23], "AEF organization tables · 1918"],
          [source[26], "1st Kansas Field Artillery · 5 May 1917"]
        ]
      },
      "110-mortar": {
        name: "110th Trench Mortar Battery",
        origin: "Supply and Headquarters Companies",
        stages: [
          {symbol: "MO.48.inf.co..2", year: "1917", title: "Supply and Headquarters Companies", sub: "2nd Missouri Infantry", ref: source[1]},
          {symbol: "@110-mortar", year: "1918", title: "110th Trench Mortar Battery", sub: "60th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["From infantry support to mortars", "The two support companies of the 2nd Missouri formed the brigade’s trench mortar battery. The regiment’s three infantry battalions supplied the division’s machine gun battalions."]
        ],
        caption: "",
        rows: [
          {
            id: "110-mortar-battery",
            label: "Mortar Battery",
            station: "Missouri National Guard",
            group: "Wartime organization",
            info: description["110-mortar-battery"],
            history: "The War Department names both companies as the source of the battery.",
            stages: [
                {symbol: "MO.48.inf.co..2", year: "1917", title: "Supply and Headquarters Companies", sub: "2nd Missouri Infantry", ref: source[1]}
              ],
            ref: source[1]
          }
        ],
        related: ["128-fa", "129-fa", "130-fa"],
        links: [
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[23], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "35th Division",
        stages: [
          {symbol: "KS+MO.48.inf.div.35", year: "Aug 1917", title: "35th Division", sub: "Camp Doniphan · Fort Sill, Oklahoma", ref: source[9]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "35th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Direct assignments", "The 128th Machine Gun Battalion came from Missouri, the signal battalion from Kansas and the engineers from both. They served the division directly."]
        ],
        rows: [],
        links: [
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"]
        ]
      },
      "128-mg": {
        name: "128th Machine Gun Battalion",
        origin: "1st Battalion",
        stages: [
          {symbol: "MO.48.inf.bn.1.2", year: "1917", title: "1st Battalion", sub: "2nd Missouri Infantry", ref: source[1]},
          {symbol: "@128-mg", year: "1918", title: "128th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Division of the 2nd Missouri", "The 1st Battalion of the 2nd Missouri supplied the 128th Machine Gun Battalion under division headquarters. The old regiment’s machine gun company also contributed to the divisional battalion."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "128-mg-a",
            label: "Company A",
            station: "128th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["128-mg-a"],
            stages: [
                {symbol: "@128-mg", year: "1918", title: "128th Machine Gun Battalion", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "128-mg-b",
            label: "Company B",
            station: "128th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["128-mg-a"],
            stages: [
                {symbol: "@128-mg", year: "1918", title: "128th Machine Gun Battalion", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[15]
          }
        ],
        related: ["110-eng", "110-sig"],
        links: [
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[15], "AEF organization tables · 1918"]
        ]
      },
      "110-eng": {
        name: "110th Engineers",
        origin: "Two engineer battalions",
        stages: [
          {symbol: "KS+MO.48.eng.bn.1", year: "1917", title: "Two engineer battalions", sub: "1st Kansas and 1st Missouri Engineers", ref: source[1]},
          {symbol: "@110-eng", year: "1918", title: "110th Engineers", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Engineers from both states", "The two state engineer battalions formed the regiment. The engineers and train sailed on 2 May 1918 and landed at Brest on 10 May. They returned to Brest for Services of Supply duties in February 1919."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-110-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-110-eng-a"],
            stages: [
                {symbol: "@110-eng", year: "1918", title: "110th Engineers", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@1-110-eng", year: "1918", title: "1st Battalion", sub: "110th Engineers", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-110-eng-b",
            label: "Company B",
            station: "Kansas City · Kansas",
            group: "1st Battalion",
            info: description["1-110-eng-a"],
            history: "The history of Ambulance Company 139 identifies the men who became engineer Company B among its neighbors at Camp Hoel. It records their location without specifying an earlier letter.",
            stages: [
                {symbol: "KS.48.eng.unit", year: "Aug 1917", title: "Engineer volunteers", sub: "Camp Hoel · Kansas City", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "1-110-eng-c",
            label: "Company C",
            station: "Kansas City · Kansas",
            group: "1st Battalion",
            info: description["1-110-eng-a"],
            history: "The history of Ambulance Company 139 identifies the men who became engineer Company C among its neighbors at Camp Hoel. It records their location without specifying an earlier letter.",
            stages: [
                {symbol: "KS.48.eng.unit", year: "Aug 1917", title: "Engineer volunteers", sub: "Camp Hoel · Kansas City", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "2-110-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-110-eng-a"],
            stages: [
                {symbol: "@110-eng", year: "1918", title: "110th Engineers", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@2-110-eng", year: "1918", title: "2nd Battalion", sub: "110th Engineers", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-110-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-110-eng-a"],
            stages: [
                {symbol: "@110-eng", year: "1918", title: "110th Engineers", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@2-110-eng", year: "1918", title: "2nd Battalion", sub: "110th Engineers", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-110-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-110-eng-a"],
            stages: [
                {symbol: "@110-eng", year: "1918", title: "110th Engineers", sub: "Parent unit · 35th Division", ref: source[0]},
                {symbol: "@2-110-eng", year: "1918", title: "2nd Battalion", sub: "110th Engineers", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["110-eng-train"],
        links: [
          [source[6], "Ambulance Company 139 · Company history"],
          [source[28], "Army War College · Return from France"],
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "110-sig": {
        name: "110th Field Signal Battalion",
        origin: "Kansas Signal Troops",
        stages: [
          {symbol: "KS.48.sig.bn", year: "1917", title: "Kansas Signal Troops", sub: "National Guard battalion", ref: source[1]},
          {symbol: "@110-sig", year: "1918", title: "110th Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Separate sailing", "The Kansas signal battalion became the 110th. It sailed in the May 1918 movement with artillery and train units after the infantry had crossed. The battalion provided radio, wire and outpost communications."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "110-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["110-sig-a"],
            stages: [
                {symbol: "@110-sig", year: "1918", title: "110th Field Signal Battalion", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "110-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["110-sig-b"],
            stages: [
                {symbol: "@110-sig", year: "1918", title: "110th Field Signal Battalion", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "110-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["110-sig-c"],
            stages: [
                {symbol: "@110-sig", year: "1918", title: "110th Field Signal Battalion", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["128-mg", "110-eng"],
        links: [
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "35th Division",
        stages: [
          {symbol: "KS+MO.48.inf.div.35", year: "Aug 1917", title: "35th Division", sub: "Camp Doniphan · Fort Sill, Oklahoma", ref: source[9]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "35th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Separate state and national sources", "Kansas supplied cavalry and engineer transport. Missouri furnished its supply train. Both states provided medical units. National Army men staffed the ammunition train."]
        ],
        rows: [],
        links: [
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"]
        ]
      },
      "110-mp": {
        name: "110th Train Headquarters and Military Police",
        origin: "2nd Separate Company",
        stages: [
          {symbol: "KS.48.inf.co.2", year: "12 Apr 1916", title: "2nd Separate Company", sub: "Eureka · Kansas Infantry", ref: source[11]},
          {symbol: "KS.48.cav.bn.1", year: "24 July 1917", title: "1st Squadron", sub: "Kansas Cavalry", ref: source[11]},
          {symbol: "KS.48.cav.co.BCD.1", year: "13 Sept 1917", title: "Troops B, C and D", sub: "1st Kansas Cavalry", ref: source[1]},
          {symbol: "@110-mp", year: "1918", title: "110th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]},
          {symbol: "KS.48.cav.bn.1", year: "27 Sept 1919", title: "1st Squadron", sub: "Kansas Cavalry · Reorganized", ref: source[11]}
        ],
        body: [
          ["The squadron divides", "Troop A became the division headquarters troop. On 26 October 1918 the combined train headquarters and police organization split into 110th Train Headquarters and the 35th Military Police Company. The Kansas cavalry reorganized in 1919."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "110-mp-1",
            label: "1st MP Company",
            station: "110th Train Headquarters and Military Police",
            group: "Military police",
            info: description["110-mp-1"],
            stages: [
                {symbol: "@110-mp", year: "1918", title: "110th Train Headquarters and Military Police", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "110-mp-2",
            label: "2nd MP Company",
            station: "110th Train Headquarters and Military Police",
            group: "Military police",
            info: description["110-mp-1"],
            stages: [
                {symbol: "@110-mp", year: "1918", title: "110th Train Headquarters and Military Police", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        links: [
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"],
          [source[11], "2nd Separate Company · 12 Apr 1916"]
        ]
      },
      "110-ammo": {
        name: "110th Ammunition Train",
        origin: "National Army personnel",
        stages: [
          {symbol: "US.48.ammo.unit", year: "1917", title: "National Army personnel", sub: "Men assigned to the ammunition train", ref: source[1]},
          {symbol: "@110-ammo", year: "1918", title: "110th Ammunition Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["A national draft contingent", "The War Department records National Army men as the source of this train. It trained alongside the 60th Field Artillery Brigade in France and rejoined the division in August."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "110-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["110-ammo-a"],
            stages: [
                {symbol: "@110-ammo", year: "1918", title: "110th Ammunition Train", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "110-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["110-ammo-a"],
            stages: [
                {symbol: "@110-ammo", year: "1918", title: "110th Ammunition Train", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "110-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["110-ammo-a"],
            stages: [
                {symbol: "@110-ammo", year: "1918", title: "110th Ammunition Train", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "110-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["110-ammo-a"],
            stages: [
                {symbol: "@110-ammo", year: "1918", title: "110th Ammunition Train", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "110-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["110-ammo-e"],
            stages: [
                {symbol: "@110-ammo", year: "1918", title: "110th Ammunition Train", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "110-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["110-ammo-e"],
            stages: [
                {symbol: "@110-ammo", year: "1918", title: "110th Ammunition Train", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "110-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["110-ammo-g"],
            stages: [
                {symbol: "@110-ammo", year: "1918", title: "110th Ammunition Train", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        links: [
          [source[21], "Army War College · Ammunition training"],
          [source[7], "Army War College · Meuse-Argonne"],
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "110-supply": {
        name: "110th Supply Train",
        origin: "Missouri Supply Train",
        stages: [
          {symbol: "MO.48.sup.unit", year: "1917", title: "Missouri Supply Train", sub: "Missouri National Guard", ref: source[1]},
          {symbol: "@110-supply", year: "1918", title: "110th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Motor transport", "Missouri’s train supplied the division’s truck companies. It crossed with the artillery and supporting trains in May 1918. The War Department table identifies the train as a whole."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "110-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["110-supply-a"],
            stages: [
                {symbol: "@110-supply", year: "1918", title: "110th Supply Train", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "110-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["110-supply-a"],
            stages: [
                {symbol: "@110-supply", year: "1918", title: "110th Supply Train", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "110-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["110-supply-a"],
            stages: [
                {symbol: "@110-supply", year: "1918", title: "110th Supply Train", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "110-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["110-supply-a"],
            stages: [
                {symbol: "@110-supply", year: "1918", title: "110th Supply Train", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "110-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["110-supply-a"],
            stages: [
                {symbol: "@110-supply", year: "1918", title: "110th Supply Train", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "110-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["110-supply-a"],
            stages: [
                {symbol: "@110-supply", year: "1918", title: "110th Supply Train", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        links: [
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "110-eng-train": {
        name: "110th Engineer Train",
        origin: "Kansas Engineer Train",
        stages: [
          {symbol: "KS.48.eng.unit", year: "1917", title: "Kansas Engineer Train", sub: "Kansas National Guard", ref: source[1]},
          {symbol: "@110-eng-train", year: "1918", title: "110th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["With the 110th Engineers", "The train came from Kansas even though both states contributed to the engineer regiment. It sailed with the engineers and later worked with them at Brest."]
        ],
        caption: "",
        rows: [
          {
            id: "110-eng-train-train",
            label: "Engineer Train",
            station: "Kansas National Guard",
            group: "Wartime organization",
            info: description["110-eng-train-train"],
            history: "The Kansas Engineer Train continued as the 110th Engineer Train.",
            stages: [
                {symbol: "KS.48.eng.unit", year: "1917", title: "Kansas Engineer Train", sub: "Kansas National Guard", ref: source[1]}
              ],
            ref: source[1]
          }
        ],
        related: ["110-eng"],
        links: [
          [source[28], "Army War College · Return from France"],
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "110-san": {
        name: "110th Sanitary Train",
        origin: "Kansas and Missouri medical units",
        stages: [
          {symbol: "KS+MO.48.med.unit", year: "1917", title: "Kansas and Missouri medical units", sub: "Four ambulance companies and four hospitals", ref: source[1]},
          {symbol: "@110-san", year: "1918", title: "110th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Eight Guard units", "Each state contributed ambulance companies 1 and 2 and field hospitals 1 and 2. The account of Ambulance Company 139 describes how the companies shared work at Cheppy and Charpentry in September 1918."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 140 used animal transport. Field Hospital 140 illustrates the matching wagon unit. Its transport assignment is an estimate."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "110-san-amb-137",
            label: "Ambulance Co. 137",
            station: "Charpentry",
            group: "Ambulance companies",
            info: description["110-san-amb-137"],
            history: "The 139th’s history records the arrival of the 137th at Charpentry with dressing supplies.",
            stages: [
                {symbol: "US.48.med.unit.110", year: "Sept 1918", title: "110th Sanitary Train", sub: "Parent organization · Meuse-Argonne", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "110-san-amb-138",
            label: "Ambulance Co. 138",
            station: "Cheppy",
            group: "Ambulance companies",
            info: description["110-san-amb-137"],
            history: "The 138th moved the triage station to Cheppy during the advance.",
            stages: [
                {symbol: "US.48.med.unit.110", year: "Sept 1918", title: "110th Sanitary Train", sub: "Parent organization · Meuse-Argonne", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "110-san-amb-139",
            label: "Ambulance Co. 139",
            station: "Kansas City",
            group: "Ambulance companies",
            info: description["110-san-amb-137"],
            history: "Dr. Edwin Tenney organized Kansas Ambulance Company No. 2 at Kansas City. The company mustered into the state Guard on 30 April.",
            stages: [
                {symbol: "KS.48.med.co.2", year: "30 Apr 1917", title: "Ambulance Company No. 2", sub: "Kansas National Guard", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "110-san-amb-140",
            label: "Ambulance Co. 140",
            station: "Camp Hoel",
            group: "Ambulance companies",
            info: description["110-san-amb-140"],
            history: "The 140th shared Camp Hoel with the 139th in August 1917. It later sent mule-drawn ambulances to the dressing station at Cheppy.",
            stages: [
                {symbol: "KS.48.med.unit", year: "Aug 1917", title: "Ambulance volunteers", sub: "Camp Hoel · Kansas", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "110-hosp-fh-137",
            label: "Field Hospital 137",
            station: "110th Sanitary Train",
            group: "Field hospitals",
            info: description["110-hosp-fh-137"],
            stages: [
                {symbol: "@110-san", year: "1918", title: "110th Sanitary Train", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "110-hosp-fh-138",
            label: "Field Hospital 138",
            station: "110th Sanitary Train",
            group: "Field hospitals",
            info: description["110-hosp-fh-137"],
            stages: [
                {symbol: "@110-san", year: "1918", title: "110th Sanitary Train", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "110-hosp-fh-139",
            label: "Field Hospital 139",
            station: "110th Sanitary Train",
            group: "Field hospitals",
            info: description["110-hosp-fh-137"],
            stages: [
                {symbol: "@110-san", year: "1918", title: "110th Sanitary Train", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "110-hosp-fh-140",
            label: "Field Hospital 140",
            station: "110th Sanitary Train",
            group: "Field hospitals",
            info: description["110-hosp-fh-140"],
            stages: [
                {symbol: "@110-san", year: "1918", title: "110th Sanitary Train", sub: "Parent unit · 35th Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        links: [
          [source[6], "Ambulance Company 139 · Company history"],
          [source[1], "War Department · 35th Division reorganization, 7 December 1917"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"],
          [source[29], "Army Medical Department · Sanitary train organization, chapter IV"],
          [source[30], "Army Medical Department · Medical units of the 35th Division"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[31]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[31]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[31]}
              ],
            ref: source[31]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[31], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
