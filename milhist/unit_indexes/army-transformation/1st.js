// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=14",
    /* 1 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=17",
    /* 2 */ "https://archive.org/details/cu31924027817547/page/1/mode/2up",
    /* 3 */ "https://archive.org/details/cu31924027817547/page/11/mode/2up",
    /* 4 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 5 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter4/",
    /* 6 */ "https://www.asalives.org/ASAONLINE/1stinflo.htm",
    /* 7 */ "https://firstdivisionmuseum.org/about-the-1st-infantry-division/",
    /* 8 */ "https://www.1id.army.mil/",
    /* 9 */ "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/S%20PDF/signal-corps.pdf#page=384",
    /* 10 */ "https://www.1id.army.mil/Contact-Us/",
    /* 11 */ "https://archive.org/details/cu31924027817547/page/6/mode/2up",
    /* 12 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=18",
    /* 13 */ "https://www.army.mil/article/126677/duke_brigade_cases_colors_inactivates_at_fort_knox",
    /* 14 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle3.pdf#page=671",
    /* 15 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=380",
    /* 16 */ "https://www.army.mil/article/212587/this_day_in_history_3rd_brigade_combat_team_moves_to_fort_knox",
    /* 17 */ "https://www.officialmilitaryribbons.com/pdf/army_divisions_brigade_lineage_honors_pdf/Headquarters%20and%20Headquarters%20Company%2C%201st%20Brigade%20Combat%20Team%2C%201st%20Infantry%20Division.pdf#page=1",
    /* 18 */ "https://www.1id.army.mil/About-Us/Units/1st-Armored-Brigade-Combat-Team-1ABCT/",
    /* 19 */ "https://www.officialmilitaryribbons.com/pdf/army_divisions_brigade_lineage_honors_pdf/Headquarters%20and%20Headquarters%20Company%2C%201st%20Brigade%20Combat%20Team%2C%201st%20Infantry%20Division.pdf#page=2",
    /* 20 */ "https://16thinfassn.org/history/regimental-lineage/",
    /* 21 */ "https://16thinfassn.org/history/historical-galleries/world-war-i/",
    /* 22 */ "https://home.army.mil/riley/8517/6832/4952/Fort_Riley_Annual_Economic_Impact_Summary.pdf#page=6",
    /* 23 */ "https://16thinfassn.org/wp-content/uploads/2017/02/16th-Infantry-Station-List-2017-01-02.pdf#page=1",
    /* 24 */ "https://16thinfassn.org/wp-content/uploads/2017/02/16th-Infantry-Station-List-2017-01-02.pdf#page=3",
    /* 25 */ "https://upload.wikimedia.org/wikipedia/commons/9/94/History_of_the_First_division_during_the_world_war%2C_1917-1919_%28IA_cu31924027817547%29.pdf#page=158",
    /* 26 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/2d%20Battalion%2016th%20Infantry%20Regiment.pdf?ver=n3JpFI5poaFahk-l9YUQXw%3D%3D",
    /* 27 */ "https://upload.wikimedia.org/wikipedia/commons/9/94/History_of_the_First_division_during_the_world_war%2C_1917-1919_%28IA_cu31924027817547%29.pdf#page=72",
    /* 28 */ "https://upload.wikimedia.org/wikipedia/commons/9/94/History_of_the_First_division_during_the_world_war%2C_1917-1919_%28IA_cu31924027817547%29.pdf#page=38",
    /* 29 */ "https://www.armyupress.army.mil/Journals/Military-Review/MR-Book-Reviews/Jun-2018/Book-Review-008/",
    /* 30 */ "https://16thinfassn.org/wp-content/uploads/2017/02/16th-Infantry-Station-List-2017-01-02.pdf#page=5",
    /* 31 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=382",
    /* 32 */ "https://16thinfassn.org/history/evolution-of-the-regiment/16th-infantry-1917-1919/",
    /* 33 */ "https://16thinfassn.org/history/evolution-of-the-regiment/rocid-battle-group-1957/",
    /* 34 */ "https://upload.wikimedia.org/wikipedia/commons/9/94/History_of_the_First_division_during_the_world_war%2C_1917-1919_%28IA_cu31924027817547%29.pdf#page=42",
    /* 35 */ "https://www.3ad.org/unitpages.cfm?levelsDeep=2&subpage=5059",
    /* 36 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/1st%20Battalion%2018th%20Infantry%20Regiment.pdf?ver=szOzjL3seVUFyEDVIFDaqg%3D%3D",
    /* 37 */ "https://upload.wikimedia.org/wikipedia/commons/9/94/History_of_the_First_division_during_the_world_war%2C_1917-1919_%28IA_cu31924027817547%29.pdf#page=157",
    /* 38 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/2d%20Battalion%2018th%20Infantry%20Regiment.pdf?ver=W3B2cIYMgm-NfWDN5RusTQ%3D%3D",
    /* 39 */ "https://armyhistory.org/the-battle-of-cantigny/",
    /* 40 */ "https://www.3ad.org/unitpages.cfm?levelsDeep=2&subpage=5058",
    /* 41 */ "https://www.3ad.org/unitpages.cfm?subpage=5062",
    /* 42 */ "https://upload.wikimedia.org/wikipedia/commons/9/94/History_of_the_First_division_during_the_world_war%2C_1917-1919_%28IA_cu31924027817547%29.pdf#page=47",
    /* 43 */ "https://tradocfcoeccafcoepfwprod.blob.core.usgovcloudapi.net/fires-bulletin-archive/1920/JUL_AUG_1920/JUL_AUG_1920_FULL_EDITION.pdf#page=12",
    /* 44 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-3-1.pdf#page=61",
    /* 45 */ "https://history.army.mil/LinkClick.aspx?fileticket=SoF6qfrrqfk%3D&portalid=143#page=1",
    /* 46 */ "https://www.1id.army.mil/About-Us/Units/2nd-Armored-Brigade-Combat-Team-2ABCT/",
    /* 47 */ "https://history.army.mil/LinkClick.aspx?fileticket=SoF6qfrrqfk%3D&portalid=143#page=2",
    /* 48 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/26th%20Infantry%20Regiment.pdf?ver=Q5iXKhX6aKVwsJf7MM9s-Q%3D%3D",
    /* 49 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/1st%20Battalion%2026th%20Infantry%20Regiment.pdf?ver=K1epCsLz-xPsbvRRt8jERA%3D%3D#page=2",
    /* 50 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/1st%20Battalion%2026th%20Infantry%20Regiment.pdf?ver=K1epCsLz-xPsbvRRt8jERA%3D%3D",
    /* 51 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/2d%20Battalion%2026th%20Infantry%20Regiment.pdf?ver=aTh5gweYNzOYfcUJho20lw%3D%3D",
    /* 52 */ "https://www.army.mil/article/147248/blue_spaders_return",
    /* 53 */ "https://bangorhistory.org/files/original/a31e11219c556759e107b66e027a89b9dab2b89f.pdf#page=24",
    /* 54 */ "https://upload.wikimedia.org/wikipedia/commons/9/94/History_of_the_First_division_during_the_world_war%2C_1917-1919_%28IA_cu31924027817547%29.pdf#page=126",
    /* 55 */ "https://www.army.mil/medalofhonor/richardson/index.html",
    /* 56 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/1st%20Battalion%2028th%20Infantry%20Regiment.pdf?ver=huWhD2c0FCIYRjw33YyMjA%3D%3D",
    /* 57 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/2d%20Battalion%2028th%20Infantry%20Regiment.pdf",
    /* 58 */ "https://armyhistory.org/samuel-i-parker/",
    /* 59 */ "https://www.1id.army.mil/About-Us/Units/1st-Infantry-Division-Artillery-DIVARTY/",
    /* 60 */ "https://achh.army.mil/history/book-wwi-fieldoperations-combatdivs/",
    /* 61 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=150",
    /* 62 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle2.pdf#page=167",
    /* 63 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/FieldArtillery/1st%20Battalion%205th%20Field%20Artillery%20Regiment.pdf?ver=2sd41Ljm1fpmSNviM4KTMQ%3D%3D",
    /* 64 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=426",
    /* 65 */ "https://upload.wikimedia.org/wikipedia/commons/9/94/History_of_the_First_division_during_the_world_war%2C_1917-1919_%28IA_cu31924027817547%29.pdf#page=45",
    /* 66 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=436",
    /* 67 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=434",
    /* 68 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=438",
    /* 69 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=429",
    /* 70 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=440",
    /* 71 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=442",
    /* 72 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=391",
    /* 73 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=449",
    /* 74 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=447",
    /* 75 */ "https://www.41fab.army.mil/Units/1-6-Field-Artillery/",
    /* 76 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=452",
    /* 77 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=454",
    /* 78 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=456",
    /* 79 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=458",
    /* 80 */ "https://alfredgibbs.com/the-history-of-fort-riley-part-8/",
    /* 81 */ "https://www.sonsoflibertymuseum.org/docs/cmhPub_60-5.pdf#page=158",
    /* 82 */ "https://history.army.mil/portals/143/Images/Publications/catalog/70-128.pdf#page=34",
    /* 83 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle2.pdf#page=225",
    /* 84 */ "https://tradocfcoeccafcoepfwprod.blob.core.usgovcloudapi.net/fires-bulletin-archive/1928/JAN_FEB_1928/JAN_FEB_1928_FULL_EDITION.pdf#page=83",
    /* 85 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=464",
    /* 86 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=467",
    /* 87 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=470",
    /* 88 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=472",
    /* 89 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=474",
    /* 90 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=476",
    /* 91 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=478",
    /* 92 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=482",
    /* 93 */ "https://upload.wikimedia.org/wikipedia/commons/9/94/History_of_the_First_division_during_the_world_war%2C_1917-1919_%28IA_cu31924027817547%29.pdf#page=80",
    /* 94 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/Engineers/1st%20Engineer%20Battalion.pdf?ver=1uoAKrfXyMkjcvjn3EqPCg%3D%3D",
    /* 95 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/Engineers/1st%20Engineer%20Battalion.pdf?ver=1uoAKrfXyMkjcvjn3EqPCg%3D%3D#page=2",
    /* 96 */ "https://upload.wikimedia.org/wikipedia/commons/9/94/History_of_the_First_division_during_the_world_war%2C_1917-1919_%28IA_cu31924027817547%29.pdf#page=60",
    /* 97 */ "https://www.worldwar1centennial.org/images/official-bulletin/pdf/19-03/3-571-march-26-1919-ww1-official-bulletin.pdf#page=26",
    /* 98 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle3.pdf#page=482",
    /* 99 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle3.pdf#page=562",
    /* 100 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/Engineers/27th%20Engineer%20Battalion.pdf?ver=6fvU4wjX7jUsIS1ToTXpWQ%3D%3D",
    /* 101 */ "https://sc-museum.github.io/lineage/0121scbn.htm",
    /* 102 */ "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/S%20PDF/signal-corps.pdf#page=383",
    /* 103 */ "https://signaleer.wordpress.com/2006/06/02/oldest-us-signal-battalion-stands-down/",
    /* 104 */ "https://archive.org/details/cu31924027817547/page/10/mode/2up",
    /* 105 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=15",
    /* 106 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
    /* 107 */ "https://upload.wikimedia.org/wikipedia/commons/9/94/History_of_the_First_division_during_the_world_war%2C_1917-1919_%28IA_cu31924027817547%29.pdf#page=46",
    /* 108 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 109 */ "https://www.globalsecurity.org/military/agency/army/1mp-co.htm",
    /* 110 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle2.pdf#page=419",
    /* 111 */ "https://history.army.mil/Portals/143/Images/Publications/catalog/23-18.pdf#page=220",
    /* 112 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle4.pdf#page=35",
    /* 113 */ "https://upload.wikimedia.org/wikipedia/commons/9/94/History_of_the_First_division_during_the_world_war%2C_1917-1919_%28IA_cu31924027817547%29.pdf#page=48",
    /* 114 */ "https://upload.wikimedia.org/wikipedia/commons/9/94/History_of_the_First_division_during_the_world_war%2C_1917-1919_%28IA_cu31924027817547%29.pdf#page=49",
    /* 115 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-combatdivs/",
    /* 116 */ "https://achh.army.mil/history/unitpages-units-1st/",
    /* 117 */ "https://home.army.mil/hood/units-tenants/15th-Corps-Finance-Battalion/1st-med-brigade-history",
    /* 118 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter9/",
    /* 119 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/OrdnanceMaintenance/1st%20Maintenance%20Company.pdf?ver=Tx1ihz1duFnVYOVEWgT7Aw%3D%3D",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "1-16-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four Chauchats.",
    "16-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "16-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "16-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-5-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "5-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "5-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-6-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "1-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "1-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-1-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "2-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "2-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "2-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "1-mp-1": "At Soissons the 1st Military Police Company directed traffic and gathered stragglers. The mounted details are illustrative.",
    "1-mp-2": "At Soissons the 2nd Military Police Company escorted prisoners. The mounted details are illustrative.",
    "1-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "1-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "1-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "1-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "1-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "1-san-amb-2": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "1-san-amb-3": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "1-hosp-fh-2": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "1-hosp-fh-3": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "1-ord-shop": "Attached to the ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 1,
    name: "1st Division",
    subtitle: "The Big Red One   ·   World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "1st Infantry Brigade", ["16-inf", "18-inf", "2-mg"]],
        ["brigade-2", "2nd Infantry Brigade", ["26-inf", "28-inf", "3-mg"]],
        ["artillery", "1st Field Artillery Brigade", ["5-fa", "6-fa", "7-fa", "1-mortar"]],
        ["troop-title", "Division troops", ["1-mg", "1-eng", "2-sig"]],
        ["trains", "Division trains", ["1-mp", "1-ammo", "1-supply", "1-eng-train", "1-san", "1-ord-shop"]]
      ],
    nav: ["Headquarters", "1st Brigade", "2nd Brigade", "1st Field Artillery", "Division troops", "Trains"],
    notes: [
        "The Army assembled the 1st Expeditionary Division from Regular Army units in 1917. Most of the first contingent came from posts along the Mexican border. The cards follow the assigned organization in 1918. Temporary reinforcements appear in the Army’s order of battle.",
        "A company can predate its regiment. The first card may identify one contributing branch. The records distinguish changes of designation, transfers of personnel and later associations reported in unit histories. When the records identify only the parent unit, the row starts with that unit. A dotted divider marks a possible match or a reused letter.",
        "The diagrams illustrate authorized organization. Personnel, vehicles and weapons in the field could differ. The unit notes identify known differences. The markers use modern military symbols. The new cards use period U.S. star counts. The original unit index markers retain their existing flags and insignia."
      ],
    base: [
        [source[0], "Army War College · Division organization"],
        [source[1], "Assembly and Atlantic crossings"],
        [source[2], "Society of the First Division · Origins"],
        [source[3], "Formation of the headquarters troop"],
        [source[4], "Army · 1918 organization tables"],
        [source[5], "Army Medical Department · France"],
        [source[6], "Headquarters lineage records"],
        [source[7], "First Division Museum"],
        [source[8], "1st Infantry Division today"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/1st-infantry.svg",
    markers: {
      "1-1-eng": "../US%20Divisions/1918/1ID/units/1-1-eng.png",
      "2-1-eng": "../US%20Divisions/1918/1ID/units/2-1-eng.png",
      "hq": "../US%20Divisions/BLU%201ID%20short%20v1.png",
      "brigade-1": "../US%20Infantry%20Brigades/WWI%20Brigades/BLU%20USA%201%20IN%20BDE%201ID%201918.png",
      "16-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2016%20IN%20RGT.png",
      "1-16-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2016%20IN%20RGT.png",
      "2-16-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2016%20IN%20RGT.png",
      "3-16-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2016%20IN%20RGT.png",
      "18-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2018%20IN%20RGT.png",
      "1-18-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2018%20IN%20RGT.png",
      "2-18-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2018%20IN%20RGT.png",
      "3-18-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2018%20IN%20RGT.png",
      "2-mg": "../US%20Machine%20Gun%20Battalions/BLU%20USA%202%20MG%20BN%201ID%201918.png",
      "brigade-2": "../US%20Infantry%20Brigades/WWI%20Brigades/BLU%20USA%202%20IN%20BDE%201ID%201918.png",
      "26-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2026%20IN%20RGT.png",
      "1-26-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2026%20IN%20RGT.png",
      "2-26-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2026%20IN%20RGT.png",
      "3-26-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2026%20IN%20RGT.png",
      "28-inf": "../US%20Infantry%20Regiments/images/BLU%20USA%2028%20IN%20RGT.png",
      "1-28-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%2028%20IN%20RGT.png",
      "2-28-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%2028%20IN%20RGT.png",
      "3-28-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%2028%20IN%20RGT.png",
      "3-mg": "../US%20Machine%20Gun%20Battalions/BLU%20USA%203%20MG%20BN%201ID%201918.png",
      "artillery": "../US%20Artillery%20Brigades/BLU%20USA%201%20FA%20BDE%201ID%201918.png",
      "7-fa": "../US%20Artillery%20Regiments/BLU%20USA%207%20FA%20RGT.png",
      "1-7-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%201%20BN%207%20FA%20RGT.png",
      "2-7-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%202%20BN%207%20FA%20RGT.png",
      "6-fa": "../US%20Artillery%20Regiments/BLU%20USA%206%20FA%20RGT.png",
      "1-6-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%201%20BN%206%20FA%20RGT.png",
      "2-6-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%202%20BN%206%20FA%20RGT.png",
      "5-fa": "../US%20Artillery%20Regiments/BLU%20USA%205%20FA%20RGT.png",
      "1-5-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%201%20BN%205%20FA%20RGT.png",
      "2-5-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%202%20BN%205%20FA%20RGT.png",
      "3-5-fa": "../US%20Artillery%20Regiments/battalions/BLU%20USA%203%20BN%205%20FA%20RGT.png",
      "1-mortar": "../US%20Mortar%20Batteries/BLU%20USA%201%20MORT%20BTY%201ID%201918.png",
      "trains": "../US%20Sustainment%20Brigades/BLU%20SB-1ID%20short%20v1.png",
      "1-mp": "../US%20Sustainment%20Brigades/BLU%20USA%201%20TRAIN%20HQ%20and%20MP%20CO%201918.png",
      "1-ammo": "../US%20Sustainment%20Brigades/BLU%20USA%201%20AMMO%20TRAIN%201918.png",
      "1-supply": "../US%20Sustainment%20Brigades/BLU%20USA%201%20SPT%20TRAIN%201918.png",
      "1-eng-train": "../US%20Sustainment%20Brigades/BLU%20USA%201%20ENG%20TRAIN%201918.png",
      "1-san": "../US%20Sustainment%20Brigades/BLU-USA-1-SANITARY-BN-1918.png",
      "troop-title": "../US%20Special%20Troops/BLU%20USA%20HQ%20TROOPS%20BDE%201ID%201918.png",
      "1-mg": "../US%20Machine%20Gun%20Battalions/BLU%20USA%201%20MG%20BN%201ID%201918.png",
      "1-eng": "../US%20Engineer%20Regiments/BLU%201%20ENG%20RGT.png",
      "2-sig": "../US%20Signal%20Battalions/BLU%20USA%202%20SIG%20BN%201918.png",
      "hq-troop": "../US%20C2%20Units/BLU%20USA%20HQ%20CO%201ID%201918.png"
    },
    entries: {
      "hq": {
        name: "1st Division",
        origin: "Regular Army · New York City",
        stages: [
          {symbol: "US.48.hq.div.1", year: "8 June 1917", title: "1st Expeditionary Division", sub: "New York City · Regular Army", ref: source[6]},
          {symbol: "@hq", year: "6 July 1917", title: "1st Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "US.48.inf.div.1", year: "1 Aug 1942", title: "1st Infantry Division", sub: "Wartime redesignation", ref: source[9]},
          {symbol: "US.50.inf.div.1", year: "Today", title: "1st Infantry Division", sub: "Fort Riley · Kansas", ref: source[10]}
        ],
        body: [
          ["24 May – 8 June 1917", "The War Department ordered a Regular Army division for France. Brig. Gen. William L. Sibert took command in New York on 8 June. Four infantry regiments came from posts along the Mexican border. Artillery, engineers, signal troops and medical units followed in several convoys."],
          ["June–July 1917", "Division headquarters sailed on 14 June. The first convoy reached Saint-Nazaire on 26 June. The Army shortened the division’s name on 6 July. Headquarters moved to the training area around Gondrecourt."],
          ["1918 · Two infantry brigades", "Each brigade commanded two infantry regiments and a machine gun battalion. A third machine gun battalion served directly under division headquarters. On 28 May the 28th Infantry took Cantigny. The division later fought at Soissons, Saint-Mihiel and in the Meuse-Argonne."],
          ["1939 onward", "The Army removed the two infantry brigade headquarters from the division in 1939. The division took the name 1st Infantry Division in 1942. In 1960 its headquarters became Headquarters and Headquarters Company. The former headquarters company followed a separate path through the 3rd Brigade."]
        ],
        rows: [],
        links: [
          [source[6], "Division and headquarters company lineages"],
          [source[1], "Assembly and overseas movement"],
          [source[11], "Original stations"],
          [source[0], "1918 organization"],
          [source[12], "Cantigny"],
          [source[9], "Army lineage · Division name changes"],
          [source[7], "First Division Museum"],
          [source[10], "Fort Riley headquarters"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "Detachments from four Regular Army infantry regiments",
        stages: [
          {symbol: "US.48.hq.co.HQ.1", year: "8 June 1917", title: "Headquarters Troop", sub: "1st Expeditionary Division", ref: source[6]},
          {symbol: "@hq-troop", year: "14 July 1917", title: "Headquarters Troop", sub: "Saint-Nazaire · France", ref: source[3]},
          {symbol: "US.48.hq.co.HQ.1", year: "1 Aug 1942", title: "Headquarters Company", sub: "1st Infantry Division", ref: source[6]},
          {symbol: "US.50.inf.bde.3.1", year: "1964–2014", title: "3rd Brigade", sub: "Duke Brigade · Inactive", ref: source[13]}
        ],
        body: [
          ["1917 · New York and France", "The lineage record dates the troop’s organization to 8 June in New York. The division’s account describes the assembly of its men at Saint-Nazaire on 14 July. The 16th, 18th, 26th and 28th Infantry all supplied detachments."],
          ["1921–42", "On 13 February 1921 the troop became the headquarters element of the combined Headquarters and Military Police Company at Camp Dix. The military police platoon had its own lineage. The headquarters element became Headquarters Company, 1st Infantry Division, on 1 August 1942."],
          ["1960–75", "The Army disbanded this company at Fort Riley on 20 April 1960. On 23 October 1963 it reconstituted the unit as headquarters and headquarters company of the 3rd Brigade. It activated at Fort Riley on 2 January 1964 and took the title 1st Infantry Division Forward in 1975."],
          ["The Duke Brigade", "The later 3rd Brigade Combat Team moved to Fort Knox in 2009. It cased its colors there on 21 May 2014. The 1st Division had only two infantry brigades during World War I."]
        ],
        branch: {title: "From the headquarters troop to the Duke Brigade", note: "The troop’s personnel history continues through the earlier headquarters company. The division command has a separate record.", stages: [{symbol: "US.48.hq.co.HQ.1", year: "13 Feb 1921", title: "HQ and MP Company", sub: "Headquarters element · Camp Dix", ref: source[14]}, {symbol: "US.48.hq.co.HQ.1", year: "1 Aug 1942", title: "Headquarters Company", sub: "1st Infantry Division", ref: source[6]}, {symbol: "US.50.hq.bde.3.1", year: "2 Jan 1964", title: "3rd Brigade HQ", sub: "Fort Riley · Kansas", ref: source[6]}, {symbol: "US.50.inf.bde.3.1", year: "21 May 2014", title: "3rd Brigade Combat Team", sub: "Inactivated · Fort Knox", ref: source[13]}], extra: "The four infantry regiments below supplied personnel in 1917. Each regiment retained its own identity."},
        rows: [
          {
            id: "hq-troop-troop",
            label: "HQ Troop",
            station: "Division headquarters",
            group: "Headquarters troop",
            stages: [
                {symbol: "US.48.inf.unit", year: "June 1917", title: "Infantry detachments", sub: "16th, 18th, 26th and 28th Infantry", ref: source[3]},
                {symbol: "US.48.hq.co.HQ.1", year: "14 July 1917", title: "Headquarters Troop", sub: "Saint-Nazaire · France", ref: source[3]}
              ],
            history: "The assembled troop accompanied headquarters to the Gondrecourt training area.",
            info: description["hq-troop-troop"],
            ref: source[15]
          }
        ],
        related: ["16-inf", "18-inf", "26-inf", "28-inf"],
        links: [
          [source[3], "Division history · The four detachments"],
          [source[6], "Headquarters troop and 3rd Brigade lineage"],
          [source[14], "Camp Dix · Special Troops"],
          [source[15], "Authorized troop organization"],
          [source[16], "Fort Knox · Brigade move"],
          [source[13], "Army · Inactivation"]
        ]
      },
      "brigade-1": {
        name: "1st Infantry Brigade",
        origin: "Regular Army · 16th and 18th Infantry",
        stages: [
          {symbol: "US.48.hq.bde.1.1", year: "8 June 1917", title: "1st Brigade HQ", sub: "New York City · Regular Army", ref: source[17]},
          {symbol: "@brigade-1", year: "1917–18", title: "1st Infantry Brigade", sub: "16th and 18th Infantry", ref: source[0]},
          {symbol: "US.48.abn.bde.1", year: "1943–44", title: "1st Airborne Infantry Brigade", sub: "Headquarters branch", ref: source[17]},
          {symbol: "US.50.mech.bde.1.1", year: "Today", title: "1st Armored Brigade Combat Team", sub: "Devil Brigade · Fort Riley", ref: source[18]}
        ],
        body: [
          ["June 1917", "The Army constituted the headquarters on 24 May and organized it on 8 June in New York. The Army War College dates the grouping of the 16th and 18th Infantry under the brigade to 9 June. The regiments had come from Fort Bliss, Texas, and Douglas, Arizona."],
          ["1917–18", "The 2nd Machine Gun Battalion joined the two infantry regiments. Its companies came from the 16th and 18th. The regimental and machine gun records track the transfers separately."],
          ["1921–44", "The brigade gained a headquarters company in April 1921. The Army disbanded the headquarters on 11 October 1939. It returned in July 1943 as an airborne brigade headquarters at Camp Meade, South Dakota, and disbanded in North Carolina on 27 January 1944."],
          ["1958 onward", "The Army activated the 1st Infantry Brigade at Fort Benning in July 1958. After a break in 1962 it returned to the 1st Infantry Division at Fort Riley in January 1964. The headquarters became a brigade combat team headquarters in 2009. Its former headquarters company then had a separate lineage."]
        ],
        rows: [],
        links: [
          [source[17], "Army certificate · 1917–58"],
          [source[19], "Army certificate · 1962 onward"],
          [source[1], "Brigade assembly"],
          [source[11], "Border posts"],
          [source[0], "Assigned units"],
          [source[18], "Fort Riley · Devil Brigade"]
        ]
      },
      "16-inf": {
        name: "16th Infantry",
        origin: "11th and 34th Infantry · Regular Army",
        stages: [
          {symbol: "US.34.inf.bn.1.11", year: "1861–62", title: "1st Battalion", sub: "11th Infantry · Massachusetts and Maryland", ref: source[20]},
          {symbol: "US.37.inf.reg.16", year: "1869", title: "16th Infantry", sub: "11th and 34th consolidated", ref: source[20]},
          {symbol: "@16-inf", year: "1917–18", title: "16th Infantry", sub: "1st Infantry Brigade", ref: source[21]},
          {symbol: "US.50.inf.bn.1.16", year: "Fort Riley · Kansas", title: "1st Battalion, 16th Infantry", sub: "1st Armored Brigade Combat Team", ref: source[22]}
        ],
        body: [
          ["1861–69", "The Army created the 1st Battalion, 11th Infantry on 3 May 1861. It organized at Fort Independence and Perryville and became the 11th Infantry in 1866. The other branch, the 3rd Battalion of the old 16th, became the 34th. Between 28 March and 6 April 1869 the two regiments combined under the number 16."],
          ["1898–1917", "Companies L and M joined at Camp Wikoff in September 1898. After the Mexican expedition the regiment returned to El Paso. It joined the 1st Expeditionary Division on 8 June 1917 and landed at Saint-Nazaire on 26 June."],
          ["France", "The 2nd Battalion held the line near Bathelémont when a German patrol raided Company F’s trenches on 3 November. On 29 December the regiment sent D and H to the 2nd Machine Gun Battalion. The 1918 rifle positions reuse both letters."],
          ["1957 onward", "Company A expanded into the 1st Battle Group on 15 February 1957. The regiment became a parent organization. The Army carried B forward as the 2nd Battle Group headquarters and activated its 2nd Battalion successor in 1963. Fort Riley lists the 1st Battalion in its 1st Armored Brigade Combat Team."]
        ],
        caption: "The original D and H machine gun companies transferred to the 2nd Machine Gun Battalion. Dotted dividers show where the regiment reused those letters for rifle companies. A card headed by a regiment or battalion gives the parent unit’s history. Earlier company letters mark documented appearances. Open the 1918 diagram for transfers and later changes of designation.",
        rows: [
          {
            id: "1-16-a",
            label: "Company A",
            station: "1st Battalion · assault at Soissons",
            group: "1st Battalion",
            stages: [
                {symbol: "US.34.inf.co.A.11", year: "Aug 1861", title: "Company A · 11th", sub: "Fort Independence · MA", ref: source[23]},
                {symbol: "US.37.inf.co.A.16", year: "1869–71", title: "Company A · 16th", sub: "Natchez · Mississippi", ref: source[24]}
              ],
            history: "The station list records this letter in the 1st Battalion, 11th Infantry at Fort Independence. The regimental station list places A at Natchez after the 1869 consolidation. In 1957 the Army formed the 1st Battle Group from Company A. At Soissons on 18 July 1918 the 1st Battalion held the assault position with the regimental machine gun company.",
            info: description["1-16-a"],
            ref: source[25]
          },
          {
            id: "1-16-b",
            label: "Company B",
            station: "1st Battalion · assault at Soissons",
            group: "1st Battalion",
            stages: [
                {symbol: "US.34.inf.co.B.11", year: "Sept 1861", title: "Company B · 11th", sub: "Fort Independence · 1st Bn", ref: source[26]},
                {symbol: "US.37.inf.co.B.16", year: "31 Mar 1869", title: "Company B · 16th", sub: "Jackson · Mississippi", ref: source[26]}
              ],
            history: "In 1866 B became a company of the reorganized 11th. On 31 March 1869 it combined with B of the 34th and took the designation B of the 16th. The company served at Jackson. Its successor became the 2nd Battle Group headquarters in 1957. At Soissons on 18 July 1918 the 1st Battalion held the assault position with the regimental machine gun company.",
            info: description["1-16-a"],
            ref: source[25]
          },
          {
            id: "1-16-c",
            label: "Company C",
            station: "1st Battalion · assault at Soissons",
            group: "1st Battalion",
            stages: [
                {symbol: "US.34.inf.co.C.11", year: "15 Feb 1862", title: "Company C · 11th", sub: "Perryville · MD", ref: source[23]},
                {symbol: "US.37.inf.co.C.16", year: "1869–71", title: "Company C · 16th", sub: "Vicksburg · Mississippi", ref: source[24]}
              ],
            history: "The station list records this letter in the 1st Battalion, 11th Infantry at Perryville. The regimental station list places C at Vicksburg after the 1869 consolidation. At Soissons on 18 July 1918 the 1st Battalion held the assault position with the regimental machine gun company.",
            info: description["1-16-a"],
            ref: source[25]
          },
          {
            id: "1-16-d",
            label: "Company D",
            station: "1st Battalion · Letter reused",
            group: "1st Battalion",
            stages: [
                {symbol: "US.34.inf.co.D.11", year: "Aug 1861", title: "Company D · 11th", sub: "Fort Independence · MA", ref: source[23]},
                {symbol: "US.37.inf.co.D.16", year: "1869–71", title: "Company D · 16th", sub: "Grenada · Mississippi", ref: source[24]}
              ],
            history: "The station list records this letter in the 1st Battalion, 11th Infantry at Fort Independence. The regimental station list places D at Grenada after the 1869 consolidation. The earlier machine gun company bearing this letter went to the 2nd Machine Gun Battalion on 29 December 1917. The rifle diagram shows the reused letter. At Soissons on 18 July 1918 the 1st Battalion held the assault position with the regimental machine gun company.",
            comparison: true,
            breakAtEnd: true,
            info: description["1-16-a"],
            ref: source[27]
          },
          {
            id: "2-16-e",
            label: "Company E",
            station: "2nd Battalion · support at Soissons",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.34.inf.co.E.11", year: "15 Feb 1862", title: "Company E · 11th", sub: "Perryville · MD", ref: source[23]},
                {symbol: "US.37.inf.co.E.16", year: "1869–71", title: "Company E · 16th", sub: "Jackson · Mississippi", ref: source[24]}
              ],
            history: "The station list records this letter in the 1st Battalion, 11th Infantry at Perryville. The regimental station list places E at Jackson after the 1869 consolidation. At Soissons on 18 July 1918 the 2nd Battalion held the support position with Company A of the 2nd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[25]
          },
          {
            id: "2-16-f",
            label: "Company F",
            station: "2nd Battalion · support at Soissons",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.37.inf.co.F.16", year: "1869–71", title: "Company F · 16th", sub: "Vicksburg · Mississippi", ref: source[24]},
                {symbol: "US.48.inf.reg.16", year: "June 1917", title: "16th Infantry", sub: "Fort Bliss · Texas", ref: source[28]}
              ],
            history: "The regimental station list places F at Vicksburg after the 1869 consolidation. During training near Bathelémont on 3 November 1917, the company lost three killed, eleven wounded and eleven captured. At Soissons on 18 July 1918 the 2nd Battalion held the support position with Company A of the 2nd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[29]
          },
          {
            id: "2-16-g",
            label: "Company G",
            station: "2nd Battalion · support at Soissons",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.34.inf.co.G.11", year: "Aug 1861", title: "Company G · 11th", sub: "Fort Independence · MA", ref: source[23]},
                {symbol: "US.37.inf.co.G.16", year: "1869–71", title: "Company G · 16th", sub: "Jackson · Mississippi", ref: source[24]}
              ],
            history: "The station list records this letter in the 1st Battalion, 11th Infantry at Fort Independence. The regimental station list places G at Jackson after the 1869 consolidation. At Soissons on 18 July 1918 the 2nd Battalion held the support position with Company A of the 2nd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[25]
          },
          {
            id: "2-16-h",
            label: "Company H",
            station: "2nd Battalion · Letter reused",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.37.inf.co.H.16", year: "1869–71", title: "Company H · 16th", sub: "Lauderdale · Mississippi", ref: source[24]},
                {symbol: "US.48.inf.reg.16", year: "June 1917", title: "16th Infantry", sub: "Fort Bliss · Texas", ref: source[28]}
              ],
            history: "The regimental station list places H at Lauderdale after the 1869 consolidation. The earlier machine gun company bearing this letter went to the 2nd Machine Gun Battalion on 29 December 1917. The rifle diagram shows the reused letter. At Soissons on 18 July 1918 the 2nd Battalion held the support position with Company A of the 2nd Machine Gun Battalion.",
            comparison: true,
            breakAtEnd: true,
            info: description["1-16-a"],
            ref: source[27]
          },
          {
            id: "3-16-i",
            label: "Company I",
            station: "3rd Battalion · reserve at Soissons",
            group: "3rd Battalion",
            stages: [
                {symbol: "US.37.inf.co.I.16", year: "1869–71", title: "Company I · 16th", sub: "Grenada · Mississippi", ref: source[24]},
                {symbol: "US.48.inf.reg.16", year: "June 1917", title: "16th Infantry", sub: "Fort Bliss · Texas", ref: source[28]}
              ],
            history: "The regimental station list places I at Grenada after the 1869 consolidation. At Soissons on 18 July 1918 the 3rd Battalion held the reserve position with Company B of the 2nd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[25]
          },
          {
            id: "3-16-k",
            label: "Company K",
            station: "3rd Battalion · reserve at Soissons",
            group: "3rd Battalion",
            stages: [
                {symbol: "US.37.inf.co.K.16", year: "1869–71", title: "Company K · 16th", sub: "Corinth · Mississippi", ref: source[24]},
                {symbol: "US.48.inf.reg.16", year: "June 1917", title: "16th Infantry", sub: "Fort Bliss · Texas", ref: source[28]}
              ],
            history: "The regimental station list places K at Corinth after the 1869 consolidation. At Soissons on 18 July 1918 the 3rd Battalion held the reserve position with Company B of the 2nd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[25]
          },
          {
            id: "3-16-l",
            label: "Company L",
            station: "3rd Battalion · reserve at Soissons",
            group: "3rd Battalion",
            stages: [
                {symbol: "US.45.inf.co.L.16", year: "13–14 Sept 1898", title: "Company L · 16th", sub: "Camp Wikoff · New York", ref: source[30]},
                {symbol: "US.48.inf.reg.16", year: "June 1917", title: "16th Infantry", sub: "Fort Bliss · Texas", ref: source[28]}
              ],
            history: "The 16th added L and M at Camp Wikoff on Long Island after the Santiago campaign. At Soissons on 18 July 1918 the 3rd Battalion held the reserve position with Company B of the 2nd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[25]
          },
          {
            id: "3-16-m",
            label: "Company M",
            station: "3rd Battalion · reserve at Soissons",
            group: "3rd Battalion",
            stages: [
                {symbol: "US.45.inf.co.M.16", year: "13–14 Sept 1898", title: "Company M · 16th", sub: "Camp Wikoff · New York", ref: source[30]},
                {symbol: "US.48.inf.reg.16", year: "June 1917", title: "16th Infantry", sub: "Fort Bliss · Texas", ref: source[28]}
              ],
            history: "The 16th added L and M at Camp Wikoff on Long Island after the Santiago campaign. At Soissons on 18 July 1918 the 3rd Battalion held the reserve position with Company B of the 2nd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[25]
          },
          {
            id: "16-inf-hq",
            label: "HQ Company",
            station: "Regimental troops",
            group: "Regimental companies",
            stages: [
                {symbol: "US.48.inf.reg.16", year: "June 1917", title: "16th Infantry", sub: "Fort Bliss · Texas", ref: source[28]}
              ],
            history: "The chart shows the 1918 regimental headquarters company. The earlier marker identifies the parent regiment at its departure station.",
            info: description["16-inf-hq"],
            ref: source[31]
          },
          {
            id: "16-inf-mg",
            label: "Machine Gun Company",
            station: "1st Battalion at Soissons",
            group: "Regimental companies",
            stages: [
                {symbol: "US.48.inf.reg.16", year: "June 1917", title: "16th Infantry", sub: "Fort Bliss · Texas", ref: source[28]}
              ],
            history: "The chart shows the 1918 regimental machine gun company. The earlier marker identifies the parent regiment at its departure station. It supported the 1st Battalion at Soissons. The two other machine gun companies, D and H, had already transferred to the 2nd Machine Gun Battalion.",
            info: description["16-inf-mg"],
            ref: source[25]
          },
          {
            id: "16-inf-supply",
            label: "Supply Company",
            station: "Regimental troops",
            group: "Regimental companies",
            stages: [
                {symbol: "US.48.inf.reg.16", year: "June 1917", title: "16th Infantry", sub: "Fort Bliss · Texas", ref: source[28]}
              ],
            history: "The chart shows the 1918 regimental supply company. The earlier marker identifies the parent regiment at its departure station. The wartime organization made the supply company a permanent element. Horse transport worked alongside motor vehicles.",
            info: description["16-inf-supply"],
            ref: source[32]
          }
        ],
        related: ["2-mg", "18-inf", "hq-troop"],
        links: [
          [source[20], "Association · Two parent regiments"],
          [source[23], "First companies"],
          [source[24], "1869 company stations"],
          [source[30], "Companies L and M"],
          [source[21], "Regiment in France"],
          [source[29], "Company F in November 1917"],
          [source[32], "Wartime organization"],
          [source[33], "Company A in 1957"],
          [source[26], "Army · Company B"],
          [source[22], "Fort Riley roster"],
          [source[28], "Division history · Border stations"],
          [source[34], "Landing at Saint-Nazaire"],
          [source[27], "Machine gun transfers"],
          [source[25], "Battalions at Soissons"],
          [source[31], "1918 organization tables"]
        ]
      },
      "18-inf": {
        name: "18th Infantry",
        origin: "1st Battalion, 18th Infantry and 25th Infantry",
        stages: [
          {symbol: "US.34.inf.bn.1.18", year: "22 July 1861", title: "1st Battalion", sub: "18th Infantry · Camp Thomas, Ohio", ref: source[35]},
          {symbol: "US.37.inf.reg.18", year: "28 Apr 1869", title: "18th Infantry", sub: "Consolidation at Atlanta", ref: source[35]},
          {symbol: "@18-inf", year: "1917–18", title: "18th Infantry", sub: "1st Infantry Brigade", ref: source[28]},
          {symbol: "US.50.inf.bn.1.18", year: "Fort Riley · Kansas", title: "1st Battalion, 18th Infantry", sub: "2nd Armored Brigade Combat Team", ref: source[22]}
        ],
        body: [
          ["1861–69", "The 1st Battalion became the 18th Infantry in 1866. The other two battalions became the 27th and 36th. The 18th moved from the Plains to Atlanta in 1869 and absorbed the 25th Infantry, itself descended from the 2nd Battalion of the old 16th Infantry."],
          ["1917", "The regiment came from Douglas, Arizona. It joined the 1st Expeditionary Division on 8 June and disembarked at Saint-Nazaire on 30 June. Companies H and M joined the 2nd Machine Gun Battalion on 29 December. Their letters reappear on the 1918 rifle chart."],
          ["1918", "Companies C and F reinforced the 28th at Cantigny. At Soissons the 3rd Battalion led the regiment, followed by the 1st and 2nd. The regimental machine gun company supported the 1st Battalion."],
          ["1957 onward", "The Army turned A and B into battle group headquarters in 1957. They later carried the 1st and 2nd Battalion lines. The 1st Battalion served with the 24th Infantry Division before rejoining the 1st Division in 1996. Fort Riley lists it with the 2nd Armored Brigade Combat Team."]
        ],
        caption: "The original H and M machine gun companies transferred to the 2nd Machine Gun Battalion. Dotted dividers show where the regiment reused those letters for rifle companies. A card headed by a regiment or battalion gives the parent unit’s history. Earlier company letters mark documented appearances. Open the 1918 diagram for transfers and later changes of designation.",
        rows: [
          {
            id: "1-18-a",
            label: "Company A",
            station: "1st Battalion · support at Soissons",
            group: "1st Battalion",
            stages: [
                {symbol: "US.34.inf.co.B.18", year: "17 Sept 1861", title: "B · 2nd Battalion", sub: "18th Infantry · Camp Thomas", ref: source[36]},
                {symbol: "US.34.inf.co.A.18", year: "19 Oct 1861", title: "A · 1st Battalion", sub: "18th Infantry · Camp Thomas", ref: source[36]}
              ],
            history: "On 20 September B of the 2nd became H of the 1st. It changed to A on 19 October. Company A of the reorganized 18th absorbed E of the 25th in April 1869. Its line became the 1st Battle Group headquarters in 1957. At Soissons on 18 July 1918 the 1st Battalion held the support position with the regimental machine gun company.",
            info: description["1-16-a"],
            ref: source[37]
          },
          {
            id: "1-18-b",
            label: "Company B",
            station: "1st Battalion · support at Soissons",
            group: "1st Battalion",
            stages: [
                {symbol: "US.34.inf.co.B.18", year: "9 Sept 1861", title: "Company B · 18th", sub: "Camp Thomas · Ohio", ref: source[38]},
                {symbol: "US.48.inf.reg.18", year: "June 1917", title: "18th Infantry", sub: "Douglas · Arizona", ref: source[28]}
              ],
            history: "Company B of the 1st Battalion became B of the reorganized regiment in 1866 and absorbed F of the 25th in 1869. Its later headquarters line became the 2nd Battalion in 1964. At Soissons on 18 July 1918 the 1st Battalion held the support position with the regimental machine gun company.",
            info: description["1-16-a"],
            ref: source[37]
          },
          {
            id: "1-18-c",
            label: "Company C",
            station: "1st Battalion · support at Soissons",
            group: "1st Battalion",
            stages: [
                {symbol: "US.38.inf.co.C.18", year: "Nov 1877", title: "Company C · 18th", sub: "McPherson Barracks · GA", ref: source[35]},
                {symbol: "US.48.inf.reg.18", year: "June 1917", title: "18th Infantry", sub: "Douglas · Arizona", ref: source[28]}
              ],
            history: "The regiment’s account places Company C at McPherson Barracks, GA in November 1877. The company reinforced the 28th Infantry at Cantigny in May 1918. At Soissons on 18 July 1918 the 1st Battalion held the support position with the regimental machine gun company.",
            info: description["1-16-a"],
            ref: source[39]
          },
          {
            id: "1-18-d",
            label: "Company D",
            station: "1st Battalion · support at Soissons",
            group: "1st Battalion",
            stages: [
                {symbol: "US.34.inf.co.D.18", year: "19 Sept 1861", title: "Company D · 18th", sub: "Camp Thomas · Ohio", ref: source[40]},
                {symbol: "US.48.inf.reg.18", year: "June 1917", title: "18th Infantry", sub: "Douglas · Arizona", ref: source[28]}
              ],
            history: "D organized in the 1st Battalion. The 4th Battalion association traces its consolidation with D of the 25th in 1869 and the later 4th Battalion headquarters to this company. At Soissons on 18 July 1918 the 1st Battalion held the support position with the regimental machine gun company.",
            info: description["1-16-a"],
            ref: source[37]
          },
          {
            id: "2-18-e",
            label: "Company E",
            station: "2nd Battalion · reserve at Soissons",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.34.inf.co.E.18", year: "19 Sept 1861", title: "Company E · 18th", sub: "Camp Thomas · Ohio", ref: source[41]},
                {symbol: "US.48.inf.reg.18", year: "June 1917", title: "18th Infantry", sub: "Douglas · Arizona", ref: source[28]}
              ],
            history: "The 5th Battalion history traces this letter to E at Camp Thomas and later to the 5th Battalion headquarters in 1989. Its account of the 1869 merger differs from the Army certificate for Company A, so no second company is assigned here. At Soissons on 18 July 1918 the 2nd Battalion held the reserve position with Company C of the 2nd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[37]
          },
          {
            id: "2-18-f",
            label: "Company F",
            station: "2nd Battalion · reserve at Soissons",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.38.inf.co.F.18", year: "Nov 1877", title: "Company F · 18th", sub: "McPherson Barracks · GA", ref: source[35]},
                {symbol: "US.48.inf.reg.18", year: "June 1917", title: "18th Infantry", sub: "Douglas · Arizona", ref: source[28]}
              ],
            history: "The regiment’s account places Company F at McPherson Barracks, GA in November 1877. The company reinforced the 28th Infantry at Cantigny in May 1918. At Soissons on 18 July 1918 the 2nd Battalion held the reserve position with Company C of the 2nd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[39]
          },
          {
            id: "2-18-g",
            label: "Company G",
            station: "2nd Battalion · reserve at Soissons",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.38.inf.co.G.18", year: "Nov 1877", title: "Company G · 18th", sub: "McPherson Barracks · GA", ref: source[35]},
                {symbol: "US.48.inf.reg.18", year: "June 1917", title: "18th Infantry", sub: "Douglas · Arizona", ref: source[28]}
              ],
            history: "The regiment’s account places Company G at McPherson Barracks, GA in November 1877. At Soissons on 18 July 1918 the 2nd Battalion held the reserve position with Company C of the 2nd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[37]
          },
          {
            id: "2-18-h",
            label: "Company H",
            station: "2nd Battalion · Letter reused",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.38.inf.co.H.18", year: "Nov 1877", title: "Company H · 18th", sub: "Newport Barracks · KY", ref: source[35]},
                {symbol: "US.48.inf.reg.18", year: "June 1917", title: "18th Infantry", sub: "Douglas · Arizona", ref: source[28]}
              ],
            history: "The regiment’s account places Company H at Newport Barracks, KY in November 1877. The earlier machine gun company bearing this letter went to the 2nd Machine Gun Battalion on 29 December 1917. The rifle diagram shows the reused letter. At Soissons on 18 July 1918 the 2nd Battalion held the reserve position with Company C of the 2nd Machine Gun Battalion.",
            comparison: true,
            breakAtEnd: true,
            info: description["1-16-a"],
            ref: source[27]
          },
          {
            id: "3-18-i",
            label: "Company I",
            station: "3rd Battalion · assault at Soissons",
            group: "3rd Battalion",
            stages: [
                {symbol: "US.38.inf.co.I.18", year: "Nov 1877", title: "Company I · 18th", sub: "Newport Barracks · KY", ref: source[35]},
                {symbol: "US.48.inf.reg.18", year: "June 1917", title: "18th Infantry", sub: "Douglas · Arizona", ref: source[28]}
              ],
            history: "The regiment’s account places Company I at Newport Barracks, KY in November 1877. At Soissons on 18 July 1918 the 3rd Battalion held the assault position with Company D of the 2nd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[37]
          },
          {
            id: "3-18-k",
            label: "Company K",
            station: "3rd Battalion · assault at Soissons",
            group: "3rd Battalion",
            stages: [
                {symbol: "US.38.inf.co.K.18", year: "Nov 1877", title: "Company K · 18th", sub: "McPherson Barracks · GA", ref: source[35]},
                {symbol: "US.48.inf.reg.18", year: "June 1917", title: "18th Infantry", sub: "Douglas · Arizona", ref: source[28]}
              ],
            history: "The regiment’s account places Company K at McPherson Barracks, GA in November 1877. At Soissons on 18 July 1918 the 3rd Battalion held the assault position with Company D of the 2nd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[37]
          },
          {
            id: "3-18-l",
            label: "Company L",
            station: "3rd Battalion · assault at Soissons",
            group: "3rd Battalion",
            stages: [
                {symbol: "US.48.inf.reg.18", year: "June 1917", title: "18th Infantry", sub: "Douglas · Arizona", ref: source[28]}
              ],
            history: "At Soissons on 18 July 1918 the 3rd Battalion held the assault position with Company D of the 2nd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[37]
          },
          {
            id: "3-18-m",
            label: "Company M",
            station: "3rd Battalion · Letter reused",
            group: "3rd Battalion",
            stages: [
                {symbol: "US.48.inf.reg.18", year: "June 1917", title: "18th Infantry", sub: "Douglas · Arizona", ref: source[28]}
              ],
            history: "The earlier machine gun company bearing this letter went to the 2nd Machine Gun Battalion on 29 December 1917. The rifle diagram shows the reused letter. At Soissons on 18 July 1918 the 3rd Battalion held the assault position with Company D of the 2nd Machine Gun Battalion.",
            comparison: true,
            breakAtEnd: true,
            info: description["1-16-a"],
            ref: source[27]
          },
          {
            id: "18-inf-hq",
            label: "HQ Company",
            station: "Regimental troops",
            group: "Regimental companies",
            stages: [
                {symbol: "US.48.inf.reg.18", year: "June 1917", title: "18th Infantry", sub: "Douglas · Arizona", ref: source[28]}
              ],
            history: "The chart shows the 1918 regimental headquarters company. The earlier marker identifies the parent regiment at its departure station.",
            info: description["16-inf-hq"],
            ref: source[31]
          },
          {
            id: "18-inf-mg",
            label: "Machine Gun Company",
            station: "1st Battalion at Soissons",
            group: "Regimental companies",
            stages: [
                {symbol: "US.48.inf.reg.18", year: "June 1917", title: "18th Infantry", sub: "Douglas · Arizona", ref: source[28]}
              ],
            history: "The chart shows the 1918 regimental machine gun company. The earlier marker identifies the parent regiment at its departure station. It supported the 1st Battalion at Soissons. The two other machine gun companies, H and M, had already transferred to the 2nd Machine Gun Battalion.",
            info: description["16-inf-mg"],
            ref: source[37]
          },
          {
            id: "18-inf-supply",
            label: "Supply Company",
            station: "Regimental troops",
            group: "Regimental companies",
            stages: [
                {symbol: "US.48.inf.reg.18", year: "June 1917", title: "18th Infantry", sub: "Douglas · Arizona", ref: source[28]}
              ],
            history: "The chart shows the 1918 regimental supply company. The earlier marker identifies the parent regiment at its departure station. The wartime organization made the supply company a permanent element. Horse transport worked alongside motor vehicles.",
            info: description["16-inf-supply"],
            ref: source[32]
          }
        ],
        related: ["2-mg", "16-inf", "hq-troop"],
        links: [
          [source[35], "Regimental history · Early stations"],
          [source[36], "Army · Company A"],
          [source[38], "Army · Company B"],
          [source[40], "Company D and 4th Battalion"],
          [source[41], "Company E and 5th Battalion"],
          [source[39], "Cantigny reinforcements"],
          [source[22], "Fort Riley roster"],
          [source[28], "Division history · Border stations"],
          [source[34], "Landing at Saint-Nazaire"],
          [source[27], "Machine gun transfers"],
          [source[37], "Battalions at Soissons"],
          [source[31], "1918 organization tables"]
        ]
      },
      "2-mg": {
        name: "2nd Machine Gun Battalion",
        origin: "16th and 18th Infantry",
        stages: [
          {symbol: "US.48.inf.reg", year: "June 1917", title: "Regimental gun companies", sub: "16th and 18th Infantry", ref: source[42]},
          {symbol: "@2-mg", year: "29 Dec 1917", title: "2nd Machine Gun Battalion", sub: "1st Infantry Brigade", ref: source[27]},
          {symbol: "US.48.mg.bn.2.1", year: "July 1918", title: "Four gun companies", sub: "Soissons · Infantry attachments", ref: source[43]}
        ],
        body: [
          ["29 Dec 1917", "At St. Joire, the 16th Infantry supplied Companies D and H and the 18th supplied H and M. All four had come to France with their regiments."],
          ["July 1918", "For the attack near Soissons, each infantry regiment sent its own machine gun company to its 1st Battalion. The brigade assigned a separate gun company to each 2nd and 3rd Battalion."],
          ["Tracing the companies", "The formation account identifies the four contributors collectively. The Soissons order identifies the battalions that A through D supported. It does not settle which old letter became each new one. No continuous modern line is claimed."]
        ],
        caption: "Each row pairs a machine gun company with the infantry battalion it supported at Soissons. The assignment was temporary.",
        rows: [
          {
            id: "2-mg-a",
            label: "Company A",
            station: "1st Infantry Brigade",
            group: "Brigade machine guns",
            stages: [
                {symbol: "US.48.mg.co.A.2", year: "29 Dec 1917", title: "Company A", sub: "2nd Machine Gun Battalion", ref: source[27]},
                {symbol: "US.48.inf.bn.2.16", year: "Soissons · July 1918", title: "Supported 2nd Battalion", sub: "16th Infantry", ref: source[43]}
              ],
            history: "During the Soissons attack, Company A accompanied the 2nd Battalion of the 16th Infantry. The diagram illustrates the brigade gun company.",
            info: description["16-inf-mg"],
            ref: source[43]
          },
          {
            id: "2-mg-b",
            label: "Company B",
            station: "1st Infantry Brigade",
            group: "Brigade machine guns",
            stages: [
                {symbol: "US.48.mg.co.B.2", year: "29 Dec 1917", title: "Company B", sub: "2nd Machine Gun Battalion", ref: source[27]},
                {symbol: "US.48.inf.bn.3.16", year: "Soissons · July 1918", title: "Supported 3rd Battalion", sub: "16th Infantry", ref: source[43]}
              ],
            history: "During the Soissons attack, Company B accompanied the 3rd Battalion of the 16th Infantry. The diagram illustrates the brigade gun company.",
            info: description["16-inf-mg"],
            ref: source[43]
          },
          {
            id: "2-mg-c",
            label: "Company C",
            station: "1st Infantry Brigade",
            group: "Brigade machine guns",
            stages: [
                {symbol: "US.48.mg.co.C.2", year: "29 Dec 1917", title: "Company C", sub: "2nd Machine Gun Battalion", ref: source[27]},
                {symbol: "US.48.inf.bn.2.18", year: "Soissons · July 1918", title: "Supported 2nd Battalion", sub: "18th Infantry", ref: source[43]}
              ],
            history: "During the Soissons attack, Company C accompanied the 2nd Battalion of the 18th Infantry. The diagram illustrates the brigade gun company.",
            info: description["16-inf-mg"],
            ref: source[43]
          },
          {
            id: "2-mg-d",
            label: "Company D",
            station: "1st Infantry Brigade",
            group: "Brigade machine guns",
            stages: [
                {symbol: "US.48.mg.co.D.2", year: "29 Dec 1917", title: "Company D", sub: "2nd Machine Gun Battalion", ref: source[27]},
                {symbol: "US.48.inf.bn.3.18", year: "Soissons · July 1918", title: "Supported 3rd Battalion", sub: "18th Infantry", ref: source[43]}
              ],
            history: "During the Soissons attack, Company D accompanied the 3rd Battalion of the 18th Infantry. The diagram illustrates the brigade gun company.",
            info: description["16-inf-mg"],
            ref: source[43]
          }
        ],
        related: ["16-inf", "18-inf", "1-mg"],
        links: [
          [source[27], "Division history · St. Joire"],
          [source[42], "Overseas movement"],
          [source[43], "Soissons · Company assignments"],
          [source[44], "Army infantry lineage study"]
        ]
      },
      "brigade-2": {
        name: "2nd Infantry Brigade",
        origin: "Regular Army · 26th and 28th Infantry",
        stages: [
          {symbol: "US.48.hq.bde.2.1", year: "8 June 1917", title: "2nd Brigade HQ", sub: "New York City · Regular Army", ref: source[45]},
          {symbol: "@brigade-2", year: "1917–18", title: "2nd Infantry Brigade", sub: "26th and 28th Infantry", ref: source[0]},
          {symbol: "US.48.abn.bde.2", year: "1943–45", title: "2nd Airborne Infantry Brigade", sub: "Headquarters branch", ref: source[45]},
          {symbol: "US.50.mech.bde.2.1", year: "Today", title: "2nd Armored Brigade Combat Team", sub: "Dagger Brigade · Fort Riley", ref: source[46]}
        ],
        body: [
          ["June 1917", "The 26th Infantry came from San Benito, Texas, and the 28th from Fort Ringgold, Texas. The Army War College places their grouping under the 2nd Brigade on 7 June. The Army lineage certificate dates the formal organization of brigade headquarters to 8 June."],
          ["1918 · Cantigny", "The 3rd Machine Gun Battalion drew companies from both infantry regiments. On 28 May, the 28th Infantry captured Cantigny with artillery and French tank support. The 26th and 28th continued to serve together in the brigade."],
          ["1921–45", "The Army added a headquarters company in 1921. The brigade left the division on 11 October 1939 and inactivated at Fort Ontario in June 1940. Its headquarters returned as the 2nd Airborne Infantry Brigade at Camp Mackall in June 1943. The Army disbanded it in Europe on 15 January 1945."],
          ["1958 onward", "The 2nd Infantry Brigade served at Fort Devens from 1958 to 1962. Its headquarters rejoined the 1st Infantry Division at Fort Riley on 2 January 1964. On 16 March 2008 it became the headquarters of the 2nd Brigade Combat Team. The former headquarters company followed a separate line."]
        ],
        rows: [],
        links: [
          [source[45], "Army certificate · 1917–58"],
          [source[47], "Army certificate · 1958 onward"],
          [source[1], "Brigade assembly"],
          [source[11], "Border posts"],
          [source[12], "Cantigny"],
          [source[46], "Fort Riley · Dagger Brigade"]
        ]
      },
      "26-inf": {
        name: "26th Infantry",
        origin: "Provisional infantry battalions and new Regulars",
        stages: [
          {symbol: "US.45.inf.bn.1", year: "Dec 1900", title: "1st Provisional Battalion", sub: "Presidio of San Francisco", ref: source[48]},
          {symbol: "US.45.inf.reg.26", year: "22 Feb 1901", title: "26th Infantry", sub: "Headquarters · Fort McPherson", ref: source[48]},
          {symbol: "@26-inf", year: "1917–18", title: "26th Infantry", sub: "2nd Infantry Brigade", ref: source[28]},
          {symbol: "US.50.inf.bn.1.26", year: "16 Apr 2015", title: "1st Battalion, 26th Infantry", sub: "101st Airborne Division · Fort Campbell", ref: source[49]}
        ],
        body: [
          ["1900–01", "Congress authorized the regiment on 2 February 1901. The 1st Provisional Battalion in California had already formed in December. On 7 February it became the 1st Battalion of the 26th. Headquarters organized in Georgia later that month."],
          ["Two different 2nd Battalions", "The original Georgia 2nd Battalion became the 1st Battalion, 27th Infantry on 29 May 1901. A replacement formed in the Philippines on 1 July. The San Francisco battalion that had briefly held the 1st Battalion, 27th designation became the 3rd Battalion of the 26th in the May exchange."],
          ["1917–18", "The San Benito, Texas, regiment joined the division on 8 June and landed at Saint-Nazaire on 27 June. On 2 January 1918, Companies D and H went to the 3rd Machine Gun Battalion. The rifle positions reuse these letters. The later D reinforced the 28th Infantry at Cantigny."],
          ["After World War II", "Company A became the 1st Battle Group headquarters in 1957. Its battalion line passed through the training establishment and returned to the 1st Division in 1996. In 2015 the Army activated the 1st Battalion with the 101st Airborne Division’s 2nd Brigade Combat Team."]
        ],
        caption: "The original D and H machine gun companies transferred to the 3rd Machine Gun Battalion. Dotted dividers show where the regiment reused those letters for rifle companies. A card headed by a regiment or battalion gives the parent unit’s history. Earlier company letters mark documented appearances. Open the 1918 diagram for transfers and later changes of designation.",
        rows: [
          {
            id: "1-26-a",
            label: "Company A",
            station: "1st Battalion · reserve at Soissons",
            group: "1st Battalion",
            stages: [
                {symbol: "US.45.inf.co.A.1", year: "25 Dec 1900", title: "Company A · 1st Provisional", sub: "Presidio of San Francisco", ref: source[50]},
                {symbol: "US.45.inf.co.A.26", year: "7 Feb 1901", title: "Company A · 26th", sub: "1st Battalion", ref: source[50]}
              ],
            history: "The provisional company combined with the newly constituted Company A of the 26th on 7 February 1901. Its later battle group carried the 1st Battalion line. At Soissons on 18 July 1918 the 1st Battalion held the reserve position with the regimental machine gun company.",
            info: description["1-16-a"],
            ref: source[25]
          },
          {
            id: "1-26-b",
            label: "Company B",
            station: "1st Battalion · reserve at Soissons",
            group: "1st Battalion",
            stages: [
                {symbol: "US.45.inf.co.B.1", year: "28 Dec 1900", title: "Company B · 1st Provisional", sub: "Presidio of San Francisco", ref: source[51]},
                {symbol: "US.45.inf.co.B.26", year: "7 Feb 1901", title: "Company B · 26th", sub: "1st Battalion", ref: source[51]}
              ],
            history: "The provisional company combined with the newly constituted Company B of the 26th on 7 February 1901. Its later battle group carried the 2nd Battalion line. At Soissons on 18 July 1918 the 1st Battalion held the reserve position with the regimental machine gun company.",
            info: description["1-16-a"],
            ref: source[25]
          },
          {
            id: "1-26-c",
            label: "Company C",
            station: "1st Battalion · reserve at Soissons",
            group: "1st Battalion",
            stages: [
                {symbol: "US.45.inf.bn.1", year: "Dec 1900", title: "1st Provisional Battalion", sub: "Presidio of San Francisco", ref: source[48]},
                {symbol: "US.45.inf.bn.1.26", year: "7 Feb 1901", title: "1st Battalion", sub: "26th Infantry", ref: source[48]}
              ],
            history: "The first battalion came from the 1st Provisional Battalion at the Presidio. This follows the parent organization. At Soissons on 18 July 1918 the 1st Battalion held the reserve position with the regimental machine gun company.",
            info: description["1-16-a"],
            ref: source[25]
          },
          {
            id: "1-26-d",
            label: "Company D",
            station: "1st Battalion · Letter reused",
            group: "1st Battalion",
            stages: [
                {symbol: "US.45.inf.bn.1", year: "Dec 1900", title: "1st Provisional Battalion", sub: "Presidio of San Francisco", ref: source[48]},
                {symbol: "US.45.inf.bn.1.26", year: "7 Feb 1901", title: "1st Battalion", sub: "26th Infantry", ref: source[48]}
              ],
            history: "The first battalion came from the 1st Provisional Battalion at the Presidio. This follows the parent organization. The 1918 rifle company went forward as a reinforcement at Cantigny. The earlier machine gun company bearing this letter went to the 3rd Machine Gun Battalion on 2 January 1918. The rifle diagram shows the reused letter. At Soissons on 18 July 1918 the 1st Battalion held the reserve position with the regimental machine gun company.",
            comparison: true,
            breakAtEnd: true,
            info: description["1-16-a"],
            ref: source[39]
          },
          {
            id: "2-26-e",
            label: "Company E",
            station: "2nd Battalion · assault at Soissons",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.45.inf.bn.2.26", year: "1 July 1901", title: "New 2nd Battalion", sub: "Philippine Islands", ref: source[48]},
                {symbol: "US.48.inf.reg.26", year: "June 1917", title: "26th Infantry", sub: "San Benito · Texas", ref: source[28]}
              ],
            history: "The later 2nd Battalion formed in the Philippines. The earlier Fort McPherson battalion had already transferred to the 27th Infantry. The Army certificate traces the parent battalion. At Soissons on 18 July 1918 the 2nd Battalion held the assault position with Company B of the 3rd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[25]
          },
          {
            id: "2-26-f",
            label: "Company F",
            station: "2nd Battalion · assault at Soissons",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.45.inf.bn.2.26", year: "1 July 1901", title: "New 2nd Battalion", sub: "Philippine Islands", ref: source[48]},
                {symbol: "US.48.inf.reg.26", year: "June 1917", title: "26th Infantry", sub: "San Benito · Texas", ref: source[28]}
              ],
            history: "The later 2nd Battalion formed in the Philippines. The earlier Fort McPherson battalion had already transferred to the 27th Infantry. The Army certificate traces the parent battalion. At Soissons on 18 July 1918 the 2nd Battalion held the assault position with Company B of the 3rd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[25]
          },
          {
            id: "2-26-g",
            label: "Company G",
            station: "2nd Battalion · assault at Soissons",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.45.inf.bn.2.26", year: "1 July 1901", title: "New 2nd Battalion", sub: "Philippine Islands", ref: source[48]},
                {symbol: "US.48.inf.reg.26", year: "June 1917", title: "26th Infantry", sub: "San Benito · Texas", ref: source[28]}
              ],
            history: "The later 2nd Battalion formed in the Philippines. The earlier Fort McPherson battalion had already transferred to the 27th Infantry. The Army certificate traces the parent battalion. At Soissons on 18 July 1918 the 2nd Battalion held the assault position with Company B of the 3rd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[25]
          },
          {
            id: "2-26-h",
            label: "Company H",
            station: "2nd Battalion · Letter reused",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.45.inf.bn.2.26", year: "1 July 1901", title: "New 2nd Battalion", sub: "Philippine Islands", ref: source[48]},
                {symbol: "US.48.inf.reg.26", year: "June 1917", title: "26th Infantry", sub: "San Benito · Texas", ref: source[28]}
              ],
            history: "The later 2nd Battalion formed in the Philippines. The earlier Fort McPherson battalion had already transferred to the 27th Infantry. The Army certificate traces the parent battalion. The earlier machine gun company bearing this letter went to the 3rd Machine Gun Battalion on 2 January 1918. The rifle diagram shows the reused letter. At Soissons on 18 July 1918 the 2nd Battalion held the assault position with Company B of the 3rd Machine Gun Battalion.",
            comparison: true,
            breakAtEnd: true,
            info: description["1-16-a"],
            ref: source[27]
          },
          {
            id: "3-26-i",
            label: "Company I",
            station: "3rd Battalion · support at Soissons",
            group: "3rd Battalion",
            stages: [
                {symbol: "US.45.inf.bn.2", year: "Jan 1901", title: "2nd Provisional Battalion", sub: "Presidio of San Francisco", ref: source[48]},
                {symbol: "US.45.inf.bn.3.26", year: "29 May 1901", title: "3rd Battalion · 26th", sub: "Former 1st Battalion · 27th", ref: source[48]}
              ],
            history: "The Army made the provisional battalion the 1st of the 27th on 8 February, then the 3rd of the 26th on 29 May. The certificate follows the battalion as a whole. At Soissons on 18 July 1918 the 3rd Battalion held the support position with Company A of the 3rd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[25]
          },
          {
            id: "3-26-k",
            label: "Company K",
            station: "3rd Battalion · support at Soissons",
            group: "3rd Battalion",
            stages: [
                {symbol: "US.45.inf.bn.2", year: "Jan 1901", title: "2nd Provisional Battalion", sub: "Presidio of San Francisco", ref: source[48]},
                {symbol: "US.45.inf.bn.3.26", year: "29 May 1901", title: "3rd Battalion · 26th", sub: "Former 1st Battalion · 27th", ref: source[48]}
              ],
            history: "The Army made the provisional battalion the 1st of the 27th on 8 February, then the 3rd of the 26th on 29 May. The certificate follows the battalion as a whole. At Soissons on 18 July 1918 the 3rd Battalion held the support position with Company A of the 3rd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[25]
          },
          {
            id: "3-26-l",
            label: "Company L",
            station: "3rd Battalion · support at Soissons",
            group: "3rd Battalion",
            stages: [
                {symbol: "US.45.inf.bn.2", year: "Jan 1901", title: "2nd Provisional Battalion", sub: "Presidio of San Francisco", ref: source[48]},
                {symbol: "US.45.inf.bn.3.26", year: "29 May 1901", title: "3rd Battalion · 26th", sub: "Former 1st Battalion · 27th", ref: source[48]}
              ],
            history: "The Army made the provisional battalion the 1st of the 27th on 8 February, then the 3rd of the 26th on 29 May. The certificate follows the battalion as a whole. At Soissons on 18 July 1918 the 3rd Battalion held the support position with Company A of the 3rd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[25]
          },
          {
            id: "3-26-m",
            label: "Company M",
            station: "3rd Battalion · support at Soissons",
            group: "3rd Battalion",
            stages: [
                {symbol: "US.45.inf.bn.2", year: "Jan 1901", title: "2nd Provisional Battalion", sub: "Presidio of San Francisco", ref: source[48]},
                {symbol: "US.45.inf.bn.3.26", year: "29 May 1901", title: "3rd Battalion · 26th", sub: "Former 1st Battalion · 27th", ref: source[48]}
              ],
            history: "The Army made the provisional battalion the 1st of the 27th on 8 February, then the 3rd of the 26th on 29 May. The certificate follows the battalion as a whole. At Soissons on 18 July 1918 the 3rd Battalion held the support position with Company A of the 3rd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[25]
          },
          {
            id: "26-inf-hq",
            label: "HQ Company",
            station: "Regimental troops",
            group: "Regimental companies",
            stages: [
                {symbol: "US.48.inf.reg.26", year: "June 1917", title: "26th Infantry", sub: "San Benito · Texas", ref: source[28]}
              ],
            history: "The chart shows the 1918 regimental headquarters company. The earlier marker identifies the parent regiment at its departure station.",
            info: description["16-inf-hq"],
            ref: source[31]
          },
          {
            id: "26-inf-mg",
            label: "Machine Gun Company",
            station: "1st Battalion at Soissons",
            group: "Regimental companies",
            stages: [
                {symbol: "US.48.inf.reg.26", year: "June 1917", title: "26th Infantry", sub: "San Benito · Texas", ref: source[28]}
              ],
            history: "The chart shows the 1918 regimental machine gun company. The earlier marker identifies the parent regiment at its departure station. It supported the 1st Battalion at Soissons. The two other machine gun companies, D and H, had already transferred to the 3rd Machine Gun Battalion.",
            info: description["16-inf-mg"],
            ref: source[25]
          },
          {
            id: "26-inf-supply",
            label: "Supply Company",
            station: "Regimental troops",
            group: "Regimental companies",
            stages: [
                {symbol: "US.48.inf.reg.26", year: "June 1917", title: "26th Infantry", sub: "San Benito · Texas", ref: source[28]}
              ],
            history: "The chart shows the 1918 regimental supply company. The earlier marker identifies the parent regiment at its departure station. The wartime organization made the supply company a permanent element. Horse transport worked alongside motor vehicles.",
            info: description["16-inf-supply"],
            ref: source[32]
          }
        ],
        related: ["3-mg", "28-inf", "hq-troop"],
        links: [
          [source[48], "Army · Three battalion origins"],
          [source[50], "Army · Company A"],
          [source[51], "Army · Company B"],
          [source[39], "Company D at Cantigny"],
          [source[52], "Blue Spaders at Fort Campbell"],
          [source[28], "Division history · Border stations"],
          [source[34], "Landing at Saint-Nazaire"],
          [source[27], "Machine gun transfers"],
          [source[25], "Battalions at Soissons"],
          [source[31], "1918 organization tables"]
        ]
      },
      "28-inf": {
        name: "28th Infantry",
        origin: "Regular Army · Vancouver Barracks",
        stages: [
          {symbol: "US.45.inf.reg.28", year: "1901", title: "28th Infantry", sub: "Vancouver Barracks · Washington", ref: source[53]},
          {symbol: "US.48.inf.reg.28", year: "June 1917", title: "28th Infantry", sub: "Fort Ringgold · Texas", ref: source[28]},
          {symbol: "@28-inf", year: "1917–18", title: "28th Infantry", sub: "2nd Infantry Brigade", ref: source[54]},
          {symbol: "US.50.inf.bn.1.28", year: "24 Mar 2023", title: "1st Battalion, 28th Infantry", sub: "Inactivated · Georgia", ref: source[55]}
        ],
        body: [
          ["1901", "The Army constituted the regiment on 2 February. It organized at Vancouver Barracks before service in the Philippines. The Army dates A to 10 June and B to 17 June."],
          ["1917–18", "The regiment came from Fort Ringgold. It joined the division on 8 June 1917. The division history credits K with landing first at Saint-Nazaire on 26 June. The original H and M went to the 3rd Machine Gun Battalion on 2 January 1918. Both letters reappear on the rifle chart."],
          ["28 May 1918", "At Cantigny the 3rd Battalion attacked on the left, the 2nd through the village and the 1st on the right. Companies C and F of the 18th, D of the 26th and D of the 1st Engineers reinforced the regiment."],
          ["1939–2023", "The regiment left the 1st Division in 1939 and joined the 8th in 1940. Company A became the 1st Battle Group headquarters in 1957. The 1st Battalion returned to the 1st Division in 2006, later served in the 3rd Division and inactivated in Georgia in 2023."]
        ],
        caption: "The original H and M machine gun companies transferred to the 3rd Machine Gun Battalion. Dotted dividers show where the regiment reused those letters for rifle companies. A card headed by a regiment or battalion gives the parent unit’s history. Earlier company letters mark documented appearances. Open the 1918 diagram for transfers and later changes of designation.",
        rows: [
          {
            id: "1-28-a",
            label: "Company A",
            station: "1st Battalion · reserve at Soissons",
            group: "1st Battalion",
            stages: [
                {symbol: "US.45.inf.co.A.28", year: "10 June 1901", title: "Company A · 28th", sub: "Vancouver Barracks · WA", ref: source[56]},
                {symbol: "US.48.inf.reg.28", year: "June 1917", title: "28th Infantry", sub: "Fort Ringgold · Texas", ref: source[28]}
              ],
            history: "Company A organized separately at Vancouver Barracks. It later supplied the 1st Battle Group headquarters. At Cantigny this battalion held the right of the attack. At Soissons on 18 July 1918 the 1st Battalion held the reserve position with the regimental machine gun company.",
            info: description["1-16-a"],
            ref: source[54]
          },
          {
            id: "1-28-b",
            label: "Company B",
            station: "1st Battalion · reserve at Soissons",
            group: "1st Battalion",
            stages: [
                {symbol: "US.45.inf.co.B.28", year: "17 June 1901", title: "Company B · 28th", sub: "Vancouver Barracks · WA", ref: source[57]},
                {symbol: "US.48.inf.reg.28", year: "June 1917", title: "28th Infantry", sub: "Fort Ringgold · Texas", ref: source[28]}
              ],
            history: "Company B organized separately at Vancouver Barracks. It later supplied the 2nd Battle Group headquarters. At Cantigny this battalion held the right of the attack. At Soissons on 18 July 1918 the 1st Battalion held the reserve position with the regimental machine gun company.",
            info: description["1-16-a"],
            ref: source[54]
          },
          {
            id: "1-28-c",
            label: "Company C",
            station: "1st Battalion · reserve at Soissons",
            group: "1st Battalion",
            stages: [
                {symbol: "US.45.inf.reg.28", year: "1901", title: "28th Infantry", sub: "Vancouver Barracks · WA", ref: source[53]},
                {symbol: "US.48.inf.reg.28", year: "June 1917", title: "28th Infantry", sub: "Fort Ringgold · Texas", ref: source[28]}
              ],
            history: "The early marker identifies the parent regiment at Vancouver Barracks. At Cantigny this battalion held the right of the attack. At Soissons on 18 July 1918 the 1st Battalion held the reserve position with the regimental machine gun company.",
            info: description["1-16-a"],
            ref: source[54]
          },
          {
            id: "1-28-d",
            label: "Company D",
            station: "1st Battalion · reserve at Soissons",
            group: "1st Battalion",
            stages: [
                {symbol: "US.45.inf.reg.28", year: "1901", title: "28th Infantry", sub: "Vancouver Barracks · WA", ref: source[53]},
                {symbol: "US.48.inf.reg.28", year: "June 1917", title: "28th Infantry", sub: "Fort Ringgold · Texas", ref: source[28]}
              ],
            history: "The early marker identifies the parent regiment at Vancouver Barracks. D cleared ground south of Cantigny, including the ravine. At Soissons on 18 July 1918 the 1st Battalion held the reserve position with the regimental machine gun company.",
            info: description["1-16-a"],
            ref: source[39]
          },
          {
            id: "2-28-e",
            label: "Company E",
            station: "2nd Battalion · assault at Soissons",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.45.inf.reg.28", year: "1901", title: "28th Infantry", sub: "Vancouver Barracks · WA", ref: source[53]},
                {symbol: "US.48.inf.reg.28", year: "June 1917", title: "28th Infantry", sub: "Fort Ringgold · Texas", ref: source[28]}
              ],
            history: "The early marker identifies the parent regiment at Vancouver Barracks. E advanced alongside F and H in the 2nd Battalion’s first line. At Soissons on 18 July 1918 the 2nd Battalion held the assault position with Company C of the 3rd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[39]
          },
          {
            id: "2-28-f",
            label: "Company F",
            station: "2nd Battalion · assault at Soissons",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.45.inf.reg.28", year: "1901", title: "28th Infantry", sub: "Vancouver Barracks · WA", ref: source[53]},
                {symbol: "US.48.inf.reg.28", year: "June 1917", title: "28th Infantry", sub: "Fort Ringgold · Texas", ref: source[28]}
              ],
            history: "The early marker identifies the parent regiment at Vancouver Barracks. F joined E and H in the initial advance through the center. At Soissons on 18 July 1918 the 2nd Battalion held the assault position with Company C of the 3rd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[39]
          },
          {
            id: "2-28-g",
            label: "Company G",
            station: "2nd Battalion · assault at Soissons",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.45.inf.reg.28", year: "1901", title: "28th Infantry", sub: "Vancouver Barracks · WA", ref: source[53]},
                {symbol: "US.48.inf.reg.28", year: "June 1917", title: "28th Infantry", sub: "Fort Ringgold · Texas", ref: source[28]}
              ],
            history: "The early marker identifies the parent regiment at Vancouver Barracks. Capt. Clarence Huebner led G, then took command of the 2nd Battalion when Lt. Col. Robert Maxey fell. G cleared pockets of resistance in the village. At Soissons on 18 July 1918 the 2nd Battalion held the assault position with Company C of the 3rd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[39]
          },
          {
            id: "2-28-h",
            label: "Company H",
            station: "2nd Battalion · Letter reused",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.45.inf.reg.28", year: "1901", title: "28th Infantry", sub: "Vancouver Barracks · WA", ref: source[53]},
                {symbol: "US.48.inf.reg.28", year: "June 1917", title: "28th Infantry", sub: "Fort Ringgold · Texas", ref: source[28]}
              ],
            history: "The early marker identifies the parent regiment at Vancouver Barracks. The rifle company passed through Cantigny to reach the objective beyond it. G followed to clear the village. The earlier machine gun company bearing this letter went to the 3rd Machine Gun Battalion on 2 January 1918. The rifle diagram shows the reused letter. At Soissons on 18 July 1918 the 2nd Battalion held the assault position with Company C of the 3rd Machine Gun Battalion.",
            comparison: true,
            breakAtEnd: true,
            info: description["1-16-a"],
            ref: source[39]
          },
          {
            id: "3-28-i",
            label: "Company I",
            station: "3rd Battalion · support at Soissons",
            group: "3rd Battalion",
            stages: [
                {symbol: "US.45.inf.reg.28", year: "1901", title: "28th Infantry", sub: "Vancouver Barracks · WA", ref: source[53]},
                {symbol: "US.48.inf.reg.28", year: "June 1917", title: "28th Infantry", sub: "Fort Ringgold · Texas", ref: source[28]}
              ],
            history: "The early marker identifies the parent regiment at Vancouver Barracks. At Cantigny this battalion held the left of the attack. At Soissons on 18 July 1918 the 3rd Battalion held the support position with Company D of the 3rd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[54]
          },
          {
            id: "3-28-k",
            label: "Company K",
            station: "3rd Battalion · support at Soissons",
            group: "3rd Battalion",
            stages: [
                {symbol: "US.45.inf.reg.28", year: "1901", title: "28th Infantry", sub: "Vancouver Barracks · WA", ref: source[53]},
                {symbol: "US.48.inf.reg.28", year: "June 1917", title: "28th Infantry", sub: "Fort Ringgold · Texas", ref: source[28]}
              ],
            history: "The early marker identifies the parent regiment at Vancouver Barracks. The division history credits Company K with putting the first unit ashore at Saint-Nazaire on 26 June 1917. Samuel Parker joined the company in November and led its 1st Platoon on the left at Cantigny. At Soissons on 18 July 1918 the 3rd Battalion held the support position with Company D of the 3rd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[58]
          },
          {
            id: "3-28-l",
            label: "Company L",
            station: "3rd Battalion · support at Soissons",
            group: "3rd Battalion",
            stages: [
                {symbol: "US.45.inf.reg.28", year: "1901", title: "28th Infantry", sub: "Vancouver Barracks · WA", ref: source[53]},
                {symbol: "US.48.inf.reg.28", year: "June 1917", title: "28th Infantry", sub: "Fort Ringgold · Texas", ref: source[28]}
              ],
            history: "The early marker identifies the parent regiment at Vancouver Barracks. At Cantigny this battalion held the left of the attack. At Soissons on 18 July 1918 the 3rd Battalion held the support position with Company D of the 3rd Machine Gun Battalion.",
            info: description["1-16-a"],
            ref: source[54]
          },
          {
            id: "3-28-m",
            label: "Company M",
            station: "3rd Battalion · Letter reused",
            group: "3rd Battalion",
            stages: [
                {symbol: "US.45.inf.reg.28", year: "1901", title: "28th Infantry", sub: "Vancouver Barracks · WA", ref: source[53]},
                {symbol: "US.48.inf.reg.28", year: "June 1917", title: "28th Infantry", sub: "Fort Ringgold · Texas", ref: source[28]}
              ],
            history: "The early marker identifies the parent regiment at Vancouver Barracks. At Cantigny this battalion held the left of the attack. The earlier machine gun company bearing this letter went to the 3rd Machine Gun Battalion on 2 January 1918. The rifle diagram shows the reused letter. At Soissons on 18 July 1918 the 3rd Battalion held the support position with Company D of the 3rd Machine Gun Battalion.",
            comparison: true,
            breakAtEnd: true,
            info: description["1-16-a"],
            ref: source[54]
          },
          {
            id: "28-inf-hq",
            label: "HQ Company",
            station: "Regimental troops",
            group: "Regimental companies",
            stages: [
                {symbol: "US.48.inf.reg.28", year: "June 1917", title: "28th Infantry", sub: "Fort Ringgold · Texas", ref: source[28]}
              ],
            history: "The chart shows the 1918 regimental headquarters company. The earlier marker identifies the parent regiment at its departure station. At Cantigny the regiment used a prepared command post near the center of the line.",
            info: description["16-inf-hq"],
            ref: source[54]
          },
          {
            id: "28-inf-mg",
            label: "Machine Gun Company",
            station: "1st Battalion at Soissons",
            group: "Regimental companies",
            stages: [
                {symbol: "US.48.inf.reg.28", year: "June 1917", title: "28th Infantry", sub: "Fort Ringgold · Texas", ref: source[28]}
              ],
            history: "The chart shows the 1918 regimental machine gun company. The earlier marker identifies the parent regiment at its departure station. It supported the 1st Battalion at Soissons. The two other machine gun companies, H and M, had already transferred to the 3rd Machine Gun Battalion.",
            info: description["16-inf-mg"],
            ref: source[25]
          },
          {
            id: "28-inf-supply",
            label: "Supply Company",
            station: "Regimental troops",
            group: "Regimental companies",
            stages: [
                {symbol: "US.48.inf.reg.28", year: "June 1917", title: "28th Infantry", sub: "Fort Ringgold · Texas", ref: source[28]}
              ],
            history: "The chart shows the 1918 regimental supply company. The earlier marker identifies the parent regiment at its departure station. The wartime organization made the supply company a permanent element. Horse transport worked alongside motor vehicles.",
            info: description["16-inf-supply"],
            ref: source[32]
          }
        ],
        related: ["3-mg", "26-inf", "hq-troop"],
        links: [
          [source[53], "28th Infantry · Early history"],
          [source[56], "Army · Company A"],
          [source[57], "Army · Company B"],
          [source[54], "Cantigny deployment"],
          [source[39], "Cantigny company actions"],
          [source[58], "Company K · Samuel Parker"],
          [source[55], "Army · Later service and inactivation"],
          [source[28], "Division history · Border stations"],
          [source[34], "Landing at Saint-Nazaire"],
          [source[27], "Machine gun transfers"],
          [source[25], "Battalions at Soissons"],
          [source[31], "1918 organization tables"]
        ]
      },
      "3-mg": {
        name: "3rd Machine Gun Battalion",
        origin: "26th and 28th Infantry",
        stages: [
          {symbol: "US.48.inf.reg", year: "June 1917", title: "Regimental gun companies", sub: "26th and 28th Infantry", ref: source[42]},
          {symbol: "@3-mg", year: "2 Jan 1918", title: "3rd Machine Gun Battalion", sub: "2nd Infantry Brigade", ref: source[27]},
          {symbol: "US.48.mg.bn.3.2", year: "July 1918", title: "Four gun companies", sub: "Soissons · Infantry attachments", ref: source[43]}
        ],
        body: [
          ["2 Jan 1918", "At St. Joire, the 26th Infantry supplied Companies D and H and the 28th supplied H and M. All four had come to France with their regiments."],
          ["July 1918", "For the attack near Soissons, each infantry regiment sent its own machine gun company to its 1st Battalion. The brigade assigned a separate gun company to each 2nd and 3rd Battalion."],
          ["Tracing the companies", "The formation account identifies the four contributors collectively. The Soissons order identifies the battalions that A through D supported. It does not settle which old letter became each new one. No continuous modern line is claimed."]
        ],
        caption: "Each row pairs a machine gun company with the infantry battalion it supported at Soissons. The assignment was temporary.",
        rows: [
          {
            id: "3-mg-a",
            label: "Company A",
            station: "2nd Infantry Brigade",
            group: "Brigade machine guns",
            stages: [
                {symbol: "US.48.mg.co.A.3", year: "2 Jan 1918", title: "Company A", sub: "3rd Machine Gun Battalion", ref: source[27]},
                {symbol: "US.48.inf.bn.3.26", year: "Soissons · July 1918", title: "Supported 3rd Battalion", sub: "26th Infantry", ref: source[43]}
              ],
            history: "During the Soissons attack, Company A accompanied the 3rd Battalion of the 26th Infantry. The diagram illustrates the brigade gun company.",
            info: description["16-inf-mg"],
            ref: source[43]
          },
          {
            id: "3-mg-b",
            label: "Company B",
            station: "2nd Infantry Brigade",
            group: "Brigade machine guns",
            stages: [
                {symbol: "US.48.mg.co.B.3", year: "2 Jan 1918", title: "Company B", sub: "3rd Machine Gun Battalion", ref: source[27]},
                {symbol: "US.48.inf.bn.2.26", year: "Soissons · July 1918", title: "Supported 2nd Battalion", sub: "26th Infantry", ref: source[43]}
              ],
            history: "During the Soissons attack, Company B accompanied the 2nd Battalion of the 26th Infantry. The diagram illustrates the brigade gun company.",
            info: description["16-inf-mg"],
            ref: source[43]
          },
          {
            id: "3-mg-c",
            label: "Company C",
            station: "2nd Infantry Brigade",
            group: "Brigade machine guns",
            stages: [
                {symbol: "US.48.mg.co.C.3", year: "2 Jan 1918", title: "Company C", sub: "3rd Machine Gun Battalion", ref: source[27]},
                {symbol: "US.48.inf.bn.2.28", year: "Soissons · July 1918", title: "Supported 2nd Battalion", sub: "28th Infantry", ref: source[43]}
              ],
            history: "During the Soissons attack, Company C accompanied the 2nd Battalion of the 28th Infantry. The diagram illustrates the brigade gun company.",
            info: description["16-inf-mg"],
            ref: source[43]
          },
          {
            id: "3-mg-d",
            label: "Company D",
            station: "2nd Infantry Brigade",
            group: "Brigade machine guns",
            stages: [
                {symbol: "US.48.mg.co.D.3", year: "2 Jan 1918", title: "Company D", sub: "3rd Machine Gun Battalion", ref: source[27]},
                {symbol: "US.48.inf.bn.3.28", year: "Soissons · July 1918", title: "Supported 3rd Battalion", sub: "28th Infantry", ref: source[43]}
              ],
            history: "During the Soissons attack, Company D accompanied the 3rd Battalion of the 28th Infantry. The diagram illustrates the brigade gun company.",
            info: description["16-inf-mg"],
            ref: source[43]
          }
        ],
        related: ["26-inf", "28-inf", "1-mg"],
        links: [
          [source[27], "Division history · St. Joire"],
          [source[42], "Overseas movement"],
          [source[43], "Soissons · Company assignments"],
          [source[44], "Army infantry lineage study"]
        ]
      },
      "artillery": {
        name: "1st Field Artillery Brigade",
        origin: "Regular Army · Washington, D.C.",
        stages: [
          {symbol: "US.48.art.bde.1", year: "24 May 1917", title: "Brigade headquarters", sub: "Washington · Organized in part in June", ref: source[59]},
          {symbol: "@artillery", year: "Aug 1917", title: "1st Field Artillery Brigade", sub: "France · Heavy and light regiments", ref: source[60]},
          {symbol: "US.48.art.unit..1", year: "1 Oct 1940", title: "1st Division Artillery", sub: "Madison Barracks · New York", ref: source[61]},
          {symbol: "US.50.art.unit..1", year: "Today", title: "1st Infantry Division Artillery", sub: "Fort Riley · Kansas", ref: source[59]}
        ],
        body: [
          ["1917", "The Army organized part of the headquarters in Washington in June and completed it in France in August. The 5th brought the heavy howitzers. The 6th and 7th supplied the light gun regiments. A trench mortar battery joined in October."],
          ["1919–40", "After occupation duty the brigade returned to the United States. Its headquarters moved from Camp Zachary Taylor to Camp Dix and eventually Fort Hoyle. The Army disbanded it there on 16 October 1939 and reconstituted it in September 1940."],
          ["1957 onward", "The headquarters took the name 1st Infantry Division Artillery in February 1957. The Army activated it again at Fort Riley on 16 October 2015. The 1st Battalions of the 5th and 7th Field Artillery appear in its modern organization."]
        ],
        rows: [],
        links: [
          [source[59], "Division artillery · Official history"],
          [source[61], "Army lineage · Brigade headquarters"],
          [source[62], "Interwar stations"],
          [source[60], "AEF order of battle"],
          [source[42], "Trench mortar battery"]
        ]
      },
      "5-fa": {
        name: "5th Field Artillery",
        origin: "Regular Army · Fort Leavenworth and the Philippines",
        stages: [
          {symbol: "NY.13.art.co", year: "6 Jan 1776", title: "Provincial artillery", sub: "New York · Hamilton’s company", ref: source[63]},
          {symbol: "US.45.art.reg.5", year: "31 May 1907", title: "5th Field Artillery", sub: "Kansas and the Philippines", ref: source[64]},
          {symbol: "@5-fa", year: "1917–18", title: "5th Field Artillery", sub: "155 mm howitzers · Three battalions", ref: source[65]},
          {symbol: "US.50.art.bn.1.5", year: "Today", title: "1st Battalion", sub: "5th Field Artillery · Fort Riley", ref: source[59]}
        ],
        body: [
          ["1776–1901", "Alexander Hamilton’s New York artillery company entered Continental service under John Doughty in 1777. Its line continued through several consolidations and Company F, 4th Artillery, to the 8th Field Artillery Battery in 1901."],
          ["1907", "The 5th assembled at Fort Leavenworth, except for its 2nd Battalion in the Philippines. Hamilton’s branch became Battery D. Its history belongs to that battery within the new regiment."],
          ["1917", "The regiment joined the 1st Expeditionary Division on 8 June and departed El Paso on 23 July. A collision in New York Harbor delayed Batteries E and F aboard Saratoga. They embarked again on 7 August."],
          ["1921 onward", "The 5th left the division in March 1921 and returned in January 1930. In 1940 the regiment became a battalion. In 1957 Battery D provided headquarters for the 1st Field Artillery Battalion, 5th Artillery. The modern 1st Battalion carries Hamilton’s line."]
        ],
        branch: {title: "Hamilton’s company became Battery D", note: "The Army traces the headquarters of today’s 1st Battalion through this specific company.", stages: [{symbol: "NY.13.art.co", year: "6 Jan 1776", title: "Provincial artillery", sub: "New York · Hamilton’s company", ref: source[63]}, {symbol: "US.23.art.co.F.4", year: "1 June 1821", title: "Company F", sub: "4th Artillery", ref: source[63]}, {symbol: "US.45.art.co.D.5", year: "31 May 1907", title: "Battery D", sub: "5th Field Artillery", ref: source[63]}, {symbol: "US.48.art.bn.1.5", year: "15 Feb 1957", title: "1st Battalion headquarters", sub: "5th Artillery", ref: source[63]}], extra: "In 1901 the Army numbered Company F as the 8th Battery. In 1907 it took the letter D. Battery A followed a separate line into the 3rd Battalion."},
        caption: "Select an early marker for its battery history. The two batteries of each battalion appear together. The 1918 diagrams show the wartime howitzers.",
        rows: [
          {
            id: "1-5-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            stages: [
                {symbol: "US.34.art.co.K.5", year: "4 July 1861", title: "Battery K · 5th Artillery", sub: "Fort Greble, Pennsylvania", ref: source[66]},
                {symbol: "US.45.art.co.A.5", year: "31 May 1907", title: "Battery A · 5th FA", sub: "From the 11th Battery", ref: source[66]}
              ],
            history: "The Army assigned the number 11 on 13 February 1901. The 11th Battery took the letter A in 1907. The Army traces this branch to the 3rd Battalion, 5th Field Artillery.",
            info: description["1-5-fa-a"],
            ref: source[66]
          },
          {
            id: "1-5-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            stages: [
                {symbol: "US.45.art.co.O.7", year: "19 Mar 1899", title: "Battery O · 7th Artillery", sub: "Washington Barracks, D.C.", ref: source[67]},
                {symbol: "US.45.art.co.B.5", year: "31 May 1907", title: "Battery B · 5th FA", sub: "From the 16th Battery", ref: source[67]}
              ],
            history: "The Army assigned the number 16 on 13 February 1901. B retained its letter in the 1940 battalion. The Army traces it to the 2nd Battalion, 5th Field Artillery.",
            info: description["1-5-fa-a"],
            ref: source[67]
          },
          {
            id: "2-5-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.45.art.co.29", year: "21 Sept 1901", title: "29th Battery", sub: "Camp Columbia · Havana, Cuba", ref: source[68]},
                {symbol: "US.45.art.co.C.5", year: "31 May 1907", title: "Battery C · 5th FA", sub: "5th Field Artillery", ref: source[68]}
              ],
            history: "The Army made the 29th Battery into C in 1907. A absorbed this branch on 15 December 1941. It later furnished the 4th Battalion line.",
            info: description["1-5-fa-a"],
            ref: source[68]
          },
          {
            id: "2-5-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.13.art.co", year: "6 Jan 1776", title: "Hamilton’s company", sub: "New York Provincial Artillery", ref: source[69]},
                {symbol: "US.45.art.co.D.5", year: "31 May 1907", title: "Battery D · 5th FA", sub: "From the 8th Battery", ref: source[69]}
              ],
            history: "The Army assigned the number 8 on 13 February 1901. The New York company became F of the 4th Artillery in 1821 and the 8th Battery in 1901. D became the 1st Battalion headquarters in 1957.",
            info: description["1-5-fa-a"],
            ref: source[69]
          },
          {
            id: "3-5-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            stages: [
                {symbol: "US.45.art.co.G.6", year: "23 Mar 1898", title: "Battery G · 6th Artillery", sub: "Fort McHenry, Maryland", ref: source[70]},
                {symbol: "US.45.art.co.E.5", year: "31 May 1907", title: "Battery E · 5th FA", sub: "From the 13th Battery", ref: source[70]}
              ],
            history: "The Army assigned the number 13 on 13 February 1901. The collision involving Saratoga delayed E and F until 7 August 1917. Battery B absorbed E in 1939. The Army reconstituted E in 1959.",
            info: description["1-5-fa-a"],
            ref: source[70]
          },
          {
            id: "3-5-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            stages: [
                {symbol: "US.45.art.co.24", year: "26 Sept 1901", title: "24th Battery", sub: "Presidio of San Francisco", ref: source[71]},
                {symbol: "US.45.art.co.F.5", year: "31 May 1907", title: "Battery F · 5th FA", sub: "5th Field Artillery", ref: source[71]}
              ],
            history: "The 24th became F in 1907. F embarked again with E on 7 August 1917. It disbanded in 1939 and returned to the Army Reserve in 1960.",
            info: description["1-5-fa-a"],
            ref: source[71]
          },
          {
            id: "5-fa-hq",
            label: "HQ Company",
            station: "Regimental headquarters",
            group: "Regimental companies",
            stages: [
                {symbol: "US.48.art.reg.5", year: "July 1917", title: "5th Field Artillery", sub: "El Paso, Texas", ref: source[65]}
              ],
            history: "The departure station belongs to the parent regiment. The available evidence does not identify a separate earlier headquarters company. The 1918 table supplies the illustrated organization.",
            info: description["5-fa-hq"],
            ref: source[72]
          },
          {
            id: "5-fa-supply",
            label: "Supply Company",
            station: "Regimental supply",
            group: "Regimental companies",
            stages: [
                {symbol: "US.48.art.reg.5", year: "July 1917", title: "5th Field Artillery", sub: "El Paso, Texas", ref: source[65]}
              ],
            history: "The departure station belongs to the parent regiment. The available evidence does not identify a separate earlier supply company. The 1918 table supplies the illustrated organization.",
            info: description["5-fa-supply"],
            ref: source[72]
          }
        ],
        links: [
          [source[63], "Army certificate · Hamilton’s battery"],
          [source[64], "5th Field Artillery lineage"],
          [source[65], "Embarkation and collision"],
          [source[59], "Modern battalions"],
          [source[72], "Artillery tables"],
          [source[66], "Battery A · Origins"],
          [source[67], "Battery B · Origins"],
          [source[68], "Battery C · Origins"],
          [source[69], "Battery D · Origins"],
          [source[70], "Battery E · Origins"],
          [source[71], "Battery F · Origins"]
        ]
      },
      "6-fa": {
        name: "6th Field Artillery",
        origin: "Regular Army · Fort Riley, Kansas",
        stages: [
          {symbol: "US.15.art.co", year: "1798", title: "Capt. Stille’s company", sub: "Fort Jay · Battery D branch", ref: source[73]},
          {symbol: "US.45.art.reg.6", year: "1 June 1907", title: "6th Field Artillery", sub: "Fort Riley · Kansas", ref: source[74]},
          {symbol: "@6-fa", year: "1917–18", title: "6th Field Artillery", sub: "75 mm guns · Two battalions", ref: source[65]},
          {symbol: "US.50.art.bn.1.6", year: "Today", title: "1st Battalion", sub: "6th Field Artillery · 41st Brigade", ref: source[75]}
        ],
        body: [
          ["1798–1907", "Capt. James Stille organized his company in New York in the 2nd Regiment of Artillerists and Engineers. In 1821 it became B of the 4th Artillery. The 7th Battery designation followed in 1901, then D of the 6th in 1907."],
          ["1917", "The regiment joined the division on 8 June and left Douglas, Arizona, on 23 July. Battery C fired the first American artillery round against German troops in France with a French 75 mm gun in October."],
          ["1939–57", "The 6th left the division in October 1939. In 1941 the Army reorganized the regiment as a battalion and absorbed D into A. It reconstituted D in February 1957 to form the headquarters of the 1st Howitzer Battalion, 6th Artillery."],
          ["Later branches", "The modern 1st Battalion belongs to the 41st Field Artillery Brigade. Its Army lineage follows the old Battery D. The regiment’s other batteries had separate histories."]
        ],
        caption: "The Fort Riley history records each numbered battery’s new letter. These six horse artillery batteries formed the regiment in 1907.",
        rows: [
          {
            id: "1-6-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            stages: [
                {symbol: "US.26.art.co.K.1", year: "11 Aug 1838", title: "Battery K · 1st Artillery", sub: "Fort Hamilton, New York", ref: source[76]},
                {symbol: "US.45.art.co.A.6", year: "11 June 1907", title: "Battery A · 6th FA", sub: "From the 2nd Battery", ref: source[76]}
              ],
            history: "The Army assigned the number 2 on 13 February 1901. The Army retained A in the 1941 battalion. This branch later formed the 2nd Battalion line.",
            info: description["1-6-fa-a"],
            ref: source[76]
          },
          {
            id: "1-6-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            stages: [
                {symbol: "US.45.art.co.22", year: "5 Oct 1901", title: "22nd Battery", sub: "Fort Douglas, Utah", ref: source[77]},
                {symbol: "US.45.art.co.B.6", year: "11 June 1907", title: "Battery B · 6th FA", sub: "6th Field Artillery", ref: source[77]}
              ],
            history: "The 22nd became B in 1907. The Army inactivated B in 1930 and activated it again in 1940. This line became the 3rd Battalion.",
            info: description["1-6-fa-a"],
            ref: source[77]
          },
          {
            id: "1-6-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            stages: [
                {symbol: "US.45.art.co.25", year: "23 Sept 1901", title: "25th Battery", sub: "Philippine Islands", ref: source[78]},
                {symbol: "US.45.art.co.C.6", year: "11 June 1907", title: "Battery C · 6th FA", sub: "6th Field Artillery", ref: source[78]}
              ],
            history: "The 25th became C in 1907. This battery fired the first American artillery round against German troops in France. Its later branch is the 4th Battalion.",
            info: description["1-6-fa-a"],
            ref: source[78]
          },
          {
            id: "2-6-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.15.art.co", year: "1798", title: "Capt. Stille’s company", sub: "Fort Jay, New York", ref: source[73]},
                {symbol: "US.45.art.co.D.6", year: "11 June 1907", title: "Battery D · 6th FA", sub: "From the 7th Battery", ref: source[73]}
              ],
            history: "The Army assigned the number 7 on 13 February 1901. The 7th Battery took the letter D in 1907. A absorbed D in 1941. D’s 1957 reconstitution began the present 1st Battalion headquarters.",
            info: description["1-6-fa-a"],
            ref: source[73]
          },
          {
            id: "2-6-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.45.art.co.20", year: "24 June 1901", title: "20th Battery", sub: "Fort Riley, Kansas", ref: source[79]},
                {symbol: "US.45.art.co.E.6", year: "11 June 1907", title: "Battery E · 6th FA", sub: "6th Field Artillery", ref: source[79]}
              ],
            history: "The 20th became E in 1907. In 1941 Battery B absorbed E. The Army traces E separately in the 5th Battalion record.",
            info: description["1-6-fa-a"],
            ref: source[79]
          },
          {
            id: "2-6-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.45.art.co.21", year: "1901", title: "21st Battery", sub: "Artillery Corps", ref: source[80]},
                {symbol: "US.45.art.co.F.6", year: "1907", title: "Battery F · 6th FA", sub: "6th Field Artillery", ref: source[80]}
              ],
            history: "The Fort Riley history records the 21st Battery’s conversion to F of the 2nd Battalion under General Orders No. 118 in 1907. The Army records F’s merger into the 6th Missile Battalion in September 1963.",
            info: description["1-6-fa-a"],
            ref: source[81]
          },
          {
            id: "6-fa-hq",
            label: "HQ Company",
            station: "Regimental headquarters",
            group: "Regimental companies",
            stages: [
                {symbol: "US.48.art.reg.6", year: "July 1917", title: "6th Field Artillery", sub: "Douglas, Arizona", ref: source[65]}
              ],
            history: "The departure station belongs to the parent regiment. The available evidence does not identify a separate earlier headquarters company. The 1918 table supplies the illustrated organization.",
            info: description["5-fa-hq"],
            ref: source[72]
          },
          {
            id: "6-fa-supply",
            label: "Supply Company",
            station: "Regimental supply",
            group: "Regimental companies",
            stages: [
                {symbol: "US.48.art.reg.6", year: "July 1917", title: "6th Field Artillery", sub: "Douglas, Arizona", ref: source[65]}
              ],
            history: "The departure station belongs to the parent regiment. The available evidence does not identify a separate earlier supply company. The 1918 table supplies the illustrated organization.",
            info: description["5-fa-supply"],
            ref: source[72]
          }
        ],
        links: [
          [source[74], "Army · 6th Field Artillery"],
          [source[65], "Movement from Arizona"],
          [source[82], "Army museum · Battery C’s gun"],
          [source[75], "41st Brigade · 1st Battalion"],
          [source[83], "Occupation and interwar service"],
          [source[72], "Artillery tables"],
          [source[80], "Fort Riley history · All six changes of letter"],
          [source[84], "Original six horse artillery batteries"],
          [source[81], "Battery F · 1963 consolidation"],
          [source[76], "Battery A · Origins"],
          [source[77], "Battery B · Origins"],
          [source[78], "Battery C · Origins"],
          [source[73], "Battery D · Origins"],
          [source[79], "Battery E · Origins"],
          [source[80], "Battery F · Origins"]
        ]
      },
      "7-fa": {
        name: "7th Field Artillery",
        origin: "Regular Army · Fort Sam Houston, Texas",
        stages: [
          {symbol: "US.48.art.reg.7", year: "July 1916", title: "7th Field Artillery", sub: "Fort Sam Houston · Texas", ref: source[85]},
          {symbol: "@7-fa", year: "1917–18", title: "7th Field Artillery", sub: "75 mm guns · Two battalions", ref: source[65]},
          {symbol: "US.48.art.bn.7", year: "1 Oct 1940", title: "7th Field Artillery Battalion", sub: "1st Division", ref: source[85]},
          {symbol: "US.50.art.bn.1.7", year: "Today", title: "1st Battalion", sub: "7th Field Artillery · Fort Riley", ref: source[59]}
        ],
        body: [
          ["July 1916", "The Army constituted the regiment on 1 July. Headquarters Battery organized on 7 July. The six firing batteries followed between 9 and 15 July at Fort Sam Houston."],
          ["1917", "The 7th joined the 1st Expeditionary Division on 8 June. It departed Texas on 22 July, embarked at Hoboken on 28 July and trained at Le Valdahon with the other two artillery regiments."],
          ["1940 onward", "The regiment became a battalion on 1 October 1940. A, B and C absorbed D, E and F respectively. In 1957 Battery A became headquarters of the 1st Howitzer Battalion, 7th Artillery. The Army later restored the field artillery designation."]
        ],
        rows: [
          {
            id: "1-7-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            stages: [
                {symbol: "US.48.art.co.A.7", year: "9 July 1916", title: "Battery A · 7th FA", sub: "Fort Sam Houston, Texas", ref: source[86]},
                {symbol: "US.48.art.co.A.7", year: "8 June 1917", title: "Battery A", sub: "1st Expeditionary Division", ref: source[86]}
              ],
            history: "The Army constituted this battery on 1 July 1916. In the 1940 reorganization it retained its letter and absorbed Battery D.",
            info: description["1-6-fa-a"],
            ref: source[86]
          },
          {
            id: "1-7-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            stages: [
                {symbol: "US.48.art.co.B.7", year: "11 July 1916", title: "Battery B · 7th FA", sub: "Fort Sam Houston, Texas", ref: source[87]},
                {symbol: "US.48.art.co.B.7", year: "8 June 1917", title: "Battery B", sub: "1st Expeditionary Division", ref: source[87]}
              ],
            history: "The Army constituted this battery on 1 July 1916. In the 1940 reorganization it retained its letter and absorbed Battery E.",
            info: description["1-6-fa-a"],
            ref: source[87]
          },
          {
            id: "1-7-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            stages: [
                {symbol: "US.48.art.co.C.7", year: "15 July 1916", title: "Battery C · 7th FA", sub: "Fort Sam Houston, Texas", ref: source[88]},
                {symbol: "US.48.art.co.C.7", year: "8 June 1917", title: "Battery C", sub: "1st Expeditionary Division", ref: source[88]}
              ],
            history: "The Army constituted this battery on 1 July 1916. In the 1940 reorganization it retained its letter and absorbed Battery F.",
            info: description["1-6-fa-a"],
            ref: source[88]
          },
          {
            id: "2-7-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.48.art.co.D.7", year: "9 July 1916", title: "Battery D · 7th FA", sub: "Fort Sam Houston, Texas", ref: source[89]},
                {symbol: "US.48.art.co.D.7", year: "8 June 1917", title: "Battery D", sub: "1st Expeditionary Division", ref: source[89]}
              ],
            history: "The Army constituted this battery on 1 July 1916. Battery A absorbed this battery on 1 October 1940. The Army restored its separate line in 1957.",
            info: description["1-6-fa-a"],
            ref: source[89]
          },
          {
            id: "2-7-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.48.art.co.E.7", year: "12 July 1916", title: "Battery E · 7th FA", sub: "Fort Sam Houston, Texas", ref: source[90]},
                {symbol: "US.48.art.co.E.7", year: "8 June 1917", title: "Battery E", sub: "1st Expeditionary Division", ref: source[90]}
              ],
            history: "The Army constituted this battery on 1 July 1916. Battery B absorbed this battery on 1 October 1940. The Army restored its separate line in 1957.",
            info: description["1-6-fa-a"],
            ref: source[90]
          },
          {
            id: "2-7-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.48.art.co.F.7", year: "15 July 1916", title: "Battery F · 7th FA", sub: "Fort Sam Houston, Texas", ref: source[91]},
                {symbol: "US.48.art.co.F.7", year: "8 June 1917", title: "Battery F", sub: "1st Expeditionary Division", ref: source[91]}
              ],
            history: "The Army constituted this battery on 1 July 1916. Battery C absorbed this battery on 1 October 1940. The Army restored its separate line in 1957.",
            info: description["1-6-fa-a"],
            ref: source[91]
          },
          {
            id: "7-fa-hq",
            label: "HQ Company",
            station: "Regimental headquarters",
            group: "Regimental companies",
            stages: [
                {symbol: "US.48.art.co.HQ.7", year: "7 July 1916", title: "Headquarters Battery", sub: "Fort Sam Houston, Texas", ref: source[92]}
              ],
            history: "Headquarters Battery retained its role in the 1940 battalion. It became headquarters of the 8th Missile Battalion, 7th Artillery, in 1962.",
            info: description["5-fa-hq"],
            ref: source[92]
          },
          {
            id: "7-fa-supply",
            label: "Supply Company",
            station: "Regimental supply",
            group: "Regimental companies",
            stages: [
                {symbol: "US.48.art.reg.7", year: "July 1917", title: "7th Field Artillery", sub: "Fort Sam Houston, Texas", ref: source[65]}
              ],
            history: "The departure station belongs to the parent regiment. The available evidence does not identify a separate earlier supply company. The 1918 table supplies the illustrated organization.",
            info: description["5-fa-supply"],
            ref: source[72]
          }
        ],
        links: [
          [source[85], "Regimental lineage"],
          [source[86], "Battery A and 1st Battalion"],
          [source[92], "Headquarters Battery"],
          [source[65], "Embarkation"],
          [source[59], "Present assignment"],
          [source[72], "Artillery tables"],
          [source[86], "Battery A · Origins"],
          [source[87], "Battery B · Origins"],
          [source[88], "Battery C · Origins"],
          [source[89], "Battery D · Origins"],
          [source[90], "Battery E · Origins"],
          [source[91], "Battery F · Origins"]
        ]
      },
      "1-mortar": {
        name: "1st Trench Mortar Battery",
        origin: "Coast Defenses of the Delaware",
        stages: [
          {symbol: "US.48.art.unit", year: "June 1917", title: "Coast Artillery Corps", sub: "Fort Du Pont · Delaware", ref: source[42]},
          {symbol: "US.48.art.co.1", year: "Aug 1917", title: "Trench mortar training", sub: "Le Valdahon · France", ref: source[42]},
          {symbol: "@1-mortar", year: "1 Oct 1917", title: "1st Trench Mortar Battery", sub: "1st Field Artillery Brigade", ref: source[60]}
        ],
        body: [
          ["June 1917", "The Army drew coast artillery personnel from the defenses of the Delaware to form this battery. The men left Fort Du Pont for Fort Wadsworth in New York Harbor on 25 June."],
          ["August–October", "The battery embarked at Hoboken on 7 August and landed at Saint-Nazaire on 21 August. It departed for training at Le Valdahon on 28 August. The battery joined the division on 1 October."],
          ["Service in France", "The battery served close to the front in the Bois de Remières and later east of Coullemelle. No postwar successor is established here."]
        ],
        rows: [
          {
            id: "1-mortar-battery",
            label: "Mortar Battery",
            station: "Trench mortars",
            group: "Trench mortar battery",
            stages: [
                {symbol: "US.48.art.unit", year: "June 1917", title: "Coast artillerymen", sub: "Fort Du Pont, Delaware", ref: source[42]},
                {symbol: "US.48.art.co.1", year: "1 Oct 1917", title: "1st Trench Mortar Battery", sub: "Assigned to the 1st Division", ref: source[42]}
              ],
            history: "The battery’s origins were in coast defense. The drawing illustrates its later trench mortar role.",
            info: description["1-mortar-battery"],
            ref: source[42]
          }
        ],
        links: [
          [source[42], "Division history · p. 11"],
          [source[93], "Division history · Lorraine"],
          [source[60], "Division assignment"],
          [source[72], "Trench mortar table"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "Machine guns, engineers and signals",
        stages: [
          {symbol: "US.48.hq.unit", year: "1917", title: "Specialist units", sub: "Training camps and Regular Army posts", ref: source[3]},
          {symbol: "@troop-title", year: "1917–18", title: "Division troops", sub: "Directly under division headquarters", ref: source[0]}
        ],
        body: [
          ["Division troops", "The 1st Machine Gun Battalion, 1st Engineers and 2nd Field Signal Battalion reported directly to division headquarters. The headquarters troop appears under division headquarters."],
          ["Different routes to France", "Company C of the signal battalion sailed with the first contingent. The engineers left Washington Barracks in August. Two provisional training companies formed the 1st Machine Gun Battalion at Reffroy on 23 November 1917."]
        ],
        rows: [],
        links: [
          [source[0], "Assigned units"],
          [source[1], "Overseas movement"],
          [source[3], "Machine gun battalion and troop"]
        ]
      },
      "1-mg": {
        name: "1st Machine Gun Battalion",
        origin: "Training battalions of the 18th and 28th Infantry",
        stages: [
          {symbol: "US.48.inf.co.4", year: "Aug 1917", title: "Two training companies", sub: "Gettysburg and Fort Benjamin Harrison", ref: source[42]},
          {symbol: "@1-mg", year: "23 Nov 1917", title: "1st Machine Gun Battalion", sub: "Division troops · Reffroy", ref: source[42]},
          {symbol: "US.48.mg.bn.1.1", year: "July 1918", title: "Division reserve", sub: "Soissons · Two companies", ref: source[43]}
        ],
        body: [
          ["August 1917", "The provisional training battalions of the 18th and 28th Infantry each sent a fourth company. The men came from nine other Regular Army infantry regiments."],
          ["November 1917", "Both companies reached Brest on 12 November and the Gondrecourt training area on 22 November. The division combined them at Reffroy the next day."],
          ["July 1918", "At Soissons the division kept this battalion in reserve while the brigade machine gun companies accompanied the infantry. The company histories below concern the divisional battalion."],
          ["Later service", "The Army’s infantry history cautions that the Regular Army’s composite machine gun battalions did not generally pass their histories to modern units. The regiment that provided a training company does not establish a later successor."]
        ],
        rows: [
          {
            id: "1-mg-a",
            label: "Company A",
            station: "Gettysburg, Pennsylvania",
            group: "Division machine guns",
            stages: [
                {symbol: "US.48.inf.co.4.18", year: "16 Aug 1917", title: "4th Company", sub: "18th Infantry · Training battalion", ref: source[42]},
                {symbol: "US.48.mg.co.A.1", year: "23 Nov 1917", title: "Company A", sub: "Reffroy · France", ref: source[42]}
              ],
            history: "Detachments of the 4th, 7th, 58th, 59th, 60th and 61st Infantry formed the company at Gettysburg, Pennsylvania. It left on 28 October for Hoboken. The men served as Company A in the divisional battalion.",
            info: description["1-mg-a"],
            ref: source[42]
          },
          {
            id: "1-mg-b",
            label: "Company B",
            station: "Fort Benjamin Harrison, Indiana",
            group: "Division machine guns",
            stages: [
                {symbol: "US.48.inf.co.4.28", year: "27 Aug 1917", title: "4th Company", sub: "28th Infantry · Training battalion", ref: source[42]},
                {symbol: "US.48.mg.co.B.1", year: "23 Nov 1917", title: "Company B", sub: "Reffroy · France", ref: source[42]}
              ],
            history: "Detachments of the 10th, 45th and 46th Infantry formed the company at Fort Benjamin Harrison, Indiana. It left on 29 October for Hoboken. The men served as Company B in the divisional battalion.",
            info: description["1-mg-a"],
            ref: source[42]
          }
        ],
        related: ["2-mg", "3-mg"],
        links: [
          [source[42], "Division history · pp. 10–11"],
          [source[43], "Field Artillery Journal · Soissons"],
          [source[44], "Army infantry lineage study"],
          [source[31], "Wartime tables"]
        ]
      },
      "1-eng": {
        name: "1st Engineers",
        origin: "1st Regiment of Engineers · Washington Barracks",
        stages: [
          {symbol: "US.27.eng.co.A", year: "15 May 1846", title: "Company A", sub: "Corps of Engineers", ref: source[94]},
          {symbol: "US.48.eng.reg.1", year: "1 July 1916", title: "1st Engineer Regiment", sub: "Washington Barracks", ref: source[94]},
          {symbol: "@1-eng", year: "1917–18", title: "1st Engineers", sub: "Two battalions · Six companies", ref: source[65]},
          {symbol: "US.50.eng.bn.1.1", year: "17 Oct 2014", title: "1st Engineer Battalion", sub: "1st Brigade Combat Team · 1st Division", ref: source[95]}
        ],
        body: [
          ["1846–1901", "The Army constituted Company A in 1846 and B, C and D on 6 August 1861. These four companies formed a provisional battalion in Washington on 31 December 1861. Congress established the Battalion of Engineers in 1866. Expansion in 1901 produced separate 1st and 2nd Battalions of Engineers."],
          ["1916–17", "The 1st Battalion grew into the 1st Regiment in July 1916. The regiment furnished personnel to form the 6th and 7th Regiments in May 1917. It left Washington Barracks on 6 August, took the name 1st Engineers on 29 August and joined the division in September."],
          ["Gondrecourt", "French engineers trained the 1st Battalion in field fortifications. The 2nd Battalion built barracks for incoming troops. Both battalions trained as infantry."],
          ["October 1939", "The 2nd Battalion became the 27th Engineer Battalion on 9 October and left the division. The 1st Battalion became the division’s 1st Engineer Battalion three days later. The band continued separately at Fort DuPont. In 1942 the 1st became the 1st Engineer Combat Battalion."],
          ["The two battalions after 1939", "The former 2nd Battalion went to Puerto Rico, where it helped build Borinquen Army Air Field. The 27th Engineer Battalion that received that number in 1947 came from the 37th Engineers. The two organizations have separate Army records."]
        ],
        branch: {title: "The 1st Battalion branch", note: "The Army carried the regimental line through the 1st Battalion when it divided the regiment in October 1939.", stages: [{symbol: "US.48.eng.bn.1.1", year: "12 Oct 1939", title: "1st Engineer Battalion", sub: "1st Division", ref: source[94]}, {symbol: "US.48.eng.bn.1.1", year: "1 Aug 1942", title: "1st Engineer Combat Battalion", sub: "1st Infantry Division", ref: source[94]}, {symbol: "US.48.eng.bn.1.1", year: "5 June 1953", title: "1st Engineer Battalion", sub: "Earlier designation restored", ref: source[95]}, {symbol: "US.50.eng.bn.1.1", year: "17 Oct 2014", title: "1st Engineer Battalion", sub: "1st Brigade Combat Team", ref: source[95]}], extra: "The battalion left the division in 2006. The Army activated its lettered companies again in 2014 when it assigned the battalion to the 1st Brigade Combat Team."},
        caption: "The four early companies explain the origin of the battalion. The company rows follow the two wartime battalions. Repeated letters alone cannot establish separate lines back to 1861.",
        rows: [
          {
            id: "1-1-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            stages: [
                {symbol: "US.48.eng.bn.1.1", year: "1917", title: "1st Battalion", sub: "1st Engineers · Washington", ref: source[65]}
              ],
            history: "The 1st Battalion studied trench and dugout construction with French engineers.",
            info: description["1-1-eng-a"],
            ref: source[96]
          },
          {
            id: "1-1-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            stages: [
                {symbol: "US.48.eng.bn.1.1", year: "1917", title: "1st Battalion", sub: "1st Engineers · Washington", ref: source[65]}
              ],
            history: "B reinforced the 16th Infantry near Soissons in July. Sgt. James F. Tracy’s citation also places B at Exermont in October.",
            info: description["1-1-eng-a"],
            ref: source[97]
          },
          {
            id: "1-1-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            stages: [
                {symbol: "US.48.eng.bn.1.1", year: "1917", title: "1st Battalion", sub: "1st Engineers · Washington", ref: source[65]}
              ],
            history: "The 1st Battalion trained in field fortifications in the Gondrecourt area.",
            info: description["1-1-eng-a"],
            ref: source[96]
          },
          {
            id: "2-1-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.48.eng.bn.2.1", year: "1917", title: "2nd Battalion", sub: "1st Engineers · Washington", ref: source[65]}
              ],
            history: "D accompanied the 28th Infantry at Cantigny on 28 May and reinforced the line south of the village.",
            info: description["1-1-eng-a"],
            ref: source[97]
          },
          {
            id: "2-1-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.48.eng.bn.2.1", year: "1917", title: "2nd Battalion", sub: "1st Engineers · Washington", ref: source[65]}
              ],
            history: "The 2nd Battalion built barracks around the training area in France.",
            info: description["1-1-eng-a"],
            ref: source[96]
          },
          {
            id: "2-1-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            stages: [
                {symbol: "US.48.eng.bn.2.1", year: "1917", title: "2nd Battalion", sub: "1st Engineers · Washington", ref: source[65]}
              ],
            history: "The 2nd Battalion worked on quarters for arriving troops. Its companies also trained for infantry duties.",
            info: description["1-1-eng-a"],
            ref: source[96]
          }
        ],
        related: ["1-eng-train", "28-inf"],
        links: [
          [source[94], "Army lineage · 1st Engineer Battalion"],
          [source[65], "Embarkation at Hoboken"],
          [source[96], "Division history · Engineer training"],
          [source[97], "Companies B and D · Official Bulletin"],
          [source[98], "Regimental split in 1939"],
          [source[95], "Army · 1st Engineer Battalion after 1942"],
          [source[99], "27th Engineers · Puerto Rico"],
          [source[100], "Later 27th · Separate lineage"]
        ]
      },
      "2-sig": {
        name: "2nd Field Signal Battalion",
        origin: "2nd Field Battalion · Signal Corps",
        stages: [
          {symbol: "US.45.sig.co", year: "27 July 1898", title: "Companies A and D", sub: "Regular Army Signal Corps", ref: source[101]},
          {symbol: "US.48.sig.bn.2", year: "16 Sept 1916", title: "2nd Field Battalion", sub: "Fort Sam Houston · Texas", ref: source[102]},
          {symbol: "@2-sig", year: "1917–18", title: "2nd Field Signal Battalion", sub: "Radio, wire and outpost companies", ref: source[102]},
          {symbol: "US.50.sig.bn.121", year: "1957–2006", title: "121st Signal Battalion", sub: "Headquarters company branch", ref: source[101]}
        ],
        body: [
          ["1898–1916", "The Army organized Signal Corps Companies A and D on the same day in 1898. Both became field companies in 1910. A converted to radio service in 1915. At Fort Sam Houston the two companies took the letters A and B in the 2nd Field Battalion."],
          ["1917", "The battalion added C on 11 May and joined the 1st Expeditionary Division on 24 May. C went to France first. A and B left Brownsville on 22 July. The Army renamed the battalion on 3 August."],
          ["1921–57", "The battalion became the 1st Signal Company on 9 February 1921. On 15 February 1957 that company became Headquarters and Headquarters Company of the 121st Signal Battalion. The Army activated its other companies at Fort Riley."],
          ["1995–2006", "The 121st inactivated at Fort Riley in December 1995 and returned to active status in Germany in February 1996. The battalion held its inactivation ceremony in Würzburg in June 2006."]
        ],
        rows: [
          {
            id: "2-sig-a",
            label: "Company A",
            station: "Radio company",
            group: "Signal companies",
            stages: [
                {symbol: "US.45.sig.co.A", year: "27 July 1898", title: "Company A", sub: "Signal Corps", ref: source[101]},
                {symbol: "US.48.sig.co.A.2", year: "11 Nov 1916", title: "Company A · 2nd Field", sub: "Brownsville · Texas", ref: source[101]}
              ],
            history: "Field Company A became Radio Company A in October 1915. It reached Gondrecourt on 21 August 1917.",
            info: description["2-sig-a"],
            ref: source[65]
          },
          {
            id: "2-sig-b",
            label: "Company B",
            station: "Wire company",
            group: "Signal companies",
            stages: [
                {symbol: "US.45.sig.co.D", year: "27 July 1898", title: "Company D", sub: "Signal Corps", ref: source[101]},
                {symbol: "US.48.sig.co.B.2", year: "11 Nov 1916", title: "Company B · 2nd Field", sub: "Brownsville · Texas", ref: source[101]}
              ],
            history: "Field Company D became Company B in November 1916. It traveled with A and trained on French wire equipment.",
            info: description["2-sig-b"],
            ref: source[65]
          },
          {
            id: "2-sig-c",
            label: "Company C",
            station: "Outpost company",
            group: "Signal companies",
            stages: [
                {symbol: "US.48.sig.co.C.2", year: "11 May 1917", title: "Company C", sub: "2nd Field Battalion", ref: source[101]},
                {symbol: "US.48.sig.co.C.2", year: "June 1917", title: "Company C · 2nd Field", sub: "Brownsville · Texas", ref: source[101]}
              ],
            history: "C sailed with the first contingent in June, ahead of the rest of its battalion. Its platoons provided communications for the infantry regiments.",
            info: description["2-sig-c"],
            ref: source[28]
          }
        ],
        links: [
          [source[102], "Army Signal Corps lineage"],
          [source[101], "Signal Corps museum · Company changes"],
          [source[28], "First sailing · Company C"],
          [source[65], "Second sailing · A and B"],
          [source[96], "Signal duties"],
          [source[103], "Würzburg ceremony"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "Transport, ammunition, military police and medical units",
        stages: [
          {symbol: "US.48.sup.unit", year: "1917", title: "Regular Army detachments", sub: "Transport, cavalry, infantry and medical units", ref: source[104]},
          {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "1st Division · France", ref: source[0]},
          {symbol: "US.48.hq.unit..1", year: "10 Mar 1921", title: "Special Troops", sub: "Train headquarters personnel · Camp Dix", ref: source[14]}
        ],
        body: [
          ["1917 · Assembly", "The horse battalion of the ammunition train drew volunteers from the 5th, 6th and 12th Cavalry. Men from the 22nd Infantry formed two military police companies. Field hospitals and ambulance companies arrived in several convoys, the last in December."],
          ["1918 · Assignments", "The artillery brigade and ammunition train supported the 42nd Division from 13 to 31 October in the Meuse-Argonne and the 2nd Division from 1 to 4 November. The repair shop appears here as an attachment."],
          ["1921 · Camp Dix", "Personnel from the demobilized train headquarters helped form the division’s Special Troops on 10 March 1921. This connection applies to the headquarters staff. The individual trains and medical companies have their own histories."]
        ],
        rows: [],
        links: [
          [source[0], "Army War College · Trains"],
          [source[105], "Temporary attachments"],
          [source[104], "Cavalry and infantry contributions"],
          [source[14], "Special Troops · Camp Dix"],
          [source[5], "Medical operations"],
          [source[106], "Mobile repair shop table"]
        ]
      },
      "1-mp": {
        name: "1st Train HQ and Military Police",
        origin: "22nd Infantry detachments · Hoboken",
        stages: [
          {symbol: "US.48.inf.reg.22", year: "1917", title: "22nd Infantry", sub: "Personnel for two police companies", ref: source[107]},
          {symbol: "@1-mp", year: "1917–18", title: "1st Train HQ and Military Police", sub: "Division trains · Two companies", ref: source[108]},
          {symbol: "US.48.mp.co.1", year: "31 Mar 1946", title: "1st Military Police Company", sub: "Division police line", ref: source[109]}
        ],
        body: [
          ["May–August 1917", "The Army constituted the military police element in May. Detachments of the 22nd Infantry furnished both police companies at Hoboken, New Jersey. The division history identifies the parent regiment but gives no separate parent company letters."],
          ["France", "Both companies reached the Gondrecourt area on 6 September 1917 after sailing via Halifax and Liverpool. At Soissons one directed traffic and collected stragglers while the other escorted prisoners."],
          ["After the war", "The divisional police line became the 1st Military Police Company in 1946. The Army inactivated that company during the 2006 brigade reorganization. This continuation concerns the police element of the command."]
        ],
        rows: [
          {
            id: "1-mp-1",
            label: "1st MP Company",
            station: "Traffic control",
            group: "Military police",
            stages: [
                {symbol: "US.48.inf.reg.22", year: "1917", title: "22nd Infantry", sub: "Infantry detachment", ref: source[107]},
                {symbol: "US.48.mp.co.1", year: "Aug 1917", title: "1st MP Company", sub: "Hoboken · New Jersey", ref: source[107]}
              ],
            history: "The parent regiment furnished both companies. The detachment embarked at Hoboken on 7 August.",
            info: description["1-mp-1"],
            ref: source[107]
          },
          {
            id: "1-mp-2",
            label: "2nd MP Company",
            station: "Prisoner escort",
            group: "Military police",
            stages: [
                {symbol: "US.48.inf.reg.22", year: "1917", title: "22nd Infantry", sub: "Infantry detachment", ref: source[107]},
                {symbol: "US.48.mp.co.2", year: "Aug 1917", title: "2nd MP Company", sub: "Hoboken · New Jersey", ref: source[107]}
              ],
            history: "The parent regiment furnished both companies. The detachment embarked at Hoboken on 7 August.",
            info: description["1-mp-2"],
            ref: source[107]
          }
        ],
        related: ["hq-troop"],
        links: [
          [source[107], "Formation at Hoboken"],
          [source[108], "1918 organization tables"],
          [source[109], "1st Military Police Company history"]
        ]
      },
      "1-ammo": {
        name: "1st Ammunition Train",
        origin: "Coast Artillery and Regular Army cavalry",
        stages: [
          {symbol: "US.48.cav.unit", year: "23 July 1917", title: "Horse section", sub: "Fort Bliss · Texas", ref: source[110]},
          {symbol: "@1-ammo", year: "1917–18", title: "1st Ammunition Train", sub: "Motor and horse battalions", ref: source[110]},
          {symbol: "US.48.ammo.unit.1", year: "1936–39", title: "1st Ammunition Train", sub: "New York City · Reserve officers", ref: source[110]}
        ],
        body: [
          ["July–August 1917", "Volunteers from the 5th, 6th and 12th Cavalry formed the horse battalion at Fort Bliss. Volunteers from the Coast Artillery Corps supplied the motor battalion. The two contingents embarked separately at Hoboken."],
          ["In France", "The motor battalion landed at Saint-Nazaire on 20 August and joined the artillery at Le Valdahon ten days later. The horse battalion traveled via Liverpool and reached the division’s training area in September."],
          ["1919–39", "After occupation duty at Coblenz, the train returned to New York on 1 September 1919. Its headquarters moved from Camp Zachary Taylor to Camp Dix and then Fort Hoyle, where it inactivated in 1930. Reserve officers staffed a later headquarters in New York. The Army disbanded the train on 16 October 1939."]
        ],
        caption: "The volunteer sources apply to each battalion. The accounts do not divide the men by their original batteries or cavalry troops.",
        rows: [
          {
            id: "1-ammo-a",
            label: "Company A",
            station: "Ammunition trucks",
            group: "Motor battalion",
            stages: [
                {symbol: "US.48.art.unit", year: "1917", title: "Coast Artillery Corps", sub: "Volunteers", ref: source[65]},
                {symbol: "US.48.ammo.bn..1", year: "7 Aug 1917", title: "Motor battalion", sub: "Hoboken · Embarkation", ref: source[65]}
              ],
            history: "The 1918 table identifies the company’s transport. The earlier personnel record covers the battalion as a whole.",
            info: description["1-ammo-a"],
            ref: source[108]
          },
          {
            id: "1-ammo-b",
            label: "Company B",
            station: "Ammunition trucks",
            group: "Motor battalion",
            stages: [
                {symbol: "US.48.art.unit", year: "1917", title: "Coast Artillery Corps", sub: "Volunteers", ref: source[65]},
                {symbol: "US.48.ammo.bn..1", year: "7 Aug 1917", title: "Motor battalion", sub: "Hoboken · Embarkation", ref: source[65]}
              ],
            history: "The 1918 table identifies the company’s transport. The earlier personnel record covers the battalion as a whole.",
            info: description["1-ammo-a"],
            ref: source[108]
          },
          {
            id: "1-ammo-c",
            label: "Company C",
            station: "Ammunition trucks",
            group: "Motor battalion",
            stages: [
                {symbol: "US.48.art.unit", year: "1917", title: "Coast Artillery Corps", sub: "Volunteers", ref: source[65]},
                {symbol: "US.48.ammo.bn..1", year: "7 Aug 1917", title: "Motor battalion", sub: "Hoboken · Embarkation", ref: source[65]}
              ],
            history: "The 1918 table identifies the company’s transport. The earlier personnel record covers the battalion as a whole.",
            info: description["1-ammo-a"],
            ref: source[108]
          },
          {
            id: "1-ammo-d",
            label: "Company D",
            station: "Ammunition trucks",
            group: "Motor battalion",
            stages: [
                {symbol: "US.48.art.unit", year: "1917", title: "Coast Artillery Corps", sub: "Volunteers", ref: source[65]},
                {symbol: "US.48.ammo.bn..1", year: "7 Aug 1917", title: "Motor battalion", sub: "Hoboken · Embarkation", ref: source[65]}
              ],
            history: "The 1918 table identifies the company’s transport. The earlier personnel record covers the battalion as a whole.",
            info: description["1-ammo-a"],
            ref: source[108]
          },
          {
            id: "1-ammo-e",
            label: "Company E",
            station: "Artillery caissons",
            group: "Horse battalion",
            stages: [
                {symbol: "US.48.cav.unit", year: "1917", title: "5th, 6th and 12th Cavalry", sub: "Fort Bliss · Texas", ref: source[107]},
                {symbol: "US.48.ammo.bn..1", year: "11 Aug 1917", title: "Horse battalion", sub: "Hoboken · Embarkation", ref: source[107]}
              ],
            history: "The 1918 table identifies the company’s transport. The earlier personnel record covers the battalion as a whole.",
            info: description["1-ammo-e"],
            ref: source[108]
          },
          {
            id: "1-ammo-f",
            label: "Company F",
            station: "Artillery caissons",
            group: "Horse battalion",
            stages: [
                {symbol: "US.48.cav.unit", year: "1917", title: "5th, 6th and 12th Cavalry", sub: "Fort Bliss · Texas", ref: source[107]},
                {symbol: "US.48.ammo.bn..1", year: "11 Aug 1917", title: "Horse battalion", sub: "Hoboken · Embarkation", ref: source[107]}
              ],
            history: "The 1918 table identifies the company’s transport. The earlier personnel record covers the battalion as a whole.",
            info: description["1-ammo-e"],
            ref: source[108]
          },
          {
            id: "1-ammo-g",
            label: "Company G",
            station: "Combat wagons",
            group: "Horse battalion",
            stages: [
                {symbol: "US.48.cav.unit", year: "1917", title: "5th, 6th and 12th Cavalry", sub: "Fort Bliss · Texas", ref: source[107]},
                {symbol: "US.48.ammo.bn..1", year: "11 Aug 1917", title: "Horse battalion", sub: "Hoboken · Embarkation", ref: source[107]}
              ],
            history: "The 1918 table identifies the company’s transport. The earlier personnel record covers the battalion as a whole.",
            info: description["1-ammo-g"],
            ref: source[108]
          }
        ],
        related: ["artillery", "1-ord-shop"],
        links: [
          [source[65], "Coast Artillery volunteers"],
          [source[107], "Cavalry contingents"],
          [source[110], "Army register · Fort Bliss to 1939"],
          [source[108], "Truck, caisson and wagon tables"]
        ]
      },
      "1-supply": {
        name: "1st Supply Train",
        origin: "Quartermaster Corps and three truck companies",
        stages: [
          {symbol: "US.48.trk.unit", year: "1917–18", title: "Motor transport", sub: "Quartermaster and divisional units", ref: source[111]},
          {symbol: "@1-supply", year: "17 Feb 1918", title: "1st Supply Train", sub: "Six truck companies · France", ref: source[111]},
          {symbol: "US.48.sup.unit.1", year: "1926", title: "1st Division Quartermaster Train", sub: "Consolidation", ref: source[112]},
          {symbol: "US.48.sup.bn.1.1", year: "1936–39", title: "1st Battalion HQ", sub: "1st Quartermaster Regiment", ref: source[112]}
        ],
        body: [
          ["17 February 1918", "The division built a motor supply train in France. The division history locates its organization at Gondrecourt. The Army’s interwar register gives Nevil-la-Tour for the same date. The two accounts agree on the formation date."],
          ["Three supply trains", "The wagon train first intended for the 1st Division went to the Services of Supply as Wagon Companies 100 and 101. A motor train raised in the United States for the division became the First Army Motor Supply Train and later the 439th. The division kept the train it had formed in France."],
          ["1921–26", "On 23 March 1921 the wartime train demobilized at Camp Dix. Its personnel and equipment helped organize the new division quartermaster train. On 29 January 1926 the Army reconstituted the wartime train and consolidated it with the quartermaster train."],
          ["1936–39", "The headquarters became 1st Battalion headquarters of the 1st Quartermaster Regiment on 1 May 1936. The Army disbanded that headquarters on 16 October 1939."]
        ],
        caption: "The division identifies the parent companies of D, E and F. Its account groups A, B and C together as Quartermaster Corps personnel.",
        rows: [
          {
            id: "1-supply-a",
            label: "Company A",
            station: "Motor transport",
            group: "Motor truck companies",
            stages: [
                {symbol: "US.48.sup.unit", year: "1918", title: "Quartermaster Corps", sub: "Personnel for A, B and C", ref: source[113]}
              ],
            history: "The source names the corps. It gives no separate parent truck company for A.",
            info: description["1-supply-a"],
            ref: source[113]
          },
          {
            id: "1-supply-b",
            label: "Company B",
            station: "Motor transport",
            group: "Motor truck companies",
            stages: [
                {symbol: "US.48.sup.unit", year: "1918", title: "Quartermaster Corps", sub: "Personnel for A, B and C", ref: source[113]}
              ],
            history: "The source names the corps. It gives no separate parent truck company for B.",
            info: description["1-supply-a"],
            ref: source[113]
          },
          {
            id: "1-supply-c",
            label: "Company C",
            station: "Motor transport",
            group: "Motor truck companies",
            stages: [
                {symbol: "US.48.sup.unit", year: "1918", title: "Quartermaster Corps", sub: "Personnel for A, B and C", ref: source[113]}
              ],
            history: "The source names the corps. It gives no separate parent truck company for C.",
            info: description["1-supply-a"],
            ref: source[113]
          },
          {
            id: "1-supply-d",
            label: "Company D",
            station: "Motor transport",
            group: "Motor truck companies",
            stages: [
                {symbol: "US.48.trk.co.12.2", year: "Before transfer", title: "Motor Truck Company 12", sub: "2nd Division", ref: source[111]}
              ],
            history: "Motor Truck Company 12 from the 2nd Division furnished Company D of the division’s supply train.",
            info: description["1-supply-a"],
            ref: source[113]
          },
          {
            id: "1-supply-e",
            label: "Company E",
            station: "Motor transport",
            group: "Motor truck companies",
            stages: [
                {symbol: "US.48.trk.co.6.101", year: "Before transfer", title: "6th Company", sub: "101st Supply Train · 26th Division", ref: source[111]}
              ],
            history: "6th Company from the 101st Supply Train · 26th Division furnished Company E of the division’s supply train.",
            info: description["1-supply-a"],
            ref: source[114]
          },
          {
            id: "1-supply-f",
            label: "Company F",
            station: "Organized 23 April",
            group: "Motor truck companies",
            stages: [
                {symbol: "US.48.trk.co.303.401", year: "Before transfer", title: "Motor Transport Co. 303", sub: "401st Motor Supply Train", ref: source[111]}
              ],
            history: "Motor Transport Co. 303 from the 401st Motor Supply Train furnished Company F of the division’s supply train.",
            info: description["1-supply-a"],
            ref: source[114]
          }
        ],
        links: [
          [source[113], "Division history · Companies A–D"],
          [source[114], "Division history · Companies E and F"],
          [source[111], "AEF staff report · Three trains"],
          [source[112], "Interwar register · Consolidation"]
        ]
      },
      "1-eng-train": {
        name: "1st Engineer Train",
        origin: "Recruits from the 6th Regiment of Engineers",
        stages: [
          {symbol: "US.48.eng.reg.6", year: "June 1917", title: "6th Engineers", sub: "Washington Barracks · Personnel source", ref: source[113]},
          {symbol: "US.48.eng.co..1", year: "12 June 1917", title: "Engineer train", sub: "Washington Barracks", ref: source[113]},
          {symbol: "@1-eng-train", year: "15 Jan 1918", title: "1st Engineer Train", sub: "Gondrecourt · Transport detachment", ref: source[113]}
        ],
        body: [
          ["June 1917", "Sixty recruits from the new 6th Regiment of Engineers formed the train at Washington Barracks. Fifty more recruits arrived on 24 June for a searchlight section. Its strength grew to four officers and 170 enlisted men."],
          ["France", "The train left Washington with the 1st Regiment on 6 August and arrived at Saint-Nazaire on 20 August. It split into sections. The detachment that furnished the division’s engineer train reached the Gondrecourt area on 15 January 1918. The division history does not identify a later successor."]
        ],
        rows: [
          {
            id: "1-eng-train-train",
            label: "Engineer Train",
            station: "Engineer transport",
            group: "Transport detachment",
            stages: [
                {symbol: "US.48.eng.reg.6", year: "12 June 1917", title: "6th Engineers", sub: "Sixty recruits", ref: source[113]}
              ],
            history: "The enlisted nucleus came from the 6th. The detachment reached the division in January 1918.",
            info: description["1-eng-train-train"],
            ref: source[113]
          }
        ],
        related: ["1-eng"],
        links: [
          [source[113], "Engineer train and searchlight section"],
          [source[108], "Equipment tables"]
        ]
      },
      "1-san": {
        name: "1st Sanitary Train",
        origin: "Regular Army ambulance companies and field hospitals",
        stages: [
          {symbol: "US.48.med.unit", year: "June 1917", title: "First medical contingent", sub: "Fort Sam Houston · Texas", ref: source[28]},
          {symbol: "@1-san", year: "3 Aug 1917", title: "1st Sanitary Train", sub: "Headquarters · New York City", ref: source[115]},
          {symbol: "US.48.med.reg.1", year: "10 Feb 1921", title: "1st Medical Regiment", sub: "Headquarters branch", ref: source[116]},
          {symbol: "US.50.med.bde.1", year: "6 June 2000", title: "1st Medical Brigade", sub: "Headquarters lineage", ref: source[117]}
        ],
        body: [
          ["First arrivals", "Field Hospital 13 and Ambulance Company 13 reached France with the first contingent. They drove from Saint-Nazaire to the Gondrecourt training area in July. The Army formed train headquarters in New York on 3 August."],
          ["August–December 1917", "The units numbered 2 and 12 sailed in August. The two units numbered 3 arrived separately in December, one from Fort Bliss and one from Fort Oglethorpe. Matching numbers did not always mean a shared home station."],
          ["1918", "The hospitals changed assignments as the division moved. The diagrams show representative transport. Field Hospital 2 exchanged its animal transport for motor vehicles during the campaign."],
          ["Headquarters after 1918", "The train headquarters became 1st Medical Regiment headquarters in 1921. Following later consolidation with the regiment’s service company, the headquarters continued through the 1st Medical Group to the 1st Medical Brigade. This lineage applies to headquarters. The eight unit histories below remain distinct."]
        ],
        caption: "The early cards show departure stations. Each 1918 card opens the unit diagram and a note about its work in France.",
        rows: [
          {
            id: "1-san-amb-2",
            label: "Ambulance Co. 2",
            station: "Ambulance section",
            group: "Ambulance companies",
            stages: [
                {symbol: "US.48.med.co.2", year: "6 Aug 1917", title: "Ambulance Co. 2", sub: "Fort Sam Houston · Texas", ref: source[107]}
              ],
            history: "Company 2 took over the dressing station at Mandres on 1 March.",
            info: description["1-san-amb-2"],
            ref: source[118]
          },
          {
            id: "1-san-amb-3",
            label: "Ambulance Co. 3",
            station: "Ambulance section",
            group: "Ambulance companies",
            stages: [
                {symbol: "US.48.med.co.3", year: "1 Dec 1917", title: "Ambulance Co. 3", sub: "Fort Oglethorpe · Georgia", ref: source[107]}
              ],
            history: "Company 3 relieved Company 2 at Mandres in March. Its men also operated the dressing station at Bacouel.",
            info: description["1-san-amb-3"],
            ref: source[118]
          },
          {
            id: "1-san-amb-12",
            label: "Ambulance Co. 12",
            station: "Ambulance section",
            group: "Ambulance companies",
            stages: [
                {symbol: "US.48.med.co.12", year: "5 Aug 1917", title: "Ambulance Co. 12", sub: "Fort Bliss · Texas", ref: source[107]}
              ],
            history: "Company 12 relieved Company 13 at the front on 21 March. Ambulances ran forward from Ménil-la-Tour.",
            info: description["1-san-amb-3"],
            ref: source[118]
          },
          {
            id: "1-san-amb-13",
            label: "Ambulance Co. 13",
            station: "Ambulance section",
            group: "Ambulance companies",
            stages: [
                {symbol: "US.48.med.co.6", year: "June 1917", title: "Ambulance Co. 6", sub: "Fort Sam Houston · Texas", ref: source[28]}
              ],
            history: "The division history gives No. 6 as the earlier number of Ambulance Company 13. It served the front from Ménil-la-Tour before Company 12 relieved it.",
            info: description["1-san-amb-3"],
            ref: source[118]
          },
          {
            id: "1-hosp-fh-2",
            label: "Field Hospital 2",
            station: "Hospital section",
            group: "Field hospitals",
            stages: [
                {symbol: "US.48.med.co.2", year: "6 Aug 1917", title: "Field Hospital 2", sub: "Fort Sam Houston · Texas", ref: source[107]}
              ],
            history: "Hospital 2 treated contagious cases at Avrainville. Its transport later changed from wagons to motor vehicles.",
            info: description["1-hosp-fh-2"],
            ref: source[60]
          },
          {
            id: "1-hosp-fh-3",
            label: "Field Hospital 3",
            station: "Hospital section",
            group: "Field hospitals",
            stages: [
                {symbol: "US.48.med.co.3", year: "1 Dec 1917", title: "Field Hospital 3", sub: "Fort Bliss · Texas", ref: source[107]}
              ],
            history: "Hospital 3 conducted triage at Griscourt. Its men reached Gondrecourt on 29 December 1917.",
            info: description["1-hosp-fh-3"],
            ref: source[60]
          },
          {
            id: "1-hosp-fh-12",
            label: "Field Hospital 12",
            station: "Hospital section",
            group: "Field hospitals",
            stages: [
                {symbol: "US.48.med.co.12", year: "5 Aug 1917", title: "Field Hospital 12", sub: "Fort Bliss · Texas", ref: source[107]}
              ],
            history: "Hospital 12 handled surgical cases. Mobile Surgical Unit 2 joined it at Bonvillers on 20 May 1918.",
            info: description["1-hosp-fh-3"],
            ref: source[113]
          },
          {
            id: "1-hosp-fh-13",
            label: "Field Hospital 13",
            station: "Hospital section",
            group: "Field hospitals",
            stages: [
                {symbol: "US.48.med.co.13", year: "June 1917", title: "Field Hospital 13", sub: "Fort Sam Houston · Texas", ref: source[28]}
              ],
            history: "The first contingent’s hospital treated the sick in the training area. A later station at Rogéville handled illness and skin disease.",
            info: description["1-hosp-fh-3"],
            ref: source[60]
          }
        ],
        links: [
          [source[28], "First medical contingent"],
          [source[107], "August and December departures"],
          [source[115], "Army Medical Department · Arrival"],
          [source[118], "Dressing stations and ambulances"],
          [source[60], "Field hospitals and transport"],
          [source[116], "Army Medical Department · Headquarters lineage"],
          [source[117], "1st Medical Brigade history"]
        ]
      },
      "1-ord-shop": {
        name: "1st Mobile Ordnance Repair Shop",
        origin: "Ordnance specialists · Governors Island",
        stages: [
          {symbol: "US.48.ord.unit", year: "10 June 1917", title: "Ordnance specialists", sub: "Governors Island · New York", ref: source[113]},
          {symbol: "@1-ord-shop", year: "12 Jan 1918", title: "1st Mobile Ordnance Repair Shop", sub: "France · Army organization date", ref: source[119]},
          {symbol: "US.48.ord.co.1", year: "28 Jan 1927", title: "1st Ordnance Company", sub: "Consolidated lineage", ref: source[119]},
          {symbol: "US.50.ord.co.1", year: "21 Dec 1972", title: "1st Maintenance Company", sub: "Fort Riley · Kansas", ref: source[119]}
        ],
        body: [
          ["1917 · Personnel", "The division history places the initial group at Governors Island on 10 June. Artillery specialists went to Le Valdahon and small-arms specialists to Gondrecourt. The groups reunited in November."],
          ["1918–19 · Official organization", "The Army’s lineage certificate dates the formal organization to 12 January 1918 in France. The AEF staff report also identifies the shop as a unit organized overseas. The Army disbanded it on 27 September 1919."],
          ["1927–42", "The Army reconstituted the shop and combined it with the 1st Ordnance Company. That company itself began at Pig Point, Virginia, as the 9th Light Mobile Ordnance Repair Shop in September 1919. The combined unit left the division in 1939 and became a medium maintenance company in 1942."],
          ["1953–72", "The company again took the ordnance designation in 1953. After intervals of inactive service the Army activated it at Fort Riley in 1972 as the 1st Maintenance Company."]
        ],
        rows: [
          {
            id: "1-ord-shop",
            label: "1st Mobile Ordnance Repair Shop",
            station: "Repair personnel",
            group: "Mobile workshop",
            stages: [
                {symbol: "US.48.ord.unit", year: "Nov 1917", title: "Combined specialists", sub: "Artillery and small arms", ref: source[113]}
              ],
            history: "The diagram illustrates the authorized repair organization. The first contingent and the formally organized unit have different dates in the sources.",
            info: description["1-ord-shop"],
            ref: source[119]
          }
        ],
        related: ["1-ammo"],
        links: [
          [source[113], "First contingent · Division history"],
          [source[111], "AEF staff history"],
          [source[119], "Army certificate · Consolidation and annex"],
          [source[106], "Mobile repair shop table"]
        ]
      },
    }
  };
})();
