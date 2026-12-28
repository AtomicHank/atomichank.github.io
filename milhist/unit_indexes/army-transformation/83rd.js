// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=371",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=375",
    /* 2 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=377",
    /* 3 */ "https://upload.wikimedia.org/wikipedia/commons/5/52/Ohio_doughboys_in_Italy_(IA_ohiodoughboysini00wall).pdf",
    /* 4 */ "https://armyhistory.org/viva-lamerica-the-332d-infantry-on-the-italian-front/",
    /* 5 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-15.pdf#page=352",
    /* 6 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=284",
    /* 7 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=364",
    /* 8 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=495",
    /* 9 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=373",
    /* 10 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 11 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 12 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 13 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=496",
    /* 14 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=497",
    /* 15 */ "https://www.militaryphs.org/KUGEL/exhibits/AHBreak/AH09.pdf#page=6",
    /* 16 */ "https://www.uswarmemorials.org/html/monument_details.php?MemID=1746&SiteID=1329",
    /* 17 */ "https://www.worldwar1centennial.org/index.php/profiles-of-us-service-in-wwi-italy/332nd-inf-soldier-profiles/6329-ralph-n-doerres.html?showall=1",
    /* 18 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=232",
    /* 19 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle1.pdf#page=285",
    /* 20 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 21 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 22 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "329-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "329-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "329-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-329-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "322-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "322-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-322-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-324-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "308-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "322-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-308-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "308-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "308-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "308-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "308-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "308-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "308-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "308-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "308-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "308-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "308-san-amb-329": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "308-san-amb-332": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "308-hosp-fh-329": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "308-hosp-fh-332": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 83,
    name: "83rd Division",
    subtitle: "Ohio Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "165th Infantry Brigade", ["329-inf", "330-inf", "323-mg"]],
        ["brigade-2", "166th Infantry Brigade", ["331-inf", "332-inf", "324-mg"]],
        ["artillery", "158th Field Artillery Brigade", ["322-fa", "323-fa", "324-fa", "308-mortar"]],
        ["troop-title", "Division troops", ["322-mg", "308-eng", "308-sig"]],
        ["trains", "Division trains", ["308-mp", "308-ammo", "308-supply", "308-eng-train", "308-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "165th Brigade", "166th Brigade", "158th Artillery", "Division troops", "Trains"],
    notes: [
        "The 83rd operated the 2nd Depot Division around Le Mans from 1 August 1918. It trained and forwarded 195,221 replacement officers and men.",
        "The original assignment cards include units that served elsewhere. The 332nd Infantry went to Italy, while artillery, engineer, signal and medical units worked under other commands.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "Army War College · Depot areas and detached units"],
        [source[2], "Army War College · Corps service and return"],
        [source[3], "Ohio Doughboys in Italy · Accounts by 332nd Infantry veterans"],
        [source[4], "Army Historical Foundation · 332nd Infantry in Italy"],
        [source[5], "Army Lineage Series · Signal Corps"],
        [source[6], "Steven E. Clay · Interwar division headquarters"],
        [source[7], "Clay · Infantry brigades in the Organized Reserve"],
        [source[8], "Clay · Infantry regiments and battalion stations"],
        [source[9], "Army War College · Formation and movements"],
        [source[10], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/83d-infantry.png",
    markers: {
      "hq": "../US%20Divisions/1918/83ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/83ID/units/brigade-1.png",
      "329-inf": "../US%20Divisions/1918/83ID/units/329-inf.png",
      "1-329-inf": "../US%20Divisions/1918/83ID/units/1-329.png",
      "2-329-inf": "../US%20Divisions/1918/83ID/units/2-329.png",
      "3-329-inf": "../US%20Divisions/1918/83ID/units/3-329.png",
      "330-inf": "../US%20Divisions/1918/83ID/units/330-inf.png",
      "1-330-inf": "../US%20Divisions/1918/83ID/units/1-330.png",
      "2-330-inf": "../US%20Divisions/1918/83ID/units/2-330.png",
      "3-330-inf": "../US%20Divisions/1918/83ID/units/3-330.png",
      "323-mg": "../US%20Divisions/1918/83ID/units/323-mg.png",
      "brigade-2": "../US%20Divisions/1918/83ID/units/brigade-2.png",
      "331-inf": "../US%20Divisions/1918/83ID/units/331-inf.png",
      "1-331-inf": "../US%20Divisions/1918/83ID/units/1-331.png",
      "2-331-inf": "../US%20Divisions/1918/83ID/units/2-331.png",
      "3-331-inf": "../US%20Divisions/1918/83ID/units/3-331.png",
      "332-inf": "../US%20Divisions/1918/83ID/units/332-inf.png",
      "1-332-inf": "../US%20Divisions/1918/83ID/units/1-332.png",
      "2-332-inf": "../US%20Divisions/1918/83ID/units/2-332.png",
      "3-332-inf": "../US%20Divisions/1918/83ID/units/3-332.png",
      "324-mg": "../US%20Divisions/1918/83ID/units/324-mg.png",
      "artillery": "../US%20Divisions/1918/83ID/units/artillery.png",
      "322-fa": "../US%20Divisions/1918/83ID/units/322-fa.png",
      "1-322-fa": "../US%20Divisions/1918/83ID/units/1-322-fa.png",
      "2-322-fa": "../US%20Divisions/1918/83ID/units/2-322-fa.png",
      "323-fa": "../US%20Divisions/1918/83ID/units/323-fa.png",
      "1-323-fa": "../US%20Divisions/1918/83ID/units/1-323-fa.png",
      "2-323-fa": "../US%20Divisions/1918/83ID/units/2-323-fa.png",
      "324-fa": "../US%20Divisions/1918/83ID/units/324-fa.png",
      "1-324-fa": "../US%20Divisions/1918/83ID/units/1-324-fa.png",
      "2-324-fa": "../US%20Divisions/1918/83ID/units/2-324-fa.png",
      "3-324-fa": "../US%20Divisions/1918/83ID/units/3-324-fa.png",
      "308-mortar": "../US%20Divisions/1918/83ID/units/308-mortar.png",
      "trains": "../US%20Divisions/1918/83ID/units/trains.png",
      "308-mp": "../US%20Divisions/1918/83ID/units/308-mp.png",
      "308-ammo": "../US%20Divisions/1918/83ID/units/308-ammo.png",
      "308-supply": "../US%20Divisions/1918/83ID/units/308-supply.png",
      "308-eng-train": "../US%20Divisions/1918/83ID/units/308-eng-train.png",
      "308-san": "../US%20Divisions/1918/83ID/units/308-san.png",
      "troop-title": "../US%20Divisions/1918/83ID/units/troop-title.png",
      "322-mg": "../US%20Divisions/1918/83ID/units/322-mg.png",
      "308-eng": "../US%20Divisions/1918/83ID/units/308-eng.png",
      "1-308-eng": "../US%20Divisions/1918/83ID/units/1-308-eng.png",
      "2-308-eng": "../US%20Divisions/1918/83ID/units/2-308-eng.png",
      "308-sig": "../US%20Divisions/1918/83ID/units/308-sig.png",
      "hq-troop": "../US%20Divisions/1918/83ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "83rd Division",
        origin: "National Army",
        stages: [
          {symbol: "OH+PA.48.inf.unit", year: "5 Aug 1917", title: "National Army", sub: "Ohio · Pennsylvania", ref: source[9]},
          {symbol: "US.48.hq.div.83", year: "25 Aug 1917", title: "83rd Division", sub: "Camp Sherman · Ohio", ref: source[9]},
          {symbol: "@hq", year: "1918", title: "83rd Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "OH.48.hq.div.83", year: "27 Sept 1921", title: "83rd Division", sub: "Columbus · Organized Reserve", ref: source[6]}
        ],
        body: [
          ["Mobilization", "Maj. Gen. Edwin Glenn organized the 83rd at Camp Sherman near Chillicothe. Regulars and officers from Fort Benjamin Harrison trained the first draftees. Drafts from Kentucky, Ohio and Pennsylvania filled the ranks in the spring of 1918."],
          ["Le Mans", "The Army designated the 83rd a depot division on 27 June. The staff took charge of the replacement system at Le Mans on 1 August. The American Embarkation Center assumed its responsibilities in the second half of December."],
          ["Organized Reserve", "The division staff sailed from Brest in January 1919. Headquarters demobilized at Camp Sherman on 8 October. The Army reconstituted the division in Ohio in June 1921 and organized its headquarters at Columbus Barracks that September."],
          ["1918 order of battle", "The 83rd Division sent the 332nd Infantry and Field Hospital 331 to Italy in July 1918. The 49th Infantry joined the division in August and stayed through demobilization."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · 2nd Depot Division"],
          [source[2], "Army War College · Demobilization"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[6], "83rd Division · 27 Sept 1921"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "83rd Division",
        stages: [
          {symbol: "US.48.inf.div.83", year: "5 Aug 1917", title: "83rd Division", sub: "Camp Sherman · Ohio", ref: source[9]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "83rd Division headquarters", ref: source[0]}
        ],
        body: [
          ["Headquarters in France", "The troop belonged to division headquarters. Headquarters went first to the Nogent-en-Bassigny training area in June, then concentrated with the depot units around Le Mans at the end of July."]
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
                {symbol: "US.48.inf.div.83", year: "5 Aug 1917", title: "83rd Division", sub: "Camp Sherman · Ohio", ref: source[9]}
              ],
            ref: source[11]
          }
        ],
        links: [
          [source[0], "Army War College · Depot areas and detached units"],
          [source[9], "Army War College · Depot areas and detached units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "165th Infantry Brigade",
        origin: "83rd Division",
        stages: [
          {symbol: "US.48.inf.div.83", year: "5 Aug 1917", title: "83rd Division", sub: "Camp Sherman · Ohio", ref: source[9]},
          {symbol: "@brigade-1", year: "1918", title: "165th Infantry Brigade", sub: "83rd Division", ref: source[0]},
          {symbol: "OH.48.inf.bde.165", year: "1 Dec 1921", title: "165th Infantry Brigade", sub: "Cincinnati · Organized Reserve", ref: source[7]}
        ],
        body: [
          ["Depot area assignments", "The 329th and 330th moved toward Le Mans on 1 July. Both regiments subsequently ran their own replacement areas, while the brigade’s machine gunners trained men at Mayet."],
          ["1918 organization", "329th Infantry, 330th Infantry and the 323rd Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[9], "Army War College · Depot areas and detached units"],
          [source[1], "Army War College · Depot areas and detached units"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "165th Infantry Brigade · 1 Dec 1921"]
        ]
      },
      "329-inf": {
        name: "329th Infantry",
        origin: "Camp Sherman · Ohio",
        stages: [
          {symbol: "US.48.inf.reg.329", year: "1917", title: "329th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
          {symbol: "@329-inf", year: "1918", title: "329th Infantry", sub: "165th Infantry Brigade", ref: source[0]},
          {symbol: "OH.48.inf.reg.329", year: "21 Dec 1921", title: "329th Infantry", sub: "Dayton · Organized Reserve", ref: source[8]}
        ],
        body: [
          ["Écommoy", "The 329th administered the Écommoy area south of Le Mans. It left France with the depot units and reached New York aboard the Minnekahda on 1 February 1919."],
          ["Battalion stations", "The reserve regiment established headquarters at Dayton. The 1st, 2nd and 3rd Battalion headquarters opened at Hamilton, Columbus and Bellefontaine, respectively."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "329-inf-hq",
            label: "HQ Company",
            station: "329th Infantry",
            group: "Regimental companies",
            info: description["329-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.329", year: "1917", title: "329th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]}
              ],
            ref: source[12]
          },
          {
            id: "329-inf-mg",
            label: "Machine Gun Company",
            station: "329th Infantry",
            group: "Regimental companies",
            info: description["329-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.329", year: "1917", title: "329th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]}
              ],
            ref: source[12]
          },
          {
            id: "329-inf-supply",
            label: "Supply Company",
            station: "329th Infantry",
            group: "Regimental companies",
            info: description["329-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.329", year: "1917", title: "329th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]}
              ],
            ref: source[12]
          },
          {
            id: "1-329-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.329", year: "1917", title: "329th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@1-329-inf", year: "1918", title: "1st Battalion", sub: "329th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-329-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.329", year: "1917", title: "329th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@1-329-inf", year: "1918", title: "1st Battalion", sub: "329th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-329-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.329", year: "1917", title: "329th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@1-329-inf", year: "1918", title: "1st Battalion", sub: "329th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-329-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.329", year: "1917", title: "329th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@1-329-inf", year: "1918", title: "1st Battalion", sub: "329th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-329-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.329", year: "1917", title: "329th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@2-329-inf", year: "1918", title: "2nd Battalion", sub: "329th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-329-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.329", year: "1917", title: "329th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@2-329-inf", year: "1918", title: "2nd Battalion", sub: "329th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-329-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.329", year: "1917", title: "329th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@2-329-inf", year: "1918", title: "2nd Battalion", sub: "329th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-329-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.329", year: "1917", title: "329th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@2-329-inf", year: "1918", title: "2nd Battalion", sub: "329th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-329-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.329", year: "1917", title: "329th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@3-329-inf", year: "1918", title: "3rd Battalion", sub: "329th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-329-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.329", year: "1917", title: "329th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@3-329-inf", year: "1918", title: "3rd Battalion", sub: "329th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-329-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.329", year: "1917", title: "329th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@3-329-inf", year: "1918", title: "3rd Battalion", sub: "329th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-329-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.329", year: "1917", title: "329th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@3-329-inf", year: "1918", title: "3rd Battalion", sub: "329th Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["330-inf", "323-mg"],
        links: [
          [source[1], "Army War College · Depot areas and detached units"],
          [source[8], "Steven E. Clay · Interwar division headquarters"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "330-inf": {
        name: "330th Infantry",
        origin: "Camp Sherman · Ohio",
        stages: [
          {symbol: "US.48.inf.reg.330", year: "1917", title: "330th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
          {symbol: "@330-inf", year: "1918", title: "330th Infantry", sub: "165th Infantry Brigade", ref: source[0]},
          {symbol: "OH.48.inf.reg.330", year: "9 Nov 1921", title: "330th Infantry", sub: "Alexandria · Organized Reserve", ref: source[13]}
        ],
        body: [
          ["Laigné-en-Belin", "The 330th ran the Laigné-en-Belin replacement area. It arrived in New York aboard the Frederick on 30 January 1919. Camp Sherman demobilized the regiment in stages through April."],
          ["Battalion stations", "The reserve regiment established headquarters at Alexandria. The 1st, 2nd and 3rd Battalion headquarters opened at Massillon, Lancaster and Alliance, respectively."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "330-inf-hq",
            label: "HQ Company",
            station: "330th Infantry",
            group: "Regimental companies",
            info: description["329-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.330", year: "1917", title: "330th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]}
              ],
            ref: source[12]
          },
          {
            id: "330-inf-mg",
            label: "Machine Gun Company",
            station: "330th Infantry",
            group: "Regimental companies",
            info: description["329-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.330", year: "1917", title: "330th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]}
              ],
            ref: source[12]
          },
          {
            id: "330-inf-supply",
            label: "Supply Company",
            station: "330th Infantry",
            group: "Regimental companies",
            info: description["329-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.330", year: "1917", title: "330th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]}
              ],
            ref: source[12]
          },
          {
            id: "1-330-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.330", year: "1917", title: "330th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@1-330-inf", year: "1918", title: "1st Battalion", sub: "330th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-330-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.330", year: "1917", title: "330th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@1-330-inf", year: "1918", title: "1st Battalion", sub: "330th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-330-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.330", year: "1917", title: "330th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@1-330-inf", year: "1918", title: "1st Battalion", sub: "330th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-330-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.330", year: "1917", title: "330th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@1-330-inf", year: "1918", title: "1st Battalion", sub: "330th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-330-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.330", year: "1917", title: "330th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@2-330-inf", year: "1918", title: "2nd Battalion", sub: "330th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-330-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.330", year: "1917", title: "330th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@2-330-inf", year: "1918", title: "2nd Battalion", sub: "330th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-330-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.330", year: "1917", title: "330th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@2-330-inf", year: "1918", title: "2nd Battalion", sub: "330th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-330-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.330", year: "1917", title: "330th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@2-330-inf", year: "1918", title: "2nd Battalion", sub: "330th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-330-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.330", year: "1917", title: "330th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@3-330-inf", year: "1918", title: "3rd Battalion", sub: "330th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-330-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.330", year: "1917", title: "330th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@3-330-inf", year: "1918", title: "3rd Battalion", sub: "330th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-330-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.330", year: "1917", title: "330th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@3-330-inf", year: "1918", title: "3rd Battalion", sub: "330th Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-330-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.330", year: "1917", title: "330th Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@3-330-inf", year: "1918", title: "3rd Battalion", sub: "330th Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["329-inf", "323-mg"],
        links: [
          [source[1], "Army War College · Depot areas and detached units"],
          [source[13], "Steven E. Clay · Interwar division headquarters"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "323-mg": {
        name: "323rd Machine Gun Battalion",
        origin: "83rd Division",
        stages: [
          {symbol: "US.48.inf.div.83", year: "5 Aug 1917", title: "83rd Division", sub: "Camp Sherman · Ohio", ref: source[9]},
          {symbol: "@323-mg", year: "1918", title: "323rd Machine Gun Battalion", sub: "165th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["Mayet training area", "The 323rd belonged to the 165th Brigade. At the depot its men shared the Mayet district with the division’s other machine gun battalions, training incoming replacements."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "323-mg-a",
            label: "Company A",
            station: "323rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["329-inf-mg"],
            stages: [
                {symbol: "@323-mg", year: "1918", title: "323rd Machine Gun Battalion", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "323-mg-b",
            label: "Company B",
            station: "323rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["329-inf-mg"],
            stages: [
                {symbol: "@323-mg", year: "1918", title: "323rd Machine Gun Battalion", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "323-mg-c",
            label: "Company C",
            station: "323rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["329-inf-mg"],
            stages: [
                {symbol: "@323-mg", year: "1918", title: "323rd Machine Gun Battalion", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "323-mg-d",
            label: "Company D",
            station: "323rd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["329-inf-mg"],
            stages: [
                {symbol: "@323-mg", year: "1918", title: "323rd Machine Gun Battalion", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["329-inf", "330-inf"],
        links: [
          [source[1], "Army War College · Depot areas and detached units"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "166th Infantry Brigade",
        origin: "83rd Division",
        stages: [
          {symbol: "US.48.inf.div.83", year: "5 Aug 1917", title: "83rd Division", sub: "Camp Sherman · Ohio", ref: source[9]},
          {symbol: "@brigade-2", year: "1918", title: "166th Infantry Brigade", sub: "83rd Division", ref: source[0]},
          {symbol: "OH.48.inf.bde.166", year: "7 Nov 1921", title: "166th Infantry Brigade", sub: "Bucyrus · Organized Reserve", ref: source[7]}
        ],
        body: [
          ["Two theaters", "The two infantry regiments went to Nogent-en-Bassigny in June. The 332nd left for Italy in July. The 49th Infantry joined the depot division on 12 August to take its place and administered the Conlie area."],
          ["1918 organization", "331st Infantry, 332nd Infantry and the 324th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[9], "Army War College · Depot areas and detached units"],
          [source[1], "Army War College · Depot areas and detached units"],
          [source[0], "Army War College · Assigned units"],
          [source[7], "166th Infantry Brigade · 7 Nov 1921"]
        ]
      },
      "331-inf": {
        name: "331st Infantry",
        origin: "Camp Sherman · Ohio",
        stages: [
          {symbol: "US.48.inf.reg.331", year: "1917", title: "331st Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
          {symbol: "@331-inf", year: "1918", title: "331st Infantry", sub: "166th Infantry Brigade", ref: source[0]},
          {symbol: "OH.48.inf.reg.331", year: "7 Nov 1921", title: "331st Infantry", sub: "Cleveland · Organized Reserve", ref: source[13]}
        ],
        body: [
          ["La Suze", "The regiment moved with division headquarters to the training area at Nogent-en-Bassigny on 19 June. At Le Mans the 331st administered La Suze, one of five replacement districts."],
          ["Battalion stations", "The reserve regiment established headquarters at Cleveland. The 1st, 2nd and 3rd Battalion headquarters opened at Cleveland, Akron and Youngstown, respectively."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "331-inf-hq",
            label: "HQ Company",
            station: "331st Infantry",
            group: "Regimental companies",
            info: description["329-inf-hq"],
            stages: [
                {symbol: "US.48.inf.reg.331", year: "1917", title: "331st Infantry", sub: "Camp Sherman · Ohio", ref: source[9]}
              ],
            ref: source[12]
          },
          {
            id: "331-inf-mg",
            label: "Machine Gun Company",
            station: "331st Infantry",
            group: "Regimental companies",
            info: description["329-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.331", year: "1917", title: "331st Infantry", sub: "Camp Sherman · Ohio", ref: source[9]}
              ],
            ref: source[12]
          },
          {
            id: "331-inf-supply",
            label: "Supply Company",
            station: "331st Infantry",
            group: "Regimental companies",
            info: description["329-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.331", year: "1917", title: "331st Infantry", sub: "Camp Sherman · Ohio", ref: source[9]}
              ],
            ref: source[12]
          },
          {
            id: "1-331-a",
            label: "Company A",
            station: "Cleveland · Organized Reserve",
            group: "1st Battalion",
            info: description["1-329-a"],
            history: "The Cleveland Grays organized and sponsored Company A of the reserve regiment after the war. That sponsorship ended on 28 September 1928.",
            stages: [
                {symbol: "US.48.inf.reg.331", year: "1917", title: "331st Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@1-331-inf", year: "1918", title: "1st Battalion", sub: "331st Infantry", ref: source[0]}
              ],
            ref: source[13]
          },
          {
            id: "1-331-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.331", year: "1917", title: "331st Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@1-331-inf", year: "1918", title: "1st Battalion", sub: "331st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-331-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.331", year: "1917", title: "331st Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@1-331-inf", year: "1918", title: "1st Battalion", sub: "331st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-331-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.331", year: "1917", title: "331st Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@1-331-inf", year: "1918", title: "1st Battalion", sub: "331st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-331-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.331", year: "1917", title: "331st Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@2-331-inf", year: "1918", title: "2nd Battalion", sub: "331st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-331-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.331", year: "1917", title: "331st Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@2-331-inf", year: "1918", title: "2nd Battalion", sub: "331st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-331-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.331", year: "1917", title: "331st Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@2-331-inf", year: "1918", title: "2nd Battalion", sub: "331st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-331-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.331", year: "1917", title: "331st Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@2-331-inf", year: "1918", title: "2nd Battalion", sub: "331st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-331-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.331", year: "1917", title: "331st Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@3-331-inf", year: "1918", title: "3rd Battalion", sub: "331st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-331-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.331", year: "1917", title: "331st Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@3-331-inf", year: "1918", title: "3rd Battalion", sub: "331st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-331-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.331", year: "1917", title: "331st Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@3-331-inf", year: "1918", title: "3rd Battalion", sub: "331st Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-331-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.331", year: "1917", title: "331st Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@3-331-inf", year: "1918", title: "3rd Battalion", sub: "331st Infantry", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["332-inf", "324-mg"],
        links: [
          [source[9], "Army War College · Depot areas and detached units"],
          [source[1], "Army War College · Depot areas and detached units"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "AEF organization tables · 1918"],
          [source[13], "331st Infantry · 7 Nov 1921"]
        ]
      },
      "332-inf": {
        name: "332nd Infantry",
        origin: "Camp Sherman · Ohio",
        stages: [
          {symbol: "US.48.inf.reg.332", year: "1917", title: "332nd Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
          {symbol: "@332-inf", year: "1918", title: "332nd Infantry", sub: "166th Infantry Brigade", ref: source[0]},
          {symbol: "OH.48.inf.reg.332", year: "8 Nov 1921", title: "332nd Infantry", sub: "Findlay · Organized Reserve", ref: source[14]}
        ],
        body: [
          ["On the Italian front", "The 332nd left France with Field Hospital 331 on 25 July. Assigned to the Italian 31st Division during the pursuit after the Piave crossing, the regiment sent its 2nd Battalion across the Tagliamento under fire. The battalions later dispersed to Treviso, Cattaro and Fiume."],
          ["Battalion stations", "The reserve regiment established headquarters at Findlay. The 1st, 2nd and 3rd Battalion headquarters opened at Paulding, Lima and Sandusky, respectively."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "332-inf-hq",
            label: "HQ Company",
            station: "Camp Sherman · Ohio",
            group: "Regimental companies",
            info: description["329-inf-hq"],
            history: "The Army Historical Foundation dates the demobilization of Headquarters Company and the 1st Battalion to 2 May 1919.",
            stages: [
                {symbol: "US.48.inf.reg.332", year: "1917", title: "332nd Infantry", sub: "Camp Sherman · Ohio", ref: source[9]}
              ],
            ref: source[4]
          },
          {
            id: "332-inf-mg",
            label: "Machine Gun Company",
            station: "332nd Infantry",
            group: "Regimental companies",
            info: description["329-inf-mg"],
            stages: [
                {symbol: "US.48.inf.reg.332", year: "1917", title: "332nd Infantry", sub: "Camp Sherman · Ohio", ref: source[9]}
              ],
            ref: source[12]
          },
          {
            id: "332-inf-supply",
            label: "Supply Company",
            station: "332nd Infantry",
            group: "Regimental companies",
            info: description["329-inf-supply"],
            stages: [
                {symbol: "US.48.inf.reg.332", year: "1917", title: "332nd Infantry", sub: "Camp Sherman · Ohio", ref: source[9]}
              ],
            ref: source[12]
          },
          {
            id: "1-332-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.332", year: "1917", title: "332nd Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@1-332-inf", year: "1918", title: "1st Battalion", sub: "332nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-332-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.332", year: "1917", title: "332nd Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@1-332-inf", year: "1918", title: "1st Battalion", sub: "332nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-332-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.332", year: "1917", title: "332nd Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@1-332-inf", year: "1918", title: "1st Battalion", sub: "332nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "1-332-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.332", year: "1917", title: "332nd Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@1-332-inf", year: "1918", title: "1st Battalion", sub: "332nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "2-332-e",
            label: "Company E",
            station: "Zelenica",
            group: "2nd Battalion",
            info: description["1-329-a"],
            history: "The battalion sent a detachment of Company E from Cattaro to guard the area of a former Austrian seaplane base.",
            stages: [
                {symbol: "US.48.inf.reg.332", year: "1917", title: "332nd Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@2-332-inf", year: "1918", title: "2nd Battalion", sub: "332nd Infantry", ref: source[0]}
              ],
            ref: source[15]
          },
          {
            id: "2-332-f",
            label: "Company F",
            station: "Montenegro",
            group: "2nd Battalion",
            info: description["1-329-a"],
            history: "Major Constant Southworth described the company’s second expedition into Montenegro as part of a joint Allied intervention.",
            stages: [
                {symbol: "US.48.inf.reg.332", year: "1917", title: "332nd Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@2-332-inf", year: "1918", title: "2nd Battalion", sub: "332nd Infantry", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "2-332-g",
            label: "Company G",
            station: "Tagliamento crossing",
            group: "2nd Battalion",
            info: description["1-329-a"],
            history: "Corporal Charles Kell of Company G died during the regiment’s advance across the Tagliamento. A memorial at the crossing commemorates his service.",
            stages: [
                {symbol: "US.48.inf.reg.332", year: "1917", title: "332nd Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@2-332-inf", year: "1918", title: "2nd Battalion", sub: "332nd Infantry", ref: source[0]}
              ],
            ref: source[16]
          },
          {
            id: "2-332-h",
            label: "Company H",
            station: "Cattaro",
            group: "2nd Battalion",
            info: description["1-329-a"],
            history: "Accounts of the expedition into Montenegro describe Company H’s quarters at Cattaro, where returning members of the expedition stayed overnight.",
            stages: [
                {symbol: "US.48.inf.reg.332", year: "1917", title: "332nd Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@2-332-inf", year: "1918", title: "2nd Battalion", sub: "332nd Infantry", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "3-332-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-329-a"],
            stages: [
                {symbol: "US.48.inf.reg.332", year: "1917", title: "332nd Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@3-332-inf", year: "1918", title: "3rd Battalion", sub: "332nd Infantry", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "3-332-k",
            label: "Company K",
            station: "Fiume and Sušak",
            group: "3rd Battalion",
            info: description["1-329-a"],
            history: "On 23 November Captain Wilbur White led Company K by a separate route as the two companies moved to secure roads near Fiume.",
            stages: [
                {symbol: "US.48.inf.reg.332", year: "1917", title: "332nd Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@3-332-inf", year: "1918", title: "3rd Battalion", sub: "332nd Infantry", ref: source[0]}
              ],
            ref: source[3]
          },
          {
            id: "3-332-l",
            label: "Company L",
            station: "Camp Sherman · Ohio",
            group: "3rd Battalion",
            info: description["1-329-a"],
            history: "The regiment appointed Ralph Doerres first sergeant of Company L during the May 1918 reorganization that brought in new draftees.",
            stages: [
                {symbol: "US.48.inf.reg.332", year: "1917", title: "332nd Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@3-332-inf", year: "1918", title: "3rd Battalion", sub: "332nd Infantry", ref: source[0]}
              ],
            ref: source[17]
          },
          {
            id: "3-332-m",
            label: "Company M",
            station: "Sušak",
            group: "3rd Battalion",
            info: description["1-329-a"],
            history: "On 23 November Company M crossed the bridge to Sušak with Italian troops. Its orders included a search for Austrian soldiers and protection of the roads to Fiume.",
            stages: [
                {symbol: "US.48.inf.reg.332", year: "1917", title: "332nd Infantry", sub: "Camp Sherman · Ohio", ref: source[9]},
                {symbol: "@3-332-inf", year: "1918", title: "3rd Battalion", sub: "332nd Infantry", ref: source[0]}
              ],
            ref: source[3]
          }
        ],
        related: ["331-inf", "324-mg"],
        links: [
          [source[1], "Army War College · Depot areas and detached units"],
          [source[4], "Army Historical Foundation · 332nd Infantry in Italy"],
          [source[3], "Ohio Doughboys in Italy · Accounts by 332nd Infantry veterans"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"],
          [source[14], "332nd Infantry · 8 Nov 1921"]
        ]
      },
      "324-mg": {
        name: "324th Machine Gun Battalion",
        origin: "83rd Division",
        stages: [
          {symbol: "US.48.inf.div.83", year: "5 Aug 1917", title: "83rd Division", sub: "Camp Sherman · Ohio", ref: source[9]},
          {symbol: "@324-mg", year: "1918", title: "324th Machine Gun Battalion", sub: "166th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["A separate training district", "While one infantry regiment of its brigade went to Italy, the 324th joined the 322nd and 323rd at Mayet. The depot division grouped the three battalions together for replacement training."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "324-mg-a",
            label: "Company A",
            station: "324th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["329-inf-mg"],
            stages: [
                {symbol: "@324-mg", year: "1918", title: "324th Machine Gun Battalion", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "324-mg-b",
            label: "Company B",
            station: "324th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["329-inf-mg"],
            stages: [
                {symbol: "@324-mg", year: "1918", title: "324th Machine Gun Battalion", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "324-mg-c",
            label: "Company C",
            station: "324th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["329-inf-mg"],
            stages: [
                {symbol: "@324-mg", year: "1918", title: "324th Machine Gun Battalion", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "324-mg-d",
            label: "Company D",
            station: "324th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["329-inf-mg"],
            stages: [
                {symbol: "@324-mg", year: "1918", title: "324th Machine Gun Battalion", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["331-inf", "332-inf"],
        links: [
          [source[1], "Army War College · Depot areas and detached units"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "158th Field Artillery Brigade",
        origin: "Camp Sherman · Ohio",
        stages: [
          {symbol: "US.48.art.bde.158", year: "30 Aug 1917", title: "158th Field Artillery Brigade", sub: "Camp Sherman · Ohio", ref: source[18]},
          {symbol: "@artillery", year: "1918", title: "158th Field Artillery Brigade", sub: "83rd Division", ref: source[0]},
          {symbol: "OH.48.art.bde.158", year: "Mar 1922", title: "158th Field Artillery Brigade", sub: "Columbus · Organized Reserve", ref: source[18]},
          {symbol: "US.48.art.bde.83", year: "30 Jan 1942", title: "83rd Division Artillery", sub: "Headquarters and Headquarters Battery", ref: source[18]}
        ],
        body: [
          ["From Brittany to Germany", "The brigade trained near Guipry and at Coëtquidan. It supported the 32nd and 29th Divisions during the Meuse-Argonne and marched into Germany with the 32nd after the Armistice."],
          ["1918 organization", "322nd Field Artillery, 323rd Field Artillery, 324th Field Artillery and the 308th Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Depot areas and detached units"],
          [source[2], "Army War College · Depot areas and detached units"],
          [source[18], "Army Lineage Series · Field artillery headquarters"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"]
        ]
      },
      "322-fa": {
        name: "322nd Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.bde.158", year: "1917–18", title: "158th Field Artillery Brigade", sub: "Camp Sherman · Ohio", ref: source[0]},
          {symbol: "@322-fa", year: "1918", title: "322nd Field Artillery", sub: "75 mm guns · 158th Field Artillery Brigade", ref: source[0]},
          {symbol: "OH.48.art.reg.322", year: "1922", title: "322nd Field Artillery", sub: "Cleveland · Reserve headquarters", ref: source[19]}
        ],
        body: [
          ["With the 91st Division", "The Army singled out the 322nd, the trench mortar battery and the ammunition train for support of the 91st Division on 26 September, when the brigade also supported the 32nd."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "322-fa-hq",
            label: "HQ Company",
            station: "322nd Field Artillery",
            group: "Regimental companies",
            info: description["322-fa-hq"],
            stages: [
                {symbol: "@322-fa", year: "1918", title: "322nd Field Artillery", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "322-fa-supply",
            label: "Supply Company",
            station: "322nd Field Artillery",
            group: "Regimental companies",
            info: description["322-fa-supply"],
            stages: [
                {symbol: "@322-fa", year: "1918", title: "322nd Field Artillery", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "1-322-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-322-fa-a"],
            stages: [
                {symbol: "@322-fa", year: "1918", title: "322nd Field Artillery", sub: "Parent unit · 83rd Division", ref: source[0]},
                {symbol: "@1-322-fa", year: "1918", title: "1st Battalion", sub: "322nd Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "1-322-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-322-fa-a"],
            stages: [
                {symbol: "@322-fa", year: "1918", title: "322nd Field Artillery", sub: "Parent unit · 83rd Division", ref: source[0]},
                {symbol: "@1-322-fa", year: "1918", title: "1st Battalion", sub: "322nd Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "1-322-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-322-fa-a"],
            stages: [
                {symbol: "@322-fa", year: "1918", title: "322nd Field Artillery", sub: "Parent unit · 83rd Division", ref: source[0]},
                {symbol: "@1-322-fa", year: "1918", title: "1st Battalion", sub: "322nd Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "2-322-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-322-fa-a"],
            stages: [
                {symbol: "@322-fa", year: "1918", title: "322nd Field Artillery", sub: "Parent unit · 83rd Division", ref: source[0]},
                {symbol: "@2-322-fa", year: "1918", title: "2nd Battalion", sub: "322nd Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "2-322-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-322-fa-a"],
            stages: [
                {symbol: "@322-fa", year: "1918", title: "322nd Field Artillery", sub: "Parent unit · 83rd Division", ref: source[0]},
                {symbol: "@2-322-fa", year: "1918", title: "2nd Battalion", sub: "322nd Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "2-322-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-322-fa-a"],
            stages: [
                {symbol: "@322-fa", year: "1918", title: "322nd Field Artillery", sub: "Parent unit · 83rd Division", ref: source[0]},
                {symbol: "@2-322-fa", year: "1918", title: "2nd Battalion", sub: "322nd Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          }
        ],
        related: ["323-fa", "324-fa", "308-mortar"],
        links: [
          [source[2], "Army War College · Depot areas and detached units"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[20], "AEF organization tables · 1918"],
          [source[19], "322nd Field Artillery · 1922"]
        ]
      },
      "323-fa": {
        name: "323rd Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "US.48.art.bde.158", year: "1917–18", title: "158th Field Artillery Brigade", sub: "Camp Sherman · Ohio", ref: source[0]},
          {symbol: "@323-fa", year: "1918", title: "323rd Field Artillery", sub: "75 mm guns · 158th Field Artillery Brigade", ref: source[0]},
          {symbol: "OH.48.art.reg.323", year: "1922", title: "323rd Field Artillery", sub: "Columbus · Reserve headquarters", ref: source[19]}
        ],
        body: [
          ["Supporting the 29th Division", "The 323rd belonged to the brigade attached to the 29th Division on 2 October. The brigade supported French and American troops during the October fighting."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "323-fa-hq",
            label: "HQ Company",
            station: "323rd Field Artillery",
            group: "Regimental companies",
            info: description["322-fa-hq"],
            stages: [
                {symbol: "@323-fa", year: "1918", title: "323rd Field Artillery", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "323-fa-supply",
            label: "Supply Company",
            station: "323rd Field Artillery",
            group: "Regimental companies",
            info: description["322-fa-supply"],
            stages: [
                {symbol: "@323-fa", year: "1918", title: "323rd Field Artillery", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "1-323-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-322-fa-a"],
            stages: [
                {symbol: "@323-fa", year: "1918", title: "323rd Field Artillery", sub: "Parent unit · 83rd Division", ref: source[0]},
                {symbol: "@1-323-fa", year: "1918", title: "1st Battalion", sub: "323rd Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "1-323-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-322-fa-a"],
            stages: [
                {symbol: "@323-fa", year: "1918", title: "323rd Field Artillery", sub: "Parent unit · 83rd Division", ref: source[0]},
                {symbol: "@1-323-fa", year: "1918", title: "1st Battalion", sub: "323rd Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "1-323-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-322-fa-a"],
            stages: [
                {symbol: "@323-fa", year: "1918", title: "323rd Field Artillery", sub: "Parent unit · 83rd Division", ref: source[0]},
                {symbol: "@1-323-fa", year: "1918", title: "1st Battalion", sub: "323rd Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "2-323-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-322-fa-a"],
            stages: [
                {symbol: "@323-fa", year: "1918", title: "323rd Field Artillery", sub: "Parent unit · 83rd Division", ref: source[0]},
                {symbol: "@2-323-fa", year: "1918", title: "2nd Battalion", sub: "323rd Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "2-323-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-322-fa-a"],
            stages: [
                {symbol: "@323-fa", year: "1918", title: "323rd Field Artillery", sub: "Parent unit · 83rd Division", ref: source[0]},
                {symbol: "@2-323-fa", year: "1918", title: "2nd Battalion", sub: "323rd Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "2-323-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-322-fa-a"],
            stages: [
                {symbol: "@323-fa", year: "1918", title: "323rd Field Artillery", sub: "Parent unit · 83rd Division", ref: source[0]},
                {symbol: "@2-323-fa", year: "1918", title: "2nd Battalion", sub: "323rd Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          }
        ],
        related: ["322-fa", "324-fa", "308-mortar"],
        links: [
          [source[0], "Army War College · Depot areas and detached units"],
          [source[2], "Army War College · Depot areas and detached units"],
          [source[9], "Army War College · Formation and movements"],
          [source[20], "AEF organization tables · 1918"],
          [source[19], "323rd Field Artillery · 1922"]
        ]
      },
      "324-fa": {
        name: "324th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "US.48.art.bde.158", year: "1917–18", title: "158th Field Artillery Brigade", sub: "Camp Sherman · Ohio", ref: source[0]},
          {symbol: "@324-fa", year: "1918", title: "324th Field Artillery", sub: "155 mm howitzers · 158th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Occupation duty", "The 324th furnished the brigade’s heavy howitzers. The brigade accompanied the 32nd Division into Germany and remained on occupation duty until April 1919."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "324-fa-hq",
            label: "HQ Company",
            station: "324th Field Artillery",
            group: "Regimental companies",
            info: description["322-fa-hq"],
            stages: [
                {symbol: "@324-fa", year: "1918", title: "324th Field Artillery", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "324-fa-supply",
            label: "Supply Company",
            station: "324th Field Artillery",
            group: "Regimental companies",
            info: description["322-fa-supply"],
            stages: [
                {symbol: "@324-fa", year: "1918", title: "324th Field Artillery", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "1-324-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-324-fa-a"],
            stages: [
                {symbol: "@324-fa", year: "1918", title: "324th Field Artillery", sub: "Parent unit · 83rd Division", ref: source[0]},
                {symbol: "@1-324-fa", year: "1918", title: "1st Battalion", sub: "324th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "1-324-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-324-fa-a"],
            stages: [
                {symbol: "@324-fa", year: "1918", title: "324th Field Artillery", sub: "Parent unit · 83rd Division", ref: source[0]},
                {symbol: "@1-324-fa", year: "1918", title: "1st Battalion", sub: "324th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "2-324-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-324-fa-a"],
            stages: [
                {symbol: "@324-fa", year: "1918", title: "324th Field Artillery", sub: "Parent unit · 83rd Division", ref: source[0]},
                {symbol: "@2-324-fa", year: "1918", title: "2nd Battalion", sub: "324th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "2-324-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-324-fa-a"],
            stages: [
                {symbol: "@324-fa", year: "1918", title: "324th Field Artillery", sub: "Parent unit · 83rd Division", ref: source[0]},
                {symbol: "@2-324-fa", year: "1918", title: "2nd Battalion", sub: "324th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "3-324-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-324-fa-a"],
            stages: [
                {symbol: "@324-fa", year: "1918", title: "324th Field Artillery", sub: "Parent unit · 83rd Division", ref: source[0]},
                {symbol: "@3-324-fa", year: "1918", title: "3rd Battalion", sub: "324th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          },
          {
            id: "3-324-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-324-fa-a"],
            stages: [
                {symbol: "@324-fa", year: "1918", title: "324th Field Artillery", sub: "Parent unit · 83rd Division", ref: source[0]},
                {symbol: "@3-324-fa", year: "1918", title: "3rd Battalion", sub: "324th Field Artillery", ref: source[0]}
              ],
            ref: source[20]
          }
        ],
        related: ["322-fa", "323-fa", "308-mortar"],
        links: [
          [source[0], "Army War College · Depot areas and detached units"],
          [source[2], "Army War College · Depot areas and detached units"],
          [source[9], "Army War College · Formation and movements"],
          [source[20], "AEF organization tables · 1918"]
        ]
      },
      "308-mortar": {
        name: "308th Trench Mortar Battery",
        origin: "158th Field Artillery Brigade",
        stages: [
          {symbol: "US.48.art.bde.158", year: "1917–18", title: "158th Field Artillery Brigade", sub: "Camp Sherman · Ohio", ref: source[0]},
          {symbol: "@308-mortar", year: "1918", title: "308th Trench Mortar Battery", sub: "158th Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["With the 322nd Field Artillery", "The battery left the depot organization with other detached units. On 26 September it supported the 91st Division beside the 322nd Field Artillery and the 308th Ammunition Train."]
        ],
        caption: "",
        rows: [
          {
            id: "308-mortar-battery",
            label: "Mortar Battery",
            station: "158th Field Artillery Brigade",
            group: "Wartime organization",
            info: description["308-mortar-battery"],
            stages: [
                {symbol: "US.48.art.bde.158", year: "1917–18", title: "158th Field Artillery Brigade", sub: "Camp Sherman · Ohio", ref: source[0]}
              ],
            ref: source[20]
          }
        ],
        related: ["322-fa", "323-fa", "324-fa"],
        links: [
          [source[9], "Army War College · Depot areas and detached units"],
          [source[2], "Army War College · Depot areas and detached units"],
          [source[0], "Army War College · Assigned units"],
          [source[20], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "83rd Division",
        stages: [
          {symbol: "US.48.inf.div.83", year: "5 Aug 1917", title: "83rd Division", sub: "Camp Sherman · Ohio", ref: source[9]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "83rd Division · Support units", ref: source[0]}
        ],
        body: [
          ["Three separate assignments", "The machine gun battalion stayed with the depot division, while the engineers and signal battalion served corps headquarters. Both of the latter organizations went to Germany after the Armistice."]
        ],
        rows: [],
        links: [
          [source[1], "Army War College · Depot areas and detached units"],
          [source[2], "Army War College · Depot areas and detached units"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"]
        ]
      },
      "322-mg": {
        name: "322nd Machine Gun Battalion",
        origin: "83rd Division",
        stages: [
          {symbol: "US.48.inf.div.83", year: "5 Aug 1917", title: "83rd Division", sub: "Camp Sherman · Ohio", ref: source[9]},
          {symbol: "@322-mg", year: "1918", title: "322nd Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["From division reserve to Mayet", "The 322nd was the division machine gun battalion. It moved to the Le Mans area on 1 July and joined the two brigade machine gun battalions at Mayet."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "322-mg-a",
            label: "Company A",
            station: "322nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["322-mg-a"],
            stages: [
                {symbol: "@322-mg", year: "1918", title: "322nd Machine Gun Battalion", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[12]
          },
          {
            id: "322-mg-b",
            label: "Company B",
            station: "322nd Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["322-mg-a"],
            stages: [
                {symbol: "@322-mg", year: "1918", title: "322nd Machine Gun Battalion", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[12]
          }
        ],
        related: ["308-eng", "308-sig"],
        links: [
          [source[9], "Army War College · Depot areas and detached units"],
          [source[1], "Army War College · Depot areas and detached units"],
          [source[0], "Army War College · Assigned units"],
          [source[12], "AEF organization tables · 1918"]
        ]
      },
      "308-eng": {
        name: "308th Engineers",
        origin: "83rd Division",
        stages: [
          {symbol: "US.48.inf.div.83", year: "5 Aug 1917", title: "83rd Division", sub: "Camp Sherman · Ohio", ref: source[9]},
          {symbol: "@308-eng", year: "1918", title: "308th Engineers", sub: "Division troops", ref: source[0]},
          {symbol: "OH.48.eng.reg.308", year: "1922", title: "308th Engineers", sub: "Cleveland · Reserve headquarters", ref: source[19]}
        ],
        body: [
          ["Engineers for two corps", "The regiment and train went from the Services of Supply to I Corps on 22 July and then to III Corps on 12 August. Their campaigns included the Aisne-Marne, Oise-Aisne and Meuse-Argonne."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-308-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-308-eng-a"],
            stages: [
                {symbol: "@308-eng", year: "1918", title: "308th Engineers", sub: "Parent unit · 83rd Division", ref: source[0]},
                {symbol: "@1-308-eng", year: "1918", title: "1st Battalion", sub: "308th Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-308-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-308-eng-a"],
            stages: [
                {symbol: "@308-eng", year: "1918", title: "308th Engineers", sub: "Parent unit · 83rd Division", ref: source[0]},
                {symbol: "@1-308-eng", year: "1918", title: "1st Battalion", sub: "308th Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-308-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-308-eng-a"],
            stages: [
                {symbol: "@308-eng", year: "1918", title: "308th Engineers", sub: "Parent unit · 83rd Division", ref: source[0]},
                {symbol: "@1-308-eng", year: "1918", title: "1st Battalion", sub: "308th Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-308-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-308-eng-a"],
            stages: [
                {symbol: "@308-eng", year: "1918", title: "308th Engineers", sub: "Parent unit · 83rd Division", ref: source[0]},
                {symbol: "@2-308-eng", year: "1918", title: "2nd Battalion", sub: "308th Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-308-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-308-eng-a"],
            stages: [
                {symbol: "@308-eng", year: "1918", title: "308th Engineers", sub: "Parent unit · 83rd Division", ref: source[0]},
                {symbol: "@2-308-eng", year: "1918", title: "2nd Battalion", sub: "308th Engineers", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-308-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-308-eng-a"],
            stages: [
                {symbol: "@308-eng", year: "1918", title: "308th Engineers", sub: "Parent unit · 83rd Division", ref: source[0]},
                {symbol: "@2-308-eng", year: "1918", title: "2nd Battalion", sub: "308th Engineers", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["308-eng-train"],
        links: [
          [source[2], "Army War College · Depot areas and detached units"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"],
          [source[19], "308th Engineers · 1922"]
        ]
      },
      "308-sig": {
        name: "308th Field Signal Battalion",
        origin: "Signal Corps battalion",
        stages: [
          {symbol: "US.48.sig.bn", year: "1 July 1916", title: "Signal Corps battalion", sub: "Enlisted Reserve Corps", ref: source[5]},
          {symbol: "US.48.sig.bn.20", year: "Mar–Oct 1917", title: "20th Reserve Field Signal Battalion", sub: "Ohio", ref: source[5]},
          {symbol: "@308-sig", year: "1918", title: "308th Field Signal Battalion", sub: "Division troops", ref: source[0]},
          {symbol: "OH.48.sig.co.83", year: "Dec 1921", title: "83rd Signal Company", sub: "Columbus · Organized Reserve", ref: source[5]}
        ],
        body: [
          ["From the Signal Reserve", "The Army called the 20th Reserve Field Signal Battalion into active service on 5 October 1917, renumbered it the 308th Field Signal Battalion and assigned it to the 83rd Division."],
          ["III Corps communications", "The battalion joined III Corps on 7 July and served as its signal battalion from the Vesle sector through occupation duty in Germany. It did not return to the wartime 83rd."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "308-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["308-sig-a"],
            stages: [
                {symbol: "@308-sig", year: "1918", title: "308th Field Signal Battalion", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "308-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            info: description["308-sig-b"],
            stages: [
                {symbol: "@308-sig", year: "1918", title: "308th Field Signal Battalion", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "308-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["308-sig-c"],
            stages: [
                {symbol: "@308-sig", year: "1918", title: "308th Field Signal Battalion", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["322-mg", "308-eng"],
        links: [
          [source[0], "Army War College · Depot areas and detached units"],
          [source[2], "Army War College · Depot areas and detached units"],
          [source[5], "Army Lineage Series · Signal Corps"],
          [source[9], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "83rd Division",
        stages: [
          {symbol: "US.48.inf.div.83", year: "5 Aug 1917", title: "83rd Division", sub: "Camp Sherman · Ohio", ref: source[9]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "83rd Division · Support units", ref: source[0]}
        ],
        body: [
          ["Across two theaters", "The supply train moved to Le Mans. The engineer and ammunition trains followed their respective arms, while Field Hospital 331 went to Italy with the 332nd Infantry."]
        ],
        rows: [],
        links: [
          [source[9], "Army War College · Depot areas and detached units"],
          [source[1], "Army War College · Depot areas and detached units"],
          [source[2], "Army War College · Depot areas and detached units"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "308-mp": {
        name: "308th Train Headquarters and Military Police",
        origin: "83rd Division",
        stages: [
          {symbol: "US.48.inf.div.83", year: "5 Aug 1917", title: "83rd Division", sub: "Camp Sherman · Ohio", ref: source[9]},
          {symbol: "@308-mp", year: "1918", title: "308th Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Depot district", "The roster groups military police with train headquarters. The depot around Le Mans included five administrative areas and held as many as 45,000 troops in October."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "308-mp-1",
            label: "1st MP Company",
            station: "308th Train Headquarters and Military Police",
            group: "Military police",
            info: description["308-mp-1"],
            stages: [
                {symbol: "@308-mp", year: "1918", title: "308th Train Headquarters and Military Police", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "308-mp-2",
            label: "2nd MP Company",
            station: "308th Train Headquarters and Military Police",
            group: "Military police",
            info: description["308-mp-1"],
            stages: [
                {symbol: "@308-mp", year: "1918", title: "308th Train Headquarters and Military Police", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        links: [
          [source[0], "Army War College · Depot areas and detached units"],
          [source[1], "Army War College · Depot areas and detached units"],
          [source[9], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "308-ammo": {
        name: "308th Ammunition Train",
        origin: "83rd Division",
        stages: [
          {symbol: "US.48.inf.div.83", year: "5 Aug 1917", title: "83rd Division", sub: "Camp Sherman · Ohio", ref: source[9]},
          {symbol: "@308-ammo", year: "1918", title: "308th Ammunition Train", sub: "Division trains", ref: source[0]},
          {symbol: "OH.48.sup.unit.308", year: "1922", title: "308th Ammunition Train", sub: "Cleveland · Reserve headquarters", ref: source[19]}
        ],
        body: [
          ["From Coëtquidan to the front", "The train accompanied the artillery to Coëtquidan in August and toward Bar-le-Duc in September. It supported the 91st Division on the first day of the Meuse-Argonne offensive."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "308-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["308-ammo-a"],
            stages: [
                {symbol: "@308-ammo", year: "1918", title: "308th Ammunition Train", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "308-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["308-ammo-a"],
            stages: [
                {symbol: "@308-ammo", year: "1918", title: "308th Ammunition Train", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "308-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["308-ammo-a"],
            stages: [
                {symbol: "@308-ammo", year: "1918", title: "308th Ammunition Train", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "308-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["308-ammo-a"],
            stages: [
                {symbol: "@308-ammo", year: "1918", title: "308th Ammunition Train", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "308-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["308-ammo-e"],
            stages: [
                {symbol: "@308-ammo", year: "1918", title: "308th Ammunition Train", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "308-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["308-ammo-e"],
            stages: [
                {symbol: "@308-ammo", year: "1918", title: "308th Ammunition Train", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "308-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["308-ammo-g"],
            stages: [
                {symbol: "@308-ammo", year: "1918", title: "308th Ammunition Train", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        links: [
          [source[1], "Army War College · Depot areas and detached units"],
          [source[2], "Army War College · Depot areas and detached units"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"],
          [source[19], "308th Ammunition Train · 1922"]
        ]
      },
      "308-supply": {
        name: "308th Supply Train",
        origin: "83rd Division",
        stages: [
          {symbol: "US.48.inf.div.83", year: "5 Aug 1917", title: "83rd Division", sub: "Camp Sherman · Ohio", ref: source[9]},
          {symbol: "@308-supply", year: "1918", title: "308th Supply Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Le Mans", "The supply train went to the Le Mans area with the 329th and 330th Infantry on 1 July. The depot later trained and forwarded supply train replacements as part of its wider mission."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "308-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["308-supply-a"],
            stages: [
                {symbol: "@308-supply", year: "1918", title: "308th Supply Train", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "308-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["308-supply-a"],
            stages: [
                {symbol: "@308-supply", year: "1918", title: "308th Supply Train", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "308-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["308-supply-a"],
            stages: [
                {symbol: "@308-supply", year: "1918", title: "308th Supply Train", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "308-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["308-supply-a"],
            stages: [
                {symbol: "@308-supply", year: "1918", title: "308th Supply Train", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "308-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["308-supply-a"],
            stages: [
                {symbol: "@308-supply", year: "1918", title: "308th Supply Train", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "308-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["308-supply-a"],
            stages: [
                {symbol: "@308-supply", year: "1918", title: "308th Supply Train", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        links: [
          [source[9], "Army War College · Depot areas and detached units"],
          [source[1], "Army War College · Depot areas and detached units"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "308-eng-train": {
        name: "308th Engineer Train",
        origin: "83rd Division",
        stages: [
          {symbol: "US.48.inf.div.83", year: "5 Aug 1917", title: "83rd Division", sub: "Camp Sherman · Ohio", ref: source[9]},
          {symbol: "@308-eng-train", year: "1918", title: "308th Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["From France into Germany", "The engineer train stayed with the 308th Engineers through their corps assignments and the occupation. III Corps released both on 16 May 1919. Eight days later they left for Le Mans."]
        ],
        caption: "",
        rows: [
          {
            id: "308-eng-train-train",
            label: "Engineer Train",
            station: "III Corps · Germany",
            group: "Wartime organization",
            info: description["308-eng-train-train"],
            history: "The train and regiment remained with III Corps through the occupation and left for the embarkation center at Le Mans on 24 May 1919.",
            stages: [
                {symbol: "US.48.inf.div.83", year: "5 Aug 1917", title: "83rd Division", sub: "Camp Sherman · Ohio", ref: source[9]}
              ],
            ref: source[2]
          }
        ],
        related: ["308-eng"],
        links: [
          [source[2], "Army War College · Depot areas and detached units"],
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "308-san": {
        name: "308th Sanitary Train",
        origin: "83rd Division",
        stages: [
          {symbol: "US.48.inf.div.83", year: "5 Aug 1917", title: "83rd Division", sub: "Camp Sherman · Ohio", ref: source[9]},
          {symbol: "@308-san", year: "1918", title: "308th Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Italy and the Western Front", "The 331st Field Hospital went to Italy with the 332nd Infantry. Other sanitary train elements served with III Corps in France and Germany at intervals between August 1918 and July 1919."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 332 and Field Hospital 332 illustrate those roles. Their transport assignments are estimates."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "308-san-amb-329",
            label: "Ambulance Co. 329",
            station: "308th Sanitary Train",
            group: "Ambulance companies",
            info: description["308-san-amb-329"],
            stages: [
                {symbol: "@308-san", year: "1918", title: "308th Sanitary Train", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "308-san-amb-330",
            label: "Ambulance Co. 330",
            station: "308th Sanitary Train",
            group: "Ambulance companies",
            info: description["308-san-amb-329"],
            stages: [
                {symbol: "@308-san", year: "1918", title: "308th Sanitary Train", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "308-san-amb-331",
            label: "Ambulance Co. 331",
            station: "308th Sanitary Train",
            group: "Ambulance companies",
            info: description["308-san-amb-329"],
            stages: [
                {symbol: "@308-san", year: "1918", title: "308th Sanitary Train", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "308-san-amb-332",
            label: "Ambulance Co. 332",
            station: "308th Sanitary Train",
            group: "Ambulance companies",
            info: description["308-san-amb-332"],
            stages: [
                {symbol: "@308-san", year: "1918", title: "308th Sanitary Train", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "308-hosp-fh-329",
            label: "Field Hospital 329",
            station: "308th Sanitary Train",
            group: "Field hospitals",
            info: description["308-hosp-fh-329"],
            stages: [
                {symbol: "@308-san", year: "1918", title: "308th Sanitary Train", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "308-hosp-fh-330",
            label: "Field Hospital 330",
            station: "308th Sanitary Train",
            group: "Field hospitals",
            info: description["308-hosp-fh-329"],
            stages: [
                {symbol: "@308-san", year: "1918", title: "308th Sanitary Train", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "308-hosp-fh-331",
            label: "Field Hospital 331",
            station: "Italy · 332nd Infantry",
            group: "Field hospitals",
            info: description["308-hosp-fh-329"],
            history: "On 25 July the hospital left for Italy with the infantry regiment by way of Marseille. The two units moved to Valeggio in August.",
            stages: [
                {symbol: "@308-san", year: "1918", title: "308th Sanitary Train", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[1]
          },
          {
            id: "308-hosp-fh-332",
            label: "Field Hospital 332",
            station: "308th Sanitary Train",
            group: "Field hospitals",
            info: description["308-hosp-fh-332"],
            stages: [
                {symbol: "@308-san", year: "1918", title: "308th Sanitary Train", sub: "Parent unit · 83rd Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        links: [
          [source[0], "Army War College · Depot areas and detached units"],
          [source[1], "Army War College · Depot areas and detached units"],
          [source[9], "Army War College · Formation and movements"],
          [source[11], "AEF organization tables · 1918"],
          [source[21], "Army Medical Department · Sanitary train organization, chapter IV"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[22]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[22]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[22]}
              ],
            ref: source[22]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[9], "Army War College · Formation and movements"],
          [source[22], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
