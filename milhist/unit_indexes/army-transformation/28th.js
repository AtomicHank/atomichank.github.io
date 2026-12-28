// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=153",
    /* 1 */ "https://www.worldwar1centennial.org/images/official-bulletin/pdf/17-12/1-181-December-11-1917-ww1-official-bulletin.pdf#page=11",
    /* 2 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=155",
    /* 3 */ "https://history.army.mil/LinkClick.aspx?fileticket=2p_NsMntcmU%3D&portalid=143#page=1",
    /* 4 */ "https://www.gutenberg.org/files/34226/34226-h/34226-h.htm",
    /* 5 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-combatdivs/",
    /* 6 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 7 */ "https://www.pa.ng.mil/Army-National-Guard/28th-Infantry-Division/Headquarters-and-Headquarters-Battalion/",
    /* 8 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 9 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/Engineers/103d%20Engineer%20Battalion.pdf?ver=Qhv8W0jbd-OZHCtTMVYA0Q%3D%3D#page=3",
    /* 10 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/Engineers/103d%20Engineer%20Battalion.pdf?ver=Qhv8W0jbd-OZHCtTMVYA0Q%3D%3D#page=4",
    /* 11 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 12 */ "http://www.telemationpublishing.co.uk/rollon28th/about_the_us_28th.htm",
    /* 13 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/110th%20Infantry%20Regiment.pdf?ver=fnWHwkWkrZ0n5M94onH7Rg%3D%3D#page=1",
    /* 14 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/111th%20Infantry%20Regiment.pdf?ver=N8MfcALj8-gwPdgvgvu8yw%3D%3D#page=3",
    /* 15 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/111th%20Infantry%20Regiment.pdf?ver=N8MfcALj8-gwPdgvgvu8yw%3D%3D#page=5",
    /* 16 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/112th%20Infantry%20Regiment.pdf?ver=EwDOtcvf_L4qGXlVFbry2g%3D%3D#page=1",
    /* 17 */ "https://history.army.mil/LinkClick.aspx?fileticket=2p_NsMntcmU%3D&portalid=143#page=2",
    /* 18 */ "https://history.army.mil/LinkClick.aspx?fileticket=2p_NsMntcmU%3D&portalid=143#page=3",
    /* 19 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=195",
    /* 20 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=364",
    /* 21 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 22 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/FieldArtillery/108th%20Field%20Artillery%20Regiment.pdf?ver=P9VshbMKJzZwkG5j0w2r_g%3D%3D#page=2",
    /* 23 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/FieldArtillery/108th%20Field%20Artillery%20Regiment.pdf?ver=P9VshbMKJzZwkG5j0w2r_g%3D%3D#page=1",
    /* 24 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=370",
    /* 25 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=371",
    /* 26 */ "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/S%20PDF/signal-corps.pdf#page=266",
    /* 27 */ "https://history.army.mil/LinkClick.aspx?fileticket=2p_NsMntcmU%3D&portalid=143#page=4",
    /* 28 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-chapter4/",
    /* 29 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter11/",
    /* 30 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "109-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "109-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "109-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-109-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "107-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "107-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-107-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-108-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "103-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "107-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-103-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "103-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "103-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "103-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "103-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "103-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "103-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "103-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "103-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "103-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "103-san-amb-109": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "103-san-amb-110": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "103-hosp-fh-109": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "103-hosp-fh-110": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 28,
    name: "28th Division",
    subtitle: "Keystone Division · World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "55th Infantry Brigade", ["109-inf", "110-inf", "108-mg"]],
        ["brigade-2", "56th Infantry Brigade", ["111-inf", "112-inf", "109-mg"]],
        ["artillery", "53rd Field Artillery Brigade", ["107-fa", "108-fa", "109-fa", "103-mortar"]],
        ["troop-title", "Division troops", ["107-mg", "103-eng", "103-sig"]],
        ["trains", "Division trains", ["103-mp", "103-ammo", "103-supply", "103-eng-train", "103-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "55th Brigade", "56th Brigade", "53rd Artillery", "Division troops", "Trains"],
    notes: [
        "Pennsylvania reorganized its 7th Division at Camp Hancock, Georgia. The brigades formed in September 1917 and the principal regimental consolidations followed on 11 October.",
        "A unit could supply men to several commands. The cards identify those transfers and follow individual companies where records establish the connection. A soldier’s hometown may differ from the company’s home station.",
        "In 1919 the Pennsylvania Guard began rebuilding its prewar units. Some branches then joined different regiments, even when the new organization reused a wartime number.",
        "A row that starts with a parent regiment or battalion shows the company’s place in the organization. Earlier company designations appear where the sources identify them. A transfer of personnel alone does not establish a company’s lineage.",
        "The diagrams show authorized organization and representative crews. Field strengths varied. Period flags appear on the early cards. The 1918 diagrams and unit markers come from the division’s order of battle."
      ],
    base: [
        [source[0], "Army War College · 1918 order of battle"],
        [source[1], "War Department · 28th Division reorganization, 11 December 1917"],
        [source[2], "Army War College · 28th Division chronology"],
        [source[3], "Army lineage · 28th Division headquarters and annexes"],
        [source[4], "H. G. Proctor · The Iron Division"],
        [source[5], "U.S. Army Medical Department · Combat divisions"],
        [source[6], "AEF organization tables · June 1918"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/d28-division.svg",
    markers: {
      "hq": "../US%20Divisions/1918/28ID/units/hq.png",
      "brigade-1": "../US%20Divisions/1918/28ID/units/brigade-1.png",
      "109-inf": "../US%20Divisions/1918/28ID/units/109-inf.png",
      "1-109-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20109%20IN%20RGT.png",
      "2-109-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20109%20IN%20RGT.png",
      "3-109-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20109%20IN%20RGT.png",
      "110-inf": "../US%20Divisions/1918/28ID/units/110-inf.png",
      "1-110-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20110%20IN%20RGT.png",
      "2-110-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20110%20IN%20RGT.png",
      "3-110-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20110%20IN%20RGT.png",
      "108-mg": "../US%20Divisions/1918/28ID/units/108-mg.png",
      "brigade-2": "../US%20Divisions/1918/28ID/units/brigade-2.png",
      "111-inf": "../US%20Divisions/1918/28ID/units/111-inf.png",
      "1-111-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20111%20IN%20RGT.png",
      "2-111-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20111%20IN%20RGT.png",
      "3-111-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20111%20IN%20RGT.png",
      "112-inf": "../US%20Divisions/1918/28ID/units/112-inf.png",
      "1-112-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20112%20IN%20RGT.png",
      "2-112-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20112%20IN%20RGT.png",
      "3-112-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20112%20IN%20RGT.png",
      "109-mg": "../US%20Divisions/1918/28ID/units/109-mg.png",
      "artillery": "../US%20Divisions/1918/28ID/units/artillery.png",
      "107-fa": "../US%20Divisions/1918/28ID/units/107-fa.png",
      "1-107-fa": "../US%20Divisions/1918/28ID/units/1-107-fa.png",
      "2-107-fa": "../US%20Divisions/1918/28ID/units/2-107-fa.png",
      "108-fa": "../US%20Divisions/1918/28ID/units/108-fa.png",
      "1-108-fa": "../US%20Divisions/1918/28ID/units/1-108-fa.png",
      "2-108-fa": "../US%20Divisions/1918/28ID/units/2-108-fa.png",
      "3-108-fa": "../US%20Divisions/1918/28ID/units/3-108-fa.png",
      "109-fa": "../US%20Divisions/1918/28ID/units/109-fa.png",
      "1-109-fa": "../US%20Divisions/1918/28ID/units/1-109-fa.png",
      "2-109-fa": "../US%20Divisions/1918/28ID/units/2-109-fa.png",
      "103-mortar": "../US%20Divisions/1918/28ID/units/103-mortar.png",
      "trains": "../US%20Divisions/1918/28ID/units/trains.png",
      "103-mp": "../US%20Divisions/1918/28ID/units/103-mp.png",
      "103-ammo": "../US%20Divisions/1918/28ID/units/103-ammo.png",
      "103-supply": "../US%20Divisions/1918/28ID/units/103-supply.png",
      "103-eng-train": "../US%20Divisions/1918/28ID/units/103-eng-train.png",
      "103-san": "../US%20Divisions/1918/28ID/units/103-san.png",
      "troop-title": "../US%20Divisions/1918/28ID/units/troop-title.png",
      "107-mg": "../US%20Divisions/1918/28ID/units/107-mg.png",
      "103-eng": "../US%20Divisions/1918/28ID/units/103-eng.png",
      "1-103-eng": "../US%20Divisions/1918/28ID/units/1-103-eng.png",
      "2-103-eng": "../US%20Divisions/1918/28ID/units/2-103-eng.png",
      "103-sig": "../US%20Divisions/1918/28ID/units/103-sig.png",
      "hq-troop": "../US%20Divisions/1918/28ID/units/hq-troop.png"
    },
    entries: {
      "hq": {
        name: "28th Division",
        origin: "Pennsylvania Division",
        stages: [
          {symbol: "PA.38.hq.div", year: "March 1879", title: "Pennsylvania Division", sub: "Philadelphia · Headquarters", ref: source[3]},
          {symbol: "PA.48.hq.div.7", year: "29 June 1916", title: "7th Division", sub: "Mount Gretna · Border service", ref: source[3]},
          {symbol: "@hq", year: "1918", title: "28th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "PA.50.inf.div.28", year: "Today", title: "28th Infantry Division", sub: "Harrisburg · Pennsylvania", ref: source[7]}
        ],
        body: [
          ["Pennsylvania headquarters", "Pennsylvania organized its division headquarters in Philadelphia on 12–20 March 1879. It entered federal service as 7th Division headquarters at Mount Gretna in June 1916 and mustered out in Philadelphia in February 1917."],
          ["Camp Hancock", "The War Department gave the division its new number on 18 July 1917. The headquarters took the name on 1 September as Maj. Gen. Charles M. Clement assumed command at Camp Hancock, Georgia. Organizing the brigades began on 22 September."],
          ["Overseas", "Headquarters sailed with the infantry in May 1918. Pennsylvania’s division headquarters now serves at Harrisburg Military Post."],
          ["1918 order of battle", "Units of both infantry brigades served with French formations near Château-Thierry in June and July 1918. The 111th Infantry then joined the 3rd Division from 16 to 19 July."]
        ],
        rows: [],
        links: [
          [source[3], "Army lineage · Division headquarters"],
          [source[7], "Pennsylvania Guard · Headquarters battalion"],
          [source[1], "War Department · 28th Division reorganization, 11 December 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "Troop I",
        stages: [
          {symbol: "PA.48.cav.co.I.1", year: "1917", title: "Troop I", sub: "1st Pennsylvania Cavalry", ref: source[1]},
          {symbol: "@hq-troop", year: "1918", title: "Headquarters Troop", sub: "28th Division headquarters", ref: source[0]}
        ],
        body: [
          ["Mounted origin", "Pennsylvania furnished Troop I of its 1st Cavalry for the division headquarters troop. The regiment also sent detachments to several other units at Camp Hancock."],
          ["Division headquarters", "The troop served the commanding general and staff. The military police belonged to a separate headquarters under the division trains."]
        ],
        caption: "",
        rows: [
          {
            id: "hq-troop-troop",
            label: "HQ Troop",
            station: "Division headquarters",
            group: "Wartime organization",
            info: description["hq-troop-troop"],
            history: "The War Department names Troop I, 1st Pennsylvania Cavalry, as the headquarters troop’s predecessor.",
            stages: [
                {symbol: "PA.48.cav.co.I.1", year: "1917", title: "Troop I", sub: "1st Pennsylvania Cavalry", ref: source[1]}
              ],
            ref: source[1]
          }
        ],
        links: [
          [source[1], "Troop I · 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "brigade-1": {
        name: "55th Infantry Brigade",
        origin: "1st Pennsylvania Infantry",
        stages: [
          {symbol: "PA.48.inf.reg.1", year: "1917", title: "1st Pennsylvania Infantry", sub: "Headquarters personnel", ref: source[1]},
          {symbol: "@brigade-1", year: "1918", title: "55th Infantry Brigade", sub: "28th Division", ref: source[0]}
        ],
        body: [
          ["55th Brigade", "The War Department lists the 1st Pennsylvania Infantry headquarters as the source of the brigade staff. The regiment’s infantry companies helped form the 109th."],
          ["Brigade troops", "The 1st and 13th Pennsylvania formed the 109th Infantry. The 10th and 3rd formed the 110th. The 108th Machine Gun Battalion drew men from both infantry and cavalry."],
          ["1918 organization", "109th Infantry, 110th Infantry and the 108th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "1st Pennsylvania Infantry · 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "109-inf": {
        name: "109th Infantry",
        origin: "1st Infantry · Gray Reserves",
        stages: [
          {symbol: "PA.34.inf.reg.1", year: "1861", title: "1st Infantry · Gray Reserves", sub: "Philadelphia", ref: source[9]},
          {symbol: "PA.48.inf.reg", year: "Oct 1917", title: "1st and 13th Infantry", sub: "Pennsylvania National Guard", ref: source[10]},
          {symbol: "@109-inf", year: "1918", title: "109th Infantry", sub: "55th Infantry Brigade", ref: source[0]},
          {symbol: "PA.48.eng.reg.103", year: "1921", title: "103rd Engineers", sub: "Former 1st Infantry branch", ref: source[10]}
        ],
        body: [
          ["Philadelphia and Scranton", "Philadelphia’s Gray Reserves furnished the 1st Infantry line. The 1st served as Pennsylvania Volunteers in 1898 and returned to federal service in March 1917. The 13th dated to 1877."],
          ["11 October 1917", "The two regiments consolidated as the 109th Infantry of the 55th Brigade. Companies L and M defended the Marne crossings with French troops in July 1918."],
          ["Separate paths", "After demobilization at Camp Dix in May 1919 the Philadelphia branch reformed as the 1st Infantry. It became the 103rd Engineers on 1 April 1921. The Scranton branch continued in the infantry."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "109-inf-hq",
            label: "HQ Company",
            station: "109th Infantry",
            group: "Regimental companies",
            info: description["109-inf-hq"],
            stages: [
                {symbol: "@109-inf", year: "1918", title: "109th Infantry", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "109-inf-mg",
            label: "Machine Gun Company",
            station: "109th Infantry",
            group: "Regimental companies",
            info: description["109-inf-mg"],
            stages: [
                {symbol: "@109-inf", year: "1918", title: "109th Infantry", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "109-inf-supply",
            label: "Supply Company",
            station: "109th Infantry",
            group: "Regimental companies",
            info: description["109-inf-supply"],
            stages: [
                {symbol: "@109-inf", year: "1918", title: "109th Infantry", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-109-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-109-a"],
            history: "Lieutenant Herbert P. Hunt of Philadelphia led Company A during the advance toward Courmont. His father had served as lieutenant colonel of the old 1st Pennsylvania.",
            stages: [
                {symbol: "@109-inf", year: "1918", title: "109th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-109-inf", year: "1918", title: "1st Battalion", sub: "109th Infantry", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "1-109-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-109-a"],
            stages: [
                {symbol: "@109-inf", year: "1918", title: "109th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-109-inf", year: "1918", title: "1st Battalion", sub: "109th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-109-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-109-a"],
            stages: [
                {symbol: "@109-inf", year: "1918", title: "109th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-109-inf", year: "1918", title: "1st Battalion", sub: "109th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-109-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-109-a"],
            history: "Captain Edward J. Meehan led Company D into the woods north of Monthurel with Company H. Both commanders came from Philadelphia.",
            stages: [
                {symbol: "@109-inf", year: "1918", title: "109th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-109-inf", year: "1918", title: "1st Battalion", sub: "109th Infantry", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "2-109-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-109-a"],
            stages: [
                {symbol: "@109-inf", year: "1918", title: "109th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-109-inf", year: "1918", title: "2nd Battalion", sub: "109th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-109-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-109-a"],
            stages: [
                {symbol: "@109-inf", year: "1918", title: "109th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-109-inf", year: "1918", title: "2nd Battalion", sub: "109th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-109-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-109-a"],
            history: "Sergeant Winthrop took command near the Ourcq after the company lost the services of all its officers.",
            stages: [
                {symbol: "@109-inf", year: "1918", title: "109th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-109-inf", year: "1918", title: "2nd Battalion", sub: "109th Infantry", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "2-109-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-109-a"],
            history: "Captain William C. Williams led Company H in the woods near Monthurel. The company fought beside Captain Meehan’s Company D.",
            stages: [
                {symbol: "@109-inf", year: "1918", title: "109th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-109-inf", year: "1918", title: "2nd Battalion", sub: "109th Infantry", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "3-109-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-109-a"],
            stages: [
                {symbol: "@109-inf", year: "1918", title: "109th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@3-109-inf", year: "1918", title: "3rd Battalion", sub: "109th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-109-k",
            label: "Company K",
            station: "Scranton",
            group: "3rd Battalion",
            info: description["1-109-a"],
            history: "Scranton raised Company K in the 11th Infantry in July 1898. It transferred to the 13th the following year. On 11 October 1917 it merged with Company K of the 1st Infantry. The Scranton line became Company B of the 109th in April 1921.",
            stages: [
                {symbol: "PA.45.inf.co.K.11", year: "29 July 1898", title: "Company K", sub: "11th Infantry · Scranton", ref: source[12]},
                {symbol: "PA.45.inf.co.K.13", year: "8 Aug 1899", title: "Company K", sub: "13th Infantry · Scranton", ref: source[12]}
              ],
            ref: source[12]
          },
          {
            id: "3-109-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-109-a"],
            history: "On the Marne in July 1918, Captain James B. Cousart led his own Company L and Company M forward to reinforce the French. Company L took position behind Courtemont-Varennes.",
            stages: [
                {symbol: "@109-inf", year: "1918", title: "109th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@3-109-inf", year: "1918", title: "3rd Battalion", sub: "109th Infantry", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "3-109-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-109-a"],
            history: "Captain Edward P. Mackey commanded Company M below Passy-sur-Marne during the German offensive of 15 July 1918.",
            stages: [
                {symbol: "@109-inf", year: "1918", title: "109th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@3-109-inf", year: "1918", title: "3rd Battalion", sub: "109th Infantry", ref: source[0]}
              ],
            ref: source[4]
          }
        ],
        related: ["110-inf", "108-mg"],
        links: [
          [source[10], "Army lineage · Philadelphia branch of the 109th"],
          [source[4], "H. G. Proctor · The Iron Division"],
          [source[12], "Scranton · Company K lineage"],
          [source[9], "1st Infantry · Gray Reserves · 1861"],
          [source[1], "War Department · 28th Division reorganization, 11 December 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "110-inf": {
        name: "110th Infantry",
        origin: "10th Infantry",
        stages: [
          {symbol: "PA.37.inf.reg.10", year: "28 Nov 1873", title: "10th Infantry", sub: "Southwestern Pennsylvania", ref: source[13]},
          {symbol: "PA.48.inf.reg", year: "Oct 1917", title: "10th and 3rd Infantry", sub: "Pennsylvania National Guard", ref: source[13]},
          {symbol: "@110-inf", year: "1918", title: "110th Infantry", sub: "55th Infantry Brigade", ref: source[0]},
          {symbol: "PA.48.inf.reg.110", year: "1 Apr 1921", title: "110th Infantry", sub: "10th Infantry branch · Washington", ref: source[13]}
        ],
        body: [
          ["Two Pennsylvania lines", "The 10th drew on companies in southwestern Pennsylvania. It entered federal service at Mount Gretna in 1898 and again in 1916. Philadelphia’s 3rd traced its ancestry to 1747."],
          ["Camp Hancock", "The 10th and 3rd consolidated as the 110th on 11 October 1917. Companies B and C fought along the Marne during the German attack of 15 July 1918."],
          ["After Camp Dix", "The Army demobilized the regiment on 24 May 1919. The 10th reformed with headquarters at Washington, Pennsylvania, and resumed the 110th designation in 1921. The 3rd joined the 6th to form the postwar 111th."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "110-inf-hq",
            label: "HQ Company",
            station: "110th Infantry",
            group: "Regimental companies",
            info: description["109-inf-hq"],
            stages: [
                {symbol: "@110-inf", year: "1918", title: "110th Infantry", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "110-inf-mg",
            label: "Machine Gun Company",
            station: "110th Infantry",
            group: "Regimental companies",
            info: description["109-inf-mg"],
            stages: [
                {symbol: "@110-inf", year: "1918", title: "110th Infantry", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "110-inf-supply",
            label: "Supply Company",
            station: "110th Infantry",
            group: "Regimental companies",
            info: description["109-inf-supply"],
            stages: [
                {symbol: "@110-inf", year: "1918", title: "110th Infantry", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-110-a",
            label: "Company A",
            station: "Philadelphia",
            group: "1st Battalion",
            info: description["1-109-a"],
            history: "Philadelphia’s Company A of the 3rd Infantry joined Company A of the 10th Infantry on 11 October 1917. The Philadelphia company reorganized in 1920 under its former designation.",
            stages: [
                {symbol: "PA.48.inf.co.A.3", year: "1917", title: "Company A", sub: "3rd Infantry · Philadelphia", ref: source[12]}
              ],
            ref: source[12]
          },
          {
            id: "1-110-b",
            label: "Company B",
            station: "New Brighton",
            group: "1st Battalion",
            info: description["1-109-a"],
            history: "Captain William Fish commanded the New Brighton company. It joined Company C on the French front near Fossoy and Mézy in July 1918.",
            stages: [
                {symbol: "@110-inf", year: "1918", title: "110th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-110-inf", year: "1918", title: "1st Battalion", sub: "110th Infantry", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "1-110-c",
            label: "Company C",
            station: "Somerset",
            group: "1st Battalion",
            info: description["1-109-a"],
            history: "Captain William C. Truxal commanded Somerset’s company. It reinforced French troops on the Marne alongside Company B in July 1918.",
            stages: [
                {symbol: "@110-inf", year: "1918", title: "110th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-110-inf", year: "1918", title: "1st Battalion", sub: "110th Infantry", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "1-110-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-109-a"],
            history: "Proctor identifies Corporal Alfred W. Davis of Uniontown with Company D during the fighting in the woods.",
            stages: [
                {symbol: "@110-inf", year: "1918", title: "110th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-110-inf", year: "1918", title: "1st Battalion", sub: "110th Infantry", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "2-110-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-109-a"],
            history: "Corporal George D. Hyde of Mount Pleasant spent 36 hours observing enemy movements from a railway embankment.",
            stages: [
                {symbol: "@110-inf", year: "1918", title: "110th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-110-inf", year: "1918", title: "2nd Battalion", sub: "110th Infantry", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "2-110-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-109-a"],
            stages: [
                {symbol: "@110-inf", year: "1918", title: "110th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-110-inf", year: "1918", title: "2nd Battalion", sub: "110th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-110-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-109-a"],
            history: "Sergeant Blake Lightner of Altoona served as Company G’s liaison scout. He went forward to restore contact after the advancing troops lost touch.",
            stages: [
                {symbol: "@110-inf", year: "1918", title: "110th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-110-inf", year: "1918", title: "2nd Battalion", sub: "110th Infantry", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "2-110-h",
            label: "Company H",
            station: "Washington, Pennsylvania",
            group: "2nd Battalion",
            info: description["1-109-a"],
            history: "The Washington Guards became Company H of the 10th Infantry in 1873. The company served as Pennsylvania Volunteers in 1898. On 11 October 1917 it joined Company H of the 3rd Infantry to form Company H of the 110th.",
            stages: [
                {symbol: "PA.37.inf.co", year: "1 July 1872", title: "Washington Guards", sub: "Washington · Pennsylvania", ref: source[12]},
                {symbol: "PA.37.inf.co.H.10", year: "28 Nov 1873", title: "Company H", sub: "10th Infantry · Washington", ref: source[12]}
              ],
            ref: source[12]
          },
          {
            id: "3-110-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-109-a"],
            stages: [
                {symbol: "@110-inf", year: "1918", title: "110th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@3-110-inf", year: "1918", title: "3rd Battalion", sub: "110th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-110-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-109-a"],
            history: "First Sergeant William G. Meighan of Waynesburg led Company K’s advance during the first assault on Grimpettes Wood.",
            stages: [
                {symbol: "@110-inf", year: "1918", title: "110th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@3-110-inf", year: "1918", title: "3rd Battalion", sub: "110th Infantry", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "3-110-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-109-a"],
            stages: [
                {symbol: "@110-inf", year: "1918", title: "110th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@3-110-inf", year: "1918", title: "3rd Battalion", sub: "110th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-110-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-109-a"],
            history: "Lieutenant Marshall S. Barron of Latrobe escorted a column of prisoners during the fighting near Courmont.",
            stages: [
                {symbol: "@110-inf", year: "1918", title: "110th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@3-110-inf", year: "1918", title: "3rd Battalion", sub: "110th Infantry", ref: source[0]}
              ],
            ref: source[4]
          }
        ],
        related: ["109-inf", "108-mg"],
        links: [
          [source[13], "Army lineage · 110th Infantry"],
          [source[12], "Company A and the Washington Guards"],
          [source[14], "Army lineage · Philadelphia’s 3rd Infantry"],
          [source[4], "The Iron Division · Defense of the Marne"],
          [source[1], "War Department · 28th Division reorganization, 11 December 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "108-mg": {
        name: "108th Machine Gun Battalion",
        origin: "Companies A and B",
        stages: [
          {symbol: "PA.48.inf.reg.4", year: "1917", title: "Companies A and B", sub: "4th Pennsylvania Infantry", ref: source[1]},
          {symbol: "@108-mg", year: "1918", title: "108th Machine Gun Battalion", sub: "55th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["55th Brigade machine guns", "Companies A and B of the 4th Pennsylvania joined its headquarters company, less the band, and elements of its medical and supply services."],
          ["Cavalry contribution", "The 1st Pennsylvania Cavalry added its Machine Gun Troop. A further 143 men came from the 111th Infantry. The table lists the contributing companies together without matching their letters to the new battalion."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "108-mg-a",
            label: "Company A",
            station: "108th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["109-inf-mg"],
            stages: [
                {symbol: "@108-mg", year: "1918", title: "108th Machine Gun Battalion", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "108-mg-b",
            label: "Company B",
            station: "108th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["109-inf-mg"],
            stages: [
                {symbol: "@108-mg", year: "1918", title: "108th Machine Gun Battalion", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "108-mg-c",
            label: "Company C",
            station: "108th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["109-inf-mg"],
            stages: [
                {symbol: "@108-mg", year: "1918", title: "108th Machine Gun Battalion", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "108-mg-d",
            label: "Company D",
            station: "108th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["109-inf-mg"],
            stages: [
                {symbol: "@108-mg", year: "1918", title: "108th Machine Gun Battalion", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["109-inf", "110-inf"],
        links: [
          [source[1], "Companies A and B · 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "brigade-2": {
        name: "56th Infantry Brigade",
        origin: "2nd Pennsylvania Infantry",
        stages: [
          {symbol: "PA.48.inf.reg.2", year: "1917", title: "2nd Pennsylvania Infantry", sub: "Headquarters personnel", ref: source[1]},
          {symbol: "@brigade-2", year: "1918", title: "56th Infantry Brigade", sub: "28th Division", ref: source[0]}
        ],
        body: [
          ["56th Brigade", "The revised War Department table credits the 2nd Pennsylvania Infantry headquarters with furnishing the brigade staff. Four other regiments formed the two infantry commands."],
          ["To France", "The 111th and 112th Infantry and 109th Machine Gun Battalion served together in the brigade. Its headquarters landed at Southampton on 13 May 1918."],
          ["1918 organization", "111th Infantry, 112th Infantry and the 109th Machine Gun Battalion served in this brigade."]
        ],
        rows: [],
        links: [
          [source[1], "2nd Pennsylvania Infantry · 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "111-inf": {
        name: "111th Infantry",
        origin: "6th Infantry",
        stages: [
          {symbol: "PA.38.inf.reg.6", year: "1878", title: "6th Infantry", sub: "Southeastern Pennsylvania", ref: source[15]},
          {symbol: "PA.48.inf.reg", year: "Oct 1917", title: "18th and 6th Infantry", sub: "Pennsylvania National Guard", ref: source[15]},
          {symbol: "@111-inf", year: "1918", title: "111th Infantry", sub: "56th Infantry Brigade", ref: source[0]},
          {symbol: "PA.48.inf.reg.111", year: "1 Apr 1921", title: "111th Infantry", sub: "3rd and 6th Infantry · Philadelphia", ref: source[14]}
        ],
        body: [
          ["Pennsylvania Guard", "The southeastern regiment began in 1871 as the 16th and took the number 6 in 1878. It served alongside the State Fencibles in the 6th Pennsylvania Volunteers in 1898. The 18th traced its origins to 1831."],
          ["11 October 1917", "The 18th and 6th consolidated to form the 111th Infantry in the 56th Brigade. The regiment also supplied soldiers to the 107th and 108th Machine Gun Battalions."],
          ["A different pairing", "The wartime regiment demobilized on 13 May 1919. The former 6th reformed that October. In April 1921 it joined Philadelphia’s 3rd, previously part of the 110th, to form the new 111th."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "111-inf-hq",
            label: "HQ Company",
            station: "111th Infantry",
            group: "Regimental companies",
            info: description["109-inf-hq"],
            stages: [
                {symbol: "@111-inf", year: "1918", title: "111th Infantry", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "111-inf-mg",
            label: "Machine Gun Company",
            station: "111th Infantry",
            group: "Regimental companies",
            info: description["109-inf-mg"],
            stages: [
                {symbol: "@111-inf", year: "1918", title: "111th Infantry", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "111-inf-supply",
            label: "Supply Company",
            station: "111th Infantry",
            group: "Regimental companies",
            info: description["109-inf-supply"],
            stages: [
                {symbol: "@111-inf", year: "1918", title: "111th Infantry", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-111-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-109-a"],
            history: "Private Fred Otte carried messages between battalion headquarters in Fismes and troops across the Vesle in Fismette from 9 to 13 August 1918.",
            stages: [
                {symbol: "@111-inf", year: "1918", title: "111th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-111-inf", year: "1918", title: "1st Battalion", sub: "111th Infantry", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "1-111-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-109-a"],
            history: "Lieutenant William Allen Jr. of Pittsburgh volunteered to locate the advanced detachments when contact with them broke down.",
            stages: [
                {symbol: "@111-inf", year: "1918", title: "111th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-111-inf", year: "1918", title: "1st Battalion", sub: "111th Infantry", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "1-111-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-109-a"],
            stages: [
                {symbol: "@111-inf", year: "1918", title: "111th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-111-inf", year: "1918", title: "1st Battalion", sub: "111th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-111-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-109-a"],
            stages: [
                {symbol: "@111-inf", year: "1918", title: "111th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-111-inf", year: "1918", title: "1st Battalion", sub: "111th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-111-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-109-a"],
            history: "Captain W. R. Dunlap led Company E beyond Épieds with Captain Lucius M. Phelps and Company G of the 112th Infantry.",
            stages: [
                {symbol: "@111-inf", year: "1918", title: "111th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-111-inf", year: "1918", title: "2nd Battalion", sub: "111th Infantry", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "2-111-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-109-a"],
            stages: [
                {symbol: "@111-inf", year: "1918", title: "111th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-111-inf", year: "1918", title: "2nd Battalion", sub: "111th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-111-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-109-a"],
            history: "Two officers who had sailed with Company G as lieutenants helped secure the road crossing over the Vesle.",
            stages: [
                {symbol: "@111-inf", year: "1918", title: "111th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-111-inf", year: "1918", title: "2nd Battalion", sub: "111th Infantry", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "2-111-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-109-a"],
            stages: [
                {symbol: "@111-inf", year: "1918", title: "111th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-111-inf", year: "1918", title: "2nd Battalion", sub: "111th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-111-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-109-a"],
            stages: [
                {symbol: "@111-inf", year: "1918", title: "111th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@3-111-inf", year: "1918", title: "3rd Battalion", sub: "111th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-111-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-109-a"],
            stages: [
                {symbol: "@111-inf", year: "1918", title: "111th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@3-111-inf", year: "1918", title: "3rd Battalion", sub: "111th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-111-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-109-a"],
            stages: [
                {symbol: "@111-inf", year: "1918", title: "111th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@3-111-inf", year: "1918", title: "3rd Battalion", sub: "111th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-111-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-109-a"],
            stages: [
                {symbol: "@111-inf", year: "1918", title: "111th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@3-111-inf", year: "1918", title: "3rd Battalion", sub: "111th Infantry", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["112-inf", "109-mg"],
        links: [
          [source[15], "Army lineage · 6th and 18th Infantry"],
          [source[14], "Army lineage · 1921 consolidation"],
          [source[1], "War Department · 28th Division reorganization, 11 December 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "112-inf": {
        name: "112th Infantry",
        origin: "16th Infantry",
        stages: [
          {symbol: "PA.38.inf.reg.16", year: "1878", title: "16th Infantry", sub: "Northwestern Pennsylvania", ref: source[16]},
          {symbol: "PA.48.inf.reg", year: "Oct 1917", title: "16th and 8th Infantry", sub: "Pennsylvania National Guard", ref: source[16]},
          {symbol: "@112-inf", year: "1918", title: "112th Infantry", sub: "56th Infantry Brigade", ref: source[0]},
          {symbol: "PA.48.inf.reg.112", year: "1 Apr 1921", title: "112th Infantry", sub: "Former 16th · Grove City", ref: source[16]}
        ],
        body: [
          ["Northwestern Pennsylvania", "The Guard organized the 16th Infantry in November 1878. It served as the 16th Pennsylvania Volunteers in 1898 and mobilized at Mount Gretna in July 1916. The 8th dated to 1874."],
          ["11 October 1917", "The 16th and 8th consolidated as the 112th Infantry of the 56th Brigade. The new regiment furnished 165 men to the 109th Machine Gun Battalion."],
          ["Grove City", "Following demobilization on 6 May 1919, the former 16th reorganized in October. Its headquarters won federal recognition at Grove City in 1920. In April 1921 it again became the 112th."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "112-inf-hq",
            label: "HQ Company",
            station: "112th Infantry",
            group: "Regimental companies",
            info: description["109-inf-hq"],
            stages: [
                {symbol: "@112-inf", year: "1918", title: "112th Infantry", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "112-inf-mg",
            label: "Machine Gun Company",
            station: "112th Infantry",
            group: "Regimental companies",
            info: description["109-inf-mg"],
            stages: [
                {symbol: "@112-inf", year: "1918", title: "112th Infantry", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "112-inf-supply",
            label: "Supply Company",
            station: "112th Infantry",
            group: "Regimental companies",
            info: description["109-inf-supply"],
            stages: [
                {symbol: "@112-inf", year: "1918", title: "112th Infantry", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-112-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-109-a"],
            stages: [
                {symbol: "@112-inf", year: "1918", title: "112th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-112-inf", year: "1918", title: "1st Battalion", sub: "112th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-112-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-109-a"],
            history: "Captain Harry F. Miller led Company B east of the tannery during the fighting at Fismette. Company G advanced with them.",
            stages: [
                {symbol: "@112-inf", year: "1918", title: "112th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-112-inf", year: "1918", title: "1st Battalion", sub: "112th Infantry", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "1-112-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-109-a"],
            stages: [
                {symbol: "@112-inf", year: "1918", title: "112th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-112-inf", year: "1918", title: "1st Battalion", sub: "112th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "1-112-d",
            label: "Company D",
            station: "Harrisburg",
            group: "1st Battalion",
            info: description["1-109-a"],
            history: "Harrisburg’s First City Zouaves served as Company A of the 127th Pennsylvania Volunteers in 1862. The City Grays became Company D of the 8th in 1874. It merged with Company D of the 16th on 11 October 1917. The Harrisburg line became the 55th Brigade headquarters company in 1921.",
            stages: [
                {symbol: "PA.34.inf.co", year: "1861", title: "First City Zouaves", sub: "Harrisburg", ref: source[17]},
                {symbol: "PA.37.inf.co.D.8", year: "30 June 1874", title: "Company D", sub: "8th Infantry · Harrisburg", ref: source[18]}
              ],
            ref: source[18]
          },
          {
            id: "2-112-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-109-a"],
            stages: [
                {symbol: "@112-inf", year: "1918", title: "112th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-112-inf", year: "1918", title: "2nd Battalion", sub: "112th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-112-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-109-a"],
            stages: [
                {symbol: "@112-inf", year: "1918", title: "112th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-112-inf", year: "1918", title: "2nd Battalion", sub: "112th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "2-112-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-109-a"],
            history: "Captain Lucius M. Phelps led this company beyond Épieds with Company E of the 111th Infantry. His men later fought at Fismette.",
            stages: [
                {symbol: "@112-inf", year: "1918", title: "112th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-112-inf", year: "1918", title: "2nd Battalion", sub: "112th Infantry", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "2-112-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-109-a"],
            stages: [
                {symbol: "@112-inf", year: "1918", title: "112th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-112-inf", year: "1918", title: "2nd Battalion", sub: "112th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-112-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-109-a"],
            stages: [
                {symbol: "@112-inf", year: "1918", title: "112th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@3-112-inf", year: "1918", title: "3rd Battalion", sub: "112th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-112-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-109-a"],
            stages: [
                {symbol: "@112-inf", year: "1918", title: "112th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@3-112-inf", year: "1918", title: "3rd Battalion", sub: "112th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-112-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-109-a"],
            stages: [
                {symbol: "@112-inf", year: "1918", title: "112th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@3-112-inf", year: "1918", title: "3rd Battalion", sub: "112th Infantry", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "3-112-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            info: description["1-109-a"],
            history: "Captain Fred L. McCoy’s company held the left flank along the Vesle. Its men captured the stone house known as Château Diable.",
            stages: [
                {symbol: "@112-inf", year: "1918", title: "112th Infantry", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@3-112-inf", year: "1918", title: "3rd Battalion", sub: "112th Infantry", ref: source[0]}
              ],
            ref: source[4]
          }
        ],
        related: ["111-inf", "109-mg"],
        links: [
          [source[16], "Army lineage · 112th Infantry"],
          [source[1], "War Department · 28th Division reorganization, 11 December 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "109-mg": {
        name: "109th Machine Gun Battalion",
        origin: "Machine Gun Company",
        stages: [
          {symbol: "PA.48.mg.co", year: "1917", title: "Machine Gun Company", sub: "4th Pennsylvania Infantry", ref: source[1]},
          {symbol: "@109-mg", year: "1918", title: "109th Machine Gun Battalion", sub: "56th Infantry Brigade", ref: source[0]}
        ],
        body: [
          ["56th Brigade machine guns", "The 4th Pennsylvania Infantry furnished its Machine Gun Company and Companies C and D. They brought medical and supply personnel from the same regiment."],
          ["Infantry transfers", "The 112th Infantry supplied another 165 men. A separate portion of the 4th went to each of the other two machine gun battalions."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "109-mg-a",
            label: "Company A",
            station: "109th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["109-inf-mg"],
            stages: [
                {symbol: "@109-mg", year: "1918", title: "109th Machine Gun Battalion", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "109-mg-b",
            label: "Company B",
            station: "109th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["109-inf-mg"],
            stages: [
                {symbol: "@109-mg", year: "1918", title: "109th Machine Gun Battalion", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "109-mg-c",
            label: "Company C",
            station: "109th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["109-inf-mg"],
            stages: [
                {symbol: "@109-mg", year: "1918", title: "109th Machine Gun Battalion", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "109-mg-d",
            label: "Company D",
            station: "109th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["109-inf-mg"],
            stages: [
                {symbol: "@109-mg", year: "1918", title: "109th Machine Gun Battalion", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["111-inf", "112-inf"],
        links: [
          [source[1], "Machine Gun Company · 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "artillery": {
        name: "53rd Field Artillery Brigade",
        origin: "Field Artillery Brigade",
        stages: [
          {symbol: "PA.48.art.bde", year: "15 May 1917", title: "Field Artillery Brigade", sub: "Pittsburgh · Pennsylvania Guard", ref: source[19]},
          {symbol: "@artillery", year: "1918", title: "53rd Field Artillery Brigade", sub: "28th Division", ref: source[0]},
          {symbol: "PA.48.art.bde.28", year: "17 Feb 1942", title: "28th Division Artillery", sub: "Brigade headquarters line", ref: source[19]}
        ],
        body: [
          ["Pittsburgh headquarters", "Pennsylvania organized the brigade headquarters in Pittsburgh on 15 May 1917. It took the 53rd designation on 11 October. Troop D of the 1st Pennsylvania Cavalry supplied 29 enlisted men."],
          ["Camp de Meucon", "The 107th and 109th were the light regiments and the 108th the heavy regiment. The brigade trained at Camp de Meucon in Brittany and rejoined the division in August 1918."],
          ["Division artillery", "The headquarters demobilized at Camp Dix on 22 May 1919. It regained federal recognition in Pittsburgh in December 1921 and became the headquarters of the 28th Division Artillery in 1942."],
          ["1918 organization", "107th Field Artillery, 108th Field Artillery, 109th Field Artillery and the 103rd Trench Mortar Battery served in this brigade."]
        ],
        rows: [],
        links: [
          [source[19], "Army lineage · 53rd Field Artillery Brigade"],
          [source[5], "Army Medical Department · Division training"],
          [source[1], "War Department · 28th Division reorganization, 11 December 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "107-fa": {
        name: "107th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "PA.37.inf.reg.14", year: "3 Jan 1871", title: "14th Infantry", sub: "Pittsburgh", ref: source[20]},
          {symbol: "PA.48.art.reg.1", year: "1 March 1916", title: "1st Field Artillery", sub: "Pennsylvania Guard", ref: source[20]},
          {symbol: "@107-fa", year: "1918", title: "107th Field Artillery", sub: "75 mm guns · 53rd Field Artillery Brigade", ref: source[0]},
          {symbol: "PA.48.art.reg.107", year: "1 Apr 1921", title: "107th Field Artillery", sub: "Pittsburgh · Pennsylvania", ref: source[20]}
        ],
        body: [
          ["Infantry to artillery", "Pittsburgh’s 14th Infantry served as Pennsylvania Volunteers in 1898. In March 1916 the Guard converted the regiment to artillery as the 1st Pennsylvania Field Artillery."],
          ["53rd Brigade", "The 1st became the 107th Field Artillery on 11 October 1917. Detachments from Troops F and H of the 1st Pennsylvania Cavalry joined the regiment."],
          ["Pittsburgh again", "The regiment demobilized on 21 May 1919 at Camp Dix. It reorganized as the 1st Field Artillery that October and resumed its wartime number in April 1921."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "107-fa-hq",
            label: "HQ Company",
            station: "107th Field Artillery",
            group: "Regimental companies",
            info: description["107-fa-hq"],
            stages: [
                {symbol: "@107-fa", year: "1918", title: "107th Field Artillery", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "107-fa-supply",
            label: "Supply Company",
            station: "107th Field Artillery",
            group: "Regimental companies",
            info: description["107-fa-supply"],
            stages: [
                {symbol: "@107-fa", year: "1918", title: "107th Field Artillery", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "1-107-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-107-fa-a"],
            stages: [
                {symbol: "@107-fa", year: "1918", title: "107th Field Artillery", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-107-fa", year: "1918", title: "1st Battalion", sub: "107th Field Artillery", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "1-107-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-107-fa-a"],
            stages: [
                {symbol: "@107-fa", year: "1918", title: "107th Field Artillery", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-107-fa", year: "1918", title: "1st Battalion", sub: "107th Field Artillery", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "1-107-fa-c",
            label: "Battery C",
            station: "Phoenixville",
            group: "1st Battalion",
            info: description["1-107-fa-a"],
            history: "Proctor credits Captain Samuel A. Whitaker’s Phoenixville battery with making the first crossing of the Vesle by Pennsylvania artillery.",
            stages: [
                {symbol: "@107-fa", year: "1918", title: "107th Field Artillery", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-107-fa", year: "1918", title: "1st Battalion", sub: "107th Field Artillery", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "2-107-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-107-fa-a"],
            stages: [
                {symbol: "@107-fa", year: "1918", title: "107th Field Artillery", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-107-fa", year: "1918", title: "2nd Battalion", sub: "107th Field Artillery", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "2-107-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-107-fa-a"],
            stages: [
                {symbol: "@107-fa", year: "1918", title: "107th Field Artillery", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-107-fa", year: "1918", title: "2nd Battalion", sub: "107th Field Artillery", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "2-107-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-107-fa-a"],
            stages: [
                {symbol: "@107-fa", year: "1918", title: "107th Field Artillery", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-107-fa", year: "1918", title: "2nd Battalion", sub: "107th Field Artillery", ref: source[0]}
              ],
            ref: source[21]
          }
        ],
        related: ["108-fa", "109-fa", "103-mortar"],
        links: [
          [source[20], "Army lineage · 107th Field Artillery"],
          [source[1], "War Department · 28th Division reorganization, 11 December 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"],
          [source[21], "AEF organization tables · 1918"]
        ]
      },
      "108-fa": {
        name: "108th Field Artillery",
        origin: "155 mm howitzers",
        stages: [
          {symbol: "PA.48.inf.reg.2", year: "1916", title: "2nd Infantry", sub: "Philadelphia", ref: source[22]},
          {symbol: "PA.48.art.reg.2", year: "23 Oct 1916", title: "2nd Field Artillery", sub: "Pennsylvania Guard", ref: source[22]},
          {symbol: "@108-fa", year: "1918", title: "108th Field Artillery", sub: "155 mm howitzers · 53rd Field Artillery Brigade", ref: source[0]},
          {symbol: "PA.48.art.reg.108", year: "1 Apr 1921", title: "108th Field Artillery", sub: "Philadelphia · Pennsylvania", ref: source[22]}
        ],
        body: [
          ["Philadelphia conversion", "Philadelphia’s infantry company of 1840 grew into the 2nd Infantry. In October 1916 the regiment became the 2nd Pennsylvania Field Artillery. The regiment entered federal service in Philadelphia on 24 July 1917."],
          ["Heavy artillery", "On 11 October it became the 108th Field Artillery. The War Department also lists men drawn from Troops A, C, D, G, I, K, L and M of the 1st Pennsylvania Cavalry."],
          ["Return to Philadelphia", "The regiment demobilized at Camp Dix on 24 May 1919. It reformed in Philadelphia as the 2nd Field Artillery that October and became the 108th again in 1921."],
          ["Firing batteries", "Three battalions of two batteries served the regiment’s 155 mm howitzers."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "108-fa-hq",
            label: "HQ Company",
            station: "108th Field Artillery",
            group: "Regimental companies",
            info: description["107-fa-hq"],
            stages: [
                {symbol: "@108-fa", year: "1918", title: "108th Field Artillery", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "108-fa-supply",
            label: "Supply Company",
            station: "108th Field Artillery",
            group: "Regimental companies",
            info: description["107-fa-supply"],
            stages: [
                {symbol: "@108-fa", year: "1918", title: "108th Field Artillery", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "1-108-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-108-fa-a"],
            stages: [
                {symbol: "@108-fa", year: "1918", title: "108th Field Artillery", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-108-fa", year: "1918", title: "1st Battalion", sub: "108th Field Artillery", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "1-108-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            info: description["1-108-fa-a"],
            stages: [
                {symbol: "@108-fa", year: "1918", title: "108th Field Artillery", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-108-fa", year: "1918", title: "1st Battalion", sub: "108th Field Artillery", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "2-108-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-108-fa-a"],
            stages: [
                {symbol: "@108-fa", year: "1918", title: "108th Field Artillery", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-108-fa", year: "1918", title: "2nd Battalion", sub: "108th Field Artillery", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "2-108-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            info: description["1-108-fa-a"],
            stages: [
                {symbol: "@108-fa", year: "1918", title: "108th Field Artillery", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-108-fa", year: "1918", title: "2nd Battalion", sub: "108th Field Artillery", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "3-108-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-108-fa-a"],
            stages: [
                {symbol: "@108-fa", year: "1918", title: "108th Field Artillery", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@3-108-fa", year: "1918", title: "3rd Battalion", sub: "108th Field Artillery", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "3-108-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            info: description["1-108-fa-a"],
            stages: [
                {symbol: "@108-fa", year: "1918", title: "108th Field Artillery", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@3-108-fa", year: "1918", title: "3rd Battalion", sub: "108th Field Artillery", ref: source[0]}
              ],
            ref: source[21]
          }
        ],
        related: ["107-fa", "109-fa", "103-mortar"],
        links: [
          [source[23], "Army lineage · Philadelphia infantry"],
          [source[22], "Army lineage · 108th Field Artillery"],
          [source[1], "War Department · 28th Division reorganization, 11 December 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"],
          [source[21], "AEF organization tables · 1918"]
        ]
      },
      "109-fa": {
        name: "109th Field Artillery",
        origin: "75 mm guns",
        stages: [
          {symbol: "CT.13.inf.reg.24", year: "1775", title: "24th Connecticut Militia", sub: "Wyoming Valley", ref: source[24]},
          {symbol: "PA.38.inf.reg.9", year: "1879", title: "9th Infantry", sub: "Wilkes-Barre · Pennsylvania", ref: source[24]},
          {symbol: "PA.48.art.reg.3", year: "16 Aug 1916", title: "3rd Field Artillery", sub: "Pennsylvania Guard", ref: source[25]},
          {symbol: "@109-fa", year: "1918", title: "109th Field Artillery", sub: "75 mm guns · 53rd Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Wyoming Valley", "The regiment traces its origins to the 24th Connecticut Militia, organized in the Wyoming Valley in October 1775. Pennsylvania gained jurisdiction in 1782. By 1787 the local force served in Hollenback’s Battalion of the Luzerne County militia."],
          ["Wilkes-Barre", "The 9th Infantry served as Pennsylvania Volunteers in 1898. Its conversion to the 3rd Pennsylvania Field Artillery in August 1916 preceded the new 109th designation on 11 October 1917. Cavalry detachments came from Troops I, K and L."],
          ["After the war", "The 109th demobilized at Camp Dix on 17 May 1919. Pennsylvania reassembled the 3rd Field Artillery and restored its 109th designation in April 1921."],
          ["Firing batteries", "Two battalions of three batteries served the regiment’s 75 mm guns."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "109-fa-hq",
            label: "HQ Company",
            station: "109th Field Artillery",
            group: "Regimental companies",
            info: description["107-fa-hq"],
            stages: [
                {symbol: "@109-fa", year: "1918", title: "109th Field Artillery", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "109-fa-supply",
            label: "Supply Company",
            station: "109th Field Artillery",
            group: "Regimental companies",
            info: description["107-fa-supply"],
            stages: [
                {symbol: "@109-fa", year: "1918", title: "109th Field Artillery", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "1-109-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-107-fa-a"],
            history: "On 2 October 1918 First Sergeant T. O. Mader guided sections of Battery A along a road under shellfire. He received the Distinguished Service Cross.",
            stages: [
                {symbol: "@109-fa", year: "1918", title: "109th Field Artillery", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-109-fa", year: "1918", title: "1st Battalion", sub: "109th Field Artillery", ref: source[0]}
              ],
            ref: source[4]
          },
          {
            id: "1-109-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-107-fa-a"],
            stages: [
                {symbol: "@109-fa", year: "1918", title: "109th Field Artillery", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-109-fa", year: "1918", title: "1st Battalion", sub: "109th Field Artillery", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "1-109-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            info: description["1-107-fa-a"],
            stages: [
                {symbol: "@109-fa", year: "1918", title: "109th Field Artillery", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-109-fa", year: "1918", title: "1st Battalion", sub: "109th Field Artillery", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "2-109-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-107-fa-a"],
            stages: [
                {symbol: "@109-fa", year: "1918", title: "109th Field Artillery", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-109-fa", year: "1918", title: "2nd Battalion", sub: "109th Field Artillery", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "2-109-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-107-fa-a"],
            stages: [
                {symbol: "@109-fa", year: "1918", title: "109th Field Artillery", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-109-fa", year: "1918", title: "2nd Battalion", sub: "109th Field Artillery", ref: source[0]}
              ],
            ref: source[21]
          },
          {
            id: "2-109-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            info: description["1-107-fa-a"],
            stages: [
                {symbol: "@109-fa", year: "1918", title: "109th Field Artillery", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-109-fa", year: "1918", title: "2nd Battalion", sub: "109th Field Artillery", ref: source[0]}
              ],
            ref: source[21]
          }
        ],
        related: ["107-fa", "108-fa", "103-mortar"],
        links: [
          [source[24], "Army lineage · Wyoming Valley militia"],
          [source[25], "Army lineage · Wilkes-Barre artillery"],
          [source[1], "War Department · 28th Division reorganization, 11 December 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"],
          [source[21], "AEF organization tables · 1918"]
        ]
      },
      "103-mortar": {
        name: "103rd Trench Mortar Battery",
        origin: "Troops B and M",
        stages: [
          {symbol: "PA.48.cav.reg.1", year: "1917", title: "Troops B and M", sub: "1st Pennsylvania Cavalry · Details", ref: source[1]},
          {symbol: "@103-mortar", year: "1918", title: "103rd Trench Mortar Battery", sub: "53rd Field Artillery Brigade", ref: source[0]}
        ],
        body: [
          ["Cavalry detachments", "The Guard drew men from Troops B and M of the 1st Pennsylvania Cavalry to form the 103rd Trench Mortar Battery. Both troops supplied detachments."],
          ["Brigade battery", "The battery answered directly to the 53rd Field Artillery Brigade alongside the three field artillery regiments."]
        ],
        caption: "",
        rows: [
          {
            id: "103-mortar-battery",
            label: "Mortar Battery",
            station: "53rd Field Artillery Brigade",
            group: "Wartime organization",
            info: description["103-mortar-battery"],
            history: "Men detailed from Troops B and M of the 1st Pennsylvania Cavalry formed the brigade’s trench mortar battery.",
            stages: [
                {symbol: "PA.48.cav.reg.1", year: "1917", title: "Troops B and M", sub: "1st Pennsylvania Cavalry · Details", ref: source[1]}
              ],
            ref: source[1]
          }
        ],
        related: ["107-fa", "108-fa", "109-fa"],
        links: [
          [source[1], "Troops B and M · 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"],
          [source[21], "AEF organization tables · 1918"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "Pennsylvania Guard",
        stages: [
          {symbol: "PA.48.hq.div.7", year: "1917", title: "Pennsylvania Guard", sub: "Division troops", ref: source[1]},
          {symbol: "@troop-title", year: "1918", title: "Division troops", sub: "28th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Troops under division control", "The division retained a machine gun battalion from the 4th Pennsylvania Infantry, the engineers and the field signal battalion. The headquarters troop came from the cavalry."],
          ["Separate movements", "The infantry began training with British troops in May 1918. The signal battalion stayed behind when most of the division left the British training area in June."]
        ],
        rows: [],
        links: [
          [source[1], "Pennsylvania Guard · 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "107-mg": {
        name: "107th Machine Gun Battalion",
        origin: "2nd Battalion",
        stages: [
          {symbol: "PA.48.inf.bn.2.4", year: "1917", title: "2nd Battalion", sub: "4th Pennsylvania Infantry", ref: source[1]},
          {symbol: "@107-mg", year: "1918", title: "107th Machine Gun Battalion", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Division machine guns", "The 2nd Battalion of the 4th Pennsylvania Infantry furnished the core of the division’s machine gun battalion. The regiment also contributed medical and supply personnel."],
          ["Reinforcements", "The War Department counted 32 more men from the 111th Infantry and 60 from the 110th. The division retained the battalion under its own command."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "107-mg-a",
            label: "Company A",
            station: "107th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["107-mg-a"],
            stages: [
                {symbol: "@107-mg", year: "1918", title: "107th Machine Gun Battalion", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[11]
          },
          {
            id: "107-mg-b",
            label: "Company B",
            station: "107th Machine Gun Battalion",
            group: "Machine gun companies",
            info: description["107-mg-a"],
            stages: [
                {symbol: "@107-mg", year: "1918", title: "107th Machine Gun Battalion", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[11]
          }
        ],
        related: ["103-eng", "103-sig"],
        links: [
          [source[1], "2nd Battalion · 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"],
          [source[11], "AEF organization tables · 1918"]
        ]
      },
      "103-eng": {
        name: "103rd Engineers",
        origin: "1st Engineers",
        stages: [
          {symbol: "PA.48.eng.reg.1", year: "1917", title: "1st Engineers", sub: "Pennsylvania Guard", ref: source[1]},
          {symbol: "@103-eng", year: "1918", title: "103rd Engineers", sub: "Division troops", ref: source[0]}
        ],
        body: [
          ["Engineer regiment", "The 1st Pennsylvania Engineers formed the nucleus of the 103rd. The headquarters troop, the supply train and Troops E, F, I and K of the 1st Pennsylvania Cavalry contributed detachments."],
          ["Two uses of the number", "Pennsylvania assigned the same number to a Philadelphia regiment in 1921. That regiment traced its wartime service through the 109th Infantry. Its history belongs to the 1st Pennsylvania Infantry branch."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "1-103-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-103-eng-a"],
            stages: [
                {symbol: "@103-eng", year: "1918", title: "103rd Engineers", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-103-eng", year: "1918", title: "1st Battalion", sub: "103rd Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-103-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-103-eng-a"],
            stages: [
                {symbol: "@103-eng", year: "1918", title: "103rd Engineers", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-103-eng", year: "1918", title: "1st Battalion", sub: "103rd Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "1-103-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            info: description["1-103-eng-a"],
            stages: [
                {symbol: "@103-eng", year: "1918", title: "103rd Engineers", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@1-103-eng", year: "1918", title: "1st Battalion", sub: "103rd Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-103-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-103-eng-a"],
            stages: [
                {symbol: "@103-eng", year: "1918", title: "103rd Engineers", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-103-eng", year: "1918", title: "2nd Battalion", sub: "103rd Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-103-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-103-eng-a"],
            stages: [
                {symbol: "@103-eng", year: "1918", title: "103rd Engineers", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-103-eng", year: "1918", title: "2nd Battalion", sub: "103rd Engineers", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "2-103-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            info: description["1-103-eng-a"],
            stages: [
                {symbol: "@103-eng", year: "1918", title: "103rd Engineers", sub: "Parent unit · 28th Division", ref: source[0]},
                {symbol: "@2-103-eng", year: "1918", title: "2nd Battalion", sub: "103rd Engineers", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["103-eng-train"],
        links: [
          [source[10], "Army lineage · Philadelphia’s 1921 engineer regiment"],
          [source[1], "1st Engineers · 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "103-sig": {
        name: "103rd Field Signal Battalion",
        origin: "1st Field Signal Battalion",
        stages: [
          {symbol: "PA.48.sig.bn.1", year: "1917", title: "1st Field Signal Battalion", sub: "Pennsylvania Guard", ref: source[1]},
          {symbol: "@103-sig", year: "1918", title: "103rd Field Signal Battalion", sub: "Division troops", ref: source[0]},
          {symbol: "PA.48.sig.co.28", year: "16 Dec 1921", title: "28th Signal Company", sub: "Company B branch · Pittsburgh", ref: source[26]}
        ],
        body: [
          ["Pennsylvania signal troops", "Pennsylvania’s 1st Field Signal Battalion became the 103rd. The Army traces one of its companies to Pittsburgh’s 1908 Signal Corps organization."],
          ["Company B branch", "Company B demobilized at Camp Dix on 20 May 1919. Its line continued as the 28th Signal Company in December 1921 and later expanded into the 28th Signal Battalion."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "103-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            info: description["103-sig-a"],
            stages: [
                {symbol: "@103-sig", year: "1918", title: "103rd Field Signal Battalion", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "103-sig-b",
            label: "Company B",
            station: "Pittsburgh",
            group: "Signal companies",
            info: description["103-sig-b"],
            history: "Pittsburgh organized Company A of the Signal Corps in 1908. It became the Wire Company in 1916 and returned from border service as Company B. On 11 October 1917 it became Company B of the 103rd.",
            stages: [
                {symbol: "PA.46.sig.co.A", year: "12 Sept 1908", title: "Signal Corps Company A", sub: "Pittsburgh", ref: source[26]},
                {symbol: "PA.48.sig.co.B.1", year: "1917", title: "Company B", sub: "1st Field Signal Battalion", ref: source[26]}
              ],
            ref: source[26]
          },
          {
            id: "103-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            info: description["103-sig-c"],
            stages: [
                {symbol: "@103-sig", year: "1918", title: "103rd Field Signal Battalion", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        related: ["107-mg", "103-eng"],
        links: [
          [source[26], "Army Signal Corps · Pittsburgh company lineage"],
          [source[1], "1st Field Signal Battalion · 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "7th Division",
        stages: [
          {symbol: "PA.48.trn.unit", year: "1917", title: "7th Division", sub: "Pennsylvania trains", ref: source[1]},
          {symbol: "@trains", year: "1918", title: "Division trains", sub: "28th Division · Support units", ref: source[0]}
        ],
        body: [
          ["Pennsylvania services", "The Guard brought its headquarters and military police, motor supply, ammunition and sanitary organizations into the division. The 1st Pennsylvania Engineers supplied the engineer train."],
          ["Across the Atlantic", "The trains sailed with the later contingents in May 1918. The ammunition train went to Camp de Meucon with the artillery. The supply train landed in Liverpool on 8 June."]
        ],
        rows: [],
        links: [
          [source[1], "7th Division · 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"]
        ]
      },
      "103-mp": {
        name: "103rd Train Headquarters and Military Police",
        origin: "Headquarters and MP",
        stages: [
          {symbol: "PA.48.mp.unit", year: "1917", title: "Headquarters and MP", sub: "Pennsylvania Guard", ref: source[1]},
          {symbol: "@103-mp", year: "1918", title: "103rd Train Headquarters and Military Police", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Train headquarters", "Pennsylvania’s headquarters and military police organization became the 103rd Train Headquarters and Military Police. It coordinated the trains while the headquarters troop served the division staff."],
          ["In France", "On 9 June 1918 the headquarters and military police remained behind as the bulk of the division moved to the railheads between Saint-Pol and Montreuil-sur-Mer."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "103-mp-1",
            label: "1st MP Company",
            station: "103rd Train Headquarters and Military Police",
            group: "Military police",
            info: description["103-mp-1"],
            stages: [
                {symbol: "@103-mp", year: "1918", title: "103rd Train Headquarters and Military Police", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "103-mp-2",
            label: "2nd MP Company",
            station: "103rd Train Headquarters and Military Police",
            group: "Military police",
            info: description["103-mp-1"],
            stages: [
                {symbol: "@103-mp", year: "1918", title: "103rd Train Headquarters and Military Police", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[1], "Headquarters and MP · 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "103-ammo": {
        name: "103rd Ammunition Train",
        origin: "Ammunition Train",
        stages: [
          {symbol: "PA.48.ammo.unit", year: "1917", title: "Ammunition Train", sub: "Pennsylvania Guard", ref: source[1]},
          {symbol: "@103-ammo", year: "1918", title: "103rd Ammunition Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Pennsylvania train", "The Pennsylvania Ammunition Train became the 103rd Ammunition Train. The division kept ammunition transport distinct from its motor supply train."],
          ["Training with the guns", "On 7 June 1918 the train left Le Havre for Camp de Meucon with the 53rd Field Artillery Brigade."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "103-ammo-a",
            label: "Company A",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["103-ammo-a"],
            stages: [
                {symbol: "@103-ammo", year: "1918", title: "103rd Ammunition Train", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "103-ammo-b",
            label: "Company B",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["103-ammo-a"],
            stages: [
                {symbol: "@103-ammo", year: "1918", title: "103rd Ammunition Train", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "103-ammo-c",
            label: "Company C",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["103-ammo-a"],
            stages: [
                {symbol: "@103-ammo", year: "1918", title: "103rd Ammunition Train", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "103-ammo-d",
            label: "Company D",
            station: "Truck transport",
            group: "Ammunition companies",
            info: description["103-ammo-a"],
            stages: [
                {symbol: "@103-ammo", year: "1918", title: "103rd Ammunition Train", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "103-ammo-e",
            label: "Company E",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["103-ammo-e"],
            stages: [
                {symbol: "@103-ammo", year: "1918", title: "103rd Ammunition Train", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "103-ammo-f",
            label: "Company F",
            station: "Caisson transport",
            group: "Ammunition companies",
            info: description["103-ammo-e"],
            stages: [
                {symbol: "@103-ammo", year: "1918", title: "103rd Ammunition Train", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "103-ammo-g",
            label: "Company G",
            station: "Wagon transport",
            group: "Ammunition companies",
            info: description["103-ammo-g"],
            stages: [
                {symbol: "@103-ammo", year: "1918", title: "103rd Ammunition Train", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[1], "Ammunition Train · 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "103-supply": {
        name: "103rd Supply Train",
        origin: "Motor Supply Train",
        stages: [
          {symbol: "PA.48.sup.unit", year: "July 1917", title: "Motor Supply Train", sub: "Pennsylvania Guard", ref: source[1]},
          {symbol: "@103-supply", year: "1918", title: "103rd Supply Train", sub: "Division trains", ref: source[0]},
          {symbol: "PA.48.sup.unit", year: "15 Dec 1921", title: "Quartermaster Train", sub: "Headquarters · Harrisburg", ref: source[27]}
        ],
        body: [
          ["Harrisburg headquarters", "The Pennsylvania Motor Supply Train became the 103rd Supply Train. Its headquarters detachment formed in Harrisburg in July 1917 and took the name Headquarters Company, 103rd Supply Train, on 11 October."],
          ["Liverpool and Camp Dix", "The train landed at Liverpool on 8 June 1918. Headquarters Company demobilized at Camp Dix on 30 May 1919. Its line continued as the headquarters detachment of the division quartermaster train."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "103-supply-a",
            label: "Company A",
            station: "Truck transport",
            group: "Supply companies",
            info: description["103-supply-a"],
            stages: [
                {symbol: "@103-supply", year: "1918", title: "103rd Supply Train", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "103-supply-b",
            label: "Company B",
            station: "Truck transport",
            group: "Supply companies",
            info: description["103-supply-a"],
            stages: [
                {symbol: "@103-supply", year: "1918", title: "103rd Supply Train", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "103-supply-c",
            label: "Company C",
            station: "Truck transport",
            group: "Supply companies",
            info: description["103-supply-a"],
            stages: [
                {symbol: "@103-supply", year: "1918", title: "103rd Supply Train", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "103-supply-d",
            label: "Company D",
            station: "Truck transport",
            group: "Supply companies",
            info: description["103-supply-a"],
            stages: [
                {symbol: "@103-supply", year: "1918", title: "103rd Supply Train", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "103-supply-e",
            label: "Company E",
            station: "Truck transport",
            group: "Supply companies",
            info: description["103-supply-a"],
            stages: [
                {symbol: "@103-supply", year: "1918", title: "103rd Supply Train", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "103-supply-f",
            label: "Company F",
            station: "Truck transport",
            group: "Supply companies",
            info: description["103-supply-a"],
            stages: [
                {symbol: "@103-supply", year: "1918", title: "103rd Supply Train", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[27], "Army lineage · Supply train headquarters"],
          [source[1], "Motor Supply Train · July 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "103-eng-train": {
        name: "103rd Engineer Train",
        origin: "1st Engineers",
        stages: [
          {symbol: "PA.48.eng.reg.1", year: "1917", title: "1st Engineers", sub: "Pennsylvania · Train detail", ref: source[1]},
          {symbol: "@103-eng-train", year: "1918", title: "103rd Engineer Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Engineer detail", "The 1st Pennsylvania Engineers furnished one officer and 16 enlisted men to form the 103rd Engineer Train. The War Department recorded this small detail separately from the engineer regiment."],
          ["Division trains", "The train transported engineer stores and equipment for the division. The 103rd Engineers retained their own two battalions."]
        ],
        caption: "",
        rows: [
          {
            id: "103-eng-train-train",
            label: "Engineer Train",
            station: "Division trains",
            group: "Wartime organization",
            info: description["103-eng-train-train"],
            history: "The initial engineer detail numbered 17 men from the 1st Pennsylvania Engineers. That figure describes the men transferred at reorganization.",
            stages: [
                {symbol: "PA.48.eng.reg.1", year: "1917", title: "1st Engineers", sub: "Pennsylvania · Train detail", ref: source[1]}
              ],
            ref: source[1]
          }
        ],
        related: ["103-eng"],
        links: [
          [source[1], "1st Engineers · 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"]
        ]
      },
      "103-san": {
        name: "103rd Sanitary Train",
        origin: "Sanitary Train",
        stages: [
          {symbol: "PA.48.med.unit", year: "1917", title: "Sanitary Train", sub: "Pennsylvania Guard", ref: source[1]},
          {symbol: "@103-san", year: "1918", title: "103rd Sanitary Train", sub: "Division trains", ref: source[0]}
        ],
        body: [
          ["Medical service", "Pennsylvania’s Sanitary Train became the 103rd. The Army medical history lists four ambulance companies and four field hospitals under the division’s train."],
          ["Two numbering sequences", "Each series ran from 109 through 112. An ambulance company and a field hospital could share a number while performing separate tasks in evacuation and treatment."],
          ["Ambulances and hospitals", "The sanitary train tables provide for one animal-drawn ambulance company and one animal-drawn field hospital. Ambulance Company 109 used animal transport. Field Hospital 109 illustrates the matching wagon unit. Its transport assignment is an estimate."]
        ],
        caption: "Rows beginning with the parent unit show the chain of command. Only named company or battery predecessors indicate an earlier designation.",
        rows: [
          {
            id: "103-san-amb-109",
            label: "Ambulance Co. 109",
            station: "103rd Sanitary Train",
            group: "Ambulance companies",
            info: description["103-san-amb-109"],
            stages: [
                {symbol: "@103-san", year: "1918", title: "103rd Sanitary Train", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "103-san-amb-110",
            label: "Ambulance Co. 110",
            station: "103rd Sanitary Train",
            group: "Ambulance companies",
            info: description["103-san-amb-110"],
            stages: [
                {symbol: "@103-san", year: "1918", title: "103rd Sanitary Train", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "103-san-amb-111",
            label: "Ambulance Co. 111",
            station: "103rd Sanitary Train",
            group: "Ambulance companies",
            info: description["103-san-amb-110"],
            stages: [
                {symbol: "@103-san", year: "1918", title: "103rd Sanitary Train", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "103-san-amb-112",
            label: "Ambulance Co. 112",
            station: "103rd Sanitary Train",
            group: "Ambulance companies",
            info: description["103-san-amb-110"],
            stages: [
                {symbol: "@103-san", year: "1918", title: "103rd Sanitary Train", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "103-hosp-fh-109",
            label: "Field Hospital 109",
            station: "103rd Sanitary Train",
            group: "Field hospitals",
            info: description["103-hosp-fh-109"],
            stages: [
                {symbol: "@103-san", year: "1918", title: "103rd Sanitary Train", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "103-hosp-fh-110",
            label: "Field Hospital 110",
            station: "103rd Sanitary Train",
            group: "Field hospitals",
            info: description["103-hosp-fh-110"],
            stages: [
                {symbol: "@103-san", year: "1918", title: "103rd Sanitary Train", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "103-hosp-fh-111",
            label: "Field Hospital 111",
            station: "103rd Sanitary Train",
            group: "Field hospitals",
            info: description["103-hosp-fh-110"],
            stages: [
                {symbol: "@103-san", year: "1918", title: "103rd Sanitary Train", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          },
          {
            id: "103-hosp-fh-112",
            label: "Field Hospital 112",
            station: "103rd Sanitary Train",
            group: "Field hospitals",
            info: description["103-hosp-fh-110"],
            stages: [
                {symbol: "@103-san", year: "1918", title: "103rd Sanitary Train", sub: "Parent unit · 28th Division", ref: source[0]}
              ],
            ref: source[8]
          }
        ],
        links: [
          [source[5], "Army Medical Department · 28th Division medical organization"],
          [source[1], "Sanitary Train · 1917"],
          [source[2], "Army War College · 28th Division chronology"],
          [source[0], "Army War College · Assigned units"],
          [source[8], "AEF organization tables · 1918"],
          [source[28], "Army Medical Department · Sanitary train organization, chapter IV"],
          [source[29], "Army Medical Department · Medical units of the 28th Division"]
        ]
      },
      "ord-shop": {
        name: "Mobile Ordnance Repair Shop",
        origin: "Mobile repair section",
        stages: [
          {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[30]},
          {symbol: "@ord-shop", year: "1918", title: "Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[30]}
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
                {symbol: "US.48.ord.unit", year: "26 June 1918", title: "Mobile repair section", sub: "AEF organization tables", ref: source[30]}
              ],
            ref: source[30]
          }
        ],
        links: [
          [source[0], "Army War College · Assigned units"],
          [source[2], "Army War College · Formation and movements"],
          [source[30], "AEF organization tables · 1918"]
        ]
      },
    }
  };
})();
