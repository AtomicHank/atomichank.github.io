// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=173",
    /* 1 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=254",
    /* 2 */ "https://knoxcotn.org/old_site/military/wwi/book/117infantry.html",
    /* 3 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/118th%20Infantry%20Regiment.pdf?ver=amaQke_HR-n6zlcxL_x9cw%3D%3D",
    /* 4 */ "https://upload.wikimedia.org/wikipedia/commons/b/b2/History_119th_Infantry,_60th_Brigade,_30th_Division,_U.S.A._Operations_in_Belgium_and_France,_1917-1919_(IA_history119thinfa00conw).pdf#page=9",
    /* 5 */ "https://upload.wikimedia.org/wikipedia/commons/a/a7/Official_history_of_the_120th_Infantry_%223rd_North_Carolina%22_30th_Division,_from_August_5,_1917,_to_April_17,_1919_-_canal_sector,_Ypres-Lys_offensive,_Somme_offensive_(IA_officialhistoryowalk).pdf#page=9",
    /* 6 */ "https://upload.wikimedia.org/wikipedia/commons/9/98/The_history_of_the_105th_Regiment_of_Engineers,_divisional_engineers_of_the_%22Old_Hickory%22_(30th)_Division_(IA_historyof105thre00sull).pdf#page=59",
    /* 7 */ "https://upload.wikimedia.org/wikipedia/commons/5/51/History_of_the_Fifty-fifth_Field_Artillery_Brigade_..._1917,_1918,_1919_(IA_historyoffiftyfi00baco).pdf#page=21",
    /* 8 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-North-Carolina-1938-PDF-Book.pdf#page=24",
    /* 9 */ "https://worldwartwoveterans.org/wp-content/uploads/2022/06/National-Guard-of-the-State-of-South-Carolina-1938-WM.pdf#page=98",
    /* 10 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Tennessee-1939-PDF-Book.pdf#page=37",
    /* 11 */ "https://achh.army.mil/history/book-wwi-fieldoperations-combatdivs/",
    /* 12 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=175",
    /* 13 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 14 */ "https://www.dac.nc.gov/nc-national-guard-marks-100th-anniversary-30th-infantry-division-%E2%80%9Cold-hickory%E2%80%9D",
    /* 15 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=179",
    /* 16 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 17 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=342",
    /* 18 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=444",
    /* 19 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 20 */ "https://worldwartwoveterans.org/wp-content/uploads/2022/06/National-Guard-of-the-State-of-South-Carolina-1938-WM.pdf#page=114",
    /* 21 */ "https://worldwartwoveterans.org/wp-content/uploads/2022/06/National-Guard-of-the-State-of-South-Carolina-1938-WM.pdf#page=110",
    /* 22 */ "https://worldwartwoveterans.org/wp-content/uploads/2022/06/National-Guard-of-the-State-of-South-Carolina-1938-WM.pdf#page=116",
    /* 23 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=343",
    /* 24 */ "https://www.dncr.nc.gov/blog/2018/06/19/profiles-archives-eugene-e-mcdonald",
    /* 25 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-North-Carolina-1938-PDF-Book.pdf#page=92",
    /* 26 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=445",
    /* 27 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=390",
    /* 28 */ "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/M%20Pdf/cmhPub_60-9-1.pdf?ver=L4ig3OF_uZv503ubdd5hoA%3D%3D#page=183",
    /* 29 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=177",
    /* 30 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=389",
    /* 31 */ "https://upload.wikimedia.org/wikipedia/commons/5/51/History_of_the_Fifty-fifth_Field_Artillery_Brigade_..._1917,_1918,_1919_(IA_historyoffiftyfi00baco).pdf#page=314",
    /* 32 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 33 */ "https://upload.wikimedia.org/wikipedia/commons/5/51/History_of_the_Fifty-fifth_Field_Artillery_Brigade_..._1917,_1918,_1919_(IA_historyoffiftyfi00baco).pdf#page=287",
    /* 34 */ "https://upload.wikimedia.org/wikipedia/commons/5/51/History_of_the_Fifty-fifth_Field_Artillery_Brigade_..._1917,_1918,_1919_(IA_historyoffiftyfi00baco).pdf#page=288",
    /* 35 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=397",
    /* 36 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=398",
    /* 37 */ "https://upload.wikimedia.org/wikipedia/commons/5/51/History_of_the_Fifty-fifth_Field_Artillery_Brigade_..._1917,_1918,_1919_(IA_historyoffiftyfi00baco).pdf#page=139",
    /* 38 */ "https://upload.wikimedia.org/wikipedia/commons/5/51/History_of_the_Fifty-fifth_Field_Artillery_Brigade_..._1917,_1918,_1919_(IA_historyoffiftyfi00baco).pdf#page=327",
    /* 39 */ "https://upload.wikimedia.org/wikipedia/commons/9/98/The_history_of_the_105th_Regiment_of_Engineers,_divisional_engineers_of_the_%22Old_Hickory%22_(30th)_Division_(IA_historyof105thre00sull).pdf#page=60",
    /* 40 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-North-Carolina-1938-PDF-Book.pdf#page=73",
    /* 41 */ "https://upload.wikimedia.org/wikipedia/commons/9/98/The_history_of_the_105th_Regiment_of_Engineers,_divisional_engineers_of_the_%22Old_Hickory%22_(30th)_Division_(IA_historyof105thre00sull).pdf#page=61",
    /* 42 */ "https://mcoecbamcoepwprd01.blob.core.usgovcloudapi.net/library/DonovanPapers/wwi/STUP1/S-Z/StanleyJohn%20W.pdf#page=3",
    /* 43 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-North-Carolina-1938-PDF-Book.pdf#page=190",
    /* 44 */ "https://upload.wikimedia.org/wikipedia/commons/5/51/History_of_the_Fifty-fifth_Field_Artillery_Brigade_..._1917,_1918,_1919_(IA_historyoffiftyfi00baco).pdf#page=49",
    /* 45 */ "https://upload.wikimedia.org/wikipedia/commons/5/51/History_of_the_Fifty-fifth_Field_Artillery_Brigade_..._1917,_1918,_1919_(IA_historyoffiftyfi00baco).pdf#page=85",
    /* 46 */ "https://upload.wikimedia.org/wikipedia/commons/5/51/History_of_the_Fifty-fifth_Field_Artillery_Brigade_..._1917,_1918,_1919_(IA_historyoffiftyfi00baco).pdf#page=86",
    /* 47 */ "https://upload.wikimedia.org/wikipedia/commons/5/51/History_of_the_Fifty-fifth_Field_Artillery_Brigade_..._1917,_1918,_1919_(IA_historyoffiftyfi00baco).pdf#page=89",
    /* 48 */ "https://worldwartwoveterans.org/wp-content/uploads/2022/06/National-Guard-of-the-State-of-South-Carolina-1938-WM.pdf#page=82",
    /* 49 */ "https://upload.wikimedia.org/wikipedia/commons/5/51/History_of_the_Fifty-fifth_Field_Artillery_Brigade_..._1917,_1918,_1919_(IA_historyoffiftyfi00baco).pdf#page=93",
    /* 50 */ "https://upload.wikimedia.org/wikipedia/commons/5/51/History_of_the_Fifty-fifth_Field_Artillery_Brigade_..._1917,_1918,_1919_(IA_historyoffiftyfi00baco).pdf#page=97",
    /* 51 */ "https://worldwartwoveterans.org/wp-content/uploads/2022/06/National-Guard-of-the-State-of-South-Carolina-1938-WM.pdf#page=136",
    /* 52 */ "https://upload.wikimedia.org/wikipedia/commons/5/51/History_of_the_Fifty-fifth_Field_Artillery_Brigade_..._1917,_1918,_1919_(IA_historyoffiftyfi00baco).pdf#page=105",
    /* 53 */ "https://upload.wikimedia.org/wikipedia/commons/5/51/History_of_the_Fifty-fifth_Field_Artillery_Brigade_..._1917,_1918,_1919_(IA_historyoffiftyfi00baco).pdf#page=114",
    /* 54 */ "https://upload.wikimedia.org/wikipedia/commons/5/51/History_of_the_Fifty-fifth_Field_Artillery_Brigade_..._1917,_1918,_1919_(IA_historyoffiftyfi00baco).pdf#page=51",
    /* 55 */ "https://worldwartwoveterans.org/wp-content/uploads/2022/06/National-Guard-of-the-State-of-South-Carolina-1938-WM.pdf#page=104",
    /* 56 */ "https://www.dncr.nc.gov/blog/2018/02/13/profiles-archives-joseph-m-white-sr",
    /* 57 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-North-Carolina-1938-PDF-Book.pdf#page=133",
    /* 58 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 59 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "117-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "117-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Vickers guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "117-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-117-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with two Lewis guns.",
    "113-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "113-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-113-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-115-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "105-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "113-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Vickers guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-105-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "105-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "105-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "105-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "105-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "105-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "105-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "105-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "105-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "105-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "105-san-amb-117": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "105-san-amb-120": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "105-hosp-fh-117": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "105-hosp-fh-120": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 30,
    name: "30th Division",
    subtitle: "Old Hickory · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "59th Infantry Brigade", ["117-inf", "118-inf", "114-mg"]],
        ["brigade-2", "60th Infantry Brigade", ["119-inf", "120-inf", "115-mg"]],
        ["artillery", "55th Field Artillery Brigade", ["113-fa", "114-fa", "115-fa", "105-mortar"]],
        ["troop-title", "Division troops", ["113-mg", "105-eng", "105-sig"]],
        ["trains", "Division trains", ["105-mp", "105-ammo", "105-supply", "105-eng-train", "105-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "59th Brigade", "60th Brigade", "55th Artillery", "Division troops", "Trains"],
    notes: [
        "The Carolinas and Tennessee furnished the 30th Division in 1917. Georgia joined the postwar allocation. The 55th Field Artillery Brigade and the ammunition train served apart from the infantry in France.",
        "Early militia dates describe the traditions recorded in unit histories. When companies merged, the cards name the contributing companies together. State flags identify origins. The thirteen-star flag on the 1775 card represents the Revolutionary period.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "U.S. Army order of battle · Interwar National Guard"],
        [source[2], "Knox County, Tennessee · 117th Infantry"],
        [source[3], "U.S. Army · 118th Infantry lineage and honors"],
        [source[4], "Regimental history · 119th Infantry"],
        [source[5], "Regimental history · 120th Infantry"],
        [source[6], "105th Engineers · Company origins"],
        [source[7], "55th Field Artillery Brigade · Regiments and ammunition train"],
        [source[8], "North Carolina National Guard · 1938 review"],
        [source[9], "South Carolina National Guard · 1938 review"],
        [source[10], "Tennessee National Guard · 1939 review"],
        [source[11], "Army Medical Department · Combat divisions"],
        [source[12], "Army War College · Formation and movements"],
        [source[13], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/d30-division.svg",
    markers: {
      "hq": "../US%20Divisions/1918/30ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/30ID/units/brigade-1.png",
      "117-inf": "../US%20Divisions/1918/30ID/units/117-inf.png",
      "1-117-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20117%20IN%20RGT.png",
      "2-117-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20117%20IN%20RGT.png",
      "3-117-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20117%20IN%20RGT.png",
      "118-inf": "../US%20Divisions/1918/30ID/units/118-inf.png",
      "1-118-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20118%20IN%20RGT.png",
      "2-118-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20118%20IN%20RGT.png",
      "3-118-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20118%20IN%20RGT.png",
      "114-mg": "../US%20Divisions/1918/30ID/units/114-mg.png",
      "brigade-2": "../US%20Divisions/1918/30ID/units/brigade-2.png",
      "119-inf": "../US%20Divisions/1918/30ID/units/119-inf.png",
      "1-119-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20119%20IN%20RGT.png",
      "2-119-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20119%20IN%20RGT.png",
      "3-119-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20119%20IN%20RGT.png",
      "120-inf": "../US%20Divisions/1918/30ID/units/120-inf.png",
      "1-120-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20120%20IN%20RGT.png",
      "2-120-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20120%20IN%20RGT.png",
      "3-120-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20120%20IN%20RGT.png",
      "115-mg": "../US%20Divisions/1918/30ID/units/115-mg.png",
      "artillery": "../US%20Divisions/1918/30ID/units/artillery.png",
      "113-fa": "../US%20Divisions/1918/30ID/units/113-fa.png",
      "1-113-fa": "../US%20Divisions/1918/30ID/units/1-113-fa.png",
      "2-113-fa": "../US%20Divisions/1918/30ID/units/2-113-fa.png",
      "114-fa": "../US%20Divisions/1918/30ID/units/114-fa.png",
      "1-114-fa": "../US%20Divisions/1918/30ID/units/1-114-fa.png",
      "2-114-fa": "../US%20Divisions/1918/30ID/units/2-114-fa.png",
      "115-fa": "../US%20Divisions/1918/30ID/units/115-fa.png",
      "1-115-fa": "../US%20Divisions/1918/30ID/units/1-115-fa.png",
      "2-115-fa": "../US%20Divisions/1918/30ID/units/2-115-fa.png",
      "3-115-fa": "../US%20Divisions/1918/30ID/units/3-115-fa.png",
      "105-mortar": "../US%20Divisions/1918/30ID/units/105-mortar.png",
      "trains": "../US%20Divisions/1918/30ID/units/trains.png",
      "105-mp": "../US%20Divisions/1918/30ID/units/105-mp.png",
      "105-ammo": "../US%20Divisions/1918/30ID/units/105-ammo.png",
      "105-supply": "../US%20Divisions/1918/30ID/units/105-supply.png",
      "105-eng-train": "../US%20Divisions/1918/30ID/units/105-eng-train.png",
      "105-san": "../US%20Divisions/1918/30ID/units/105-san.png",
      "troop-title": "../US%20Divisions/1918/30ID/units/troop-title.png",
      "113-mg": "../US%20Divisions/1918/30ID/units/113-mg.png",
      "105-eng": "../US%20Divisions/1918/30ID/units/105-eng.png",
      "1-105-eng": "../US%20Divisions/1918/30ID/units/1-105-eng.png",
      "2-105-eng": "../US%20Divisions/1918/30ID/units/2-105-eng.png",
      "105-sig": "../US%20Divisions/1918/30ID/units/105-sig.png",
      "hq-troop": "../US%20Divisions/1918/30ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "30th Division",
        origin: "National Guard",
        stages: [
          {symbol: "NC+SC+TN.48.inf.unit", year: "18 July 1917", title: "National Guard", sub: "North Carolina, South Carolina and Tennessee", ref: source[12]},
          {symbol: "NC+SC+TN.48.inf.div.30", year: "Aug 1917", title: "30th Division", sub: "Camp Sevier · South Carolina", ref: source[12]},
          {symbol: "@hq", year: "1918", title: "30th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "GA.48.hq.div.30", year: "24 Aug 1926", title: "30th Division", sub: "Headquarters · Atlanta, Georgia", ref: source[1]},
          {symbol: "NC.50.ar.bde.30", year: "2017", title: "30th Armored Brigade Combat Team", sub: "Clinton · North Carolina", ref: source[14]}
        ],
        body: [
          ["Greenville, South Carolina", "The War Department drew the division from three states. The Guardsmen entered the federal draft on 5 August. Maj. Gen. John F. Morrison took command at Camp Sevier on 28 August."],
          ["12 September 1917", "The division formed its two infantry brigades under the new tables. In October, men from Camps Gordon, Jackson and Pike brought the units up to strength."],
          ["1919–26", "Headquarters returned aboard the Madawaska and demobilized at Camp Jackson on 7 May 1919. Georgia joined the original three states when the Army allotted the postwar division. The new headquarters received federal recognition at Atlanta."],
          ["The division’s centennial", "In 2017 the North Carolina National Guard identified the 30th Armored Brigade Combat Team at Clinton as the organization carrying the division’s lineage and honors."],
          ["1918 order of battle", "British and Australian artillery supported the 30th Division during the Somme offensive. British field ambulances also served with the division in 1918."]
        ],
        rows: [],
        links: [
          [source[14], "North Carolina National Guard · Old Hickory centennial"],
          [source[1], "Army order of battle · Interwar headquarters"],
          [source[15], "Army War College · Somme offensive"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "30th Division",
        stages: [
          {symbol: "NC+SC+TN.48.inf.div.30", year: "Aug 1917", title: "30th Division", sub: "Camp Sevier · South Carolina", ref: source[12]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "30th Division headquarters", ref: source[0]}
        ],
        body: [
          ["Division headquarters", "The troop served directly with division headquarters. On 1 May 1918 headquarters left Camp Sevier for the movement overseas. The Army lists the troop separately from the military police in the division trains."]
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
                {symbol: "NC+SC+TN.48.inf.div.30", year: "Aug 1917", title: "30th Division", sub: "Camp Sevier · South Carolina", ref: source[12]}
              ],
            ref: source[16]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "59th Infantry Brigade",
        origin: "Tennessee and South Carolina",
        stages: [
          {symbol: "TN+SC.48.inf.unit", year: "Sept 1917", title: "Tennessee and South Carolina", sub: "3rd Tennessee and 1st South Carolina", ref: source[12]},
          {symbol: "@brigade-1", year: "1918", title: "59th Infantry Brigade", sub: "30th Division", ref: source[0]},
          {symbol: "GA.48.inf.bde.59", year: "1923", title: "59th Infantry Brigade", sub: "Headquarters · Macon, Georgia", ref: source[17]},
          {symbol: "SC.48.inf.bde.59", year: "1932", title: "59th Infantry Brigade", sub: "Headquarters · Columbia, South Carolina", ref: source[17]}
        ],
        body: [
          ["59th Brigade", "The two state infantry regiments formed the core of the brigade. Detachments also came from the 1st North Carolina, 2nd South Carolina and Tennessee cavalry."],
          ["New York to England", "The brigade left Camp Sevier on 1 May 1918 for Camp Mills, New York. The infantry crossed the Atlantic in May. After the war the Army allotted brigade headquarters to Georgia."],
          ["1918 organization", "117th Infantry, 118th Infantry and the 114th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[17], "59th Infantry Brigade · 1923"]
        ]
      },
      "117-inf": {
        name: "117th Infantry",
        origin: "3rd Tennessee Infantry",
        stages: [
          {symbol: "TN.48.inf.reg.3", year: "1916–17", title: "3rd Tennessee Infantry", sub: "Knoxville · Mexican border service", ref: source[2]},
          {symbol: "TN.48.inf.reg.117", year: "Sept 1917", title: "117th Infantry", sub: "Camp Sevier · South Carolina", ref: source[2]},
          {symbol: "@117-inf", year: "1918", title: "117th Infantry", sub: "59th Infantry Brigade", ref: source[0]},
          {symbol: "TN.48.inf.reg.117", year: "1923", title: "117th Infantry", sub: "Knoxville · Tennessee National Guard", ref: source[18]}
        ],
        body: [
          ["East Tennessee", "The 3rd Tennessee returned to Knoxville on 20 March 1917 after nine months on the border. Colonel Cary F. Spence led it to Camp Sevier. The regiment received 1,676 drafted men from Camp Gordon during the fall."],
          ["Recruiting towns", "The Knoxville history identifies where each company recruited in 1917. Those locations describe the companies at the time of reorganization."],
          ["After the war", "The regiment demobilized on 17 April 1919 at Fort Oglethorpe, Georgia. In 1921 Tennessee combined its 4th Infantry with the reconstituted 117th. The headquarters later moved to Knoxville."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "117-inf-hq",
            label: "HQ Company",
            station: "Knoxville · Tennessee",
            group: "Regimental companies",
            info: description["117-inf-hq"],
            history: "The regiment’s 1917 roster lists Knoxville as the recruiting area for Headquarters Company, commanded by Capt. Thomas J. Wyrick.",
            stages: [
                {symbol: "TN.48.hq.co..117", year: "Sept 1917", title: "Headquarters Company", sub: "117th Infantry · Knoxville", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "117-inf-mg",
            label: "Machine Gun Company",
            station: "Knoxville · Tennessee",
            group: "Regimental companies",
            info: description["117-inf-mg"],
            history: "The regiment’s 1917 roster lists Knoxville as the recruiting area for Machine Gun Company, commanded by Capt. Robert A. McMillan.",
            stages: [
                {symbol: "TN.48.mg.co..117", year: "Sept 1917", title: "Machine Gun Company", sub: "117th Infantry · Knoxville", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "117-inf-supply",
            label: "Supply Company",
            station: "Knoxville · Tennessee",
            group: "Regimental companies",
            info: description["117-inf-supply"],
            history: "The regiment’s 1917 roster lists Knoxville as the recruiting area for Supply Company, commanded by Capt. Roscoe A. D. Stanis.",
            stages: [
                {symbol: "TN.48.sup.co..117", year: "Sept 1917", title: "Supply Company", sub: "117th Infantry · Knoxville", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "1-117-a",
            label: "Company A",
            station: "Knoxville · Tennessee",
            group: "1st Battalion",
            info: description["1-117-a"],
            history: "The regiment’s 1917 roster lists Knoxville as the recruiting area for Company A, commanded by Capt. Ernest W. Andes.",
            stages: [
                {symbol: "TN.48.inf.co.A.117", year: "Sept 1917", title: "Company A", sub: "117th Infantry · Knoxville", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "1-117-b",
            label: "Company B",
            station: "Maryville and Knoxville · Tennessee",
            group: "1st Battalion",
            info: description["1-117-a"],
            history: "The regiment’s 1917 roster lists Maryville and Knoxville as the recruiting area for Company B, commanded by Capt. Emerson J. Lones.",
            stages: [
                {symbol: "TN.48.inf.co.B.117", year: "Sept 1917", title: "Company B", sub: "117th Infantry · Maryville and Knoxville", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "1-117-c",
            label: "Company C",
            station: "Knoxville · Tennessee",
            group: "1st Battalion",
            info: description["1-117-a"],
            history: "The regiment’s 1917 roster lists Knoxville as the recruiting area for Company C, commanded by Capt. George A. Blair.",
            stages: [
                {symbol: "TN.48.inf.co.C.117", year: "Sept 1917", title: "Company C", sub: "117th Infantry · Knoxville", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "1-117-d",
            label: "Company D",
            station: "Knoxville · Tennessee",
            group: "1st Battalion",
            info: description["1-117-a"],
            history: "The regiment’s 1917 roster lists Knoxville as the recruiting area for Company D, commanded by Capt. Harry W. Curtis Jr..",
            stages: [
                {symbol: "TN.48.inf.co.D.117", year: "Sept 1917", title: "Company D", sub: "117th Infantry · Knoxville", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "2-117-e",
            label: "Company E",
            station: "Hampton · Tennessee",
            group: "2nd Battalion",
            info: description["1-117-a"],
            history: "The regiment’s 1917 roster lists Hampton as the recruiting area for Company E, commanded by Capt. Philip I. Brummit.",
            stages: [
                {symbol: "TN.48.inf.co.E.117", year: "Sept 1917", title: "Company E", sub: "117th Infantry · Hampton", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "2-117-f",
            label: "Company F",
            station: "Johnson City · Tennessee",
            group: "2nd Battalion",
            info: description["1-117-a"],
            history: "The regiment’s 1917 roster lists Johnson City as the recruiting area for Company F, commanded by Capt. George H. Scott.",
            stages: [
                {symbol: "TN.48.inf.co.F.117", year: "Sept 1917", title: "Company F", sub: "117th Infantry · Johnson City", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "2-117-g",
            label: "Company G",
            station: "Elizabethton · Tennessee",
            group: "2nd Battalion",
            info: description["1-117-a"],
            history: "The regiment’s 1917 roster lists Elizabethton as the recruiting area for Company G, commanded by Capt. E. C. Cass.",
            stages: [
                {symbol: "TN.48.inf.co.G.117", year: "Sept 1917", title: "Company G", sub: "117th Infantry · Elizabethton", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "2-117-h",
            label: "Company H",
            station: "Bristol · Tennessee",
            group: "2nd Battalion",
            info: description["1-117-a"],
            history: "The regiment’s 1917 roster lists Bristol as the recruiting area for Company H, commanded by Capt. W. A. Buckles.",
            stages: [
                {symbol: "TN.48.inf.co.H.117", year: "Sept 1917", title: "Company H", sub: "117th Infantry · Bristol", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "3-117-i",
            label: "Company I",
            station: "Athens · Tennessee",
            group: "3rd Battalion",
            info: description["1-117-a"],
            history: "The regiment’s 1917 roster lists Athens as the recruiting area for Company I, commanded by Capt. Nathaniel Callen.",
            stages: [
                {symbol: "TN.48.inf.co.I.117", year: "Sept 1917", title: "Company I", sub: "117th Infantry · Athens", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "3-117-k",
            label: "Company K",
            station: "Chattanooga · Tennessee",
            group: "3rd Battalion",
            info: description["1-117-a"],
            history: "The regiment’s 1917 roster lists Chattanooga as the recruiting area for Company K, commanded by Capt. Ernest Bell.",
            stages: [
                {symbol: "TN.48.inf.co.K.117", year: "Sept 1917", title: "Company K", sub: "117th Infantry · Chattanooga", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "3-117-l",
            label: "Company L",
            station: "Etowah · Tennessee",
            group: "3rd Battalion",
            info: description["1-117-a"],
            history: "The regiment’s 1917 roster lists Etowah as the recruiting area for Company L, commanded by Capt. David W. Lillard.",
            stages: [
                {symbol: "TN.48.inf.co.L.117", year: "Sept 1917", title: "Company L", sub: "117th Infantry · Etowah", ref: source[2]}
              ],
            ref: source[2]
          },
          {
            id: "3-117-m",
            label: "Company M",
            station: "Tellico Plains · Tennessee",
            group: "3rd Battalion",
            info: description["1-117-a"],
            history: "The regiment’s 1917 roster lists Tellico Plains as the recruiting area for Company M, commanded by Capt. Burley J. Pennington.",
            stages: [
                {symbol: "TN.48.inf.co.M.117", year: "Sept 1917", title: "Company M", sub: "117th Infantry · Tellico Plains", ref: source[2]}
              ],
            ref: source[2]
          }
        ],
        related: ["118-inf", "114-mg"],
        links: [
          [source[2], "Knox County, Tennessee, in World War I · 117th Infantry"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[19], "AEF organization tables · 1918"],
          [source[18], "117th Infantry · 1923"]
        ]
      },
      "118-inf": {
        name: "118th Infantry",
        origin: "1st South Carolina",
        stages: [
          {symbol: "SC.33.inf.reg.1", year: "Jan 1861", title: "1st South Carolina", sub: "Gregg’s Regiment · Volunteer Militia", ref: source[3]},
          {symbol: "SC.38.inf.reg.3", year: "1883", title: "3rd South Carolina Infantry", sub: "Reorganized state companies", ref: source[3]},
          {symbol: "SC.45.inf.reg.1", year: "c. 1900", title: "1st South Carolina Infantry", sub: "South Carolina state troops", ref: source[3]},
          {symbol: "SC.48.inf.reg.118", year: "12 Sept 1917", title: "118th Infantry", sub: "59th Brigade · Camp Sevier", ref: source[3]},
          {symbol: "@118-inf", year: "1918", title: "118th Infantry", sub: "59th Infantry Brigade", ref: source[0]},
          {symbol: "SC.48.inf.reg.118", year: "1919–21", title: "118th Infantry", sub: "Consolidation · Columbia, South Carolina", ref: source[3]}
        ],
        body: [
          ["Gregg’s Regiment", "Annex 2 of the Army’s lineage certificate follows the 1st Regiment through its surrender at Appomattox. Separate companies reorganized in 1875–78. They formed the 3rd Infantry in 1883 and took the number 1 again around 1900."],
          ["Two South Carolina lines", "The 1st entered federal service at Camp Moore in July 1916. In 1917 it became the wartime 118th. Most of the 2nd went to the 105th Ammunition Train. After demobilization the state combined the two lines and established headquarters at Columbia on 28 July 1921."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "118-inf-hq",
            label: "HQ Company",
            station: "118th Infantry",
            group: "Regimental companies",
            info: description["117-inf-hq"],
            stages: [
                {symbol: "SC.48.inf.reg.118", year: "12 Sept 1917", title: "118th Infantry", sub: "59th Brigade · Camp Sevier", ref: source[3]}
              ],
            ref: source[19]
          },
          {
            id: "118-inf-mg",
            label: "Machine Gun Company",
            station: "118th Infantry",
            group: "Regimental companies",
            info: description["117-inf-mg"],
            stages: [
                {symbol: "SC.48.inf.reg.118", year: "12 Sept 1917", title: "118th Infantry", sub: "59th Brigade · Camp Sevier", ref: source[3]}
              ],
            ref: source[19]
          },
          {
            id: "118-inf-supply",
            label: "Supply Company",
            station: "118th Infantry",
            group: "Regimental companies",
            info: description["117-inf-supply"],
            stages: [
                {symbol: "SC.48.inf.reg.118", year: "12 Sept 1917", title: "118th Infantry", sub: "59th Brigade · Camp Sevier", ref: source[3]}
              ],
            ref: source[19]
          },
          {
            id: "1-118-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-117-a"],
            stages: [
                {symbol: "SC.48.inf.reg.118", year: "12 Sept 1917", title: "118th Infantry", sub: "59th Brigade · Camp Sevier", ref: source[3]},
                {symbol: "@1-118-inf", year: "1918", title: "1st Battalion", sub: "118th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "1-118-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-117-a"],
            stages: [
                {symbol: "SC.48.inf.reg.118", year: "12 Sept 1917", title: "118th Infantry", sub: "59th Brigade · Camp Sevier", ref: source[3]},
                {symbol: "@1-118-inf", year: "1918", title: "1st Battalion", sub: "118th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "1-118-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-117-a"],
            stages: [
                {symbol: "SC.48.inf.reg.118", year: "12 Sept 1917", title: "118th Infantry", sub: "59th Brigade · Camp Sevier", ref: source[3]},
                {symbol: "@1-118-inf", year: "1918", title: "1st Battalion", sub: "118th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "1-118-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-117-a"],
            stages: [
                {symbol: "SC.48.inf.reg.118", year: "12 Sept 1917", title: "118th Infantry", sub: "59th Brigade · Camp Sevier", ref: source[3]},
                {symbol: "@1-118-inf", year: "1918", title: "1st Battalion", sub: "118th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "2-118-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-117-a"],
            stages: [
                {symbol: "SC.48.inf.reg.118", year: "12 Sept 1917", title: "118th Infantry", sub: "59th Brigade · Camp Sevier", ref: source[3]},
                {symbol: "@2-118-inf", year: "1918", title: "2nd Battalion", sub: "118th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "2-118-f",
            label: "Company F",
            station: "South Carolina Guard",
            group: "2nd Battalion",
            info: description["1-117-a"],
            history: "The South Carolina Guard traces Morgan Rifles to Company F under Capt. Birchette T. Justice on the Mexican border. It served under the same letter in the 118th.",
            stages: [
                {symbol: "SC.31.inf.co..36", year: "1856", title: "Morgan Rifles", sub: "36th Regiment · South Carolina Militia", ref: source[9]},
                {symbol: "SC.48.inf.co.F.1", year: "1916", title: "Company F", sub: "1st South Carolina · El Paso", ref: source[9]}
              ],
            ref: source[9]
          },
          {
            id: "2-118-g",
            label: "Company G",
            station: "South Carolina Guard",
            group: "2nd Battalion",
            info: description["1-117-a"],
            history: "The South Carolina Guard traces Company K to Company G under Capt. Samuel Parks on the Mexican border. It served under the same letter in the 118th.",
            stages: [
                {symbol: "SC.45.inf.co.K.1", year: "1900", title: "Company K", sub: "1st South Carolina Infantry", ref: source[20]},
                {symbol: "SC.48.inf.co.G.1", year: "1916", title: "Company G", sub: "1st South Carolina · El Paso", ref: source[20]}
              ],
            ref: source[20]
          },
          {
            id: "2-118-h",
            label: "Company H",
            station: "South Carolina Guard",
            group: "2nd Battalion",
            info: description["1-117-a"],
            history: "The South Carolina Guard traces Catawba Rifles to Company H under Capt. L. C. McFadden on the Mexican border. It served under the same letter in the 118th.",
            stages: [
                {symbol: "SC.37.inf.co", year: "1877", title: "Catawba Rifles", sub: "South Carolina militia", ref: source[21]},
                {symbol: "SC.45.inf.co.G.1", year: "1898", title: "Company G", sub: "1st South Carolina Volunteers", ref: source[21]},
                {symbol: "SC.48.inf.co.H.1", year: "1916", title: "Company H", sub: "1st South Carolina · El Paso", ref: source[21]}
              ],
            ref: source[21]
          },
          {
            id: "3-118-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-117-a"],
            stages: [
                {symbol: "SC.48.inf.reg.118", year: "12 Sept 1917", title: "118th Infantry", sub: "59th Brigade · Camp Sevier", ref: source[3]},
                {symbol: "@3-118-inf", year: "1918", title: "3rd Battalion", sub: "118th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "3-118-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-117-a"],
            stages: [
                {symbol: "SC.48.inf.reg.118", year: "12 Sept 1917", title: "118th Infantry", sub: "59th Brigade · Camp Sevier", ref: source[3]},
                {symbol: "@3-118-inf", year: "1918", title: "3rd Battalion", sub: "118th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "3-118-l",
            label: "Company L",
            station: "South Carolina Guard",
            group: "3rd Battalion",
            info: description["1-117-a"],
            history: "The South Carolina Guard traces Hartsville Light Infantry to Company L under Capt. Robert E. Craig on the Mexican border. It served under the same letter in the 118th.",
            stages: [
                {symbol: "SC.45.inf.co.I.3", year: "1902", title: "Hartsville Light Infantry", sub: "Company I · 3rd South Carolina", ref: source[22]},
                {symbol: "SC.48.inf.co.L.1", year: "1916", title: "Company L", sub: "1st South Carolina · El Paso", ref: source[22]}
              ],
            ref: source[22]
          },
          {
            id: "3-118-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-117-a"],
            stages: [
                {symbol: "SC.48.inf.reg.118", year: "12 Sept 1917", title: "118th Infantry", sub: "59th Brigade · Camp Sevier", ref: source[3]},
                {symbol: "@3-118-inf", year: "1918", title: "3rd Battalion", sub: "118th Infantry", ref: source[0]}
              ],
            ref: source[19]
          }
        ],
        related: ["117-inf", "114-mg"],
        links: [
          [source[3], "Army lineage certificate · 118th Infantry, Annex 2"],
          [source[9], "South Carolina National Guard · Company F and other company histories"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[19], "AEF organization tables · 1918"]
        ]
      },
      "114-mg": {
        name: "114th Machine Gun Battalion",
        origin: "Tennessee Cavalry",
        stages: [
          {symbol: "TN.48.cav.co.B", year: "Aug 1917", title: "Tennessee Cavalry", sub: "Troop B · One contributing unit", ref: source[10]},
          {symbol: "@114-mg", year: "1918", title: "114th Machine Gun Battalion", sub: "59th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["From the border to Belgium", "Troop B had served at El Paso in 1916–17. On its return to federal service it became Company B of the brigade machine gun battalion. The Tennessee history records service in the Ypres and Somme sectors."],
          ["Company B after the war", "After muster out on 4 April 1919, the company reorganized in 1923 as Service Troop, 109th Cavalry. It resumed the designation Troop B in 1928."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "114-mg-a",
            label: "Company A",
            station: "114th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["117-inf-mg"],
            stages: [
                {symbol: "@114-mg", year: "1918", title: "114th Machine Gun Battalion", sub: "Parent unit · 30th Division", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "114-mg-b",
            label: "Company B",
            station: "Tennessee Cavalry",
            group: "Machine gun companies",
            info: description["117-inf-mg"],
            history: "James P. Fyffe first commanded Troop B. The troop returned to federal service on 4 August 1917 and became Company B of the 114th.",
            stages: [
                {symbol: "TN.45.cav.co.B", year: "4 Oct 1901", title: "Troop B", sub: "Tennessee · Unassigned cavalry", ref: source[10]},
                {symbol: "TN.48.cav.co.B", year: "Aug 1917", title: "Troop B", sub: "Tennessee Cavalry", ref: source[10]}
              ],
            ref: source[10]
          },
          {
            id: "114-mg-c",
            label: "Company C",
            station: "114th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["117-inf-mg"],
            stages: [
                {symbol: "@114-mg", year: "1918", title: "114th Machine Gun Battalion", sub: "Parent unit · 30th Division", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "114-mg-d",
            label: "Company D",
            station: "114th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["117-inf-mg"],
            stages: [
                {symbol: "@114-mg", year: "1918", title: "114th Machine Gun Battalion", sub: "Parent unit · 30th Division", ref: source[0]}
              ],
            ref: source[19]
          }
        ],
        related: ["117-inf", "118-inf"],
        links: [
          [source[10], "Tennessee National Guard · Troop B, 109th Cavalry"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[19], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "60th Infantry Brigade",
        origin: "North Carolina Infantry",
        stages: [
          {symbol: "NC.48.inf.unit", year: "Sept 1917", title: "North Carolina Infantry", sub: "2nd and 3rd Regiments", ref: source[12]},
          {symbol: "@brigade-2", year: "1918", title: "60th Infantry Brigade", sub: "30th Division", ref: source[0]},
          {symbol: "NC.48.inf.bde.60", year: "1 June 1926", title: "60th Infantry Brigade", sub: "Headquarters · Raleigh, North Carolina", ref: source[23]},
          {symbol: "NC.48.inf.bde.60", year: "1937", title: "60th Infantry Brigade", sub: "Headquarters · Graham, North Carolina", ref: source[23]}
        ],
        body: [
          ["North Carolina regiments", "The 2nd and 3rd North Carolina formed the core of the brigade. The 1st North Carolina, 2nd Tennessee and North Carolina cavalry supplied additional troops."],
          ["Movement overseas", "The brigade left Camp Sevier on 1 May 1918 for Camp Merritt, New Jersey. Its infantry landed in England before crossing the Channel to Calais."],
          ["1918 organization", "119th Infantry, 120th Infantry and the 115th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[23], "60th Infantry Brigade · 1 June 1926"]
        ]
      },
      "119-inf": {
        name: "119th Infantry",
        origin: "2nd North Carolina Infantry",
        stages: [
          {symbol: "NC.48.inf.reg.2", year: "16 June 1916", title: "2nd North Carolina Infantry", sub: "Federal service · Mexican border", ref: source[4]},
          {symbol: "NC.48.inf.reg.119", year: "Sept 1917", title: "119th Infantry", sub: "Camp Sevier · South Carolina", ref: source[4]},
          {symbol: "@119-inf", year: "1918", title: "119th Infantry", sub: "60th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Continuous federal service", "After six months on the Mexican border, the 2nd North Carolina stayed in federal service. It went to Camp Sevier on 1 August 1917 and joined the 60th Brigade as the 119th."],
          ["Tennessee replacements", "Many men of Companies A, B, C, D, H, I, K and L of the 2nd Tennessee transferred to the regiment. The regimental history describes personnel transfers without assigning those Tennessee company letters to new companies."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "119-inf-hq",
            label: "HQ Company",
            station: "119th Infantry",
            group: "Regimental companies",
            info: description["117-inf-hq"],
            stages: [
                {symbol: "NC.48.inf.reg.119", year: "Sept 1917", title: "119th Infantry", sub: "Camp Sevier · South Carolina", ref: source[4]}
              ],
            ref: source[19]
          },
          {
            id: "119-inf-mg",
            label: "Machine Gun Company",
            station: "119th Infantry",
            group: "Regimental companies",
            info: description["117-inf-mg"],
            stages: [
                {symbol: "NC.48.inf.reg.119", year: "Sept 1917", title: "119th Infantry", sub: "Camp Sevier · South Carolina", ref: source[4]}
              ],
            ref: source[19]
          },
          {
            id: "119-inf-supply",
            label: "Supply Company",
            station: "119th Infantry",
            group: "Regimental companies",
            info: description["117-inf-supply"],
            stages: [
                {symbol: "NC.48.inf.reg.119", year: "Sept 1917", title: "119th Infantry", sub: "Camp Sevier · South Carolina", ref: source[4]}
              ],
            ref: source[19]
          },
          {
            id: "1-119-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-117-a"],
            stages: [
                {symbol: "NC.48.inf.reg.119", year: "Sept 1917", title: "119th Infantry", sub: "Camp Sevier · South Carolina", ref: source[4]},
                {symbol: "@1-119-inf", year: "1918", title: "1st Battalion", sub: "119th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "1-119-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-117-a"],
            stages: [
                {symbol: "NC.48.inf.reg.119", year: "Sept 1917", title: "119th Infantry", sub: "Camp Sevier · South Carolina", ref: source[4]},
                {symbol: "@1-119-inf", year: "1918", title: "1st Battalion", sub: "119th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "1-119-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-117-a"],
            stages: [
                {symbol: "NC.48.inf.reg.119", year: "Sept 1917", title: "119th Infantry", sub: "Camp Sevier · South Carolina", ref: source[4]},
                {symbol: "@1-119-inf", year: "1918", title: "1st Battalion", sub: "119th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "1-119-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-117-a"],
            stages: [
                {symbol: "NC.48.inf.reg.119", year: "Sept 1917", title: "119th Infantry", sub: "Camp Sevier · South Carolina", ref: source[4]},
                {symbol: "@1-119-inf", year: "1918", title: "1st Battalion", sub: "119th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "2-119-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-117-a"],
            stages: [
                {symbol: "NC.48.inf.reg.119", year: "Sept 1917", title: "119th Infantry", sub: "Camp Sevier · South Carolina", ref: source[4]},
                {symbol: "@2-119-inf", year: "1918", title: "2nd Battalion", sub: "119th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "2-119-f",
            label: "Company F",
            station: "North Carolina Guard",
            group: "2nd Battalion",
            info: description["1-117-a"],
            history: "The state archives trace Eugene McDonald’s company to Camp Sevier and its new designation as Company F of the 119th Infantry.",
            stages: [
                {symbol: "NC.48.inf.co.F.2", year: "Aug 1917", title: "Company F", sub: "2nd North Carolina Infantry", ref: source[24]}
              ],
            ref: source[24]
          },
          {
            id: "2-119-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-117-a"],
            stages: [
                {symbol: "NC.48.inf.reg.119", year: "Sept 1917", title: "119th Infantry", sub: "Camp Sevier · South Carolina", ref: source[4]},
                {symbol: "@2-119-inf", year: "1918", title: "2nd Battalion", sub: "119th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "2-119-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-117-a"],
            stages: [
                {symbol: "NC.48.inf.reg.119", year: "Sept 1917", title: "119th Infantry", sub: "Camp Sevier · South Carolina", ref: source[4]},
                {symbol: "@2-119-inf", year: "1918", title: "2nd Battalion", sub: "119th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "3-119-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-117-a"],
            stages: [
                {symbol: "NC.48.inf.reg.119", year: "Sept 1917", title: "119th Infantry", sub: "Camp Sevier · South Carolina", ref: source[4]},
                {symbol: "@3-119-inf", year: "1918", title: "3rd Battalion", sub: "119th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "3-119-k",
            label: "Company K",
            station: "Wilson · North Carolina",
            group: "3rd Battalion",
            info: description["1-117-a"],
            history: "In 1898 Company K succeeded Company F in Wilson. It retained its letter when the 2nd North Carolina became the 119th Infantry.",
            stages: [
                {symbol: "NC.45.inf.co.K.2", year: "1898", title: "Company K", sub: "Wilson · 2nd North Carolina", ref: source[25]},
                {symbol: "NC.48.inf.co.K.2", year: "1916", title: "Company K", sub: "Mexican border · 2nd North Carolina", ref: source[25]}
              ],
            ref: source[25]
          },
          {
            id: "3-119-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-117-a"],
            stages: [
                {symbol: "NC.48.inf.reg.119", year: "Sept 1917", title: "119th Infantry", sub: "Camp Sevier · South Carolina", ref: source[4]},
                {symbol: "@3-119-inf", year: "1918", title: "3rd Battalion", sub: "119th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "3-119-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-117-a"],
            stages: [
                {symbol: "NC.48.inf.reg.119", year: "Sept 1917", title: "119th Infantry", sub: "Camp Sevier · South Carolina", ref: source[4]},
                {symbol: "@3-119-inf", year: "1918", title: "3rd Battalion", sub: "119th Infantry", ref: source[0]}
              ],
            ref: source[19]
          }
        ],
        related: ["120-inf", "115-mg"],
        links: [
          [source[4], "History of the 119th Infantry · Organization"],
          [source[24], "North Carolina archives · Eugene E. McDonald, Company F"],
          [source[25], "North Carolina National Guard · Wilson companies"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[19], "AEF organization tables · 1918"]
        ]
      },
      "120-inf": {
        name: "120th Infantry",
        origin: "3rd North Carolina Infantry",
        stages: [
          {symbol: "NC.48.inf.reg.3", year: "5 Aug 1917", title: "3rd North Carolina Infantry", sub: "Colonel Sidney W. Minor", ref: source[5]},
          {symbol: "NC.48.inf.reg.120", year: "Sept 1917", title: "120th Infantry", sub: "Camp Sevier · South Carolina", ref: source[5]},
          {symbol: "@120-inf", year: "1918", title: "120th Infantry", sub: "60th Infantry Brigade", ref: source[0]},
          {symbol: "NC.48.inf.reg.120", year: "8 Nov 1921", title: "120th Infantry", sub: "Graham · North Carolina National Guard", ref: source[26]}
        ],
        body: [
          ["Twelve North Carolina companies", "The regiment’s history identifies each company by its town and captain at federal induction. Majors Don E. Scott, William A. Graham and Wade H. Phillips commanded the three battalions."],
          ["North Carolina after the war", "The regiment demobilized at Camp Jackson on 17 April 1919. North Carolina’s newly organized 1st Infantry took the 120th designation in November 1921."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "120-inf-hq",
            label: "HQ Company",
            station: "120th Infantry",
            group: "Regimental companies",
            info: description["117-inf-hq"],
            history: "Major Don E. Scott began forming the company and Capt. Thomas Fauntleroy of Memphis completed it. Most men came from Tennessee.",
            stages: [
                {symbol: "TN.48.hq.co..120", year: "1917", title: "Headquarters Company", sub: "Mainly Tennessee recruits", ref: source[5]}
              ],
            ref: source[5]
          },
          {
            id: "120-inf-mg",
            label: "Machine Gun Company",
            station: "120th Infantry",
            group: "Regimental companies",
            info: description["117-inf-mg"],
            history: "Capt. Charles F. Lumsden of Raleigh commanded the machine gun company.",
            stages: [
                {symbol: "NC.48.mg.co..120", year: "1917", title: "Machine Gun Company", sub: "North Carolina", ref: source[5]}
              ],
            ref: source[5]
          },
          {
            id: "120-inf-supply",
            label: "Supply Company",
            station: "120th Infantry",
            group: "Regimental companies",
            info: description["117-inf-supply"],
            history: "Capt. Stephen E. Winston commanded the North Carolina supply company.",
            stages: [
                {symbol: "NC.48.sup.co..120", year: "1917", title: "Supply Company", sub: "North Carolina", ref: source[5]}
              ],
            ref: source[5]
          },
          {
            id: "1-120-a",
            label: "Company A",
            station: "Lexington · North Carolina",
            group: "1st Battalion",
            info: description["1-117-a"],
            history: "Company A organized at Lexington under Capt. James A. Leonard. The regimental history places it in the 3rd North Carolina when the regiment entered the federal draft.",
            stages: [
                {symbol: "NC.48.inf.co.A.3", year: "5 Aug 1917", title: "Company A", sub: "3rd North Carolina · Lexington", ref: source[5]},
                {symbol: "NC.48.inf.co.A.120", year: "Sept 1917", title: "Company A", sub: "120th Infantry · Camp Sevier", ref: source[5]}
              ],
            ref: source[5]
          },
          {
            id: "1-120-b",
            label: "Company B",
            station: "Raleigh · North Carolina",
            group: "1st Battalion",
            info: description["1-117-a"],
            history: "Company B organized at Raleigh under Capt. Walter Clark Jr.. The regimental history places it in the 3rd North Carolina when the regiment entered the federal draft.",
            stages: [
                {symbol: "NC.48.inf.co.B.3", year: "5 Aug 1917", title: "Company B", sub: "3rd North Carolina · Raleigh", ref: source[5]},
                {symbol: "NC.48.inf.co.B.120", year: "Sept 1917", title: "Company B", sub: "120th Infantry · Camp Sevier", ref: source[5]}
              ],
            ref: source[5]
          },
          {
            id: "1-120-c",
            label: "Company C",
            station: "Henderson · North Carolina",
            group: "1st Battalion",
            info: description["1-117-a"],
            history: "Company C organized at Henderson under Capt. James W. Jenkins. The regimental history places it in the 3rd North Carolina when the regiment entered the federal draft.",
            stages: [
                {symbol: "NC.48.inf.co.C.3", year: "5 Aug 1917", title: "Company C", sub: "3rd North Carolina · Henderson", ref: source[5]},
                {symbol: "NC.48.inf.co.C.120", year: "Sept 1917", title: "Company C", sub: "120th Infantry · Camp Sevier", ref: source[5]}
              ],
            ref: source[5]
          },
          {
            id: "1-120-d",
            label: "Company D",
            station: "Louisburg · North Carolina",
            group: "1st Battalion",
            info: description["1-117-a"],
            history: "Company D organized at Louisburg under Capt. Samuel P. Boddie. The regimental history places it in the 3rd North Carolina when the regiment entered the federal draft.",
            stages: [
                {symbol: "NC.48.inf.co.D.3", year: "5 Aug 1917", title: "Company D", sub: "3rd North Carolina · Louisburg", ref: source[5]},
                {symbol: "NC.48.inf.co.D.120", year: "Sept 1917", title: "Company D", sub: "120th Infantry · Camp Sevier", ref: source[5]}
              ],
            ref: source[5]
          },
          {
            id: "2-120-e",
            label: "Company E",
            station: "Oxford · North Carolina",
            group: "2nd Battalion",
            info: description["1-117-a"],
            history: "Company E organized at Oxford under Capt. Elbert E. Fuller. The regimental history places it in the 3rd North Carolina when the regiment entered the federal draft.",
            stages: [
                {symbol: "NC.48.inf.co.E.3", year: "5 Aug 1917", title: "Company E", sub: "3rd North Carolina · Oxford", ref: source[5]},
                {symbol: "NC.48.inf.co.E.120", year: "Sept 1917", title: "Company E", sub: "120th Infantry · Camp Sevier", ref: source[5]}
              ],
            ref: source[5]
          },
          {
            id: "2-120-f",
            label: "Company F",
            station: "Franklinton · North Carolina",
            group: "2nd Battalion",
            info: description["1-117-a"],
            history: "Company F organized at Franklinton under Capt. James E. Whitfield. The regimental history places it in the 3rd North Carolina when the regiment entered the federal draft.",
            stages: [
                {symbol: "NC.48.inf.co.F.3", year: "5 Aug 1917", title: "Company F", sub: "3rd North Carolina · Franklinton", ref: source[5]},
                {symbol: "NC.48.inf.co.F.120", year: "Sept 1917", title: "Company F", sub: "120th Infantry · Camp Sevier", ref: source[5]}
              ],
            ref: source[5]
          },
          {
            id: "2-120-g",
            label: "Company G",
            station: "Reidsville · North Carolina",
            group: "2nd Battalion",
            info: description["1-117-a"],
            history: "Company G organized at Reidsville under Capt. James H. Mobley. The regimental history places it in the 3rd North Carolina when the regiment entered the federal draft.",
            stages: [
                {symbol: "NC.48.inf.co.G.3", year: "5 Aug 1917", title: "Company G", sub: "3rd North Carolina · Reidsville", ref: source[5]},
                {symbol: "NC.48.inf.co.G.120", year: "Sept 1917", title: "Company G", sub: "120th Infantry · Camp Sevier", ref: source[5]}
              ],
            ref: source[5]
          },
          {
            id: "2-120-h",
            label: "Company H",
            station: "Warrenton · North Carolina",
            group: "2nd Battalion",
            info: description["1-117-a"],
            history: "Company H organized at Warrenton under Capt. Edward C. Price. The regimental history places it in the 3rd North Carolina when the regiment entered the federal draft.",
            stages: [
                {symbol: "NC.48.inf.co.H.3", year: "5 Aug 1917", title: "Company H", sub: "3rd North Carolina · Warrenton", ref: source[5]},
                {symbol: "NC.48.inf.co.H.120", year: "Sept 1917", title: "Company H", sub: "120th Infantry · Camp Sevier", ref: source[5]}
              ],
            ref: source[5]
          },
          {
            id: "3-120-i",
            label: "Company I",
            station: "Burlington · North Carolina",
            group: "3rd Battalion",
            info: description["1-117-a"],
            history: "Company I organized at Burlington under Capt. James C. Freeman. The regimental history places it in the 3rd North Carolina when the regiment entered the federal draft.",
            stages: [
                {symbol: "NC.48.inf.co.I.3", year: "5 Aug 1917", title: "Company I", sub: "3rd North Carolina · Burlington", ref: source[5]},
                {symbol: "NC.48.inf.co.I.120", year: "Sept 1917", title: "Company I", sub: "120th Infantry · Camp Sevier", ref: source[5]}
              ],
            ref: source[5]
          },
          {
            id: "3-120-k",
            label: "Company K",
            station: "Asheboro · North Carolina",
            group: "3rd Battalion",
            info: description["1-117-a"],
            history: "Company K organized at Asheboro under Capt. Ben F. Dixon. The regimental history places it in the 3rd North Carolina when the regiment entered the federal draft.",
            stages: [
                {symbol: "NC.48.inf.co.K.3", year: "5 Aug 1917", title: "Company K", sub: "3rd North Carolina · Asheboro", ref: source[5]},
                {symbol: "NC.48.inf.co.K.120", year: "Sept 1917", title: "Company K", sub: "120th Infantry · Camp Sevier", ref: source[5]}
              ],
            ref: source[5]
          },
          {
            id: "3-120-l",
            label: "Company L",
            station: "Thomasville · North Carolina",
            group: "3rd Battalion",
            info: description["1-117-a"],
            history: "Company L organized at Thomasville under Capt. Carleton H. Newby. The regimental history places it in the 3rd North Carolina when the regiment entered the federal draft.",
            stages: [
                {symbol: "NC.48.inf.co.L.3", year: "5 Aug 1917", title: "Company L", sub: "3rd North Carolina · Thomasville", ref: source[5]},
                {symbol: "NC.48.inf.co.L.120", year: "Sept 1917", title: "Company L", sub: "120th Infantry · Camp Sevier", ref: source[5]}
              ],
            ref: source[5]
          },
          {
            id: "3-120-m",
            label: "Company M",
            station: "Durham · North Carolina",
            group: "3rd Battalion",
            info: description["1-117-a"],
            history: "Company M organized at Durham under Capt. Walter E. Page. The regimental history places it in the 3rd North Carolina when the regiment entered the federal draft.",
            stages: [
                {symbol: "NC.48.inf.co.M.3", year: "5 Aug 1917", title: "Company M", sub: "3rd North Carolina · Durham", ref: source[5]},
                {symbol: "NC.48.inf.co.M.120", year: "Sept 1917", title: "Company M", sub: "120th Infantry · Camp Sevier", ref: source[5]}
              ],
            ref: source[5]
          }
        ],
        related: ["119-inf", "115-mg"],
        links: [
          [source[5], "Official history of the 120th Infantry · Chapter I"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[19], "AEF organization tables · 1918"],
          [source[26], "120th Infantry · 8 Nov 1921"]
        ]
      },
      "115-mg": {
        name: "115th Machine Gun Battalion",
        origin: "1st Separate Squadron",
        stages: [
          {symbol: "NC.48.cav.bn.1", year: "26 May 1917", title: "1st Separate Squadron", sub: "North Carolina Cavalry", ref: source[27]},
          {symbol: "@115-mg", year: "1918", title: "115th Machine Gun Battalion", sub: "60th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Two assignments", "The 1st Separate Squadron divided on 12 September 1917. Part became the 115th Machine Gun Battalion in the 60th Brigade. The other part provided the 105th Train Headquarters and Military Police."],
          ["Asheville", "The Army separately traces Asheville’s Troop B through its conversion into Company B. It demobilized at Fort Oglethorpe in April 1919."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "115-mg-a",
            label: "Company A",
            station: "115th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["117-inf-mg"],
            stages: [
                {symbol: "@115-mg", year: "1918", title: "115th Machine Gun Battalion", sub: "Parent unit · 30th Division", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "115-mg-b",
            label: "Company B",
            station: "Asheville · North Carolina",
            group: "Machine gun companies",
            info: description["117-inf-mg"],
            history: "Troop B entered the federal draft on 5 August. The Army converted the troop into Company B on 12 September 1917.",
            stages: [
                {symbol: "NC.48.cav.co.B", year: "5 Oct 1912", title: "Troop B", sub: "Asheville · North Carolina Cavalry", ref: source[28]},
                {symbol: "NC.48.cav.co.B.1", year: "26 May 1917", title: "Troop B", sub: "1st Separate Squadron", ref: source[28]}
              ],
            ref: source[28]
          },
          {
            id: "115-mg-c",
            label: "Company C",
            station: "115th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["117-inf-mg"],
            stages: [
                {symbol: "@115-mg", year: "1918", title: "115th Machine Gun Battalion", sub: "Parent unit · 30th Division", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "115-mg-d",
            label: "Company D",
            station: "115th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["117-inf-mg"],
            stages: [
                {symbol: "@115-mg", year: "1918", title: "115th Machine Gun Battalion", sub: "Parent unit · 30th Division", ref: source[0]}
              ],
            ref: source[19]
          }
        ],
        related: ["119-inf", "120-inf"],
        links: [
          [source[28], "Army lineage series · Military Police, Annex 2"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[19], "AEF organization tables · 1918"],
          [source[27], "1st Separate Squadron · 26 May 1917"]
        ]
      },
      "artillery": {
        name: "55th Field Artillery Brigade",
        origin: "Camp Sevier · South Carolina",
        stages: [
          {symbol: "NC+TN.48.art.bde.55", year: "25 Aug 1917", title: "55th Field Artillery Brigade", sub: "Camp Sevier · South Carolina", ref: source[12]},
          {symbol: "@artillery", year: "1918", title: "55th Field Artillery Brigade", sub: "30th Division", ref: source[0]}
        ],
        body: [
          ["Two artillery regiments and an infantry regiment", "The 1st North Carolina and 1st Tennessee Field Artillery became the brigade’s two light regiments. Tennessee’s 1st Infantry converted to heavy artillery. Tennessee cavalrymen furnished the trench mortar battery."],
          ["With other divisions in France", "The brigade and the 105th Ammunition Train trained at Coëtquidan. They supported the 89th Division at Saint-Mihiel, followed by the 37th and 32nd Divisions in the Meuse-Argonne. The 30th’s infantry fought on the British front."],
          ["1918 organization", "113th Field Artillery, 114th Field Artillery, 115th Field Artillery and the 105th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[7], "History of the 55th Field Artillery Brigade · Formation"],
          [source[29], "Army War College · Detachments"],
          [source[15], "Army War College · Operations in September"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"]
        ]
      },
      "113-fa": {
        name: "113th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "NC.48.art.reg.1", year: "27 June 1917", title: "1st North Carolina Field Artillery", sub: "North Carolina National Guard", ref: source[30]},
          {symbol: "NC.48.art.reg.113", year: "12 Sept 1917", title: "113th Field Artillery", sub: "55th Field Artillery Brigade", ref: source[30]},
          {symbol: "@113-fa", year: "1918", title: "113th Field Artillery", sub: "75 mm guns · 55th Field Artillery Brigade", ref: source[0]},
          {symbol: "NC.48.art.reg.117", year: "1924", title: "117th Field Artillery", sub: "Headquarters · Raleigh", ref: source[30]},
          {symbol: "NC.48.art.reg.113", year: "12 Jan 1927", title: "113th Field Artillery", sub: "North Carolina · 30th Division", ref: source[30]}
        ],
        body: [
          ["Volunteer batteries", "Colonel Albert L. Cox commanded the regiment. Its strength return for 10 August names six North Carolina battery towns. Headquarters and supply companies came from Raleigh. The regiment reported at Camp Sevier on 16 September."],
          ["The 117th and 113th designations", "The regiment demobilized at Camp Jackson on 28 March 1919. North Carolina reorganized it as the 117th Field Artillery. In 1927 it resumed its wartime number and rejoined the 30th Division."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "113-fa-hq",
            label: "HQ Company",
            station: "Raleigh · North Carolina",
            group: "Regimental companies",
            info: description["113-fa-hq"],
            history: "The 10 August return lists two officers and 92 enlisted men at Raleigh.",
            stages: [
                {symbol: "NC.48.hq.co..1", year: "10 Aug 1917", title: "Headquarters Company", sub: "1st North Carolina Field Artillery", ref: source[31]}
              ],
            ref: source[31]
          },
          {
            id: "113-fa-supply",
            label: "Supply Company",
            station: "Raleigh · North Carolina",
            group: "Regimental companies",
            info: description["113-fa-supply"],
            history: "The 10 August return lists two officers and 35 enlisted men at Raleigh.",
            stages: [
                {symbol: "NC.48.sup.co..1", year: "10 Aug 1917", title: "Supply Company", sub: "1st North Carolina Field Artillery", ref: source[31]}
              ],
            ref: source[31]
          },
          {
            id: "1-113-fa-a",
            label: "Battery A",
            station: "New Bern · North Carolina",
            group: "1st Battalion",
            info: description["1-113-fa-a"],
            history: "The 1st North Carolina Field Artillery’s return lists 164 enlisted men in Battery A at New Bern.",
            stages: [
                {symbol: "NC.48.art.co.A.1", year: "10 Aug 1917", title: "Battery A", sub: "1st North Carolina · New Bern", ref: source[31]}
              ],
            ref: source[31]
          },
          {
            id: "1-113-fa-b",
            label: "Battery B",
            station: "Washington · North Carolina",
            group: "1st Battalion",
            info: description["1-113-fa-a"],
            history: "The 1st North Carolina Field Artillery’s return lists 141 enlisted men in Battery B at Washington.",
            stages: [
                {symbol: "NC.48.art.co.B.1", year: "10 Aug 1917", title: "Battery B", sub: "1st North Carolina · Washington", ref: source[31]}
              ],
            ref: source[31]
          },
          {
            id: "1-113-fa-c",
            label: "Battery C",
            station: "Durham · North Carolina",
            group: "1st Battalion",
            info: description["1-113-fa-a"],
            history: "The 1st North Carolina Field Artillery’s return lists 170 enlisted men in Battery C at Durham.",
            stages: [
                {symbol: "NC.48.art.co.C.1", year: "10 Aug 1917", title: "Battery C", sub: "1st North Carolina · Durham", ref: source[31]}
              ],
            ref: source[31]
          },
          {
            id: "2-113-fa-d",
            label: "Battery D",
            station: "Wadesboro · North Carolina",
            group: "2nd Battalion",
            info: description["1-113-fa-a"],
            history: "The 1st North Carolina Field Artillery’s return lists 136 enlisted men in Battery D at Wadesboro.",
            stages: [
                {symbol: "NC.48.art.co.D.1", year: "10 Aug 1917", title: "Battery D", sub: "1st North Carolina · Wadesboro", ref: source[31]}
              ],
            ref: source[31]
          },
          {
            id: "2-113-fa-e",
            label: "Battery E",
            station: "Lenoir · North Carolina",
            group: "2nd Battalion",
            info: description["1-113-fa-a"],
            history: "The 1st North Carolina Field Artillery’s return lists 150 enlisted men in Battery E at Lenoir.",
            stages: [
                {symbol: "NC.48.art.co.E.1", year: "10 Aug 1917", title: "Battery E", sub: "1st North Carolina · Lenoir", ref: source[31]}
              ],
            ref: source[31]
          },
          {
            id: "2-113-fa-f",
            label: "Battery F",
            station: "Mooresville · North Carolina",
            group: "2nd Battalion",
            info: description["1-113-fa-a"],
            history: "The 1st North Carolina Field Artillery’s return lists 172 enlisted men in Battery F at Mooresville.",
            stages: [
                {symbol: "NC.48.art.co.F.1", year: "10 Aug 1917", title: "Battery F", sub: "1st North Carolina · Mooresville", ref: source[31]}
              ],
            ref: source[31]
          }
        ],
        related: ["114-fa", "115-fa", "105-mortar"],
        links: [
          [source[31], "Brigade history · 10 August strength return"],
          [source[7], "Brigade history · Arrival at Camp Sevier"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[32], "AEF organization tables · 1918"],
          [source[30], "1st North Carolina Field Artillery · 27 June 1917"]
        ]
      },
      "114-fa": {
        name: "114th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "TN.48.art.reg.1", year: "June 1917", title: "1st Tennessee Field Artillery", sub: "Tennessee National Guard", ref: source[33]},
          {symbol: "TN.48.art.reg.114", year: "Sept 1917", title: "114th Field Artillery", sub: "Camp Sevier · South Carolina", ref: source[7]},
          {symbol: "@114-fa", year: "1918", title: "114th Field Artillery", sub: "75 mm guns · 55th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Tennessee volunteers", "Tennessee raised its own field artillery regiment in the spring of 1917. The batteries were nearly full by 26 June. Lt. Col. Luke Lea brought the regiment to Camp Sevier on 11 September."],
          ["Battery officers", "The brigade history names the first captain of each battery. The towns in these records are the officers’ home addresses."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "114-fa-hq",
            label: "HQ Company",
            station: "114th Field Artillery",
            group: "Regimental companies",
            info: description["113-fa-hq"],
            stages: [
                {symbol: "TN.48.art.reg.114", year: "Sept 1917", title: "114th Field Artillery", sub: "Camp Sevier · South Carolina", ref: source[7]}
              ],
            ref: source[32]
          },
          {
            id: "114-fa-supply",
            label: "Supply Company",
            station: "114th Field Artillery",
            group: "Regimental companies",
            info: description["113-fa-supply"],
            stages: [
                {symbol: "TN.48.art.reg.114", year: "Sept 1917", title: "114th Field Artillery", sub: "Camp Sevier · South Carolina", ref: source[7]}
              ],
            ref: source[32]
          },
          {
            id: "1-114-fa-a",
            label: "Battery A",
            station: "Capt. Edward J. McCormack",
            group: "1st Battalion",
            info: description["1-113-fa-a"],
            history: "The first battery roster lists Capt. Edward J. McCormack of Memphis, Tennessee, in command of Battery A.",
            stages: [
                {symbol: "TN.48.art.co.A.1", year: "1917", title: "Battery A", sub: "1st Tennessee Field Artillery", ref: source[34]}
              ],
            ref: source[34]
          },
          {
            id: "1-114-fa-b",
            label: "Battery B",
            station: "Capt. James McGaughy",
            group: "1st Battalion",
            info: description["1-113-fa-a"],
            history: "The first battery roster lists Capt. James McGaughy of Chattanooga, Tennessee, in command of Battery B.",
            stages: [
                {symbol: "TN.48.art.co.B.1", year: "1917", title: "Battery B", sub: "1st Tennessee Field Artillery", ref: source[34]}
              ],
            ref: source[34]
          },
          {
            id: "1-114-fa-c",
            label: "Battery C",
            station: "Capt. Roy V. Myers",
            group: "1st Battalion",
            info: description["1-113-fa-a"],
            history: "The first battery roster lists Capt. Roy V. Myers of Knoxville, Tennessee, in command of Battery C.",
            stages: [
                {symbol: "TN.48.art.co.C.1", year: "1917", title: "Battery C", sub: "1st Tennessee Field Artillery", ref: source[34]}
              ],
            ref: source[34]
          },
          {
            id: "2-114-fa-d",
            label: "Battery D",
            station: "Capt. Leon Caraway",
            group: "2nd Battalion",
            info: description["1-113-fa-a"],
            history: "The first battery roster lists Capt. Leon Caraway of Big Sandy, Tennessee, in command of Battery D.",
            stages: [
                {symbol: "TN.48.art.co.D.1", year: "1917", title: "Battery D", sub: "1st Tennessee Field Artillery", ref: source[34]}
              ],
            ref: source[34]
          },
          {
            id: "2-114-fa-e",
            label: "Battery E",
            station: "Capt. E. Sweeney",
            group: "2nd Battalion",
            info: description["1-113-fa-a"],
            history: "The first battery roster lists Capt. E. Sweeney of Nashville, Tennessee, in command of Battery E.",
            stages: [
                {symbol: "TN.48.art.co.E.1", year: "1917", title: "Battery E", sub: "1st Tennessee Field Artillery", ref: source[34]}
              ],
            ref: source[34]
          },
          {
            id: "2-114-fa-f",
            label: "Battery F",
            station: "Capt. Thomas P. Henderson",
            group: "2nd Battalion",
            info: description["1-113-fa-a"],
            history: "The first battery roster lists Capt. Thomas P. Henderson of Franklin, Tennessee, in command of Battery F.",
            stages: [
                {symbol: "TN.48.art.co.F.1", year: "1917", title: "Battery F", sub: "1st Tennessee Field Artillery", ref: source[34]}
              ],
            ref: source[34]
          }
        ],
        related: ["113-fa", "115-fa", "105-mortar"],
        links: [
          [source[34], "Brigade history · Officers of the 1st Tennessee Field Artillery"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[32], "AEF organization tables · 1918"],
          [source[33], "1st Tennessee Field Artillery · June 1917"],
          [source[7], "114th Field Artillery · Sept 1917"]
        ]
      },
      "115-fa": {
        name: "115th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "TN.38.inf.reg.1", year: "1887–88", title: "1st Tennessee Infantry", sub: "Nashville · Tennessee National Guard", ref: source[35]},
          {symbol: "TN.45.inf.reg.1", year: "May 1898", title: "1st Tennessee Volunteers", sub: "Nashville · Federal muster", ref: source[35]},
          {symbol: "TN.48.inf.reg.1", year: "22 June 1916", title: "1st Tennessee Infantry", sub: "Memphis · Federal muster", ref: source[36]},
          {symbol: "TN.48.art.reg.115", year: "14 Sept 1917", title: "115th Field Artillery", sub: "Conversion at Camp Sevier", ref: source[36]},
          {symbol: "@115-fa", year: "1918", title: "115th Field Artillery", sub: "155 mm howitzers · 55th Field Artillery Brigade", ref: source[0]},
          {symbol: "TN.48.art.reg.115", year: "2 Apr 1924", title: "115th Field Artillery", sub: "Headquarters · Memphis", ref: source[36]}
        ],
        body: [
          ["From Tennessee infantry to artillery", "The regiment consolidated with the 2nd Tennessee in 1900 as the 5th Infantry. After a split in 1903 and reunion in 1907 it divided again in 1914. The two separate battalions reunited at Memphis in 1916."],
          ["Twelve companies became six batteries", "At Camp Sevier, Colonel Harry S. Berry’s infantrymen exchanged rifles for howitzers. Each pair of rifle companies formed one battery. The machine gun company took a different route to Company A, 113th Machine Gun Battalion."],
          ["Return", "The regiment demobilized at Fort Oglethorpe on 13 April 1919. Tennessee reorganized its artillery between 1923 and 1926. Headquarters received federal recognition in Memphis in April 1924."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "115-fa-hq",
            label: "HQ Company",
            station: "115th Field Artillery",
            group: "Regimental companies",
            info: description["113-fa-hq"],
            stages: [
                {symbol: "TN.48.art.reg.115", year: "14 Sept 1917", title: "115th Field Artillery", sub: "Conversion at Camp Sevier", ref: source[36]}
              ],
            ref: source[32]
          },
          {
            id: "115-fa-supply",
            label: "Supply Company",
            station: "115th Field Artillery",
            group: "Regimental companies",
            info: description["113-fa-supply"],
            stages: [
                {symbol: "TN.48.art.reg.115", year: "14 Sept 1917", title: "115th Field Artillery", sub: "Conversion at Camp Sevier", ref: source[36]}
              ],
            ref: source[32]
          },
          {
            id: "1-115-fa-a",
            label: "Battery A",
            station: "Memphis",
            group: "1st Battalion",
            info: description["1-115-fa-a"],
            history: "Companies A and B came from Memphis. The 1st Tennessee combined the two companies as Battery A at Camp Sevier.",
            stages: [
                {symbol: "TN.48.inf.co.AB.1", year: "Sept 1917", title: "Companies A and B", sub: "1st Tennessee Infantry", ref: source[37]},
                {symbol: "TN.48.art.co.A.115", year: "14 Sept 1917", title: "Battery A", sub: "115th Field Artillery", ref: source[36]}
              ],
            ref: source[37]
          },
          {
            id: "1-115-fa-b",
            label: "Battery B",
            station: "Memphis",
            group: "1st Battalion",
            info: description["1-115-fa-a"],
            history: "Companies C and D came from Memphis. The 1st Tennessee combined the two companies as Battery B at Camp Sevier.",
            stages: [
                {symbol: "TN.48.inf.co.CD.1", year: "Sept 1917", title: "Companies C and D", sub: "1st Tennessee Infantry", ref: source[37]},
                {symbol: "TN.48.art.co.B.115", year: "14 Sept 1917", title: "Battery B", sub: "115th Field Artillery", ref: source[36]}
              ],
            ref: source[37]
          },
          {
            id: "2-115-fa-c",
            label: "Battery C",
            station: "Nashville",
            group: "2nd Battalion",
            info: description["1-115-fa-a"],
            history: "Companies E and F came from Nashville. The 1st Tennessee combined the two companies as Battery C at Camp Sevier.",
            stages: [
                {symbol: "TN.48.inf.co.EF.1", year: "Sept 1917", title: "Companies E and F", sub: "1st Tennessee Infantry", ref: source[37]},
                {symbol: "TN.48.art.co.C.115", year: "14 Sept 1917", title: "Battery C", sub: "115th Field Artillery", ref: source[36]}
              ],
            ref: source[37]
          },
          {
            id: "2-115-fa-d",
            label: "Battery D",
            station: "Nashville",
            group: "2nd Battalion",
            info: description["1-115-fa-a"],
            history: "Companies G and H came from Nashville. The 1st Tennessee combined the two companies as Battery D at Camp Sevier.",
            stages: [
                {symbol: "TN.48.inf.co.GH.1", year: "Sept 1917", title: "Companies G and H", sub: "1st Tennessee Infantry", ref: source[37]},
                {symbol: "TN.48.art.co.D.115", year: "14 Sept 1917", title: "Battery D", sub: "115th Field Artillery", ref: source[36]}
              ],
            ref: source[37]
          },
          {
            id: "3-115-fa-e",
            label: "Battery E",
            station: "Memphis and Jackson",
            group: "3rd Battalion",
            info: description["1-115-fa-a"],
            history: "Company I came from Memphis and Company K from Jackson. The 1st Tennessee combined the two companies as Battery E at Camp Sevier.",
            stages: [
                {symbol: "TN.48.inf.co.IK.1", year: "Sept 1917", title: "Companies I and K", sub: "1st Tennessee Infantry", ref: source[37]},
                {symbol: "TN.48.art.co.E.115", year: "14 Sept 1917", title: "Battery E", sub: "115th Field Artillery", ref: source[36]}
              ],
            ref: source[37]
          },
          {
            id: "3-115-fa-f",
            label: "Battery F",
            station: "Clarksville, Columbia and Livingston",
            group: "3rd Battalion",
            info: description["1-115-fa-a"],
            history: "Company L drew men from Clarksville and Columbia. Company M came from Livingston. The 1st Tennessee combined the two companies as Battery F at Camp Sevier.",
            stages: [
                {symbol: "TN.48.inf.co.LM.1", year: "Sept 1917", title: "Companies L and M", sub: "1st Tennessee Infantry", ref: source[37]},
                {symbol: "TN.48.art.co.F.115", year: "14 Sept 1917", title: "Battery F", sub: "115th Field Artillery", ref: source[36]}
              ],
            ref: source[37]
          }
        ],
        related: ["113-fa", "114-fa", "105-mortar"],
        links: [
          [source[37], "Brigade history · Infantry companies paired by battery"],
          [source[35], "Army lineage series · 115th Field Artillery"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[32], "AEF organization tables · 1918"],
          [source[36], "1st Tennessee Infantry · 22 June 1916"]
        ]
      },
      "105-mortar": {
        name: "105th Trench Mortar Battery",
        origin: "Troop D",
        stages: [
          {symbol: "TN.48.cav.co.D", year: "1916–17", title: "Troop D", sub: "Tennessee Cavalry · Mexican border", ref: source[38]},
          {symbol: "TN.48.cav.co.D", year: "6 Sept 1917", title: "Troop D", sub: "Reported at Camp Sevier", ref: source[7]},
          {symbol: "@105-mortar", year: "1918", title: "105th Trench Mortar Battery", sub: "55th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Cavalry to trench mortars", "Capt. Ambrose Gaines commanded the troop on the Mexican border. After its arrival at Camp Sevier the troop converted into the trench mortar battery of the 55th Field Artillery Brigade."]
        ],
        caption: "",
        rows: [
          {
            id: "105-mortar-battery",
            label: "Mortar Battery",
            station: "55th Field Artillery Brigade",
            group: "Wartime organization",
            info: description["105-mortar-battery"],
            stages: [
                {symbol: "TN.48.cav.co.D", year: "6 Sept 1917", title: "Troop D", sub: "Reported at Camp Sevier", ref: source[7]}
              ],
            ref: source[32]
          }
        ],
        related: ["113-fa", "114-fa", "115-fa"],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[32], "AEF organization tables · 1918"],
          [source[38], "Troop D · 1916–17"],
          [source[7], "Troop D · 6 Sept 1917"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "30th Division",
        stages: [
          {symbol: "NC+SC+TN.48.inf.div.30", year: "Aug 1917", title: "30th Division", sub: "Camp Sevier · South Carolina", ref: source[12]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "30th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Direct support", "The 113th Machine Gun Battalion, 105th Engineers and 105th Field Signal Battalion served under the division. Each infantry brigade also had its own machine gun battalion. The engineers and machine gun troops completed training and followed the division to Belgium in July 1918."]
        ],
        rows: [],
        links: [
          [source[29], "Army War College · Movement into Belgium"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"]
        ]
      },
      "113-mg": {
        name: "113th Machine Gun Battalion",
        origin: "Machine Gun Company",
        stages: [
          {symbol: "TN.48.mg.co..1", year: "Sept 1917", title: "Machine Gun Company", sub: "1st Tennessee Infantry", ref: source[37]},
          {symbol: "@113-mg", year: "1918", title: "113th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["A separate transfer", "The 1st Tennessee’s machine gun company left the infantry regiment when its rifle companies became the 115th Field Artillery. It joined the divisional machine gun battalion as Company A. This transfer accounts for one of the two companies."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "113-mg-a",
            label: "Company A",
            station: "1st Tennessee Infantry",
            group: "Machine gun companies",
            info: description["113-mg-a"],
            history: "The machine gun company became Company A of the 113th when the parent regiment converted to artillery.",
            stages: [
                {symbol: "TN.48.mg.co..1", year: "Sept 1917", title: "Machine Gun Company", sub: "1st Tennessee Infantry", ref: source[37]}
              ],
            ref: source[37]
          },
          {
            id: "113-mg-b",
            label: "Company B",
            station: "113th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["113-mg-a"],
            stages: [
                {symbol: "@113-mg", year: "1918", title: "113th Machine Gun Battalion", sub: "Parent unit · 30th Division", ref: source[0]}
              ],
            ref: source[19]
          }
        ],
        related: ["105-eng", "105-sig"],
        links: [
          [source[37], "Brigade history · Tennessee machine gun company"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[19], "AEF organization tables · 1918"]
        ]
      },
      "105-eng": {
        name: "105th Engineers",
        origin: "North Carolina Engineers",
        stages: [
          {symbol: "NC.48.eng.bn.1", year: "1916–17", title: "North Carolina Engineers", sub: "1st Separate Battalion", ref: source[6]},
          {symbol: "NC.48.eng.reg.105", year: "Sept 1917", title: "105th Engineers", sub: "Infantrymen joined as 2nd Battalion", ref: source[6]},
          {symbol: "@105-eng", year: "1918", title: "105th Engineers", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Two battalions with different origins", "General Orders No. 4 of 12 September 1917 assigned North Carolina’s separate engineer battalion to the 1st Battalion. The 1st Battalion of the 1st North Carolina Infantry supplied the 2nd Battalion and engineer train."],
          ["14 September", "The infantry companies transferred two days after the order. B, C and D took new letters D, E and F. Company A became the separate engineer train."],
          ["Company traditions", "The regimental history and North Carolina’s Guard review trace the Forsyth Riflemen to 1812. The early name represents the company tradition. The later records identify its Guard designation and transfer."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-105-eng-a",
            label: "Company A",
            station: "Wilmington · North Carolina",
            group: "1st Battalion",
            info: description["1-105-eng-a"],
            history: "Company A served on the Mexican border, then reached Camp Sevier on 29 July 1917 and retained its letter.",
            stages: [
                {symbol: "NC.48.eng.co.A.1", year: "11 Aug 1916", title: "Company A", sub: "NC Engineers · Wilmington", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "1-105-eng-b",
            label: "Company B",
            station: "Charlotte · North Carolina",
            group: "1st Battalion",
            info: description["1-105-eng-a"],
            history: "After border service and training at Camp Greene, the company reported to Camp Sevier on 16 September 1917.",
            stages: [
                {symbol: "NC.48.eng.co.B.1", year: "25 Aug 1916", title: "Company B", sub: "NC Engineers · Charlotte", ref: source[6]}
              ],
            ref: source[6]
          },
          {
            id: "1-105-eng-c",
            label: "Company C",
            station: "Greensboro · North Carolina",
            group: "1st Battalion",
            info: description["1-105-eng-a"],
            history: "The company received federal recognition on 17 April and left Greensboro for Camp Sevier in August.",
            stages: [
                {symbol: "NC.48.eng.co.C.1", year: "10 Apr 1917", title: "Company C", sub: "NC Engineers · Greensboro", ref: source[39]}
              ],
            ref: source[39]
          },
          {
            id: "2-105-eng-d",
            label: "Company D",
            station: "Dallas · North Carolina",
            group: "2nd Battalion",
            info: description["1-105-eng-a"],
            history: "Company B moved from Dallas to Gastonia soon after its organization. After four months of border service it returned to duty in August 1917.",
            stages: [
                {symbol: "NC.46.inf.co.B.1", year: "Feb 1909", title: "Company B", sub: "1st NC Infantry · Dallas", ref: source[39]}
              ],
            ref: source[39]
          },
          {
            id: "2-105-eng-e",
            label: "Company E",
            station: "Winston-Salem · North Carolina",
            group: "2nd Battalion",
            info: description["1-105-eng-a"],
            history: "The company served as Company G, 1st North Carolina Volunteers, in 1898 and as Company C, 1st North Carolina Infantry, on the Mexican border.",
            stages: [
                {symbol: "NC.15.inf.co", year: "Tradition · 1812", title: "Forsyth Riflemen", sub: "North Carolina volunteers", ref: source[40]},
                {symbol: "NC.45.inf.co.G.1", year: "1898", title: "Company G", sub: "1st North Carolina Volunteers", ref: source[40]},
                {symbol: "NC.48.inf.co.C.1", year: "1916", title: "Company C", sub: "1st NC Infantry · Winston-Salem", ref: source[39]}
              ],
            ref: source[39]
          },
          {
            id: "2-105-eng-f",
            label: "Company F",
            station: "Charlotte · North Carolina",
            group: "2nd Battalion",
            info: description["1-105-eng-a"],
            history: "The Hornets’ Nest Riflemen served in the 1st North Carolina Volunteers in 1898 and became Company D of the state’s 1st Infantry in 1904.",
            stages: [
                {symbol: "NC.32.inf.co", year: "1858", title: "Hornets’ Nest Riflemen", sub: "Charlotte · North Carolina", ref: source[41]},
                {symbol: "NC.45.inf.co.D.1", year: "1904", title: "Company D", sub: "1st NC Infantry · Charlotte", ref: source[41]}
              ],
            ref: source[41]
          }
        ],
        related: ["105-eng-train"],
        links: [
          [source[6], "105th Engineers · Organization and company histories"],
          [source[40], "North Carolina National Guard · Forsyth Riflemen"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "105-sig": {
        name: "105th Field Signal Battalion",
        origin: "Camp Sevier · South Carolina",
        stages: [
          {symbol: "US.48.sig.bn.105", year: "Oct 1917", title: "105th Field Signal Battalion", sub: "Camp Sevier · South Carolina", ref: source[42]},
          {symbol: "@105-sig", year: "1918", title: "105th Field Signal Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Three communications companies", "The battalion formed at Camp Sevier in October 1917. Its radio, wire and outpost companies connected division headquarters to the brigades and the four infantry regiments."],
          ["North Carolina", "The state’s 1938 Guard history identifies Sylva’s radio company and traces the postwar 30th Signal Company to the reorganization of the battalion."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "105-sig-a",
            label: "Company A",
            station: "Radio Company",
            group: "Signal companies",
            info: description["105-sig-a"],
            history: "Capt. William V. Dorsey organized the company at Sylva, North Carolina. Its operators handled radio traffic between brigade, division and corps.",
            stages: [
                {symbol: "NC.48.sig.co.A", year: "17 July 1917", title: "Company A", sub: "Sylva · North Carolina", ref: source[8]},
                {symbol: "US.48.sig.co.A.105", year: "Oct 1917", title: "Company A", sub: "Radio · Camp Sevier", ref: source[42]}
              ],
            ref: source[42]
          },
          {
            id: "105-sig-b",
            label: "Company B",
            station: "Wire Company",
            group: "Signal companies",
            info: description["105-sig-b"],
            history: "The wire company maintained communications from division headquarters down through the brigades to the regiments.",
            stages: [
                {symbol: "US.48.sig.co.B.105", year: "Oct 1917", title: "Company B", sub: "Wire · Camp Sevier", ref: source[42]}
              ],
            ref: source[42]
          },
          {
            id: "105-sig-c",
            label: "Company C",
            station: "Outpost Company",
            group: "Signal companies",
            info: description["105-sig-c"],
            history: "Each of the company’s four sections served one of the division’s four infantry regiments.",
            stages: [
                {symbol: "US.48.sig.co.C.105", year: "Oct 1917", title: "Company C", sub: "Outpost · Camp Sevier", ref: source[42]}
              ],
            ref: source[42]
          }
        ],
        related: ["113-mg", "105-eng"],
        links: [
          [source[42], "John W. Stanley · Signal operations on the Somme"],
          [source[8], "North Carolina Guard · 30th Signal Company"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "Camp Sevier · South Carolina",
        stages: [
          {symbol: "NC+SC+TN.48.trn.unit.30", year: "Sept 1917", title: "Division trains", sub: "Camp Sevier · South Carolina", ref: source[12]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "30th Division · Support units", ref: source[0]}
        ],
        body: [
          ["The 105th units", "The division’s trains included military police, ammunition, supply, engineer transport and medical units. Their shared number identified the division’s support organizations. Each had a separate history."],
          ["Different routes through France", "The ammunition train followed the artillery to Coëtquidan. The supply and sanitary trains went to the training area around Fays-Billot. Parts of the sanitary train rejoined the division in August."]
        ],
        rows: [],
        links: [
          [source[29], "Army War College · June movements"],
          [source[11], "Army Medical Department · Combat divisions"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"]
        ]
      },
      "105-mp": {
        name: "105th Train Headquarters and Military Police",
        origin: "Troop A",
        stages: [
          {symbol: "NC.46.cav.co.A", year: "12 Feb 1912", title: "Troop A", sub: "North Carolina Cavalry · One contributing troop", ref: source[43]},
          {symbol: "NC.48.cav.bn.1", year: "26 May 1917", title: "1st Separate Squadron", sub: "North Carolina Cavalry", ref: source[27]},
          {symbol: "@105-mp", year: "1918", title: "105th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["A cavalry squadron divides", "On 12 September 1917 the Army divided the 1st Separate Squadron between the train headquarters and military police and the 115th Machine Gun Battalion."],
          ["Company identification", "North Carolina’s review follows Troop A from El Paso to Camp Sevier and identifies it as a military police company. The account gives no company number, so both police companies appear here under their headquarters."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "105-mp-1",
            label: "1st MP Company",
            station: "105th Train Headquarters and Military Police",
            group: "Military police",
            info: description["105-mp-1"],
            stages: [
                {symbol: "@105-mp", year: "1918", title: "105th Train Headquarters and Military Police", sub: "Parent unit · 30th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "105-mp-2",
            label: "2nd MP Company",
            station: "105th Train Headquarters and Military Police",
            group: "Military police",
            info: description["105-mp-1"],
            stages: [
                {symbol: "@105-mp", year: "1918", title: "105th Train Headquarters and Military Police", sub: "Parent unit · 30th Division", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        links: [
          [source[43], "North Carolina Guard · Troop I, 109th Cavalry"],
          [source[27], "Army lineage series · North Carolina cavalry annex"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "105-ammo": {
        name: "105th Ammunition Train",
        origin: "Palmetto Regiment",
        stages: [
          {symbol: "SC.28.inf.reg", year: "Nov 1846", title: "Palmetto Regiment", sub: "South Carolina Volunteer Militia", ref: source[3]},
          {symbol: "SC.38.inf.reg.2", year: "1881", title: "2nd Palmetto Regiment", sub: "Reorganized state companies", ref: source[3]},
          {symbol: "SC.48.inf.reg.2", year: "1916–17", title: "2nd South Carolina Infantry", sub: "Mexican border service", ref: source[44]},
          {symbol: "@105-ammo", year: "1918", title: "105th Ammunition Train", sub: "Division trains", ref: source[0]},
          {symbol: "SC.48.inf.reg.118", year: "1919–21", title: "118th Infantry", sub: "Consolidation · Columbia, South Carolina", ref: source[3]}
        ],
        body: [
          ["South Carolina’s other regiment", "The Army traces this line from the Mexican War’s Palmetto Regiment through the 2nd Palmetto Regiment of 1860 and its reorganization in 1881. In September 1917 the 1st and 2nd Battalions furnished the ammunition train. The 3rd Battalion went to the depot brigade."],
          ["Two kinds of transport", "Lt. Col. William W. Lewis commanded the train. Major A. H. Silcox led the motor battalion, Companies A through D. Major T. E. Marchant led the horse-drawn battalion, Companies E through G. The train moved from Camp Jackson to Camp Sevier on 26 September."],
          ["Reunion in South Carolina", "The unit demobilized at Camp Jackson on 1 April 1919. The former 2nd South Carolina consolidated with the wartime 118th Infantry in the state Guard."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "105-ammo-a",
            label: "Company A",
            station: "Charleston · Motor",
            group: "Ammunition companies",
            info: description["105-ammo-a"],
            history: "The earliest notice cited in the company history dates to October 1827. The Sumter Guards served as Company A of the 2nd South Carolina before joining the motor battalion.",
            stages: [
                {symbol: "SC.24.inf.co", year: "1827", title: "Jackson Guards", sub: "First recorded notice · Charleston", ref: source[45]},
                {symbol: "SC.37.inf.co", year: "1875", title: "Sumter Guards", sub: "Veterans joined the Sumter Rifle Club", ref: source[46]},
                {symbol: "SC.48.inf.co.A.2", year: "1916–17", title: "Company A", sub: "2nd South Carolina Infantry", ref: source[45]}
              ],
            ref: source[45]
          },
          {
            id: "105-ammo-b",
            label: "Company B",
            station: "Charleston · Motor",
            group: "Ammunition companies",
            info: description["105-ammo-a"],
            history: "Charleston’s Washington Light Infantry dates to 1807. The state history records the new designation on 15 September 1917.",
            stages: [
                {symbol: "SC.15.inf.co", year: "1807", title: "Washington Light Infantry", sub: "Charleston · South Carolina", ref: source[47]},
                {symbol: "SC.48.ammo.co.B.105", year: "Sept 1917", title: "Company B", sub: "105th Ammunition Train", ref: source[48]}
              ],
            ref: source[48]
          },
          {
            id: "105-ammo-c",
            label: "Company C",
            station: "Charleston · Motor",
            group: "Ammunition companies",
            info: description["105-ammo-a"],
            history: "The company history traces the Irish Volunteers to 1791. After service on the Mexican border from June 1916 to March 1917 they joined the train under Capt. T. R. Garety.",
            stages: [
                {symbol: "SC.13.inf.co", year: "1791", title: "Irish Volunteers", sub: "Charleston · South Carolina", ref: source[49]},
                {symbol: "SC.48.inf.bn", year: "1916–17", title: "Charleston Battalion", sub: "Mexican border service", ref: source[49]}
              ],
            ref: source[49]
          },
          {
            id: "105-ammo-d",
            label: "Company D",
            station: "Charleston · Motor",
            group: "Ammunition companies",
            info: description["105-ammo-a"],
            history: "The German Fusiliers trace their organization to May 1775 under Alexander Gillon. The company served on the Texas border as Company D of the 2nd South Carolina.",
            stages: [
                {symbol: "SC.13.inf.co", year: "May 1775", title: "German Fusiliers", sub: "Charleston · South Carolina", ref: source[50]},
                {symbol: "SC.48.inf.co.D.2", year: "1916–17", title: "Company D", sub: "2nd South Carolina Infantry", ref: source[50]}
              ],
            ref: source[50]
          },
          {
            id: "105-ammo-e",
            label: "Company E",
            station: "South Carolina · Horse-drawn",
            group: "Ammunition companies",
            info: description["105-ammo-e"],
            history: "Company G served on the Mexican border in 1916. Recalled on 25 July 1917, it became Company E in the horse-drawn battalion.",
            stages: [
                {symbol: "SC.48.inf.co.G.2", year: "1916–17", title: "Company G", sub: "2nd South Carolina Infantry", ref: source[51]}
              ],
            ref: source[51]
          },
          {
            id: "105-ammo-f",
            label: "Company F",
            station: "Darlington · Horse-drawn",
            group: "Ammunition companies",
            info: description["105-ammo-e"],
            history: "The Darlington Guards reorganized in 1916. They served as Company E of the 2nd South Carolina before becoming Company F of the ammunition train.",
            stages: [
                {symbol: "SC.48.inf.co", year: "1916", title: "Darlington Guards", sub: "Reorganized for border service", ref: source[52]},
                {symbol: "SC.48.inf.co.E.2", year: "1916–17", title: "Company E", sub: "2nd South Carolina Infantry", ref: source[52]}
              ],
            ref: source[52]
          },
          {
            id: "105-ammo-g",
            label: "Company G",
            station: "South Carolina · Horse-drawn",
            group: "Ammunition companies",
            info: description["105-ammo-g"],
            history: "On 15 September 1917 the Governor’s Guards, Company F, combined with Company H to form the wagon company. The train’s roster lists it as Company G.",
            stages: [
                {symbol: "SC.48.inf.co.FH.2", year: "1916–17", title: "Companies F and H", sub: "2nd South Carolina Infantry", ref: source[53]}
              ],
            ref: source[53]
          }
        ],
        links: [
          [source[3], "Army lineage certificate · 2nd South Carolina and the 118th Infantry"],
          [source[54], "Brigade history · Train officers by battalion"],
          [source[45], "Brigade history · Individual ammunition companies"],
          [source[55], "South Carolina Guard · Company H to Company G"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"],
          [source[44], "2nd South Carolina Infantry · 1916–17"]
        ]
      },
      "105-supply": {
        name: "105th Supply Train",
        origin: "Truck companies · Quartermaster Corps",
        stages: [
          {symbol: "US.48.trk.unit.105", year: "Spring 1918", title: "105th Supply Train", sub: "Truck companies · Quartermaster Corps", ref: source[56]},
          {symbol: "@105-supply", year: "1918", title: "105th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Transport companies", "The train reached Cherbourg on 30 June 1918 and left for the Fays-Billot training area on 5 July. It served apart from the division during the Somme offensive."],
          ["A soldier’s transfer", "The North Carolina archives follow Joseph M. White from the state Guard into Company C. His individual assignment illustrates how the Army staffed a truck company."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "105-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["105-supply-a"],
            stages: [
                {symbol: "@105-supply", year: "1918", title: "105th Supply Train", sub: "Parent unit · 30th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "105-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["105-supply-a"],
            stages: [
                {symbol: "@105-supply", year: "1918", title: "105th Supply Train", sub: "Parent unit · 30th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "105-supply-c",
            label: "Company C",
            station: "Truck company",
            group: "Supply companies",
            info: description["105-supply-a"],
            history: "Joseph M. White served with this truck company through his discharge. His route overseas took him through Camp Merritt and Boston.",
            stages: [
                {symbol: "US.48.trk.co.C.105", year: "Spring 1918", title: "Company C", sub: "Quartermaster Corps · Truck company", ref: source[56]}
              ],
            ref: source[56]
          },
          {
            id: "105-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["105-supply-a"],
            stages: [
                {symbol: "@105-supply", year: "1918", title: "105th Supply Train", sub: "Parent unit · 30th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "105-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["105-supply-a"],
            stages: [
                {symbol: "@105-supply", year: "1918", title: "105th Supply Train", sub: "Parent unit · 30th Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "105-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["105-supply-a"],
            stages: [
                {symbol: "@105-supply", year: "1918", title: "105th Supply Train", sub: "Parent unit · 30th Division", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        links: [
          [source[56], "North Carolina archives · Joseph M. White Sr."],
          [source[29], "Army War College · Arrival of the supply train"],
          [source[15], "Army War College · Units detached during the Somme offensive"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "105-eng-train": {
        name: "105th Engineer Train",
        origin: "Hickory Rifles",
        stages: [
          {symbol: "NC.45.inf.co", year: "1904", title: "Hickory Rifles", sub: "Hickory · North Carolina", ref: source[41]},
          {symbol: "NC.48.inf.co.A.1", year: "1916–17", title: "Company A", sub: "1st North Carolina Infantry", ref: source[41]},
          {symbol: "@105-eng-train", year: "1918", title: "105th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["From infantry to engineer transport", "The Hickory Rifles entered the Guard in 1904. After Mexican border service, Company A returned to federal duty in August 1917. It became the 105th Engineer Train while Companies B, C and D of the same battalion became engineer companies."]
        ],
        caption: "",
        rows: [
          {
            id: "105-eng-train-train",
            label: "Engineer Train",
            station: "Hickory · North Carolina",
            group: "Wartime organization",
            info: description["105-eng-train-train"],
            history: "The 1st North Carolina Infantry’s Company A supplied the engineer train in September 1917.",
            stages: [
                {symbol: "NC.45.inf.co", year: "1904", title: "Hickory Rifles", sub: "Hickory · North Carolina", ref: source[41]},
                {symbol: "NC.48.inf.co.A.1", year: "1916–17", title: "Company A", sub: "1st North Carolina Infantry", ref: source[41]}
              ],
            ref: source[41]
          }
        ],
        related: ["105-eng"],
        links: [
          [source[41], "105th Engineers · The engineer train"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "105-san": {
        name: "105th Sanitary Train",
        origin: "Calais · Detached for training",
        stages: [
          {symbol: "US.48.med.unit.105", year: "June 1918", title: "105th Sanitary Train", sub: "Calais · Detached for training", ref: source[29]},
          {symbol: "@105-san", year: "1918", title: "105th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Detached in France", "The 105th arrived at Calais on 22 June 1918. Four units rejoined the division on 1 August. The other four remained detached until after the Armistice."],
          ["The medical roster", "Field hospitals and ambulance companies used the same four numbers. Each pair represents two organizations with different duties."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 120 and Field Hospital 120 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "105-san-amb-117",
            label: "Ambulance Co. 117",
            station: "Rejoined after the Armistice",
            group: "Ambulance companies",
            info: description["105-san-amb-117"],
            history: "Ambulance Company 117 remained detached until after the Armistice.",
            stages: [
                {symbol: "US.48.med.co.117.105", year: "June 1918", title: "Ambulance Company 117", sub: "Detached · 105th Sanitary Train", ref: source[11]}
              ],
            ref: source[11]
          },
          {
            id: "105-san-amb-118",
            label: "Ambulance Co. 118",
            station: "Rejoined 1 August",
            group: "Ambulance companies",
            info: description["105-san-amb-117"],
            history: "Ambulance Company 118 returned to the 30th Division on 1 August 1918.",
            stages: [
                {symbol: "US.48.med.co.118.105", year: "June 1918", title: "Ambulance Company 118", sub: "Detached · 105th Sanitary Train", ref: source[11]}
              ],
            ref: source[11]
          },
          {
            id: "105-san-amb-119",
            label: "Ambulance Co. 119",
            station: "Rejoined 1 August",
            group: "Ambulance companies",
            info: description["105-san-amb-117"],
            history: "Ambulance Company 119 returned to the 30th Division on 1 August 1918.",
            stages: [
                {symbol: "US.48.med.co.119.105", year: "June 1918", title: "Ambulance Company 119", sub: "Detached · 105th Sanitary Train", ref: source[11]}
              ],
            ref: source[11]
          },
          {
            id: "105-san-amb-120",
            label: "Ambulance Co. 120",
            station: "Rejoined after the Armistice",
            group: "Ambulance companies",
            info: description["105-san-amb-120"],
            history: "Ambulance Company 120 remained detached until after the Armistice.",
            stages: [
                {symbol: "US.48.med.co.120.105", year: "June 1918", title: "Ambulance Company 120", sub: "Detached · 105th Sanitary Train", ref: source[11]}
              ],
            ref: source[11]
          },
          {
            id: "105-hosp-fh-117",
            label: "Field Hospital 117",
            station: "Rejoined after the Armistice",
            group: "Field hospitals",
            info: description["105-hosp-fh-117"],
            history: "Asheville’s hospital served at El Paso before its 1917 redesignation. Field Hospital 117 remained detached until after the Armistice.",
            stages: [
                {symbol: "NC.46.med.co.1", year: "1911", title: "Field Hospital No. 1", sub: "Asheville · North Carolina", ref: source[57]},
                {symbol: "NC.48.med.co.117", year: "12 Sept 1917", title: "Field Hospital 117", sub: "North Carolina National Guard", ref: source[57]},
                {symbol: "US.48.med.co.117.105", year: "June 1918", title: "Field Hospital 117", sub: "Detached · 105th Sanitary Train", ref: source[11]}
              ],
            ref: source[11]
          },
          {
            id: "105-hosp-fh-118",
            label: "Field Hospital 118",
            station: "Rejoined 1 August",
            group: "Field hospitals",
            info: description["105-hosp-fh-117"],
            history: "Field Hospital 118 returned to the 30th Division on 1 August 1918.",
            stages: [
                {symbol: "US.48.med.co.118.105", year: "June 1918", title: "Field Hospital 118", sub: "Detached · 105th Sanitary Train", ref: source[11]}
              ],
            ref: source[11]
          },
          {
            id: "105-hosp-fh-119",
            label: "Field Hospital 119",
            station: "Rejoined 1 August",
            group: "Field hospitals",
            info: description["105-hosp-fh-117"],
            history: "Field Hospital 119 returned to the 30th Division on 1 August 1918.",
            stages: [
                {symbol: "US.48.med.co.119.105", year: "June 1918", title: "Field Hospital 119", sub: "Detached · 105th Sanitary Train", ref: source[11]}
              ],
            ref: source[11]
          },
          {
            id: "105-hosp-fh-120",
            label: "Field Hospital 120",
            station: "Rejoined after the Armistice",
            group: "Field hospitals",
            info: description["105-hosp-fh-120"],
            history: "Field Hospital 120 remained detached until after the Armistice.",
            stages: [
                {symbol: "US.48.med.co.120.105", year: "June 1918", title: "Field Hospital 120", sub: "Detached · 105th Sanitary Train", ref: source[11]}
              ],
            ref: source[11]
          }
        ],
        links: [
          [source[11], "Army Medical Department · 30th Division medical service"],
          [source[57], "North Carolina Guard · Field Hospital No. 1"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"],
          [source[29], "105th Sanitary Train · June 1918"],
          [source[58], "Army Medical Department · Sanitary train organization, chapter IV"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[59]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[59]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[59]}
              ],
            ref: source[59]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[59], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
