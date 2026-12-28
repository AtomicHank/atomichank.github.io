// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=205",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=207",
    /* 2 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=209",
    /* 3 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=211",
    /* 4 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-1.pdf",
    /* 5 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-2.pdf",
    /* 6 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-3.pdf",
    /* 7 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-4.pdf",
    /* 8 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-5.pdf",
    /* 9 */ "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/M%20Pdf/cmhPub_60-9-1.pdf?ver=L4ig3OF_uZv503ubdd5hoA%3D%3D#page=149",
    /* 10 */ "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/S%20PDF/signal-corps.pdf#page=408",
    /* 11 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 12 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=258",
    /* 13 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 14 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=345",
    /* 15 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-2.pdf#page=11",
    /* 16 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=450",
    /* 17 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 18 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-2.pdf#page=33",
    /* 19 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-2.pdf#page=35",
    /* 20 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-2.pdf#page=53",
    /* 21 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-2.pdf#page=55",
    /* 22 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-2.pdf#page=57",
    /* 23 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-2.pdf#page=60",
    /* 24 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-3.pdf#page=2",
    /* 25 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-2.pdf#page=93",
    /* 26 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-2.pdf#page=81",
    /* 27 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-2.pdf#page=83",
    /* 28 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=346",
    /* 29 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-3.pdf#page=7",
    /* 30 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-3.pdf#page=12",
    /* 31 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=451",
    /* 32 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-3.pdf#page=18",
    /* 33 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-3.pdf#page=30",
    /* 34 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-3.pdf#page=90",
    /* 35 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-4.pdf#page=11",
    /* 36 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 37 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-4.pdf#page=26",
    /* 38 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-4.pdf#page=35",
    /* 39 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=426",
    /* 40 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-5.pdf#page=156",
    /* 41 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-4.pdf#page=53",
    /* 42 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-5.pdf#page=53",
    /* 43 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-4.pdf#page=82",
    /* 44 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-5.pdf#page=2",
    /* 45 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-5.pdf#page=12",
    /* 46 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-5.pdf#page=14",
    /* 47 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-1.pdf#page=61",
    /* 48 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-1.pdf#page=77",
    /* 49 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-1.pdf#page=44",
    /* 50 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-1.pdf#page=94",
    /* 51 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-1.pdf#page=101",
    /* 52 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-2.pdf#page=4",
    /* 53 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Illinois-1940-Part-2.pdf#page=6",
    /* 54 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 55 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "129-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "129-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "129-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-129-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "122-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "122-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-122-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-123-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "108-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "122-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-108-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "108-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "108-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "108-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "108-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "108-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "108-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "108-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "108-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "108-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "108-san-amb-129": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "108-san-amb-132": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "108-hosp-fh-129": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "108-hosp-fh-132": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 33,
    name: "33rd Division",
    subtitle: "Prairie Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "65th Infantry Brigade", ["129-inf", "130-inf", "123-mg"]],
        ["brigade-2", "66th Infantry Brigade", ["131-inf", "132-inf", "124-mg"]],
        ["artillery", "58th Field Artillery Brigade", ["122-fa", "123-fa", "124-fa", "108-mortar"]],
        ["troop-title", "Division troops", ["122-mg", "108-eng", "108-sig"]],
        ["trains", "Division trains", ["108-mp", "108-ammo", "108-supply", "108-eng-train", "108-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "65th Brigade", "66th Brigade", "58th Artillery", "Division troops", "Trains"],
    notes: [
        "Illinois organized the division at Camp Logan, Texas. The Illinois National Guard review includes wartime histories under the names of later companies. The rows here follow the designations used in 1918.",
        "A detachment to another formation, such as the four companies sent to the Australians at Hamel, describes an assignment and leaves the parent regiment unchanged.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Army War College · Camp Logan and the movement overseas"],
        [source[2], "Army War College · Hamel and the Somme"],
        [source[3], "Army War College · Meuse-Argonne and Saint-Mihiel"],
        [source[4], "Illinois National Guard · 1940 historical review, part 1"],
        [source[5], "Illinois National Guard · 1940 historical review, part 2"],
        [source[6], "Illinois National Guard · 1940 historical review, part 3"],
        [source[7], "Illinois National Guard · 1940 historical review, part 4"],
        [source[8], "Illinois National Guard · 1940 historical review, part 5"],
        [source[9], "Army lineage series · Military Police"],
        [source[10], "Army lineage series · Signal Corps"],
        [source[11], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/d33-division.svg",
    markers: {
      "hq": "../US%20Divisions/1918/33ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/33ID/units/brigade-1.png",
      "129-inf": "../US%20Divisions/1918/33ID/units/129-inf.png",
      "1-129-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20129%20IN%20RGT.png",
      "2-129-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20129%20IN%20RGT.png",
      "3-129-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20129%20IN%20RGT.png",
      "130-inf": "../US%20Divisions/1918/33ID/units/130-inf.png",
      "1-130-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20130%20IN%20RGT.png",
      "2-130-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20130%20IN%20RGT.png",
      "3-130-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20130%20IN%20RGT.png",
      "123-mg": "../US%20Divisions/1918/33ID/units/123-mg.png",
      "brigade-2": "../US%20Divisions/1918/33ID/units/brigade-2.png",
      "131-inf": "../US%20Divisions/1918/33ID/units/131-inf.png",
      "1-131-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20131%20IN%20RGT.png",
      "2-131-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20131%20IN%20RGT.png",
      "3-131-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20131%20IN%20RGT.png",
      "132-inf": "../US%20Divisions/1918/33ID/units/132-inf.png",
      "1-132-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20132%20IN%20RGT.png",
      "2-132-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20132%20IN%20RGT.png",
      "3-132-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20132%20IN%20RGT.png",
      "124-mg": "../US%20Divisions/1918/33ID/units/124-mg.png",
      "artillery": "../US%20Divisions/1918/33ID/units/artillery.png",
      "122-fa": "../US%20Divisions/1918/33ID/units/122-fa.png",
      "1-122-fa": "../US%20Divisions/1918/33ID/units/1-122-fa.png",
      "2-122-fa": "../US%20Divisions/1918/33ID/units/2-122-fa.png",
      "123-fa": "../US%20Divisions/1918/33ID/units/123-fa.png",
      "1-123-fa": "../US%20Divisions/1918/33ID/units/1-123-fa.png",
      "2-123-fa": "../US%20Divisions/1918/33ID/units/2-123-fa.png",
      "3-123-fa": "../US%20Divisions/1918/33ID/units/3-123-fa.png",
      "124-fa": "../US%20Divisions/1918/33ID/units/124-fa.png",
      "1-124-fa": "../US%20Divisions/1918/33ID/units/1-124-fa.png",
      "2-124-fa": "../US%20Divisions/1918/33ID/units/2-124-fa.png",
      "108-mortar": "../US%20Divisions/1918/33ID/units/108-mortar.png",
      "trains": "../US%20Divisions/1918/33ID/units/trains.png",
      "108-mp": "../US%20Divisions/1918/33ID/units/108-mp.png",
      "108-ammo": "../US%20Divisions/1918/33ID/units/108-ammo.png",
      "108-supply": "../US%20Divisions/1918/33ID/units/108-supply.png",
      "108-eng-train": "../US%20Divisions/1918/33ID/units/108-eng-train.png",
      "108-san": "../US%20Divisions/1918/33ID/units/108-san.png",
      "troop-title": "../US%20Divisions/1918/33ID/units/troop-title.png",
      "122-mg": "../US%20Divisions/1918/33ID/units/122-mg.png",
      "108-eng": "../US%20Divisions/1918/33ID/units/108-eng.png",
      "1-108-eng": "../US%20Divisions/1918/33ID/units/1-108-eng.png",
      "2-108-eng": "../US%20Divisions/1918/33ID/units/2-108-eng.png",
      "108-sig": "../US%20Divisions/1918/33ID/units/108-sig.png",
      "hq-troop": "../US%20Divisions/1918/33ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "33rd Division",
        origin: "Illinois National Guard",
        stages: [
          {symbol: "IL.48.inf.unit", year: "18 July 1917", title: "Illinois National Guard", sub: "War Department designation", ref: source[1]},
          {symbol: "IL.48.inf.div.33", year: "25 Aug 1917", title: "33rd Division", sub: "Camp Logan · Houston, Texas", ref: source[1]},
          {symbol: "@hq", year: "1918", title: "33rd Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "IL.48.hq.div.33", year: "13 Dec 1923", title: "33rd Division", sub: "Chicago · Illinois", ref: source[12]}
        ],
        body: [
          ["Camp Logan", "Maj. Gen. George Bell Jr. took command on 25 August. The division reorganized on 22 September and received men from Camps Grant and Dodge. In April 1918 a further 7,000 arrived from the 84th, 86th and 88th Divisions."],
          ["From France to Chicago", "Headquarters returned to Hoboken aboard the Mount Vernon on 17 May 1919 and demobilized at Camp Grant on 6 June. Illinois reorganized the headquarters on East Ontario Street in Chicago."],
          ["1918 order of battle", "Four companies of the 33rd Division served with the Australian 4th Division from 28 June to 5 July 1918. They came from the 131st and 132nd Infantry."]
        ],
        rows: [],
        links: [
          [source[12], "Interwar Army · Prairie Division"],
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "33rd Division",
        stages: [
          {symbol: "IL.48.inf.div.33", year: "25 Aug 1917", title: "33rd Division", sub: "Camp Logan · Houston, Texas", ref: source[1]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "33rd Division headquarters", ref: source[0]}
        ],
        body: [
          ["Division headquarters", "The troop served directly under division headquarters. The staff and infantry left the United States in May 1918 and trained with the British in Picardy."]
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
                {symbol: "IL.48.inf.div.33", year: "25 Aug 1917", title: "33rd Division", sub: "Camp Logan · Houston, Texas", ref: source[1]}
              ],
            ref: source[13]
          }
        ],
        links: [
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "65th Infantry Brigade",
        origin: "3rd and 4th Illinois Infantry",
        stages: [
          {symbol: "IL.48.inf.bde.65", year: "24 Aug 1917", title: "65th Infantry Brigade", sub: "3rd and 4th Illinois Infantry", ref: source[1]},
          {symbol: "@brigade-1", year: "1918", title: "65th Infantry Brigade", sub: "33rd Division", ref: source[0]},
          {symbol: "IL.48.inf.bde.65", year: "1924", title: "65th Infantry Brigade", sub: "Chicago · Illinois", ref: source[14]}
        ],
        body: [
          ["Illinois regiments", "The brigade also received a detachment of the 5th Illinois. It joined the Australian Corps in July 1918 and passed to British III Corps on 6 August."],
          ["1918 organization", "129th Infantry, 130th Infantry and the 123rd Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"],
          [source[14], "65th Infantry Brigade · 1924"]
        ]
      },
      "129-inf": {
        name: "129th Infantry",
        origin: "3rd Illinois Militia",
        stages: [
          {symbol: "IL.15.inf.reg.3", year: "Tradition · 1810", title: "3rd Illinois Militia", sub: "Illinois Territory", ref: source[15]},
          {symbol: "IL.37.inf.reg.3", year: "Dec 1875", title: "3rd Illinois Infantry", sub: "State companies reunited", ref: source[15]},
          {symbol: "IL.45.inf.reg.3", year: "May 1898", title: "3rd Illinois Volunteers", sub: "Puerto Rico campaign", ref: source[15]},
          {symbol: "IL.48.inf.reg.3", year: "1916–17", title: "3rd Illinois Infantry", sub: "Illinois National Guard", ref: source[15]},
          {symbol: "@129-inf", year: "1918", title: "129th Infantry", sub: "65th Infantry Brigade", ref: source[0]},
          {symbol: "IL.48.inf.reg.129", year: "1924", title: "129th Infantry", sub: "Pontiac · Illinois", ref: source[16]}
        ],
        body: [
          ["Northern Illinois", "The Illinois Guard traces the regiment’s tradition to the territorial militia. Separate companies reunited as the 3rd in 1875. The 3rd Illinois became the 129th in 1917. Company records from Aurora, Elgin and Rockford document earlier militia service, duty in the Spanish-American War and service on the Mexican border."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "129-inf-hq",
            label: "HQ Company",
            station: "129th Infantry",
            group: "Regimental companies",
            info: description["129-inf-hq"],
            stages: [
                {symbol: "@129-inf", year: "1918", title: "129th Infantry", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "129-inf-mg",
            label: "Machine Gun Company",
            station: "129th Infantry",
            group: "Regimental companies",
            info: description["129-inf-mg"],
            stages: [
                {symbol: "@129-inf", year: "1918", title: "129th Infantry", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "129-inf-supply",
            label: "Supply Company",
            station: "129th Infantry",
            group: "Regimental companies",
            info: description["129-inf-supply"],
            stages: [
                {symbol: "@129-inf", year: "1918", title: "129th Infantry", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-129-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "@129-inf", year: "1918", title: "129th Infantry", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@1-129-inf", year: "1918", title: "1st Battalion", sub: "129th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-129-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "@129-inf", year: "1918", title: "129th Infantry", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@1-129-inf", year: "1918", title: "1st Battalion", sub: "129th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-129-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-129-a"],
            history: "Capt. E. H. Smith first commanded this company. It served in Puerto Rico and later on the Mexican border.",
            stages: [
                {symbol: "IL.38.inf.co.C", year: "7 July 1877", title: "Company C", sub: "Illinois militia", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "1-129-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-129-a"],
            history: "Aurora’s company served in Puerto Rico and on the Mexican border. It sailed for France on 10 May 1918.",
            stages: [
                {symbol: "IL.45.inf.co.D", year: "1898", title: "Company D", sub: "3rd Illinois · Aurora", ref: source[19]}
              ],
            ref: source[19]
          },
          {
            id: "2-129-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-129-a"],
            history: "The Elgin riflemen served in Puerto Rico and on the border. They fought as Company E during the World War. The later state history appears under Company I.",
            stages: [
                {symbol: "IL.38.inf.co.E", year: "Aug 1877", title: "Elgin Light Guards", sub: "Company E · 3rd Illinois", ref: source[20]},
                {symbol: "IL.48.inf.co.E.3", year: "1916", title: "Company E", sub: "3rd Illinois Infantry", ref: source[20]}
              ],
            ref: source[20]
          },
          {
            id: "2-129-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "@129-inf", year: "1918", title: "129th Infantry", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@2-129-inf", year: "1918", title: "2nd Battalion", sub: "129th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-129-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "@129-inf", year: "1918", title: "129th Infantry", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@2-129-inf", year: "1918", title: "2nd Battalion", sub: "129th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-129-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "@129-inf", year: "1918", title: "129th Infantry", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@2-129-inf", year: "1918", title: "2nd Battalion", sub: "129th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-129-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "@129-inf", year: "1918", title: "129th Infantry", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@3-129-inf", year: "1918", title: "3rd Battalion", sub: "129th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-129-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-129-a"],
            history: "Rockford’s Company K served on the border under Charles Sowle and mustered out at Fort Sheridan in February 1917.",
            stages: [
                {symbol: "IL.38.inf.co.K", year: "July 1876", title: "Rockford Rifles", sub: "3rd Illinois · Rockford", ref: source[21]}
              ],
            ref: source[21]
          },
          {
            id: "3-129-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-129-a"],
            history: "The company became Company L of the 3rd Illinois in the 1890s. It served at Camp Wilson in Texas and landed at Bordeaux in May 1918.",
            stages: [
                {symbol: "IL.38.inf.co.H", year: "May 1886", title: "Company H", sub: "4th Illinois Infantry", ref: source[22]},
                {symbol: "IL.48.inf.co.L.3", year: "1916", title: "Company L", sub: "3rd Illinois Infantry", ref: source[22]}
              ],
            ref: source[22]
          },
          {
            id: "3-129-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "@129-inf", year: "1918", title: "129th Infantry", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@3-129-inf", year: "1918", title: "3rd Battalion", sub: "129th Infantry", ref: source[0]}
              ],
            ref: source[17]
          }
        ],
        related: ["130-inf", "123-mg"],
        links: [
          [source[20], "Illinois Guard · Elgin Light Guards"],
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"],
          [source[17], "AEF organization tables · 1918"],
          [source[15], "3rd Illinois Militia · Tradition · 1810"],
          [source[16], "129th Infantry · 1924"]
        ]
      },
      "130-inf": {
        name: "130th Infantry",
        origin: "4th Illinois Infantry",
        stages: [
          {symbol: "IL.48.inf.reg.4", year: "1917", title: "4th Illinois Infantry", sub: "Illinois National Guard", ref: source[23]},
          {symbol: "@130-inf", year: "1918", title: "130th Infantry", sub: "65th Infantry Brigade", ref: source[0]},
          {symbol: "IL.48.inf.reg.130", year: "1922", title: "130th Infantry", sub: "Delavan · Illinois", ref: source[16]}
        ],
        body: [
          ["Southern Illinois", "The 4th Illinois went to Cuba in the Spanish-American War and served on the Mexican border in 1916. Its infantrymen formed the 130th. Many of the 5th Illinois companies instead furnished machine gunners."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "130-inf-hq",
            label: "HQ Company",
            station: "130th Infantry",
            group: "Regimental companies",
            info: description["129-inf-hq"],
            stages: [
                {symbol: "@130-inf", year: "1918", title: "130th Infantry", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "130-inf-mg",
            label: "Machine Gun Company",
            station: "130th Infantry",
            group: "Regimental companies",
            info: description["129-inf-mg"],
            stages: [
                {symbol: "@130-inf", year: "1918", title: "130th Infantry", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "130-inf-supply",
            label: "Supply Company",
            station: "130th Infantry",
            group: "Regimental companies",
            info: description["129-inf-supply"],
            stages: [
                {symbol: "@130-inf", year: "1918", title: "130th Infantry", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-130-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "@130-inf", year: "1918", title: "130th Infantry", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@1-130-inf", year: "1918", title: "1st Battalion", sub: "130th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-130-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "@130-inf", year: "1918", title: "130th Infantry", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@1-130-inf", year: "1918", title: "1st Battalion", sub: "130th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-130-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "@130-inf", year: "1918", title: "130th Infantry", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@1-130-inf", year: "1918", title: "1st Battalion", sub: "130th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-130-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "@130-inf", year: "1918", title: "130th Infantry", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@1-130-inf", year: "1918", title: "1st Battalion", sub: "130th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-130-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "@130-inf", year: "1918", title: "130th Infantry", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@2-130-inf", year: "1918", title: "2nd Battalion", sub: "130th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-130-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "@130-inf", year: "1918", title: "130th Infantry", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@2-130-inf", year: "1918", title: "2nd Battalion", sub: "130th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-130-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "@130-inf", year: "1918", title: "130th Infantry", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@2-130-inf", year: "1918", title: "2nd Battalion", sub: "130th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-130-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "@130-inf", year: "1918", title: "130th Infantry", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@2-130-inf", year: "1918", title: "2nd Battalion", sub: "130th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-130-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "@130-inf", year: "1918", title: "130th Infantry", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@3-130-inf", year: "1918", title: "3rd Battalion", sub: "130th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-130-k",
            label: "Company K",
            station: "Cairo · Illinois",
            group: "3rd Battalion",
            info: description["1-129-a"],
            history: "William Creaney commanded the original company. Capt. Leroy Lutes led it to the Mexican border in 1916. The company mustered out at Camp Grant in 1919.",
            stages: [
                {symbol: "IL.45.inf.co.K.4", year: "1903", title: "Company K", sub: "Cairo · 4th Illinois Infantry", ref: source[24]}
              ],
            ref: source[24]
          },
          {
            id: "3-130-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "@130-inf", year: "1918", title: "130th Infantry", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@3-130-inf", year: "1918", title: "3rd Battalion", sub: "130th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-130-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "@130-inf", year: "1918", title: "130th Infantry", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@3-130-inf", year: "1918", title: "3rd Battalion", sub: "130th Infantry", ref: source[0]}
              ],
            ref: source[17]
          }
        ],
        related: ["129-inf", "123-mg"],
        links: [
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"],
          [source[17], "AEF organization tables · 1918"],
          [source[23], "4th Illinois Infantry · 1917"],
          [source[16], "130th Infantry · 1922"]
        ]
      },
      "123-mg": {
        name: "123rd Machine Gun Battalion",
        origin: "5th Illinois Infantry",
        stages: [
          {symbol: "IL.48.inf.reg.5", year: "1917", title: "5th Illinois Infantry", sub: "Illinois National Guard", ref: source[23]},
          {symbol: "@123-mg", year: "1918", title: "123rd Machine Gun Battalion", sub: "65th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["The 5th Illinois companies", "The Illinois Guard’s company histories identify the original machine gun company and the lettered companies that supplied all four companies of the brigade battalion. One arrived by way of the divisional battalion."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "123-mg-a",
            label: "Company A",
            station: "123rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["129-inf-mg"],
            history: "Machine Gun Company of the 5th Illinois became Company A of the 123rd Machine Gun Battalion.",
            stages: [
                {symbol: "IL.48.mg.co..5", year: "1917", title: "Machine Gun Company", sub: "5th Illinois Infantry", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "123-mg-b",
            label: "Company B",
            station: "123rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["129-inf-mg"],
            history: "Company F of the 5th Illinois became Company B of the 123rd Machine Gun Battalion.",
            stages: [
                {symbol: "IL.48.inf.co.F.5", year: "1917", title: "Company F", sub: "5th Illinois Infantry", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "123-mg-c",
            label: "Company C",
            station: "123rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["129-inf-mg"],
            history: "Company C of the 5th Illinois became Company C of the 123rd Machine Gun Battalion.",
            stages: [
                {symbol: "IL.48.inf.co.C.5", year: "1917", title: "Company C", sub: "5th Illinois Infantry", ref: source[26]}
              ],
            ref: source[26]
          },
          {
            id: "123-mg-d",
            label: "Company D",
            station: "123rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["129-inf-mg"],
            history: "After guard duty at East Alton, Company I went to Camp Logan. It became Company D of the 122nd and then Company D of the 123rd.",
            stages: [
                {symbol: "IL.45.inf.co.I.5", year: "1904", title: "Company I", sub: "5th Illinois Infantry", ref: source[27]},
                {symbol: "IL.48.mg.co.D.122", year: "1917", title: "Company D", sub: "122nd Machine Gun Battalion", ref: source[27]}
              ],
            ref: source[27]
          }
        ],
        related: ["129-inf", "130-inf"],
        links: [
          [source[25], "Illinois Guard · Companies A and B"],
          [source[26], "Illinois Guard · Company C"],
          [source[27], "Illinois Guard · Company D"],
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"],
          [source[17], "AEF organization tables · 1918"],
          [source[23], "5th Illinois Infantry · 1917"]
        ]
      },
      "brigade-2": {
        name: "66th Infantry Brigade",
        origin: "1st and 2nd Illinois Infantry",
        stages: [
          {symbol: "IL.48.inf.bde.66", year: "11 Sept 1917", title: "66th Infantry Brigade", sub: "1st and 2nd Illinois Infantry", ref: source[1]},
          {symbol: "@brigade-2", year: "1918", title: "66th Infantry Brigade", sub: "33rd Division", ref: source[0]},
          {symbol: "IL.48.inf.bde.66", year: "1922", title: "66th Infantry Brigade", sub: "Chicago · Illinois", ref: source[28]}
        ],
        body: [
          ["Chicago infantry", "In addition to its two Chicago regiments, the brigade received detachments from the 5th and 7th Illinois. Four of its companies fought with the Australians at Hamel on 4 July 1918."],
          ["1918 organization", "131st Infantry, 132nd Infantry and the 124th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[29], "Illinois Guard · 66th Infantry Brigade"],
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"],
          [source[28], "66th Infantry Brigade · 1922"]
        ]
      },
      "131-inf": {
        name: "131st Infantry",
        origin: "1st Illinois Infantry",
        stages: [
          {symbol: "IL.48.inf.reg.1", year: "1874", title: "1st Illinois Infantry", sub: "Illinois National Guard", ref: source[29]},
          {symbol: "IL.48.inf.reg.131", year: "10 Oct 1917", title: "131st Infantry", sub: "Camp Logan · Texas", ref: source[30]},
          {symbol: "@131-inf", year: "1918", title: "131st Infantry", sub: "66th Infantry Brigade", ref: source[0]},
          {symbol: "IL.48.inf.reg.131", year: "1921", title: "131st Infantry", sub: "Chicago · Illinois", ref: source[31]}
        ],
        body: [
          ["The Dandy First", "Chicago’s 1st Illinois supplied the 131st. Two companies participated at Hamel. On 9 and 10 August the regiment joined the British 58th Division in the attack on Chipilly Ridge and Gressaire Wood."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "131-inf-hq",
            label: "HQ Company",
            station: "131st Infantry",
            group: "Regimental companies",
            info: description["129-inf-hq"],
            history: "Lt. Herbert C. de Bruyn began organizing the company in October.",
            stages: [
                {symbol: "IL.48.hq.co..131", year: "Oct 1917", title: "Headquarters Company", sub: "131st Infantry", ref: source[32]}
              ],
            ref: source[32]
          },
          {
            id: "131-inf-mg",
            label: "Machine Gun Company",
            station: "131st Infantry",
            group: "Regimental companies",
            info: description["129-inf-mg"],
            stages: [
                {symbol: "IL.48.inf.reg.131", year: "10 Oct 1917", title: "131st Infantry", sub: "Camp Logan · Texas", ref: source[30]}
              ],
            ref: source[17]
          },
          {
            id: "131-inf-supply",
            label: "Supply Company",
            station: "131st Infantry",
            group: "Regimental companies",
            info: description["129-inf-supply"],
            stages: [
                {symbol: "IL.48.inf.reg.131", year: "10 Oct 1917", title: "131st Infantry", sub: "Camp Logan · Texas", ref: source[30]}
              ],
            ref: source[17]
          },
          {
            id: "1-131-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "IL.48.inf.reg.131", year: "10 Oct 1917", title: "131st Infantry", sub: "Camp Logan · Texas", ref: source[30]},
                {symbol: "@1-131-inf", year: "1918", title: "1st Battalion", sub: "131st Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-131-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-129-a"],
            history: "The Illinois review traces Company B back to the formation of the 1st Illinois in 1874.",
            stages: [
                {symbol: "IL.37.inf.co.B.1", year: "8 Sept 1874", title: "Company B", sub: "1st Illinois", ref: source[33]}
              ],
            ref: source[33]
          },
          {
            id: "1-131-c",
            label: "Company C",
            station: "Hamel · 4 July 1918",
            group: "1st Battalion",
            info: description["1-129-a"],
            history: "The company joined the Australian 4th Division in the attack at Hamel on 4 July and returned to the 33rd Division the next day.",
            stages: [
                {symbol: "IL.48.inf.co.C.131", year: "4 July 1918", title: "Company C", sub: "131st Infantry · Hamel", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "1-131-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "IL.48.inf.reg.131", year: "10 Oct 1917", title: "131st Infantry", sub: "Camp Logan · Texas", ref: source[30]},
                {symbol: "@1-131-inf", year: "1918", title: "1st Battalion", sub: "131st Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-131-e",
            label: "Company E",
            station: "Hamel · 4 July 1918",
            group: "2nd Battalion",
            info: description["1-129-a"],
            history: "The company joined the Australian 4th Division in the attack at Hamel on 4 July and returned to the 33rd Division the next day.",
            stages: [
                {symbol: "IL.48.inf.co.E.131", year: "4 July 1918", title: "Company E", sub: "131st Infantry · Hamel", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "2-131-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "IL.48.inf.reg.131", year: "10 Oct 1917", title: "131st Infantry", sub: "Camp Logan · Texas", ref: source[30]},
                {symbol: "@2-131-inf", year: "1918", title: "2nd Battalion", sub: "131st Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-131-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "IL.48.inf.reg.131", year: "10 Oct 1917", title: "131st Infantry", sub: "Camp Logan · Texas", ref: source[30]},
                {symbol: "@2-131-inf", year: "1918", title: "2nd Battalion", sub: "131st Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-131-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "IL.48.inf.reg.131", year: "10 Oct 1917", title: "131st Infantry", sub: "Camp Logan · Texas", ref: source[30]},
                {symbol: "@2-131-inf", year: "1918", title: "2nd Battalion", sub: "131st Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-131-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "IL.48.inf.reg.131", year: "10 Oct 1917", title: "131st Infantry", sub: "Camp Logan · Texas", ref: source[30]},
                {symbol: "@3-131-inf", year: "1918", title: "3rd Battalion", sub: "131st Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-131-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "IL.48.inf.reg.131", year: "10 Oct 1917", title: "131st Infantry", sub: "Camp Logan · Texas", ref: source[30]},
                {symbol: "@3-131-inf", year: "1918", title: "3rd Battalion", sub: "131st Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-131-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "IL.48.inf.reg.131", year: "10 Oct 1917", title: "131st Infantry", sub: "Camp Logan · Texas", ref: source[30]},
                {symbol: "@3-131-inf", year: "1918", title: "3rd Battalion", sub: "131st Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-131-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "IL.48.inf.reg.131", year: "10 Oct 1917", title: "131st Infantry", sub: "Camp Logan · Texas", ref: source[30]},
                {symbol: "@3-131-inf", year: "1918", title: "3rd Battalion", sub: "131st Infantry", ref: source[0]}
              ],
            ref: source[17]
          }
        ],
        related: ["132-inf", "124-mg"],
        links: [
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"],
          [source[17], "AEF organization tables · 1918"],
          [source[29], "1st Illinois Infantry · 1874"],
          [source[30], "131st Infantry · 10 Oct 1917"],
          [source[31], "131st Infantry · 1921"]
        ]
      },
      "132-inf": {
        name: "132nd Infantry",
        origin: "2nd Illinois Infantry",
        stages: [
          {symbol: "IL.48.inf.reg.2", year: "1875", title: "2nd Illinois Infantry", sub: "Illinois National Guard", ref: source[29]},
          {symbol: "IL.48.inf.reg.132", year: "11 Oct 1917", title: "132nd Infantry", sub: "Camp Logan · Texas", ref: source[34]},
          {symbol: "@132-inf", year: "1918", title: "132nd Infantry", sub: "66th Infantry Brigade", ref: source[0]},
          {symbol: "IL.48.inf.reg.132", year: "1921", title: "132nd Infantry", sub: "Chicago · Illinois", ref: source[31]}
        ],
        body: [
          ["From Chicago to the Meuse", "The 2nd Illinois became the 132nd. Companies A and G fought alongside Australian troops in July. In October the 3rd Battalion and regimental machine gun company served with the 4th Division in the Bois de Fays."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "132-inf-hq",
            label: "HQ Company",
            station: "132nd Infantry",
            group: "Regimental companies",
            info: description["129-inf-hq"],
            stages: [
                {symbol: "IL.48.inf.reg.132", year: "11 Oct 1917", title: "132nd Infantry", sub: "Camp Logan · Texas", ref: source[34]}
              ],
            ref: source[17]
          },
          {
            id: "132-inf-mg",
            label: "Machine Gun Company",
            station: "132nd Infantry",
            group: "Regimental companies",
            info: description["129-inf-mg"],
            history: "The 3rd Battalion and regimental machine gun company relieved elements of the 4th Division in the Bois de Fays.",
            stages: [
                {symbol: "IL.48.mg.co..132", year: "6–7 Oct 1918", title: "Machine Gun Company", sub: "132nd Infantry · Bois de Fays", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "132-inf-supply",
            label: "Supply Company",
            station: "132nd Infantry",
            group: "Regimental companies",
            info: description["129-inf-supply"],
            stages: [
                {symbol: "IL.48.inf.reg.132", year: "11 Oct 1917", title: "132nd Infantry", sub: "Camp Logan · Texas", ref: source[34]}
              ],
            ref: source[17]
          },
          {
            id: "1-132-a",
            label: "Company A",
            station: "Hamel · 4 July 1918",
            group: "1st Battalion",
            info: description["1-129-a"],
            history: "The company joined the Australian 4th Division in the attack at Hamel on 4 July and returned to the 33rd Division the next day.",
            stages: [
                {symbol: "IL.48.inf.co.A.132", year: "4 July 1918", title: "Company A", sub: "132nd Infantry · Hamel", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "1-132-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "IL.48.inf.reg.132", year: "11 Oct 1917", title: "132nd Infantry", sub: "Camp Logan · Texas", ref: source[34]},
                {symbol: "@1-132-inf", year: "1918", title: "1st Battalion", sub: "132nd Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-132-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "IL.48.inf.reg.132", year: "11 Oct 1917", title: "132nd Infantry", sub: "Camp Logan · Texas", ref: source[34]},
                {symbol: "@1-132-inf", year: "1918", title: "1st Battalion", sub: "132nd Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-132-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "IL.48.inf.reg.132", year: "11 Oct 1917", title: "132nd Infantry", sub: "Camp Logan · Texas", ref: source[34]},
                {symbol: "@1-132-inf", year: "1918", title: "1st Battalion", sub: "132nd Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-132-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "IL.48.inf.reg.132", year: "11 Oct 1917", title: "132nd Infantry", sub: "Camp Logan · Texas", ref: source[34]},
                {symbol: "@2-132-inf", year: "1918", title: "2nd Battalion", sub: "132nd Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-132-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "IL.48.inf.reg.132", year: "11 Oct 1917", title: "132nd Infantry", sub: "Camp Logan · Texas", ref: source[34]},
                {symbol: "@2-132-inf", year: "1918", title: "2nd Battalion", sub: "132nd Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-132-g",
            label: "Company G",
            station: "Hamel · 4 July 1918",
            group: "2nd Battalion",
            info: description["1-129-a"],
            history: "Company G served in Cuba and on the Mexican border before its wartime conversion. The company joined the Australian 4th Division in the attack at Hamel on 4 July and returned to the 33rd Division the next day.",
            stages: [
                {symbol: "IL.37.inf.co.G.2", year: "18 Jan 1876", title: "Company G", sub: "2nd Illinois · Chicago", ref: source[34]},
                {symbol: "IL.48.inf.co.G.132", year: "4 July 1918", title: "Company G", sub: "132nd Infantry · Hamel", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "2-132-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-129-a"],
            stages: [
                {symbol: "IL.48.inf.reg.132", year: "11 Oct 1917", title: "132nd Infantry", sub: "Camp Logan · Texas", ref: source[34]},
                {symbol: "@2-132-inf", year: "1918", title: "2nd Battalion", sub: "132nd Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-132-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-129-a"],
            history: "The 3rd Battalion and regimental machine gun company relieved elements of the 4th Division in the Bois de Fays.",
            stages: [
                {symbol: "IL.48.inf.bn.3.132", year: "6–7 Oct 1918", title: "3rd Battalion", sub: "132nd Infantry · Bois de Fays", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "3-132-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-129-a"],
            history: "The 3rd Battalion and regimental machine gun company relieved elements of the 4th Division in the Bois de Fays.",
            stages: [
                {symbol: "IL.48.inf.bn.3.132", year: "6–7 Oct 1918", title: "3rd Battalion", sub: "132nd Infantry · Bois de Fays", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "3-132-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-129-a"],
            history: "The 3rd Battalion and regimental machine gun company relieved elements of the 4th Division in the Bois de Fays.",
            stages: [
                {symbol: "IL.48.inf.bn.3.132", year: "6–7 Oct 1918", title: "3rd Battalion", sub: "132nd Infantry · Bois de Fays", ref: source[3]}
              ],
            ref: source[3]
          },
          {
            id: "3-132-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-129-a"],
            history: "The 3rd Battalion and regimental machine gun company relieved elements of the 4th Division in the Bois de Fays.",
            stages: [
                {symbol: "IL.48.inf.bn.3.132", year: "6–7 Oct 1918", title: "3rd Battalion", sub: "132nd Infantry · Bois de Fays", ref: source[3]}
              ],
            ref: source[3]
          }
        ],
        related: ["131-inf", "124-mg"],
        links: [
          [source[3], "Army War College · Meuse-Argonne and Saint-Mihiel"],
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"],
          [source[17], "AEF organization tables · 1918"],
          [source[29], "2nd Illinois Infantry · 1875"],
          [source[34], "132nd Infantry · 11 Oct 1917"],
          [source[31], "132nd Infantry · 1921"]
        ]
      },
      "124-mg": {
        name: "124th Machine Gun Battalion",
        origin: "5th and 7th Illinois",
        stages: [
          {symbol: "IL.48.inf.unit", year: "1917", title: "5th and 7th Illinois", sub: "Infantry detachments", ref: source[1]},
          {symbol: "@124-mg", year: "1918", title: "124th Machine Gun Battalion", sub: "66th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["66th Brigade machine gunners", "The brigade history identifies personnel from the 5th Illinois and the machine gun company of the 7th. The Guard’s later company histories use different letters for some of the transferred units."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "124-mg-a",
            label: "Company A",
            station: "124th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["129-inf-mg"],
            stages: [
                {symbol: "@124-mg", year: "1918", title: "124th Machine Gun Battalion", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "124-mg-b",
            label: "Company B",
            station: "124th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["129-inf-mg"],
            stages: [
                {symbol: "@124-mg", year: "1918", title: "124th Machine Gun Battalion", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "124-mg-c",
            label: "Company C",
            station: "124th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["129-inf-mg"],
            stages: [
                {symbol: "@124-mg", year: "1918", title: "124th Machine Gun Battalion", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "124-mg-d",
            label: "Company D",
            station: "124th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["129-inf-mg"],
            stages: [
                {symbol: "@124-mg", year: "1918", title: "124th Machine Gun Battalion", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[17]
          }
        ],
        related: ["131-inf", "132-inf"],
        links: [
          [source[29], "Illinois Guard · Brigade organization"],
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"],
          [source[17], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "58th Field Artillery Brigade",
        origin: "Camp Logan · Texas",
        stages: [
          {symbol: "IL.48.art.bde.58", year: "10 Sept 1917", title: "58th Field Artillery Brigade", sub: "Camp Logan · Texas", ref: source[1]},
          {symbol: "@artillery", year: "1918", title: "58th Field Artillery Brigade", sub: "33rd Division", ref: source[0]}
        ],
        body: [
          ["Training apart from the infantry", "The 2nd and 3rd Illinois Field Artillery joined the converted 6th Illinois Infantry. The brigade and ammunition train went to Le Valdahon and Ornans for training and supported the 1st Division at Saint-Mihiel in September."],
          ["1918 organization", "122nd Field Artillery, 123rd Field Artillery, 124th Field Artillery and the 108th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[3], "Army War College · Meuse-Argonne and Saint-Mihiel"],
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "122-fa": {
        name: "122nd Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "IL.45.cav.reg.1", year: "Apr 1898", title: "1st Illinois Volunteer Cavalry", sub: "Spanish-American War", ref: source[35]},
          {symbol: "IL.48.cav.reg.1", year: "1916", title: "1st Illinois Cavalry", sub: "Brownsville · Texas", ref: source[35]},
          {symbol: "IL.48.art.reg.2", year: "1 July 1917", title: "2nd Illinois Field Artillery", sub: "Converted from cavalry", ref: source[35]},
          {symbol: "@122-fa", year: "1918", title: "122nd Field Artillery", sub: "75 mm guns · 58th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["From cavalry to guns", "Col. Milton Foreman’s former cavalrymen formed the 122nd in September 1917. The histories of Batteries B and D describe the pooling of personnel from several troops."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "122-fa-hq",
            label: "HQ Company",
            station: "122nd Field Artillery",
            group: "Regimental companies",
            info: description["122-fa-hq"],
            stages: [
                {symbol: "@122-fa", year: "1918", title: "122nd Field Artillery", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[36]
          },
          {
            id: "122-fa-supply",
            label: "Supply Company",
            station: "122nd Field Artillery",
            group: "Regimental companies",
            info: description["122-fa-supply"],
            stages: [
                {symbol: "@122-fa", year: "1918", title: "122nd Field Artillery", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[36]
          },
          {
            id: "1-122-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-122-fa-a"],
            stages: [
                {symbol: "@122-fa", year: "1918", title: "122nd Field Artillery", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@1-122-fa", year: "1918", title: "1st Battalion", sub: "122nd Field Artillery", ref: source[0]}
              ],
            ref: source[36]
          },
          {
            id: "1-122-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-122-fa-a"],
            history: "Members of these troops volunteered to form the battery in July 1917.",
            stages: [
                {symbol: "IL.48.cav.unit.1", year: "1917", title: "Cavalry detachments", sub: "Troops H, K, L and machine gunners", ref: source[37]}
              ],
            ref: source[37]
          },
          {
            id: "1-122-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-122-fa-a"],
            stages: [
                {symbol: "@122-fa", year: "1918", title: "122nd Field Artillery", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@1-122-fa", year: "1918", title: "1st Battalion", sub: "122nd Field Artillery", ref: source[0]}
              ],
            ref: source[36]
          },
          {
            id: "2-122-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-122-fa-a"],
            history: "The battery formed in October under Capt. Samuel T. Lawton.",
            stages: [
                {symbol: "IL.48.cav.reg.1", year: "1917", title: "1st Illinois Cavalry", sub: "Several troops", ref: source[38]}
              ],
            ref: source[38]
          },
          {
            id: "2-122-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-122-fa-a"],
            stages: [
                {symbol: "@122-fa", year: "1918", title: "122nd Field Artillery", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@2-122-fa", year: "1918", title: "2nd Battalion", sub: "122nd Field Artillery", ref: source[0]}
              ],
            ref: source[36]
          },
          {
            id: "2-122-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-122-fa-a"],
            stages: [
                {symbol: "@122-fa", year: "1918", title: "122nd Field Artillery", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@2-122-fa", year: "1918", title: "2nd Battalion", sub: "122nd Field Artillery", ref: source[0]}
              ],
            ref: source[36]
          }
        ],
        related: ["123-fa", "124-fa", "108-mortar"],
        links: [
          [source[39], "Army lineage series · 122nd wartime regiment in the 124th heraldic history"],
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"],
          [source[36], "AEF organization tables · 1918"],
          [source[35], "1st Illinois Volunteer Cavalry · Apr 1898"]
        ]
      },
      "123-fa": {
        name: "123rd Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "IL.48.inf.reg.6", year: "1917", title: "6th Illinois Infantry", sub: "Illinois National Guard", ref: source[40]},
          {symbol: "@123-fa", year: "1918", title: "123rd Field Artillery", sub: "155 mm howitzers · 58th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["19 September 1917", "The regiment guarded the Rock Island Arsenal and other installations before moving to Houston. Its infantrymen converted to the brigade’s heavy artillery. Its machine gun company took a separate route to the mortar battery."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "123-fa-hq",
            label: "HQ Company",
            station: "123rd Field Artillery",
            group: "Regimental companies",
            info: description["122-fa-hq"],
            stages: [
                {symbol: "@123-fa", year: "1918", title: "123rd Field Artillery", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[36]
          },
          {
            id: "123-fa-supply",
            label: "Supply Company",
            station: "123rd Field Artillery",
            group: "Regimental companies",
            info: description["122-fa-supply"],
            stages: [
                {symbol: "@123-fa", year: "1918", title: "123rd Field Artillery", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[36]
          },
          {
            id: "1-123-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-123-fa-a"],
            history: "Company C became Battery A on 19 September. Its men sailed from Hoboken on 27 May 1918.",
            stages: [
                {symbol: "IL.48.inf.co.C.6", year: "1917", title: "Company C", sub: "6th Illinois · Galesburg", ref: source[41]}
              ],
            ref: source[41]
          },
          {
            id: "1-123-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-123-fa-a"],
            stages: [
                {symbol: "@123-fa", year: "1918", title: "123rd Field Artillery", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@1-123-fa", year: "1918", title: "1st Battalion", sub: "123rd Field Artillery", ref: source[0]}
              ],
            ref: source[36]
          },
          {
            id: "2-123-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-123-fa-a"],
            stages: [
                {symbol: "@123-fa", year: "1918", title: "123rd Field Artillery", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@2-123-fa", year: "1918", title: "2nd Battalion", sub: "123rd Field Artillery", ref: source[0]}
              ],
            ref: source[36]
          },
          {
            id: "2-123-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-123-fa-a"],
            stages: [
                {symbol: "@123-fa", year: "1918", title: "123rd Field Artillery", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@2-123-fa", year: "1918", title: "2nd Battalion", sub: "123rd Field Artillery", ref: source[0]}
              ],
            ref: source[36]
          },
          {
            id: "3-123-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-123-fa-a"],
            stages: [
                {symbol: "@123-fa", year: "1918", title: "123rd Field Artillery", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@3-123-fa", year: "1918", title: "3rd Battalion", sub: "123rd Field Artillery", ref: source[0]}
              ],
            ref: source[36]
          },
          {
            id: "3-123-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-123-fa-a"],
            stages: [
                {symbol: "@123-fa", year: "1918", title: "123rd Field Artillery", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@3-123-fa", year: "1918", title: "3rd Battalion", sub: "123rd Field Artillery", ref: source[0]}
              ],
            ref: source[36]
          }
        ],
        related: ["122-fa", "124-fa", "108-mortar"],
        links: [
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"],
          [source[36], "AEF organization tables · 1918"],
          [source[40], "6th Illinois Infantry · 1917"]
        ]
      },
      "124-fa": {
        name: "124th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "IL.48.cav.unit.1", year: "1916", title: "1st Illinois Cavalry", sub: "Troops B, D and G · Contributing units", ref: source[42]},
          {symbol: "IL.48.art.reg.3", year: "24 June 1917", title: "3rd Illinois Field Artillery", sub: "Illinois National Guard", ref: source[42]},
          {symbol: "@124-fa", year: "1918", title: "124th Field Artillery", sub: "75 mm guns · 58th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["21 September 1917", "Three troops from the 1st Illinois Cavalry joined the 3rd Illinois Field Artillery. The regiment became the wartime 124th. The Army’s account of the later Illinois 124th also traces the 7th Infantry and its two transport organizations. Those men served in the trains in 1918."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "124-fa-hq",
            label: "HQ Company",
            station: "124th Field Artillery",
            group: "Regimental companies",
            info: description["122-fa-hq"],
            stages: [
                {symbol: "@124-fa", year: "1918", title: "124th Field Artillery", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[36]
          },
          {
            id: "124-fa-supply",
            label: "Supply Company",
            station: "East St. Louis · Illinois",
            group: "Regimental companies",
            info: description["122-fa-supply"],
            history: "The East St. Louis company went to Springfield in August to join the regiment.",
            stages: [
                {symbol: "IL.48.sup.co..3", year: "24 June 1917", title: "Supply Company", sub: "3rd Illinois Field Artillery", ref: source[43]}
              ],
            ref: source[43]
          },
          {
            id: "1-124-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-122-fa-a"],
            history: "The battery received recognition on 25 July 1917. After the war it passed briefly through Company A of the 7th Illinois.",
            stages: [
                {symbol: "IL.48.art.co.A", year: "1917", title: "Battery A", sub: "Illinois Field Artillery", ref: source[44]}
              ],
            ref: source[44]
          },
          {
            id: "1-124-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-122-fa-a"],
            stages: [
                {symbol: "@124-fa", year: "1918", title: "124th Field Artillery", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@1-124-fa", year: "1918", title: "1st Battalion", sub: "124th Field Artillery", ref: source[0]}
              ],
            ref: source[36]
          },
          {
            id: "1-124-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-122-fa-a"],
            stages: [
                {symbol: "@124-fa", year: "1918", title: "124th Field Artillery", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@1-124-fa", year: "1918", title: "1st Battalion", sub: "124th Field Artillery", ref: source[0]}
              ],
            ref: source[36]
          },
          {
            id: "2-124-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-122-fa-a"],
            history: "The horse-drawn battery supported several divisions in France, including the 89th and 1st.",
            stages: [
                {symbol: "IL.48.art.co.D.124", year: "1917", title: "Battery D", sub: "East St. Louis · Illinois", ref: source[45]}
              ],
            ref: source[45]
          },
          {
            id: "2-124-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-122-fa-a"],
            history: "The battery organized at Springfield in July 1917 and later demobilized at Camp Grant.",
            stages: [
                {symbol: "IL.48.art.co.E.124", year: "1917", title: "Battery E", sub: "Springfield · Illinois", ref: source[46]}
              ],
            ref: source[46]
          },
          {
            id: "2-124-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-122-fa-a"],
            stages: [
                {symbol: "@124-fa", year: "1918", title: "124th Field Artillery", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@2-124-fa", year: "1918", title: "2nd Battalion", sub: "124th Field Artillery", ref: source[0]}
              ],
            ref: source[36]
          }
        ],
        related: ["122-fa", "123-fa", "108-mortar"],
        links: [
          [source[39], "Army lineage series · Separate wartime branches"],
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"],
          [source[36], "AEF organization tables · 1918"],
          [source[42], "1st Illinois Cavalry · 1916"]
        ]
      },
      "108-mortar": {
        name: "108th Trench Mortar Battery",
        origin: "Machine Gun Company",
        stages: [
          {symbol: "IL.48.mg.co..6", year: "1917", title: "Machine Gun Company", sub: "6th Illinois Infantry", ref: source[40]},
          {symbol: "@108-mortar", year: "1918", title: "108th Trench Mortar Battery", sub: "58th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["A separate battery", "When the rest of the 6th Illinois became the 123rd Field Artillery, its machine gun company became the brigade’s mortar battery."]
        ],
        caption: "",
        rows: [
          {
            id: "108-mortar-battery",
            label: "Mortar Battery",
            station: "58th Field Artillery Brigade",
            group: "Wartime organization",
            info: description["108-mortar-battery"],
            history: "Illinois’s 6th Infantry supplied this company separately from its contribution to the heavy artillery regiment.",
            stages: [
                {symbol: "IL.48.mg.co..6", year: "1917", title: "Machine Gun Company", sub: "6th Illinois Infantry", ref: source[40]}
              ],
            ref: source[40]
          }
        ],
        related: ["122-fa", "123-fa", "124-fa"],
        links: [
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"],
          [source[36], "AEF organization tables · 1918"],
          [source[40], "Machine Gun Company · 1917"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "33rd Division",
        stages: [
          {symbol: "IL.48.inf.div.33", year: "25 Aug 1917", title: "33rd Division", sub: "Camp Logan · Houston, Texas", ref: source[1]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "33rd Division · Support units", ref: source[0]}
        ],
        body: [
          ["Direct support", "The division retained the 122nd Machine Gun Battalion, 108th Engineers and 108th Field Signal Battalion under its own command. The engineers preceded the main body to France."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "122-mg": {
        name: "122nd Machine Gun Battalion",
        origin: "5th Illinois Infantry",
        stages: [
          {symbol: "IL.48.inf.reg.5", year: "1917", title: "5th Illinois Infantry", sub: "Illinois National Guard", ref: source[23]},
          {symbol: "@122-mg", year: "1918", title: "122nd Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["A changing battalion", "The 5th Illinois furnished machine gunners for all three battalions. Its Company I briefly served as Company D of the 122nd before moving to the 123rd. The divisional battalion’s 1918 organization shows Companies A and B."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "122-mg-a",
            label: "Company A",
            station: "122nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["122-mg-a"],
            stages: [
                {symbol: "@122-mg", year: "1918", title: "122nd Machine Gun Battalion", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "122-mg-b",
            label: "Company B",
            station: "122nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["122-mg-a"],
            stages: [
                {symbol: "@122-mg", year: "1918", title: "122nd Machine Gun Battalion", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[17]
          }
        ],
        related: ["108-eng", "108-sig"],
        links: [
          [source[27], "Illinois Guard · Transfer of Company D"],
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"],
          [source[17], "AEF organization tables · 1918"],
          [source[23], "5th Illinois Infantry · 1917"]
        ]
      },
      "108-eng": {
        name: "108th Engineers",
        origin: "Company A",
        stages: [
          {symbol: "IL.48.eng.co.A.1", year: "1912", title: "Company A", sub: "1st Illinois Engineer Battalion", ref: source[47]},
          {symbol: "IL.48.eng.reg.1", year: "May 1917", title: "1st Illinois Engineers", sub: "Regiment authorized", ref: source[47]},
          {symbol: "@108-eng", year: "1918", title: "108th Engineers", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["From a company to a regiment", "Illinois’s sole prewar engineer company went to the border in 1916. In May 1917 Col. Henry Allen received authority to form a regiment. The engineers and train reached Brest on 18 May 1918."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-108-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-108-eng-a"],
            stages: [
                {symbol: "@108-eng", year: "1918", title: "108th Engineers", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@1-108-eng", year: "1918", title: "1st Battalion", sub: "108th Engineers", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-108-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-108-eng-a"],
            history: "Capt. Ben C. Allin commanded the company at formation. It took the designation Company B of the 108th on 9 October.",
            stages: [
                {symbol: "IL.48.eng.co..1", year: "June 1917", title: "Engineer company", sub: "1st Illinois Engineers", ref: source[48]}
              ],
            ref: source[48]
          },
          {
            id: "1-108-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-108-eng-a"],
            stages: [
                {symbol: "@108-eng", year: "1918", title: "108th Engineers", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@1-108-eng", year: "1918", title: "1st Battalion", sub: "108th Engineers", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-108-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-108-eng-a"],
            stages: [
                {symbol: "@108-eng", year: "1918", title: "108th Engineers", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@2-108-eng", year: "1918", title: "2nd Battalion", sub: "108th Engineers", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-108-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-108-eng-a"],
            stages: [
                {symbol: "@108-eng", year: "1918", title: "108th Engineers", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@2-108-eng", year: "1918", title: "2nd Battalion", sub: "108th Engineers", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "2-108-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-108-eng-a"],
            stages: [
                {symbol: "@108-eng", year: "1918", title: "108th Engineers", sub: "Parent unit · 33rd Division", ref: source[0]},
                {symbol: "@2-108-eng", year: "1918", title: "2nd Battalion", sub: "108th Engineers", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["108-eng-train"],
        links: [
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"],
          [source[47], "Company A · 1912"]
        ]
      },
      "108-sig": {
        name: "108th Field Signal Battalion",
        origin: "Signal Corps company",
        stages: [
          {symbol: "IL.45.sig.co", year: "11 June 1897", title: "Signal Corps company", sub: "Chicago · Illinois", ref: source[10]},
          {symbol: "IL.48.sig.co.A", year: "1916", title: "Company A", sub: "Illinois Signal Corps", ref: source[10]},
          {symbol: "@108-sig", year: "1918", title: "108th Field Signal Battalion", sub: "Division troops", ref: source[0]},
          {symbol: "IL.48.sig.co.33", year: "8 June 1922", title: "33rd Signal Company", sub: "Chicago · Illinois", ref: source[10]}
        ],
        body: [
          ["24 September 1917", "The Illinois company returned to federal service in August and expanded into the 108th Field Signal Battalion. It demobilized at Camp Grant on 30 June 1919."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "108-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["108-sig-a"],
            stages: [
                {symbol: "@108-sig", year: "1918", title: "108th Field Signal Battalion", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "108-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["108-sig-b"],
            stages: [
                {symbol: "@108-sig", year: "1918", title: "108th Field Signal Battalion", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "108-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["108-sig-c"],
            stages: [
                {symbol: "@108-sig", year: "1918", title: "108th Field Signal Battalion", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        related: ["122-mg", "108-eng"],
        links: [
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"],
          [source[10], "Signal Corps company · 11 June 1897"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "33rd Division",
        stages: [
          {symbol: "IL.48.inf.div.33", year: "25 Aug 1917", title: "33rd Division", sub: "Camp Logan · Houston, Texas", ref: source[1]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "33rd Division · Support units", ref: source[0]}
        ],
        body: [
          ["Division support", "The 7th Illinois supplied two transport units. The engineer train moved with its regiment, while the ammunition train joined the artillery for training in France."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "108-mp": {
        name: "108th Train Headquarters and Military Police",
        origin: "Train headquarters and police",
        stages: [
          {symbol: "IL.48.mp.unit.108", year: "12 Oct 1917", title: "Train headquarters and police", sub: "Camp Logan · Illinois Guard personnel", ref: source[9]},
          {symbol: "@108-mp", year: "1918", title: "108th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]},
          {symbol: "IL.48.mp.co.33", year: "29 Oct 1923", title: "33rd Military Police Company", sub: "Chicago · Illinois", ref: source[9]}
        ],
        body: [
          ["National Army organization", "The Army constituted this unit in the National Army on 18 July. Illinois Guardsmen organized it at Camp Logan. The unit demobilized at Camp Grant on 5 June 1919."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "108-mp-1",
            label: "1st MP Company",
            station: "108th Train Headquarters and Military Police",
            group: "Military police",
            info: description["108-mp-1"],
            stages: [
                {symbol: "@108-mp", year: "1918", title: "108th Train Headquarters and Military Police", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "108-mp-2",
            label: "2nd MP Company",
            station: "108th Train Headquarters and Military Police",
            group: "Military police",
            info: description["108-mp-1"],
            stages: [
                {symbol: "@108-mp", year: "1918", title: "108th Train Headquarters and Military Police", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        links: [
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"],
          [source[9], "Train headquarters and police · 12 Oct 1917"]
        ]
      },
      "108-ammo": {
        name: "108th Ammunition Train",
        origin: "Hibernian Rifles",
        stages: [
          {symbol: "IL.44.inf.reg.7", year: "1893", title: "Hibernian Rifles", sub: "7th Illinois · Chicago", ref: source[39]},
          {symbol: "IL.45.inf.reg.7", year: "1898", title: "7th Illinois Volunteers", sub: "Spanish-American War", ref: source[39]},
          {symbol: "IL.48.inf.reg.7", year: "1916–17", title: "7th Illinois Infantry", sub: "Illinois National Guard", ref: source[39]},
          {symbol: "@108-ammo", year: "1918", title: "108th Ammunition Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["From infantry to artillery transport", "The Army divided the 7th Illinois between the ammunition and supply trains in October 1917. The ammunition train went to France with the artillery and supported the 1st Division at Saint-Mihiel."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "108-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["108-ammo-a"],
            stages: [
                {symbol: "@108-ammo", year: "1918", title: "108th Ammunition Train", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "108-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["108-ammo-a"],
            stages: [
                {symbol: "@108-ammo", year: "1918", title: "108th Ammunition Train", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "108-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["108-ammo-a"],
            stages: [
                {symbol: "@108-ammo", year: "1918", title: "108th Ammunition Train", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "108-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["108-ammo-a"],
            stages: [
                {symbol: "@108-ammo", year: "1918", title: "108th Ammunition Train", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "108-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["108-ammo-e"],
            stages: [
                {symbol: "@108-ammo", year: "1918", title: "108th Ammunition Train", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "108-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["108-ammo-e"],
            stages: [
                {symbol: "@108-ammo", year: "1918", title: "108th Ammunition Train", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "108-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["108-ammo-g"],
            stages: [
                {symbol: "@108-ammo", year: "1918", title: "108th Ammunition Train", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        links: [
          [source[3], "Army War College · Meuse-Argonne and Saint-Mihiel"],
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"],
          [source[39], "Hibernian Rifles · 1893"]
        ]
      },
      "108-supply": {
        name: "108th Supply Train",
        origin: "Hibernian Rifles",
        stages: [
          {symbol: "IL.44.inf.reg.7", year: "1893", title: "Hibernian Rifles", sub: "7th Illinois · Chicago", ref: source[39]},
          {symbol: "IL.45.inf.reg.7", year: "1898", title: "7th Illinois Volunteers", sub: "Spanish-American War", ref: source[39]},
          {symbol: "IL.48.inf.reg.7", year: "1916–17", title: "7th Illinois Infantry", sub: "Illinois National Guard", ref: source[39]},
          {symbol: "@108-supply", year: "1918", title: "108th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["From Chicago to France", "The Illinois review identifies Companies G, H, I, K, L and M as the source of the supply train. The six wartime transport companies appear below under the train because the review does not map each old letter to a new one."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "108-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["108-supply-a"],
            stages: [
                {symbol: "@108-supply", year: "1918", title: "108th Supply Train", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "108-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["108-supply-a"],
            stages: [
                {symbol: "@108-supply", year: "1918", title: "108th Supply Train", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "108-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["108-supply-a"],
            stages: [
                {symbol: "@108-supply", year: "1918", title: "108th Supply Train", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "108-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["108-supply-a"],
            stages: [
                {symbol: "@108-supply", year: "1918", title: "108th Supply Train", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "108-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["108-supply-a"],
            stages: [
                {symbol: "@108-supply", year: "1918", title: "108th Supply Train", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "108-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["108-supply-a"],
            stages: [
                {symbol: "@108-supply", year: "1918", title: "108th Supply Train", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        links: [
          [source[49], "Illinois Guard · Quartermaster regiment history"],
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"],
          [source[39], "Hibernian Rifles · 1893"]
        ]
      },
      "108-eng-train": {
        name: "108th Engineer Train",
        origin: "108th Engineers",
        stages: [
          {symbol: "IL.48.eng.reg.108", year: "23 Apr 1918", title: "108th Engineers", sub: "Movement to Camp Merritt", ref: source[1]},
          {symbol: "@108-eng-train", year: "1918", title: "108th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["With the engineers", "The engineer train and regiment left for Camp Merritt in April. They sailed from Hoboken with the advance group on 8 May and arrived at Brest ten days later."]
        ],
        caption: "",
        rows: [
          {
            id: "108-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["108-eng-train-train"],
            stages: [
                {symbol: "IL.48.eng.reg.108", year: "23 Apr 1918", title: "108th Engineers", sub: "Movement to Camp Merritt", ref: source[1]}
              ],
            ref: source[13]
          }
        ],
        related: ["108-eng"],
        links: [
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"]
        ]
      },
      "108-san": {
        name: "108th Sanitary Train",
        origin: "Field Hospital No. 1",
        stages: [
          {symbol: "IL.46.med.co.1", year: "1910", title: "Field Hospital No. 1", sub: "Illinois National Guard", ref: source[50]},
          {symbol: "IL.48.med.unit", year: "1917", title: "Illinois medical units", sub: "Four hospitals and four ambulance companies", ref: source[50]},
          {symbol: "@108-san", year: "1918", title: "108th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Expansion after the border", "Illinois had two field hospitals on the border in 1916. It raised two more hospitals and four ambulance companies in 1917. The hospitals and ambulances received parallel numbers from 129 through 132."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 132 and Field Hospital 132 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "108-san-amb-129",
            label: "Ambulance Co. 129",
            station: "108th Sanitary Train",
            group: "Ambulance companies",
            info: description["108-san-amb-129"],
            history: "The state Guard traces its later collecting company to the dressing station and litter bearer sections of Ambulance Company 129.",
            stages: [
                {symbol: "IL.48.med.co.129", year: "1917", title: "Ambulance Company 129", sub: "Illinois National Guard", ref: source[51]}
              ],
            ref: source[51]
          },
          {
            id: "108-san-amb-130",
            label: "Ambulance Co. 130",
            station: "108th Sanitary Train",
            group: "Ambulance companies",
            info: description["108-san-amb-129"],
            history: "The company received its new number on entering federal service. It served on the Somme and in the Meuse-Argonne.",
            stages: [
                {symbol: "IL.48.med.co.E", year: "July 1917", title: "Ambulance Company E", sub: "Illinois National Guard", ref: source[52]}
              ],
            ref: source[52]
          },
          {
            id: "108-san-amb-131",
            label: "Ambulance Co. 131",
            station: "108th Sanitary Train",
            group: "Ambulance companies",
            info: description["108-san-amb-129"],
            stages: [
                {symbol: "@108-san", year: "1918", title: "108th Sanitary Train", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "108-san-amb-132",
            label: "Ambulance Co. 132",
            station: "108th Sanitary Train",
            group: "Ambulance companies",
            info: description["108-san-amb-132"],
            stages: [
                {symbol: "@108-san", year: "1918", title: "108th Sanitary Train", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "108-hosp-fh-129",
            label: "Field Hospital 129",
            station: "108th Sanitary Train",
            group: "Field hospitals",
            info: description["108-hosp-fh-129"],
            history: "The first state field hospital served on the Mexican border. Its men arrived at Le Havre on 19 June 1918 as Field Hospital 129.",
            stages: [
                {symbol: "IL.46.med.co.1", year: "5 Aug 1910", title: "Field Hospital No. 1", sub: "Illinois National Guard", ref: source[53]}
              ],
            ref: source[53]
          },
          {
            id: "108-hosp-fh-130",
            label: "Field Hospital 130",
            station: "108th Sanitary Train",
            group: "Field hospitals",
            info: description["108-hosp-fh-129"],
            stages: [
                {symbol: "@108-san", year: "1918", title: "108th Sanitary Train", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "108-hosp-fh-131",
            label: "Field Hospital 131",
            station: "108th Sanitary Train",
            group: "Field hospitals",
            info: description["108-hosp-fh-129"],
            stages: [
                {symbol: "@108-san", year: "1918", title: "108th Sanitary Train", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "108-hosp-fh-132",
            label: "Field Hospital 132",
            station: "108th Sanitary Train",
            group: "Field hospitals",
            info: description["108-hosp-fh-132"],
            stages: [
                {symbol: "@108-san", year: "1918", title: "108th Sanitary Train", sub: "Parent unit · 33rd Division", ref: source[0]}
              ],
            ref: source[13]
          }
        ],
        links: [
          [source[1], "Army War College · Camp Logan and the movement overseas"],
          [source[2], "Army War College · Hamel and the Somme"],
          [source[0], "Army War College · Assigned units"],
          [source[13], "AEF organization tables · 1918"],
          [source[50], "Field Hospital No. 1 · 1910"],
          [source[54], "Army Medical Department · Sanitary train organization, chapter IV"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[55]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[55]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[55]}
              ],
            ref: source[55]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[1], "Army War College · Formation and movements"],
          [source[55], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
