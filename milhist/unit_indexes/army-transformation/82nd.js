// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=359",
    /* 1 */ "https://www.survivorlibrary.com/library/official_history_of_82nd_division_1920.pdf#page=109",
    /* 2 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter25/",
    /* 3 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=623",
    /* 4 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-15.pdf#page=349",
    /* 5 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=363",
    /* 6 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=365",
    /* 7 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=367",
    /* 8 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=369",
    /* 9 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=282",
    /* 10 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=363",
    /* 11 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=493",
    /* 12 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=361",
    /* 13 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 14 */ "https://www.survivorlibrary.com/library/official_history_of_82nd_division_1920.pdf#page=253",
    /* 15 */ "https://www.survivorlibrary.com/library/official_history_of_82nd_division_1920.pdf#page=252",
    /* 16 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 17 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 18 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=494",
    /* 19 */ "https://www.survivorlibrary.com/library/official_history_of_82nd_division_1920.pdf#page=147",
    /* 20 */ "https://www.survivorlibrary.com/library/official_history_of_82nd_division_1920.pdf#page=105",
    /* 21 */ "https://www.survivorlibrary.com/library/official_history_of_82nd_division_1920.pdf#page=54",
    /* 22 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=495",
    /* 23 */ "https://www.survivorlibrary.com/library/official_history_of_82nd_division_1920.pdf#page=84",
    /* 24 */ "https://www.survivorlibrary.com/library/official_history_of_82nd_division_1920.pdf#page=83",
    /* 25 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=228",
    /* 26 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=283",
    /* 27 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 28 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=626",
    /* 29 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=628",
    /* 30 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=631",
    /* 31 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=634",
    /* 32 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=636",
    /* 33 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=624",
    /* 34 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=639",
    /* 35 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=642",
    /* 36 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=644",
    /* 37 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=647",
    /* 38 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=649",
    /* 39 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=651",
    /* 40 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=640",
    /* 41 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=654",
    /* 42 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=655",
    /* 43 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=657",
    /* 44 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=659",
    /* 45 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=661",
    /* 46 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=663",
    /* 47 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=665",
    /* 48 */ "https://www.survivorlibrary.com/library/official_history_of_82nd_division_1920.pdf#page=80",
    /* 49 */ "https://www.survivorlibrary.com/library/official_history_of_82nd_division_1920.pdf#page=296",
    /* 50 */ "https://www.survivorlibrary.com/library/official_history_of_82nd_division_1920.pdf#page=300",
    /* 51 */ "https://www.survivorlibrary.com/library/official_history_of_82nd_division_1920.pdf#page=298",
    /* 52 */ "https://www.survivorlibrary.com/library/official_history_of_82nd_division_1920.pdf#page=297",
    /* 53 */ "https://www.survivorlibrary.com/library/official_history_of_82nd_division_1920.pdf#page=299",
    /* 54 */ "https://www.survivorlibrary.com/library/official_history_of_82nd_division_1920.pdf#page=313",
    /* 55 */ "https://www.survivorlibrary.com/library/official_history_of_82nd_division_1920.pdf#page=288",
    /* 56 */ "https://www.survivorlibrary.com/library/official_history_of_82nd_division_1920.pdf#page=301",
    /* 57 */ "https://www.survivorlibrary.com/library/official_history_of_82nd_division_1920.pdf#page=302",
    /* 58 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 59 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "325-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "325-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "325-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-325-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "319-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "319-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-319-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-320-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "307-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "319-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-307-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "307-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "307-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "307-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "307-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "307-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "307-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "307-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "307-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "307-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "307-san-amb-325": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "307-san-amb-328": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "307-hosp-fh-325": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "307-hosp-fh-328": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 82,
    name: "82nd Division",
    subtitle: "All American Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "163rd Infantry Brigade", ["325-inf", "326-inf", "320-mg"]],
        ["brigade-2", "164th Infantry Brigade", ["327-inf", "328-inf", "321-mg"]],
        ["artillery", "157th Field Artillery Brigade", ["319-fa", "320-fa", "321-fa", "307-mortar"]],
        ["troop-title", "Division troops", ["319-mg", "307-eng", "307-sig"]],
        ["trains", "Division trains", ["307-mp", "307-ammo", "307-supply", "307-eng-train", "307-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "163rd Brigade", "164th Brigade", "157th Artillery", "Division troops", "Trains"],
    notes: [
        "The 82nd fought as infantry in 1918. Its wartime replacement drafts brought together soldiers from across the country before the division later became airborne.",
        "The division history records the assignments of individual companies. The Army Lineage Series traces batteries of all three field artillery regiments through demobilization and reconstitution.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Official History of the 82nd Division · Argonne operations"],
        [source[2], "Army Medical Department · I Corps in the Argonne"],
        [source[3], "Army Lineage Series · Field Artillery, part 2"],
        [source[4], "Army Lineage Series · Signal Corps"],
        [source[5], "Army War College · Allied training"],
        [source[6], "Army War College · Saint-Mihiel"],
        [source[7], "Army War College · Meuse-Argonne"],
        [source[8], "Army War College · Return"],
        [source[9], "Steven E. Clay · Interwar division headquarters"],
        [source[10], "Clay · Infantry brigades in the Organized Reserve"],
        [source[11], "Clay · Infantry regiments and battalion stations"],
        [source[12], "Army War College · Formation and movements"],
        [source[13], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Divisions/1918/82ID/patch.svg",
    markers: {
      "hq": "../US%20Divisions/1918/82ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/82ID/units/brigade-1.png",
      "325-inf": "../US%20Divisions/1918/82ID/units/325-inf.png",
      "1-325-inf": "../US%20Divisions/1918/82ID/units/1-325.png",
      "2-325-inf": "../US%20Divisions/1918/82ID/units/2-325.png",
      "3-325-inf": "../US%20Divisions/1918/82ID/units/3-325.png",
      "326-inf": "../US%20Divisions/1918/82ID/units/326-inf.png",
      "1-326-inf": "../US%20Divisions/1918/82ID/units/1-326.png",
      "2-326-inf": "../US%20Divisions/1918/82ID/units/2-326.png",
      "3-326-inf": "../US%20Divisions/1918/82ID/units/3-326.png",
      "320-mg": "../US%20Divisions/1918/82ID/units/320-mg.png",
      "brigade-2": "../US%20Divisions/1918/82ID/units/brigade-2.png",
      "327-inf": "../US%20Divisions/1918/82ID/units/327-inf.png",
      "1-327-inf": "../US%20Divisions/1918/82ID/units/1-327.png",
      "2-327-inf": "../US%20Divisions/1918/82ID/units/2-327.png",
      "3-327-inf": "../US%20Divisions/1918/82ID/units/3-327.png",
      "328-inf": "../US%20Divisions/1918/82ID/units/328-inf.png",
      "1-328-inf": "../US%20Divisions/1918/82ID/units/1-328.png",
      "2-328-inf": "../US%20Divisions/1918/82ID/units/2-328.png",
      "3-328-inf": "../US%20Divisions/1918/82ID/units/3-328.png",
      "321-mg": "../US%20Divisions/1918/82ID/units/321-mg.png",
      "artillery": "../US%20Divisions/1918/82ID/units/artillery.png",
      "319-fa": "../US%20Divisions/1918/82ID/units/319-fa.png",
      "1-319-fa": "../US%20Divisions/1918/82ID/units/1-319-fa.png",
      "2-319-fa": "../US%20Divisions/1918/82ID/units/2-319-fa.png",
      "3-319-fa": "../US%20Divisions/1918/82ID/units/3-319-fa.png",
      "320-fa": "../US%20Divisions/1918/82ID/units/320-fa.png",
      "1-320-fa": "../US%20Divisions/1918/82ID/units/1-320-fa.png",
      "2-320-fa": "../US%20Divisions/1918/82ID/units/2-320-fa.png",
      "321-fa": "../US%20Divisions/1918/82ID/units/321-fa.png",
      "1-321-fa": "../US%20Divisions/1918/82ID/units/1-321-fa.png",
      "2-321-fa": "../US%20Divisions/1918/82ID/units/2-321-fa.png",
      "307-mortar": "../US%20Divisions/1918/82ID/units/307-mortar.png",
      "trains": "../US%20Divisions/1918/82ID/units/trains.png",
      "307-mp": "../US%20Divisions/1918/82ID/units/307-mp.png",
      "307-ammo": "../US%20Divisions/1918/82ID/units/307-ammo.png",
      "307-supply": "../US%20Divisions/1918/82ID/units/307-supply.png",
      "307-eng-train": "../US%20Divisions/1918/82ID/units/307-eng-train.png",
      "307-san": "../US%20Divisions/1918/82ID/units/307-san.png",
      "troop-title": "../US%20Divisions/1918/82ID/units/troop-title.png",
      "319-mg": "../US%20Divisions/1918/82ID/units/319-mg.png",
      "307-eng": "../US%20Divisions/1918/82ID/units/307-eng.png",
      "1-307-eng": "../US%20Divisions/1918/82ID/units/1-307-eng.png",
      "2-307-eng": "../US%20Divisions/1918/82ID/units/2-307-eng.png",
      "307-sig": "../US%20Divisions/1918/82ID/units/307-sig.png",
      "hq-troop": "../US%20Divisions/1918/82ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "82nd Division",
        origin: "National Army",
        stages: [
          {symbol: "AL+GA+TN.48.inf.unit", year: "5 Aug 1917", title: "National Army", sub: "Alabama · Georgia · Tennessee", ref: source[12]},
          {symbol: "US.48.hq.div.82", year: "25 Aug 1917", title: "82nd Division", sub: "Camp Gordon · Georgia", ref: source[12]},
          {symbol: "@hq", year: "1918", title: "82nd Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "SC.48.hq.div.82", year: "23 Sept 1921", title: "82nd Division", sub: "Columbia · Organized Reserve", ref: source[9]}
        ],
        body: [
          ["Mobilization", "Maj. Gen. Eben Swift took command at Camp Gordon. In October the Army transferred most of the first southern draftees to other divisions. Replacements from the Northeast arrived through Camps Devens, Dix, Lee, Meade and Upton."],
          ["Organized Reserve", "The Army demobilized division headquarters in May 1919 and reconstituted it in June 1921. The reserve division covered Georgia, Florida and South Carolina. The new staff worked from Main Street in Columbia."],
          ["1918 order of battle", "During the Saint-Mihiel offensive, the 82nd Division sent a battalion of the 328th Infantry to the 90th Division. Later that month the 327th Infantry joined the 28th Division in the Meuse-Argonne."]
        ],
        rows: [],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[9], "82nd Division · 23 Sept 1921"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "82nd Division",
        stages: [
          {symbol: "US.48.inf.div.82", year: "5 Aug 1917", title: "82nd Division", sub: "Camp Gordon · Georgia", ref: source[12]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "82nd Division headquarters", ref: source[0]}
        ],
        body: [
          ["Postwar duties in France", "Captain Dunlap of Headquarters Troop organized a division show and helped stage a horse show during winter training after the Armistice."]
        ],
        caption: "",
        rows: [
          {
            id: "hq-troop-troop",
            label: "HQ Troop",
            station: "Winter of 1918–19",
            group: "Wartime organization",
            info: description["hq-troop-troop"],
            history: "The division history identifies Captain Dunlap of Headquarters Troop as an organizer of the entertainment program in France.",
            stages: [
                {symbol: "US.48.inf.div.82", year: "5 Aug 1917", title: "82nd Division", sub: "Camp Gordon · Georgia", ref: source[12]}
              ],
            ref: source[14]
          }
        ],
        links: [
          [source[15], "Official History of the 82nd Division · Argonne operations"],
          [source[14], "Official History of the 82nd Division · Argonne operations"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "163rd Infantry Brigade",
        origin: "82nd Division",
        stages: [
          {symbol: "US.48.inf.div.82", year: "5 Aug 1917", title: "82nd Division", sub: "Camp Gordon · Georgia", ref: source[12]},
          {symbol: "@brigade-1", year: "1918", title: "163rd Infantry Brigade", sub: "82nd Division", ref: source[0]},
          {symbol: "GA.48.inf.bde.163", year: "23 Oct 1921", title: "163rd Infantry Brigade", sub: "Macon · Organized Reserve", ref: source[10]}
        ],
        body: [
          ["Corps reserve", "The 163rd remained in corps reserve while the 164th opened the Argonne attack. On the night of 8–9 October the 326th relieved troops of the 28th Division west of Hill 223."],
          ["1918 organization", "325th Infantry, 326th Infantry and the 320th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[7], "Army War College · Allied training"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[10], "163rd Infantry Brigade · 23 Oct 1921"]
        ]
      },
      "325-inf": {
        name: "325th Infantry",
        origin: "Camp Gordon · Georgia",
        stages: [
          {symbol: "US.48.inf.reg.325", year: "1917", title: "325th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
          {symbol: "@325-inf", year: "1918", title: "325th Infantry", sub: "163rd Infantry Brigade", ref: source[0]},
          {symbol: "GA.48.inf.reg.325", year: "14 Dec 1921", title: "325th Infantry", sub: "Albany · Organized Reserve", ref: source[11]}
        ],
        body: [
          ["Cornay and Marcq", "On 10 October the 325th attacked with two battalions forward and the third behind Hill 223. The leading battalions sent parties toward Marcq and the Aire after taking Cornay and the Champrocher ridge."],
          ["Battalion stations", "The reserve regiment established headquarters at Albany. The 1st, 2nd and 3rd Battalion headquarters opened at Columbus, Waycross and Savannah, respectively."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "325-inf-hq",
            label: "HQ Company",
            station: "325th Infantry",
            group: "Regimental companies",
            info: description["325-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.325", year: "1917", title: "325th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]}
              ],
            ref: source[17]
          },
          {
            id: "325-inf-mg",
            label: "Machine Gun Company",
            station: "325th Infantry",
            group: "Regimental companies",
            info: description["325-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.325", year: "1917", title: "325th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]}
              ],
            ref: source[17]
          },
          {
            id: "325-inf-supply",
            label: "Supply Company",
            station: "325th Infantry",
            group: "Regimental companies",
            info: description["325-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.325", year: "1917", title: "325th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]}
              ],
            ref: source[17]
          },
          {
            id: "1-325-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.325", year: "1917", title: "325th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@1-325-inf", year: "1918", title: "1st Battalion", sub: "325th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-325-b",
            label: "Company B",
            station: "1st Battalion assault wave",
            group: "1st Battalion",
            info: description["1-325-a"],
            history: "Companies B and C led the 1st Battalion on 10 October from positions along the narrow-gauge railway behind the 328th Infantry.",
            stages: [
                {symbol: "US.48.inf.reg.325", year: "1917", title: "325th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@1-325-inf", year: "1918", title: "1st Battalion", sub: "325th Infantry", ref: source[0]}
              ],
            ref: source[1]
          },
          {
            id: "1-325-c",
            label: "Company C",
            station: "1st Battalion assault wave",
            group: "1st Battalion",
            info: description["1-325-a"],
            history: "Companies B and C led the 1st Battalion on 10 October from positions along the narrow-gauge railway behind the 328th Infantry.",
            stages: [
                {symbol: "US.48.inf.reg.325", year: "1917", title: "325th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@1-325-inf", year: "1918", title: "1st Battalion", sub: "325th Infantry", ref: source[0]}
              ],
            ref: source[1]
          },
          {
            id: "1-325-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.325", year: "1917", title: "325th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@1-325-inf", year: "1918", title: "1st Battalion", sub: "325th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-325-e",
            label: "Company E",
            station: "2nd Battalion assault wave",
            group: "2nd Battalion",
            info: description["1-325-a"],
            history: "Companies E and F led the 2nd Battalion from behind Hill 180 in the 10 October attack.",
            stages: [
                {symbol: "US.48.inf.reg.325", year: "1917", title: "325th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@2-325-inf", year: "1918", title: "2nd Battalion", sub: "325th Infantry", ref: source[0]}
              ],
            ref: source[1]
          },
          {
            id: "2-325-f",
            label: "Company F",
            station: "2nd Battalion assault wave",
            group: "2nd Battalion",
            info: description["1-325-a"],
            history: "Companies E and F led the 2nd Battalion from behind Hill 180 in the 10 October attack.",
            stages: [
                {symbol: "US.48.inf.reg.325", year: "1917", title: "325th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@2-325-inf", year: "1918", title: "2nd Battalion", sub: "325th Infantry", ref: source[0]}
              ],
            ref: source[1]
          },
          {
            id: "2-325-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.325", year: "1917", title: "325th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@2-325-inf", year: "1918", title: "2nd Battalion", sub: "325th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-325-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.325", year: "1917", title: "325th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@2-325-inf", year: "1918", title: "2nd Battalion", sub: "325th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-325-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.325", year: "1917", title: "325th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@3-325-inf", year: "1918", title: "3rd Battalion", sub: "325th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-325-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.325", year: "1917", title: "325th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@3-325-inf", year: "1918", title: "3rd Battalion", sub: "325th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-325-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.325", year: "1917", title: "325th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@3-325-inf", year: "1918", title: "3rd Battalion", sub: "325th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-325-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.325", year: "1917", title: "325th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@3-325-inf", year: "1918", title: "3rd Battalion", sub: "325th Infantry", ref: source[0]}
              ],
            ref: source[17]
          }
        ],
        related: ["326-inf", "320-mg"],
        links: [
          [source[1], "Official History of the 82nd Division · Argonne operations"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[17], "AEF organization tables · 1918"],
          [source[11], "325th Infantry · 14 Dec 1921"]
        ]
      },
      "326-inf": {
        name: "326th Infantry",
        origin: "Camp Gordon · Georgia",
        stages: [
          {symbol: "US.48.inf.reg.326", year: "1917", title: "326th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
          {symbol: "@326-inf", year: "1918", title: "326th Infantry", sub: "163rd Infantry Brigade", ref: source[0]},
          {symbol: "GA.48.inf.reg.326", year: "14 Jan 1922", title: "326th Infantry", sub: "Marietta · Organized Reserve", ref: source[18]}
        ],
        body: [
          ["At the railway", "The regiment entered the line west of Hill 223 as the 163rd Brigade came out of corps reserve. On 9 October the 3rd Battalion dug in along the curve of the narrow-gauge railway."],
          ["Battalion stations", "The reserve regiment established headquarters at Marietta. The 1st, 2nd and 3rd Battalion headquarters opened at Rome, Augusta and Atlanta, respectively."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "326-inf-hq",
            label: "HQ Company",
            station: "326th Infantry",
            group: "Regimental companies",
            info: description["325-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.326", year: "1917", title: "326th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]}
              ],
            ref: source[17]
          },
          {
            id: "326-inf-mg",
            label: "Machine Gun Company",
            station: "11 Oct 1918 · Bridge crossing",
            group: "Regimental companies",
            info: description["325-inf-mg"],
            history: "One machine gun platoon followed Company G and another followed Company E during the approach to the bridge.",
            stages: [
                {symbol: "US.48.inf.reg.326", year: "1917", title: "326th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]}
              ],
            ref: source[19]
          },
          {
            id: "326-inf-supply",
            label: "Supply Company",
            station: "326th Infantry",
            group: "Regimental companies",
            info: description["325-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.326", year: "1917", title: "326th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]}
              ],
            ref: source[17]
          },
          {
            id: "1-326-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.326", year: "1917", title: "326th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@1-326-inf", year: "1918", title: "1st Battalion", sub: "326th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-326-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.326", year: "1917", title: "326th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@1-326-inf", year: "1918", title: "1st Battalion", sub: "326th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-326-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.326", year: "1917", title: "326th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@1-326-inf", year: "1918", title: "1st Battalion", sub: "326th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-326-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.326", year: "1917", title: "326th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@1-326-inf", year: "1918", title: "1st Battalion", sub: "326th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-326-e",
            label: "Company E",
            station: "11 Oct 1918 · Bridge crossing",
            group: "2nd Battalion",
            info: description["1-325-a"],
            history: "Company E marched second among the 2nd Battalion’s rifle companies in the crossing. Two regimental machine gun platoons joined the column.",
            stages: [
                {symbol: "US.48.inf.reg.326", year: "1917", title: "326th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@2-326-inf", year: "1918", title: "2nd Battalion", sub: "326th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "2-326-f",
            label: "Company F",
            station: "11 Oct 1918 · Bridge crossing",
            group: "2nd Battalion",
            info: description["1-325-a"],
            history: "Company F marched fourth among the 2nd Battalion’s rifle companies in the crossing. Two regimental machine gun platoons joined the column.",
            stages: [
                {symbol: "US.48.inf.reg.326", year: "1917", title: "326th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@2-326-inf", year: "1918", title: "2nd Battalion", sub: "326th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "2-326-g",
            label: "Company G",
            station: "11 Oct 1918 · Bridge crossing",
            group: "2nd Battalion",
            info: description["1-325-a"],
            history: "Company G marched first among the 2nd Battalion’s rifle companies in the crossing. Two regimental machine gun platoons joined the column.",
            stages: [
                {symbol: "US.48.inf.reg.326", year: "1917", title: "326th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@2-326-inf", year: "1918", title: "2nd Battalion", sub: "326th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "2-326-h",
            label: "Company H",
            station: "11 Oct 1918 · Bridge crossing",
            group: "2nd Battalion",
            info: description["1-325-a"],
            history: "Company H marched third among the 2nd Battalion’s rifle companies in the crossing. Two regimental machine gun platoons joined the column.",
            stages: [
                {symbol: "US.48.inf.reg.326", year: "1917", title: "326th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@2-326-inf", year: "1918", title: "2nd Battalion", sub: "326th Infantry", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "3-326-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.326", year: "1917", title: "326th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@3-326-inf", year: "1918", title: "3rd Battalion", sub: "326th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-326-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.326", year: "1917", title: "326th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@3-326-inf", year: "1918", title: "3rd Battalion", sub: "326th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-326-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.326", year: "1917", title: "326th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@3-326-inf", year: "1918", title: "3rd Battalion", sub: "326th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-326-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.326", year: "1917", title: "326th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@3-326-inf", year: "1918", title: "3rd Battalion", sub: "326th Infantry", ref: source[0]}
              ],
            ref: source[17]
          }
        ],
        related: ["325-inf", "320-mg"],
        links: [
          [source[7], "Army War College · Allied training"],
          [source[20], "Official History of the 82nd Division · Argonne operations"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[17], "AEF organization tables · 1918"],
          [source[18], "326th Infantry · 14 Jan 1922"]
        ]
      },
      "320-mg": {
        name: "320th Machine Gun Battalion",
        origin: "82nd Division",
        stages: [
          {symbol: "US.48.inf.div.82", year: "5 Aug 1917", title: "82nd Division", sub: "Camp Gordon · Georgia", ref: source[12]},
          {symbol: "@320-mg", year: "1918", title: "320th Machine Gun Battalion", sub: "163rd Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Fire from the heights", "The battalion split its companies among infantry assignments. Companies B and C covered the attack from heights near Marcq while Company D had supported the 326th two days earlier."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "320-mg-a",
            label: "Company A",
            station: "320th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["325-inf-mg"],
            stages: [
                {symbol: "@320-mg", year: "1918", title: "320th Machine Gun Battalion", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "320-mg-b",
            label: "Company B",
            station: "Marcq",
            group: "Machine gun companies",
            info: description["325-inf-mg"],
            history: "On 11 October the two companies deployed in depth on high ground near Marcq and provided overhead fire for the crossing.",
            stages: [
                {symbol: "@320-mg", year: "1918", title: "320th Machine Gun Battalion", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "320-mg-c",
            label: "Company C",
            station: "Marcq",
            group: "Machine gun companies",
            info: description["325-inf-mg"],
            history: "On 11 October the two companies deployed in depth on high ground near Marcq and provided overhead fire for the crossing.",
            stages: [
                {symbol: "@320-mg", year: "1918", title: "320th Machine Gun Battalion", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[19]
          },
          {
            id: "320-mg-d",
            label: "Company D",
            station: "326th Infantry",
            group: "Machine gun companies",
            info: description["325-inf-mg"],
            history: "Company D supported the 1st Battalion of the 326th Infantry during the attack on 9 October.",
            stages: [
                {symbol: "@320-mg", year: "1918", title: "320th Machine Gun Battalion", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[20]
          }
        ],
        related: ["325-inf", "326-inf"],
        links: [
          [source[20], "Official History of the 82nd Division · Argonne operations"],
          [source[19], "Official History of the 82nd Division · Argonne operations"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[17], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "164th Infantry Brigade",
        origin: "82nd Division",
        stages: [
          {symbol: "US.48.inf.div.82", year: "5 Aug 1917", title: "82nd Division", sub: "Camp Gordon · Georgia", ref: source[12]},
          {symbol: "@brigade-2", year: "1918", title: "164th Infantry Brigade", sub: "82nd Division", ref: source[0]},
          {symbol: "FL.48.inf.bde.164", year: "Feb 1922", title: "164th Infantry Brigade", sub: "Jacksonville · Organized Reserve", ref: source[10]}
        ],
        body: [
          ["Along the Aire", "The 164th relieved the 28th Division on 6–7 October and led the advance along the edge of the Argonne Forest. The brigade took Hills 180 and 223 in the first day’s fighting."],
          ["1918 organization", "327th Infantry, 328th Infantry and the 321st Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[6], "Army War College · Allied training"],
          [source[7], "Army War College · Allied training"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[10], "164th Infantry Brigade · Feb 1922"]
        ]
      },
      "327-inf": {
        name: "327th Infantry",
        origin: "Camp Gordon · Georgia",
        stages: [
          {symbol: "US.48.inf.reg.327", year: "1917", title: "327th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
          {symbol: "@327-inf", year: "1918", title: "327th Infantry", sub: "164th Infantry Brigade", ref: source[0]},
          {symbol: "SC.48.inf.reg.327", year: "7 Dec 1921", title: "327th Infantry", sub: "Greenville · Organized Reserve", ref: source[18]}
        ],
        body: [
          ["Between two divisions", "The 327th joined the 28th Division at the end of September and occupied ground between the 28th and 35th near Baulny. It returned to its own brigade before the October advance."],
          ["Battalion stations", "The reserve regiment established headquarters at Greenville. The 1st, 2nd and 3rd Battalion headquarters opened at Columbia, Spartanburg and Florence, respectively."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "327-inf-hq",
            label: "HQ Company",
            station: "327th Infantry",
            group: "Regimental companies",
            info: description["325-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.327", year: "1917", title: "327th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]}
              ],
            ref: source[17]
          },
          {
            id: "327-inf-mg",
            label: "Machine Gun Company",
            station: "327th Infantry",
            group: "Regimental companies",
            info: description["325-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.327", year: "1917", title: "327th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]}
              ],
            ref: source[17]
          },
          {
            id: "327-inf-supply",
            label: "Supply Company",
            station: "327th Infantry",
            group: "Regimental companies",
            info: description["325-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.327", year: "1917", title: "327th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]}
              ],
            ref: source[17]
          },
          {
            id: "1-327-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.327", year: "1917", title: "327th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@1-327-inf", year: "1918", title: "1st Battalion", sub: "327th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-327-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.327", year: "1917", title: "327th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@1-327-inf", year: "1918", title: "1st Battalion", sub: "327th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-327-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.327", year: "1917", title: "327th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@1-327-inf", year: "1918", title: "1st Battalion", sub: "327th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-327-d",
            label: "Company D",
            station: "Baulny",
            group: "1st Battalion",
            info: description["1-325-a"],
            history: "The regiment evacuated 2nd Lt. Preston Love of Company D after he suffered severe wounds in the fighting near Baulny.",
            stages: [
                {symbol: "US.48.inf.reg.327", year: "1917", title: "327th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@1-327-inf", year: "1918", title: "1st Battalion", sub: "327th Infantry", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "2-327-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.327", year: "1917", title: "327th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@2-327-inf", year: "1918", title: "2nd Battalion", sub: "327th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-327-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.327", year: "1917", title: "327th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@2-327-inf", year: "1918", title: "2nd Battalion", sub: "327th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-327-g",
            label: "Company G",
            station: "Baulny",
            group: "2nd Battalion",
            info: description["1-325-a"],
            history: "Captain W. K. Meadows of Company G suffered severe wounds during the regiment’s service with the 28th Division.",
            stages: [
                {symbol: "US.48.inf.reg.327", year: "1917", title: "327th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@2-327-inf", year: "1918", title: "2nd Battalion", sub: "327th Infantry", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "2-327-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.327", year: "1917", title: "327th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@2-327-inf", year: "1918", title: "2nd Battalion", sub: "327th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-327-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.327", year: "1917", title: "327th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@3-327-inf", year: "1918", title: "3rd Battalion", sub: "327th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-327-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.327", year: "1917", title: "327th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@3-327-inf", year: "1918", title: "3rd Battalion", sub: "327th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-327-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.327", year: "1917", title: "327th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@3-327-inf", year: "1918", title: "3rd Battalion", sub: "327th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-327-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.327", year: "1917", title: "327th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@3-327-inf", year: "1918", title: "3rd Battalion", sub: "327th Infantry", ref: source[0]}
              ],
            ref: source[17]
          }
        ],
        related: ["328-inf", "321-mg"],
        links: [
          [source[6], "Army War College · Allied training"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[17], "AEF organization tables · 1918"],
          [source[18], "327th Infantry · 7 Dec 1921"]
        ]
      },
      "328-inf": {
        name: "328th Infantry",
        origin: "Camp Gordon · Georgia",
        stages: [
          {symbol: "US.48.inf.reg.328", year: "1917", title: "328th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
          {symbol: "@328-inf", year: "1918", title: "328th Infantry", sub: "164th Infantry Brigade", ref: source[0]},
          {symbol: "FL.48.inf.reg.328", year: "18 Nov 1921", title: "328th Infantry", sub: "Tampa · Organized Reserve", ref: source[22]}
        ],
        body: [
          ["West of the Moselle", "In September the 328th advanced alongside the 90th Division through Norroy to protect its flank. The following month the regiment attacked from Hill 223 in the Argonne."],
          ["Battalion stations", "The reserve regiment established headquarters at Tampa. The 1st, 2nd and 3rd Battalion headquarters opened at Tampa, West Palm Beach and Pensacola, respectively."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "328-inf-hq",
            label: "HQ Company",
            station: "328th Infantry",
            group: "Regimental companies",
            info: description["325-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.328", year: "1917", title: "328th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]}
              ],
            ref: source[17]
          },
          {
            id: "328-inf-mg",
            label: "Machine Gun Company",
            station: "328th Infantry",
            group: "Regimental companies",
            info: description["325-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.328", year: "1917", title: "328th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]}
              ],
            ref: source[17]
          },
          {
            id: "328-inf-supply",
            label: "Supply Company",
            station: "328th Infantry",
            group: "Regimental companies",
            info: description["325-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.328", year: "1917", title: "328th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]}
              ],
            ref: source[17]
          },
          {
            id: "1-328-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.328", year: "1917", title: "328th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@1-328-inf", year: "1918", title: "1st Battalion", sub: "328th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-328-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.328", year: "1917", title: "328th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@1-328-inf", year: "1918", title: "1st Battalion", sub: "328th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-328-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.328", year: "1917", title: "328th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@1-328-inf", year: "1918", title: "1st Battalion", sub: "328th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "1-328-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.328", year: "1917", title: "328th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@1-328-inf", year: "1918", title: "1st Battalion", sub: "328th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-328-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.328", year: "1917", title: "328th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@2-328-inf", year: "1918", title: "2nd Battalion", sub: "328th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-328-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.328", year: "1917", title: "328th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@2-328-inf", year: "1918", title: "2nd Battalion", sub: "328th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "2-328-g",
            label: "Company G",
            station: "Hill 223 · Argonne",
            group: "2nd Battalion",
            info: description["1-325-a"],
            history: "On 8 October Company G sent a party of seventeen men around a hill to silence machine guns. Corporal Alvin York took charge after the party suffered casualties and later received the Medal of Honor.",
            stages: [
                {symbol: "US.48.inf.reg.328", year: "1917", title: "328th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@2-328-inf", year: "1918", title: "2nd Battalion", sub: "328th Infantry", ref: source[0]}
              ],
            ref: source[23]
          },
          {
            id: "2-328-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.328", year: "1917", title: "328th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@2-328-inf", year: "1918", title: "2nd Battalion", sub: "328th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-328-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.328", year: "1917", title: "328th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@3-328-inf", year: "1918", title: "3rd Battalion", sub: "328th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-328-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.328", year: "1917", title: "328th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@3-328-inf", year: "1918", title: "3rd Battalion", sub: "328th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-328-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.328", year: "1917", title: "328th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@3-328-inf", year: "1918", title: "3rd Battalion", sub: "328th Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-328-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-325-a"],
            stages: [
                {symbol: "US.48.inf.reg.328", year: "1917", title: "328th Infantry", sub: "Camp Gordon · Georgia", ref: source[12]},
                {symbol: "@3-328-inf", year: "1918", title: "3rd Battalion", sub: "328th Infantry", ref: source[0]}
              ],
            ref: source[17]
          }
        ],
        related: ["327-inf", "321-mg"],
        links: [
          [source[6], "Army War College · Allied training"],
          [source[24], "Official History of the 82nd Division · Argonne operations"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[17], "AEF organization tables · 1918"],
          [source[22], "328th Infantry · 18 Nov 1921"]
        ]
      },
      "321-mg": {
        name: "321st Machine Gun Battalion",
        origin: "82nd Division",
        stages: [
          {symbol: "US.48.inf.div.82", year: "5 Aug 1917", title: "82nd Division", sub: "Camp Gordon · Georgia", ref: source[12]},
          {symbol: "@321-mg", year: "1918", title: "321st Machine Gun Battalion", sub: "164th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Positions along the Aire", "For the 10 October attack the battalion dispersed its four companies among Hills 180, 223 and 244 to support the 325th Infantry."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "321-mg-a",
            label: "Company A",
            station: "Hill 180",
            group: "Machine gun companies",
            info: description["325-inf-mg"],
            history: "Company A supported the infantry attack on 10 October from the area of Hill 180.",
            stages: [
                {symbol: "@321-mg", year: "1918", title: "321st Machine Gun Battalion", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[1]
          },
          {
            id: "321-mg-b",
            label: "Company B",
            station: "Hill 244",
            group: "Machine gun companies",
            info: description["325-inf-mg"],
            history: "Company B supported the infantry attack on 10 October from the area of Hill 244.",
            stages: [
                {symbol: "@321-mg", year: "1918", title: "321st Machine Gun Battalion", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[1]
          },
          {
            id: "321-mg-c",
            label: "Company C",
            station: "Hill 223",
            group: "Machine gun companies",
            info: description["325-inf-mg"],
            history: "Company C supported the infantry attack on 10 October from the area of Hill 223.",
            stages: [
                {symbol: "@321-mg", year: "1918", title: "321st Machine Gun Battalion", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[1]
          },
          {
            id: "321-mg-d",
            label: "Company D",
            station: "Hill 244",
            group: "Machine gun companies",
            info: description["325-inf-mg"],
            history: "Company D supported the infantry attack on 10 October from the area of Hill 244.",
            stages: [
                {symbol: "@321-mg", year: "1918", title: "321st Machine Gun Battalion", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[1]
          }
        ],
        related: ["327-inf", "328-inf"],
        links: [
          [source[1], "Official History of the 82nd Division · Argonne operations"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[17], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "157th Field Artillery Brigade",
        origin: "Camp Gordon · Georgia",
        stages: [
          {symbol: "US.48.art.bde.157", year: "Sept 1917", title: "157th Field Artillery Brigade", sub: "Camp Gordon · Georgia", ref: source[25]},
          {symbol: "@artillery", year: "1918", title: "157th Field Artillery Brigade", sub: "82nd Division", ref: source[0]},
          {symbol: "US.48.art.bde.157", year: "Jan 1922", title: "157th Field Artillery Brigade", sub: "Fourth Corps Area · Organized Reserve", ref: source[25]},
          {symbol: "US.48.art.bde.82", year: "15 Aug 1942", title: "82nd Airborne Division Artillery", sub: "Headquarters and Headquarters Battery", ref: source[25]}
        ],
        body: [
          ["Marbache", "The brigade and ammunition train went to La Courtine for training in June. The brigade assumed control of the Marbache sector artillery on 22 August and supported the 80th Division in November."],
          ["1918 organization", "319th Field Artillery, 320th Field Artillery, 321st Field Artillery and the 307th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[5], "Army War College · Allied training"],
          [source[6], "Army War College · Allied training"],
          [source[7], "Army War College · Allied training"],
          [source[25], "Army Lineage Series · Field artillery headquarters"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"]
        ]
      },
      "319-fa": {
        name: "319th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "US.48.art.reg.319", year: "2 Sept 1917", title: "319th Field Artillery", sub: "Camp Gordon · Georgia", ref: source[3]},
          {symbol: "@319-fa", year: "1918", title: "319th Field Artillery", sub: "155 mm howitzers · 157th Field Artillery Brigade", ref: source[0]},
          {symbol: "GA.48.art.reg.319", year: "1922", title: "319th Field Artillery", sub: "Decatur · Reserve headquarters", ref: source[26]}
        ],
        body: [
          ["Horses and tractors", "The 319th trained for tractor transport at Camp Gordon but used horses in combat. The regiment began changing back to tractors in December."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "319-fa-hq",
            label: "HQ Company",
            station: "319th Field Artillery",
            group: "Regimental companies",
            info: description["319-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.319", year: "2 Sept 1917", title: "319th Field Artillery", sub: "Camp Gordon · Georgia", ref: source[3]}
              ],
            ref: source[27]
          },
          {
            id: "319-fa-supply",
            label: "Supply Company",
            station: "319th Field Artillery",
            group: "Regimental companies",
            info: description["319-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.319", year: "2 Sept 1917", title: "319th Field Artillery", sub: "Camp Gordon · Georgia", ref: source[3]}
              ],
            ref: source[27]
          },
          {
            id: "1-319-fa-a",
            label: "Battery A",
            station: "Camp Gordon · Georgia",
            group: "1st Battalion",
            info: description["1-319-fa-a"],
            history: "Battery A organized at Camp Gordon and demobilized at Camp Dix in May 1919. It organized again at Decatur, Georgia, in January 1922.",
            stages: [
                {symbol: "US.48.art.co.A.319", year: "2 Sept 1917", title: "Battery A", sub: "319th Field Artillery", ref: source[28]},
                {symbol: "@1-319-fa", year: "1918", title: "1st Battalion", sub: "319th Field Artillery", ref: source[0]}
              ],
            ref: source[28]
          },
          {
            id: "1-319-fa-b",
            label: "Battery B",
            station: "Camp Gordon · Georgia",
            group: "1st Battalion",
            info: description["1-319-fa-a"],
            history: "Battery B organized at Camp Gordon and demobilized at Camp Dix in May 1919. It organized again at Decatur, Georgia, in January 1922.",
            stages: [
                {symbol: "US.48.art.co.B.319", year: "2 Sept 1917", title: "Battery B", sub: "319th Field Artillery", ref: source[29]},
                {symbol: "@1-319-fa", year: "1918", title: "1st Battalion", sub: "319th Field Artillery", ref: source[0]}
              ],
            ref: source[29]
          },
          {
            id: "2-319-fa-c",
            label: "Battery C",
            station: "Camp Gordon · Georgia",
            group: "2nd Battalion",
            info: description["1-319-fa-a"],
            history: "Battery C organized at Camp Gordon and demobilized at Camp Dix in May 1919. It organized again at Decatur, Georgia, in January 1922.",
            stages: [
                {symbol: "US.48.art.co.C.319", year: "2 Sept 1917", title: "Battery C", sub: "319th Field Artillery", ref: source[30]},
                {symbol: "@2-319-fa", year: "1918", title: "2nd Battalion", sub: "319th Field Artillery", ref: source[0]}
              ],
            ref: source[30]
          },
          {
            id: "2-319-fa-d",
            label: "Battery D",
            station: "Camp Gordon · Georgia",
            group: "2nd Battalion",
            info: description["1-319-fa-a"],
            history: "Battery D organized at Camp Gordon and demobilized at Camp Dix in May 1919. It organized again at Decatur, Georgia, in January 1922.",
            stages: [
                {symbol: "US.48.art.co.D.319", year: "2 Sept 1917", title: "Battery D", sub: "319th Field Artillery", ref: source[31]},
                {symbol: "@2-319-fa", year: "1918", title: "2nd Battalion", sub: "319th Field Artillery", ref: source[0]}
              ],
            ref: source[31]
          },
          {
            id: "3-319-fa-e",
            label: "Battery E",
            station: "Camp Gordon · Georgia",
            group: "3rd Battalion",
            info: description["1-319-fa-a"],
            history: "Battery E organized at Camp Gordon and demobilized at Camp Dix in May 1919. It organized again at Decatur, Georgia, in January 1922.",
            stages: [
                {symbol: "US.48.art.co.E.319", year: "2 Sept 1917", title: "Battery E", sub: "319th Field Artillery", ref: source[32]},
                {symbol: "@3-319-fa", year: "1918", title: "3rd Battalion", sub: "319th Field Artillery", ref: source[0]}
              ],
            ref: source[32]
          },
          {
            id: "3-319-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-319-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.319", year: "2 Sept 1917", title: "319th Field Artillery", sub: "Camp Gordon · Georgia", ref: source[3]},
                {symbol: "@3-319-fa", year: "1918", title: "3rd Battalion", sub: "319th Field Artillery", ref: source[0]}
              ],
            ref: source[27]
          }
        ],
        related: ["320-fa", "321-fa", "307-mortar"],
        links: [
          [source[3], "Army Lineage Series · Field Artillery, part 2"],
          [source[33], "Army Lineage Series · Field Artillery, part 2"],
          [source[15], "Official History of the 82nd Division · Argonne operations"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[27], "AEF organization tables · 1918"],
          [source[26], "319th Field Artillery · 1922"]
        ]
      },
      "320-fa": {
        name: "320th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.reg.320", year: "29 Aug 1917", title: "320th Field Artillery", sub: "Camp Gordon · Georgia", ref: source[34]},
          {symbol: "@320-fa", year: "1918", title: "320th Field Artillery", sub: "75 mm guns · 157th Field Artillery Brigade", ref: source[0]},
          {symbol: "SC.48.art.reg.320", year: "1922", title: "320th Field Artillery", sub: "Columbia · Reserve headquarters", ref: source[26]}
        ],
        body: [
          ["From Georgia to South Carolina", "The regiment organized at Camp Gordon and demobilized at Camp Dix on 12 May 1919. The Army reconstituted it in June 1921 and organized it at Columbia in December."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "320-fa-hq",
            label: "HQ Company",
            station: "320th Field Artillery",
            group: "Regimental companies",
            info: description["319-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.320", year: "29 Aug 1917", title: "320th Field Artillery", sub: "Camp Gordon · Georgia", ref: source[34]}
              ],
            ref: source[27]
          },
          {
            id: "320-fa-supply",
            label: "Supply Company",
            station: "320th Field Artillery",
            group: "Regimental companies",
            info: description["319-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.320", year: "29 Aug 1917", title: "320th Field Artillery", sub: "Camp Gordon · Georgia", ref: source[34]}
              ],
            ref: source[27]
          },
          {
            id: "1-320-fa-a",
            label: "Battery A",
            station: "Camp Gordon · Georgia",
            group: "1st Battalion",
            info: description["1-320-fa-a"],
            history: "Battery A organized at Camp Gordon and demobilized at Camp Dix in May 1919. It organized again at Columbia, South Carolina, in December 1921.",
            stages: [
                {symbol: "US.48.art.co.A.320", year: "29 Aug 1917", title: "Battery A", sub: "320th Field Artillery", ref: source[35]},
                {symbol: "@1-320-fa", year: "1918", title: "1st Battalion", sub: "320th Field Artillery", ref: source[0]}
              ],
            ref: source[35]
          },
          {
            id: "1-320-fa-b",
            label: "Battery B",
            station: "Camp Gordon · Georgia",
            group: "1st Battalion",
            info: description["1-320-fa-a"],
            history: "Battery B organized at Camp Gordon and demobilized at Camp Dix in May 1919. It organized again at Columbia, South Carolina, in December 1921.",
            stages: [
                {symbol: "US.48.art.co.B.320", year: "29 Aug 1917", title: "Battery B", sub: "320th Field Artillery", ref: source[36]},
                {symbol: "@1-320-fa", year: "1918", title: "1st Battalion", sub: "320th Field Artillery", ref: source[0]}
              ],
            ref: source[36]
          },
          {
            id: "1-320-fa-c",
            label: "Battery C",
            station: "Camp Gordon · Georgia",
            group: "1st Battalion",
            info: description["1-320-fa-a"],
            history: "Battery C organized at Camp Gordon and demobilized at Camp Dix in May 1919. It organized again at Columbia, South Carolina, in December 1921.",
            stages: [
                {symbol: "US.48.art.co.C.320", year: "29 Aug 1917", title: "Battery C", sub: "320th Field Artillery", ref: source[37]},
                {symbol: "@1-320-fa", year: "1918", title: "1st Battalion", sub: "320th Field Artillery", ref: source[0]}
              ],
            ref: source[37]
          },
          {
            id: "2-320-fa-d",
            label: "Battery D",
            station: "Camp Gordon · Georgia",
            group: "2nd Battalion",
            info: description["1-320-fa-a"],
            history: "Battery D organized at Camp Gordon and demobilized at Camp Dix in May 1919. It organized again at Columbia, South Carolina, in December 1921.",
            stages: [
                {symbol: "US.48.art.co.D.320", year: "29 Aug 1917", title: "Battery D", sub: "320th Field Artillery", ref: source[38]},
                {symbol: "@2-320-fa", year: "1918", title: "2nd Battalion", sub: "320th Field Artillery", ref: source[0]}
              ],
            ref: source[38]
          },
          {
            id: "2-320-fa-e",
            label: "Battery E",
            station: "Camp Gordon · Georgia",
            group: "2nd Battalion",
            info: description["1-320-fa-a"],
            history: "Battery E organized at Camp Gordon and demobilized at Camp Dix in May 1919. It organized again at Columbia, South Carolina, in December 1921.",
            stages: [
                {symbol: "US.48.art.co.E.320", year: "29 Aug 1917", title: "Battery E", sub: "320th Field Artillery", ref: source[39]},
                {symbol: "@2-320-fa", year: "1918", title: "2nd Battalion", sub: "320th Field Artillery", ref: source[0]}
              ],
            ref: source[39]
          },
          {
            id: "2-320-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-320-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.320", year: "29 Aug 1917", title: "320th Field Artillery", sub: "Camp Gordon · Georgia", ref: source[34]},
                {symbol: "@2-320-fa", year: "1918", title: "2nd Battalion", sub: "320th Field Artillery", ref: source[0]}
              ],
            ref: source[27]
          }
        ],
        related: ["319-fa", "321-fa", "307-mortar"],
        links: [
          [source[34], "Army Lineage Series · Field Artillery, part 2"],
          [source[40], "Army Lineage Series · Field Artillery, part 2"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[27], "AEF organization tables · 1918"],
          [source[26], "320th Field Artillery · 1922"]
        ]
      },
      "321-fa": {
        name: "321st Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.reg.321", year: "2 Sept 1917", title: "321st Field Artillery", sub: "Camp Gordon · Georgia", ref: source[41]},
          {symbol: "@321-fa", year: "1918", title: "321st Field Artillery", sub: "75 mm guns · 157th Field Artillery Brigade", ref: source[0]},
          {symbol: "US.48.art.reg.321", year: "5 June 1930", title: "321st Field Artillery", sub: "Consolidation · Organized Reserve", ref: source[42]}
        ],
        body: [
          ["Two artillery lines", "The regiment demobilized at Camp Dix on 26 May 1919. A reserve regiment originally numbered 452nd took the number 321 in 1929. The Army combined its lineage with the wartime regiment in June 1930."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "321-fa-hq",
            label: "HQ Company",
            station: "321st Field Artillery",
            group: "Regimental companies",
            info: description["319-fa-hq"],
            stages: [
                {symbol: "US.48.art.reg.321", year: "2 Sept 1917", title: "321st Field Artillery", sub: "Camp Gordon · Georgia", ref: source[41]}
              ],
            ref: source[27]
          },
          {
            id: "321-fa-supply",
            label: "Supply Company",
            station: "321st Field Artillery",
            group: "Regimental companies",
            info: description["319-fa-supply"],
            stages: [
                {symbol: "US.48.art.reg.321", year: "2 Sept 1917", title: "321st Field Artillery", sub: "Camp Gordon · Georgia", ref: source[41]}
              ],
            ref: source[27]
          },
          {
            id: "1-321-fa-a",
            label: "Battery A",
            station: "Camp Gordon · Georgia",
            group: "1st Battalion",
            info: description["1-320-fa-a"],
            history: "Battery A organized at Camp Gordon and demobilized at Camp Dix in May 1919. It merged in June 1930 with the corresponding battery of the former 452nd Field Artillery.",
            stages: [
                {symbol: "US.48.art.co.A.321", year: "2 Sept 1917", title: "Battery A", sub: "321st Field Artillery", ref: source[43]},
                {symbol: "@1-321-fa", year: "1918", title: "1st Battalion", sub: "321st Field Artillery", ref: source[0]}
              ],
            ref: source[43]
          },
          {
            id: "1-321-fa-b",
            label: "Battery B",
            station: "Camp Gordon · Georgia",
            group: "1st Battalion",
            info: description["1-320-fa-a"],
            history: "Battery B organized at Camp Gordon and demobilized at Camp Dix in May 1919. It merged in June 1930 with the corresponding battery of the former 452nd Field Artillery.",
            stages: [
                {symbol: "US.48.art.co.B.321", year: "2 Sept 1917", title: "Battery B", sub: "321st Field Artillery", ref: source[44]},
                {symbol: "@1-321-fa", year: "1918", title: "1st Battalion", sub: "321st Field Artillery", ref: source[0]}
              ],
            ref: source[44]
          },
          {
            id: "1-321-fa-c",
            label: "Battery C",
            station: "Camp Gordon · Georgia",
            group: "1st Battalion",
            info: description["1-320-fa-a"],
            history: "Battery C organized at Camp Gordon and demobilized at Camp Dix in May 1919. It merged in June 1930 with the corresponding battery of the former 452nd Field Artillery.",
            stages: [
                {symbol: "US.48.art.co.C.321", year: "2 Sept 1917", title: "Battery C", sub: "321st Field Artillery", ref: source[45]},
                {symbol: "@1-321-fa", year: "1918", title: "1st Battalion", sub: "321st Field Artillery", ref: source[0]}
              ],
            ref: source[45]
          },
          {
            id: "2-321-fa-d",
            label: "Battery D",
            station: "Camp Gordon · Georgia",
            group: "2nd Battalion",
            info: description["1-320-fa-a"],
            history: "Battery D organized at Camp Gordon and demobilized at Camp Dix in May 1919. It merged in June 1930 with the corresponding battery of the former 452nd Field Artillery.",
            stages: [
                {symbol: "US.48.art.co.D.321", year: "2 Sept 1917", title: "Battery D", sub: "321st Field Artillery", ref: source[46]},
                {symbol: "@2-321-fa", year: "1918", title: "2nd Battalion", sub: "321st Field Artillery", ref: source[0]}
              ],
            ref: source[46]
          },
          {
            id: "2-321-fa-e",
            label: "Battery E",
            station: "Camp Gordon · Georgia",
            group: "2nd Battalion",
            info: description["1-320-fa-a"],
            history: "Battery E organized at Camp Gordon and demobilized at Camp Dix in May 1919. It merged in June 1930 with the corresponding battery of the former 452nd Field Artillery.",
            stages: [
                {symbol: "US.48.art.co.E.321", year: "2 Sept 1917", title: "Battery E", sub: "321st Field Artillery", ref: source[47]},
                {symbol: "@2-321-fa", year: "1918", title: "2nd Battalion", sub: "321st Field Artillery", ref: source[0]}
              ],
            ref: source[47]
          },
          {
            id: "2-321-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-320-fa-a"],
            stages: [
                {symbol: "US.48.art.reg.321", year: "2 Sept 1917", title: "321st Field Artillery", sub: "Camp Gordon · Georgia", ref: source[41]},
                {symbol: "@2-321-fa", year: "1918", title: "2nd Battalion", sub: "321st Field Artillery", ref: source[0]}
              ],
            ref: source[27]
          }
        ],
        related: ["319-fa", "320-fa", "307-mortar"],
        links: [
          [source[41], "Army Lineage Series · Field Artillery, part 2"],
          [source[42], "Army Lineage Series · Field Artillery, part 2"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[27], "AEF organization tables · 1918"]
        ]
      },
      "307-mortar": {
        name: "307th Trench Mortar Battery",
        origin: "157th Field Artillery Brigade",
        stages: [
          {symbol: "US.48.art.bde.157", year: "1917–18", title: "157th Field Artillery Brigade", sub: "Camp Gordon · Georgia", ref: source[0]},
          {symbol: "@307-mortar", year: "1918", title: "307th Trench Mortar Battery", sub: "157th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Return through Brest", "The brigade rejoined the division on 17 December 1918. Its trench mortar battery sailed from Brest on 9 February 1919, ahead of the main body."]
        ],
        caption: "",
        rows: [
          {
            id: "307-mortar-battery",
            label: "Mortar Battery",
            station: "157th Field Artillery Brigade",
            group: "Wartime organization",
            info: description["307-mortar-battery"],
            stages: [
                {symbol: "US.48.art.bde.157", year: "1917–18", title: "157th Field Artillery Brigade", sub: "Camp Gordon · Georgia", ref: source[0]}
              ],
            ref: source[27]
          }
        ],
        related: ["319-fa", "320-fa", "321-fa"],
        links: [
          [source[8], "Army War College · Allied training"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[27], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "82nd Division",
        stages: [
          {symbol: "US.48.inf.div.82", year: "5 Aug 1917", title: "82nd Division", sub: "Camp Gordon · Georgia", ref: source[12]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "82nd Division · Support units", ref: source[0]}
        ],
        body: [
          ["Separate arrivals", "The engineers and signal battalion reached Le Havre on 3–4 June. Most detached troops rejoined in Lorraine in late June, but the 319th Machine Gun Battalion remained separate until 17 July."]
        ],
        rows: [],
        links: [
          [source[5], "Army War College · Allied training"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"]
        ]
      },
      "319-mg": {
        name: "319th Machine Gun Battalion",
        origin: "82nd Division",
        stages: [
          {symbol: "US.48.inf.div.82", year: "5 Aug 1917", title: "82nd Division", sub: "Camp Gordon · Georgia", ref: source[12]},
          {symbol: "@319-mg", year: "1918", title: "319th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Division reserve", "The battalion returned on 17 July as the 82nd took over the line from the French 154th Division. During the Argonne fighting the division put it at the disposal of the 327th Infantry."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "319-mg-a",
            label: "Company A",
            station: "319th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["319-mg-a"],
            stages: [
                {symbol: "@319-mg", year: "1918", title: "319th Machine Gun Battalion", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "319-mg-b",
            label: "Company B",
            station: "319th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["319-mg-a"],
            stages: [
                {symbol: "@319-mg", year: "1918", title: "319th Machine Gun Battalion", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[17]
          }
        ],
        related: ["307-eng", "307-sig"],
        links: [
          [source[5], "Army War College · Allied training"],
          [source[48], "Official History of the 82nd Division · Argonne operations"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[17], "AEF organization tables · 1918"]
        ]
      },
      "307-eng": {
        name: "307th Engineers",
        origin: "Camp Gordon · Georgia",
        stages: [
          {symbol: "US.48.eng.reg.307", year: "27 Aug 1917", title: "307th Engineers", sub: "Camp Gordon · Georgia", ref: source[49]},
          {symbol: "@307-eng", year: "1918", title: "307th Engineers", sub: "Division troops", ref: source[0]},
          {symbol: "FL.48.eng.reg.307", year: "1922", title: "307th Engineers", sub: "Jacksonville · Reserve headquarters", ref: source[26]}
        ],
        body: [
          ["Engineer specialists", "Engineer officers reported to Camp Gordon on 27 August 1917 after technical instruction in Washington and Virginia. Platoons trained in bridging, demolition, roads, railways and other specialties."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-307-eng-a",
            label: "Company A",
            station: "Narrow-gauge railway",
            group: "1st Battalion",
            info: description["1-307-eng-a"],
            history: "Company A repaired and operated a captured 60 cm railway. The engineers called the train the “307th Limited.”",
            stages: [
                {symbol: "@307-eng", year: "1918", title: "307th Engineers", sub: "Parent unit · 82nd Division", ref: source[0]},
                {symbol: "@1-307-eng", year: "1918", title: "1st Battalion", sub: "307th Engineers", ref: source[0]}
              ],
            ref: source[50]
          },
          {
            id: "1-307-eng-b",
            label: "Company B",
            station: "West of the Moselle",
            group: "1st Battalion",
            info: description["1-307-eng-a"],
            history: "On 15 September Companies B, C and E left road work to prepare defenses on high ground between Pont-à-Mousson and the ridge west of Vandières.",
            stages: [
                {symbol: "@307-eng", year: "1918", title: "307th Engineers", sub: "Parent unit · 82nd Division", ref: source[0]},
                {symbol: "@1-307-eng", year: "1918", title: "1st Battalion", sub: "307th Engineers", ref: source[0]}
              ],
            ref: source[51]
          },
          {
            id: "1-307-eng-c",
            label: "Company C",
            station: "Artillery support",
            group: "1st Battalion",
            info: description["1-307-eng-a"],
            history: "The division assigned Company C to the artillery brigade for the Saint-Mihiel operation.",
            stages: [
                {symbol: "@307-eng", year: "1918", title: "307th Engineers", sub: "Parent unit · 82nd Division", ref: source[0]},
                {symbol: "@1-307-eng", year: "1918", title: "1st Battalion", sub: "307th Engineers", ref: source[0]}
              ],
            ref: source[52]
          },
          {
            id: "2-307-eng-d",
            label: "Company D",
            station: "Norroy",
            group: "2nd Battalion",
            info: description["1-307-eng-a"],
            history: "On 12 September Company D opened a sheltered road from Pont-à-Mousson toward Norroy.",
            stages: [
                {symbol: "@307-eng", year: "1918", title: "307th Engineers", sub: "Parent unit · 82nd Division", ref: source[0]},
                {symbol: "@2-307-eng", year: "1918", title: "2nd Battalion", sub: "307th Engineers", ref: source[0]}
              ],
            ref: source[52]
          },
          {
            id: "2-307-eng-e",
            label: "Company E",
            station: "West of the Moselle",
            group: "2nd Battalion",
            info: description["1-307-eng-a"],
            history: "On 15 September Companies B, C and E left road work to prepare defenses on high ground between Pont-à-Mousson and the ridge west of Vandières.",
            stages: [
                {symbol: "@307-eng", year: "1918", title: "307th Engineers", sub: "Parent unit · 82nd Division", ref: source[0]},
                {symbol: "@2-307-eng", year: "1918", title: "2nd Battalion", sub: "307th Engineers", ref: source[0]}
              ],
            ref: source[51]
          },
          {
            id: "2-307-eng-f",
            label: "Company F",
            station: "Aire crossing",
            group: "2nd Battalion",
            info: description["1-307-eng-a"],
            history: "On the night of 7–8 October Company F built a footbridge above the ford on the Aire.",
            stages: [
                {symbol: "@307-eng", year: "1918", title: "307th Engineers", sub: "Parent unit · 82nd Division", ref: source[0]},
                {symbol: "@2-307-eng", year: "1918", title: "2nd Battalion", sub: "307th Engineers", ref: source[0]}
              ],
            ref: source[53]
          }
        ],
        related: ["307-eng-train"],
        links: [
          [source[49], "Official History of the 82nd Division · Argonne operations"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"],
          [source[26], "307th Engineers · 1922"]
        ]
      },
      "307-sig": {
        name: "307th Field Signal Battalion",
        origin: "Signal Corps battalion",
        stages: [
          {symbol: "US.48.sig.bn", year: "1 July 1916", title: "Signal Corps battalion", sub: "Enlisted Reserve Corps", ref: source[4]},
          {symbol: "US.48.sig.bn.13", year: "19 Sept 1917", title: "13th Reserve Field Signal Battalion", sub: "Camp Gordon · Georgia", ref: source[4]},
          {symbol: "@307-sig", year: "1918", title: "307th Field Signal Battalion", sub: "Division troops", ref: source[0]},
          {symbol: "GA.48.sig.co.82", year: "Feb 1922", title: "82nd Signal Company", sub: "Macon · Organized Reserve", ref: source[4]}
        ],
        body: [
          ["From the Signal Reserve", "The Army called the 13th Reserve Field Signal Battalion into active service on 5 October 1917, renumbered it the 307th Field Signal Battalion and assigned it to the 82nd Division."],
          ["Civilian skills", "Signal Reserve volunteers made up about three fifths of the battalion’s enlisted strength. Many had worked for telephone, telegraph or railway companies before joining."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "307-sig-a",
            label: "Company A",
            station: "Beloit · Wisconsin",
            group: "Signal companies",
            info: description["307-sig-a"],
            history: "The radio company drew many operators from a radio telegraphy course in Beloit. The men enlisted in the Signal Reserve Corps.",
            stages: [
                {symbol: "@307-sig", year: "1918", title: "307th Field Signal Battalion", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[54]
          },
          {
            id: "307-sig-b",
            label: "Company B",
            station: "Wire company",
            group: "Signal companies",
            info: description["307-sig-b"],
            history: "Commercial telephone, telegraph and railroad employees formed a substantial part of the wire company.",
            stages: [
                {symbol: "@307-sig", year: "1918", title: "307th Field Signal Battalion", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[54]
          },
          {
            id: "307-sig-c",
            label: "Company C",
            station: "Outpost company",
            group: "Signal companies",
            info: description["307-sig-c"],
            history: "The outpost company included experienced commercial communications workers who had volunteered for the Signal Reserve Corps.",
            stages: [
                {symbol: "@307-sig", year: "1918", title: "307th Field Signal Battalion", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[54]
          }
        ],
        related: ["319-mg", "307-eng"],
        links: [
          [source[54], "Official History of the 82nd Division · Argonne operations"],
          [source[4], "Army Lineage Series · Signal Corps"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "82nd Division",
        stages: [
          {symbol: "US.48.inf.div.82", year: "5 Aug 1917", title: "82nd Division", sub: "Camp Gordon · Georgia", ref: source[12]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "82nd Division · Support units", ref: source[0]}
        ],
        body: [
          ["Atlantic crossings", "Train headquarters went with the first infantry sailings. The ammunition, engineer and sanitary trains left in May. The supply train followed at the end of June."]
        ],
        rows: [],
        links: [
          [source[12], "Army War College · Allied training"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "307-mp": {
        name: "307th Train Headquarters and Military Police",
        origin: "82nd Division",
        stages: [
          {symbol: "US.48.inf.div.82", year: "5 Aug 1917", title: "82nd Division", sub: "Camp Gordon · Georgia", ref: source[12]},
          {symbol: "@307-mp", year: "1918", title: "307th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["First out and first back", "Train headquarters and military police sailed with the infantry in April and May 1918. Train headquarters accompanied the advance headquarters echelon home on 22 April 1919."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "307-mp-1",
            label: "1st MP Company",
            station: "307th Train Headquarters and Military Police",
            group: "Military police",
            info: description["307-mp-1"],
            stages: [
                {symbol: "@307-mp", year: "1918", title: "307th Train Headquarters and Military Police", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "307-mp-2",
            label: "2nd MP Company",
            station: "307th Train Headquarters and Military Police",
            group: "Military police",
            info: description["307-mp-1"],
            stages: [
                {symbol: "@307-mp", year: "1918", title: "307th Train Headquarters and Military Police", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        links: [
          [source[12], "Army War College · Allied training"],
          [source[8], "Army War College · Allied training"],
          [source[0], "Army War College · Assigned units"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "307-ammo": {
        name: "307th Ammunition Train",
        origin: "82nd Division",
        stages: [
          {symbol: "US.48.inf.div.82", year: "5 Aug 1917", title: "82nd Division", sub: "Camp Gordon · Georgia", ref: source[12]},
          {symbol: "@307-ammo", year: "1918", title: "307th Ammunition Train", sub: "Division trains", ref: source[0]},
          {symbol: "SC.48.sup.unit.307", year: "1922", title: "307th Ammunition Train", sub: "Newberry · Reserve headquarters", ref: source[26]}
        ],
        body: [
          ["Supplying the guns", "The train moved with the artillery to La Courtine and then to Marbache. After supporting the 80th in November it rejoined the 82nd on 17 December."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "307-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["307-ammo-a"],
            stages: [
                {symbol: "@307-ammo", year: "1918", title: "307th Ammunition Train", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "307-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["307-ammo-a"],
            stages: [
                {symbol: "@307-ammo", year: "1918", title: "307th Ammunition Train", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "307-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["307-ammo-a"],
            stages: [
                {symbol: "@307-ammo", year: "1918", title: "307th Ammunition Train", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "307-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["307-ammo-a"],
            stages: [
                {symbol: "@307-ammo", year: "1918", title: "307th Ammunition Train", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "307-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["307-ammo-e"],
            stages: [
                {symbol: "@307-ammo", year: "1918", title: "307th Ammunition Train", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "307-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["307-ammo-e"],
            stages: [
                {symbol: "@307-ammo", year: "1918", title: "307th Ammunition Train", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "307-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["307-ammo-g"],
            stages: [
                {symbol: "@307-ammo", year: "1918", title: "307th Ammunition Train", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        links: [
          [source[0], "Army War College · Allied training"],
          [source[5], "Army War College · Allied training"],
          [source[6], "Army War College · Allied training"],
          [source[8], "Army War College · Allied training"],
          [source[12], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"],
          [source[26], "307th Ammunition Train · 1922"]
        ]
      },
      "307-supply": {
        name: "307th Supply Train",
        origin: "82nd Division",
        stages: [
          {symbol: "US.48.inf.div.82", year: "5 Aug 1917", title: "82nd Division", sub: "Camp Gordon · Georgia", ref: source[12]},
          {symbol: "@307-supply", year: "1918", title: "307th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Truck transport", "The supply train sailed on 28 June, last of the division’s units. Its trucks carried supplies from railheads to distribution points. The 340th Service Park Unit maintained the vehicles."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "307-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["307-supply-a"],
            stages: [
                {symbol: "@307-supply", year: "1918", title: "307th Supply Train", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "307-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["307-supply-a"],
            stages: [
                {symbol: "@307-supply", year: "1918", title: "307th Supply Train", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "307-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["307-supply-a"],
            stages: [
                {symbol: "@307-supply", year: "1918", title: "307th Supply Train", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "307-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["307-supply-a"],
            stages: [
                {symbol: "@307-supply", year: "1918", title: "307th Supply Train", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "307-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["307-supply-a"],
            stages: [
                {symbol: "@307-supply", year: "1918", title: "307th Supply Train", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "307-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["307-supply-a"],
            stages: [
                {symbol: "@307-supply", year: "1918", title: "307th Supply Train", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[16]
          }
        ],
        links: [
          [source[12], "Army War College · Allied training"],
          [source[55], "Official History of the 82nd Division · Argonne operations"],
          [source[0], "Army War College · Assigned units"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "307-eng-train": {
        name: "307th Engineer Train",
        origin: "82nd Division",
        stages: [
          {symbol: "US.48.inf.div.82", year: "5 Aug 1917", title: "82nd Division", sub: "Camp Gordon · Georgia", ref: source[12]},
          {symbol: "@307-eng-train", year: "1918", title: "307th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Saint-Juvin dump", "The train sailed with the regiment from Hoboken on 19 May 1918. Its men later handled engineer materials under repeated shelling at the Saint-Juvin dump."]
        ],
        caption: "",
        rows: [
          {
            id: "307-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["307-eng-train-train"],
            stages: [
                {symbol: "US.48.inf.div.82", year: "5 Aug 1917", title: "82nd Division", sub: "Camp Gordon · Georgia", ref: source[12]}
              ],
            ref: source[16]
          }
        ],
        related: ["307-eng"],
        links: [
          [source[49], "Official History of the 82nd Division · Argonne operations"],
          [source[56], "Official History of the 82nd Division · Argonne operations"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"]
        ]
      },
      "307-san": {
        name: "307th Sanitary Train",
        origin: "Medical personnel",
        stages: [
          {symbol: "US.48.med.unit", year: "26 Aug 1917", title: "Medical personnel", sub: "Fort Oglethorpe · Georgia", ref: source[57]},
          {symbol: "@307-san", year: "1918", title: "307th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Fort Oglethorpe", "Medical personnel sent to Camp Gordon from Fort Oglethorpe on 26 August included staff for a field hospital and an ambulance company. In October 1918 the train shifted its triage stations forward as the infantry advanced."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. The records identify Ambulance Companies 325–327 as motorized, so the chart assigns wagons to Company 328. Field Hospital 328 illustrates the matching wagon unit. Its transport assignment is an estimate."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "307-san-amb-325",
            label: "Ambulance Co. 325",
            station: "Apremont",
            group: "Ambulance companies",
            info: description["307-san-amb-325"],
            history: "On 8 October the company transferred its dressing station from Montblainville to Apremont to receive casualties from the 328th Infantry.",
            stages: [
                {symbol: "@307-san", year: "1918", title: "307th Sanitary Train", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[2]
          },
          {
            id: "307-san-amb-326",
            label: "Ambulance Co. 326",
            station: "L’Espérance",
            group: "Ambulance companies",
            info: description["307-san-amb-325"],
            history: "The company shared the dressing station area with medical teams of the 1st and 28th Divisions.",
            stages: [
                {symbol: "@307-san", year: "1918", title: "307th Sanitary Train", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[2]
          },
          {
            id: "307-san-amb-327",
            label: "Ambulance Co. 327",
            station: "Neuvilly",
            group: "Ambulance companies",
            info: description["307-san-amb-325"],
            history: "The company opened a dressing station at a crossroads near Neuvilly on the night of 3 October.",
            stages: [
                {symbol: "@307-san", year: "1918", title: "307th Sanitary Train", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[2]
          },
          {
            id: "307-san-amb-328",
            label: "Ambulance Co. 328",
            station: "Varennes",
            group: "Ambulance companies",
            info: description["307-san-amb-328"],
            history: "A large detail accompanied Companies 325 and 326 to Varennes on 6–7 October.",
            stages: [
                {symbol: "@307-san", year: "1918", title: "307th Sanitary Train", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[2]
          },
          {
            id: "307-hosp-fh-325",
            label: "Field Hospital 325",
            station: "Waly",
            group: "Field hospitals",
            info: description["307-hosp-fh-325"],
            history: "The hospital ran divisional triage here until 5 October, then moved south of Clermont.",
            stages: [
                {symbol: "@307-san", year: "1918", title: "307th Sanitary Train", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[2]
          },
          {
            id: "307-hosp-fh-326",
            label: "Field Hospital 326",
            station: "Varennes",
            group: "Field hospitals",
            info: description["307-hosp-fh-325"],
            history: "The hospital treated gas casualties alongside the divisional triage hospital under shell fire.",
            stages: [
                {symbol: "@307-san", year: "1918", title: "307th Sanitary Train", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[2]
          },
          {
            id: "307-hosp-fh-327",
            label: "Field Hospital 327",
            station: "Apremont",
            group: "Field hospitals",
            info: description["307-hosp-fh-325"],
            history: "Hospital 327 moved up from Varennes on 13 October to join the hospitals near Apremont.",
            stages: [
                {symbol: "@307-san", year: "1918", title: "307th Sanitary Train", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[2]
          },
          {
            id: "307-hosp-fh-328",
            label: "Field Hospital 328",
            station: "Varennes",
            group: "Field hospitals",
            info: description["307-hosp-fh-328"],
            history: "Hospital 328 received orders to open the division’s triage station before daylight on 7 October.",
            stages: [
                {symbol: "@307-san", year: "1918", title: "307th Sanitary Train", sub: "Parent unit · 82nd Division", ref: source[0]}
              ],
            ref: source[2]
          }
        ],
        links: [
          [source[57], "Official History of the 82nd Division · Argonne operations"],
          [source[2], "Army Medical Department · I Corps in the Argonne"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "Army War College · Formation and movements"],
          [source[16], "AEF organization tables · 1918"],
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
