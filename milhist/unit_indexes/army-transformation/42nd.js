// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=284",
    /* 1 */ "https://rainbowvets.org/wp-content/uploads/42sum.pdf#page=10",
    /* 2 */ "https://rainbowvets.org/wp-content/uploads/AA1.pdf#page=39",
    /* 3 */ "https://www.army.mil/article/191270/",
    /* 4 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/DivisionAndCombinedArmsBrigades/42dInfantryDivision/Headquarters%20and%20Headquarters%20Battalion%2042d%20Infantry%20Division.pdf?ver=CILmSozjOo7Gc-2-2_NAkA%3D%3D#page=1",
    /* 5 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=373",
    /* 6 */ "https://achh.army.mil/history/book-wwi-divisionalmedsrvc-combatdivs/",
    /* 7 */ "https://dmna.ny.gov/units/?unit=1227544680",
    /* 8 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/DivisionAndCombinedArmsBrigades/42dInfantryDivision/Headquarters%20and%20Headquarters%20Battalion%2042d%20Infantry%20Division.pdf?ver=CILmSozjOo7Gc-2-2_NAkA%3D%3D#page=2",
    /* 9 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/DivisionAndCombinedArmsBrigades/42dInfantryDivision/Headquarters%20and%20Headquarters%20Battalion%2042d%20Infantry%20Division.pdf?ver=CILmSozjOo7Gc-2-2_NAkA%3D%3D#page=3",
    /* 10 */ "https://dmna.ny.gov/units/?unit=1204913104",
    /* 11 */ "https://dmna.ny.gov/arng/42div/?id=history&lang=en",
    /* 12 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Louisiana-1938-PDF-Book.pdf#page=132",
    /* 13 */ "https://centennial.legion.org/louisiana/post19/2017/05/28/jennings-national-guard-unit-activated-and-served-world-war-i",
    /* 14 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Louisiana-1938-PDF-Book.pdf#page=109",
    /* 15 */ "https://rainbowvets.org/wp-content/uploads/AA1.pdf#page=41",
    /* 16 */ "https://rainbowvets.org/wp-content/uploads/AA1.pdf#page=48",
    /* 17 */ "https://tile.loc.gov/storage-services/service/ndnp/scu/batch_scu_jubilee_ver02/data/sn83007465/00415620536/1917081701/0477.pdf",
    /* 18 */ "https://rainbowvets.org/wp-content/uploads/AA1.pdf#page=40",
    /* 19 */ "https://museum.dmna.ny.gov/application/files/7015/7971/7577/NYNG1934_08.pdf#page=12",
    /* 20 */ "https://museum.dmna.ny.gov/unit-history/infantry-1/69th-regiment-new-york-national-guard",
    /* 21 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_213",
    /* 22 */ "https://dmna.ny.gov/pressroom/?id=1300895006",
    /* 23 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_241",
    /* 24 */ "https://museum.dmna.ny.gov/application/files/7715/8022/3037/AG_Report_1917.pdf#page=186",
    /* 25 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_227",
    /* 26 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_232",
    /* 27 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_236",
    /* 28 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_246",
    /* 29 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_251",
    /* 30 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_255",
    /* 31 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_259",
    /* 32 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_264",
    /* 33 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_268",
    /* 34 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_273",
    /* 35 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_277",
    /* 36 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_215",
    /* 37 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_221",
    /* 38 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_224",
    /* 39 */ "https://museum.dmna.ny.gov/unit-history/conflict/world-war-1-1914-1918/165th-infantry-regiment-69th-new-york",
    /* 40 */ "https://dmna.ny.gov/units/",
    /* 41 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/148th%20Infantry%20Regiment.pdf?ver=0X-nvUrAHcL8nFdeErRKLQ%3D%3D",
    /* 42 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_285",
    /* 43 */ "https://rainbowvets.org/wp-content/uploads/1st-Bn-166th-Infantry-42nd-Division.pdf#page=43",
    /* 44 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_294",
    /* 45 */ "https://rainbowvets.org/wp-content/uploads/1st-Bn-166th-Infantry-42nd-Division.pdf#page=55",
    /* 46 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_299",
    /* 47 */ "https://rainbowvets.org/wp-content/uploads/1st-Bn-166th-Infantry-42nd-Division.pdf#page=65",
    /* 48 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_304",
    /* 49 */ "https://rainbowvets.org/wp-content/uploads/1st-Bn-166th-Infantry-42nd-Division.pdf#page=79",
    /* 50 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_308",
    /* 51 */ "https://www.seekingmyroots.com/members/files/H009265.pdf#page=52",
    /* 52 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_313",
    /* 53 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_317",
    /* 54 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_322",
    /* 55 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_326",
    /* 56 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_331",
    /* 57 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_336",
    /* 58 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_340",
    /* 59 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_345",
    /* 60 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_286",
    /* 61 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_350",
    /* 62 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_291",
    /* 63 */ "https://rainbowvets.org/wp-content/uploads/1st-Bn-166th-Infantry-42nd-Division.pdf#page=13",
    /* 64 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/Transportation/1157th%20Transportation%20Company.pdf?ver=wI-CMCGRWmlTMkEU8sNGOQ%3D%3D",
    /* 65 */ "https://www.b-1-105.us/wisconsin-military-history/150th-machine-gun-battalion-during-world-war-i/history-of-the-150th-machine-gun-battalion/",
    /* 66 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_352",
    /* 67 */ "https://www.b-1-105.us/wisconsin-military-history/150th-machine-gun-battalion-during-world-war-i/roster-of-co-d-150th-machine-gun-battalion/",
    /* 68 */ "https://encyclopediaofalabama.org/article/167th-alabama-infantry-regiment/",
    /* 69 */ "https://ldsgenealogy.com/AL/books/History-of-Alabama-and-dictionary-of-Alabama-biography-Volume-I-part-119.htm",
    /* 70 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_370",
    /* 71 */ "https://www.7atc.army.mil/Media-News/Video/dvpTag/167th/",
    /* 72 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_381",
    /* 73 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_386",
    /* 74 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_390",
    /* 75 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_394",
    /* 76 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_399",
    /* 77 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_403",
    /* 78 */ "https://worldwartwoveterans.org/wp-content/uploads/2022/03/National-Guard-of-the-State-of-Alabama-1938.pdf#page=53",
    /* 79 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_408",
    /* 80 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_412",
    /* 81 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_417",
    /* 82 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/SupportSustainment/Headquarters%20and%20Headquarters%20Company%20135th%20Sustainment%20Command.pdf?ver=lcKg2mt7Bp9OpYgJdf1QXQ%3D%3D",
    /* 83 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_421",
    /* 84 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_426",
    /* 85 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_430",
    /* 86 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_371",
    /* 87 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_375",
    /* 88 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_379",
    /* 89 */ "https://upload.wikimedia.org/wikipedia/commons/a/a7/Iowa_troops_in_Mexican_border_service%2C_1916-1917._%28IA_iowatroopsinmexi00drey%29.pdf#page=95",
    /* 90 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/168th%20Infantry%20Regiment.pdf?ver=g1ZSpZWFyl0dT4zh3bE1AA%3D%3D",
    /* 91 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_437",
    /* 92 */ "https://upload.wikimedia.org/wikipedia/commons/a/a7/Iowa_troops_in_Mexican_border_service%2C_1916-1917._%28IA_iowatroopsinmexi00drey%29.pdf#page=75",
    /* 93 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_449",
    /* 94 */ "https://upload.wikimedia.org/wikipedia/commons/a/a7/Iowa_troops_in_Mexican_border_service%2C_1916-1917._%28IA_iowatroopsinmexi00drey%29.pdf#page=77",
    /* 95 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_454",
    /* 96 */ "https://upload.wikimedia.org/wikipedia/commons/a/a7/Iowa_troops_in_Mexican_border_service%2C_1916-1917._%28IA_iowatroopsinmexi00drey%29.pdf#page=79",
    /* 97 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_458",
    /* 98 */ "https://upload.wikimedia.org/wikipedia/commons/a/a7/Iowa_troops_in_Mexican_border_service%2C_1916-1917._%28IA_iowatroopsinmexi00drey%29.pdf#page=81",
    /* 99 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_463",
    /* 100 */ "https://upload.wikimedia.org/wikipedia/commons/a/a7/Iowa_troops_in_Mexican_border_service%2C_1916-1917._%28IA_iowatroopsinmexi00drey%29.pdf#page=83",
    /* 101 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_468",
    /* 102 */ "https://upload.wikimedia.org/wikipedia/commons/a/a7/Iowa_troops_in_Mexican_border_service%2C_1916-1917._%28IA_iowatroopsinmexi00drey%29.pdf#page=85",
    /* 103 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_472",
    /* 104 */ "https://upload.wikimedia.org/wikipedia/commons/a/a7/Iowa_troops_in_Mexican_border_service%2C_1916-1917._%28IA_iowatroopsinmexi00drey%29.pdf#page=87",
    /* 105 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_477",
    /* 106 */ "https://upload.wikimedia.org/wikipedia/commons/a/a7/Iowa_troops_in_Mexican_border_service%2C_1916-1917._%28IA_iowatroopsinmexi00drey%29.pdf#page=89",
    /* 107 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_481",
    /* 108 */ "https://upload.wikimedia.org/wikipedia/commons/a/a7/Iowa_troops_in_Mexican_border_service%2C_1916-1917._%28IA_iowatroopsinmexi00drey%29.pdf#page=91",
    /* 109 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_486",
    /* 110 */ "https://upload.wikimedia.org/wikipedia/commons/a/a7/Iowa_troops_in_Mexican_border_service%2C_1916-1917._%28IA_iowatroopsinmexi00drey%29.pdf#page=93",
    /* 111 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_490",
    /* 112 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_495",
    /* 113 */ "https://upload.wikimedia.org/wikipedia/commons/a/a7/Iowa_troops_in_Mexican_border_service%2C_1916-1917._%28IA_iowatroopsinmexi00drey%29.pdf#page=97",
    /* 114 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_499",
    /* 115 */ "https://upload.wikimedia.org/wikipedia/commons/a/a7/Iowa_troops_in_Mexican_border_service%2C_1916-1917._%28IA_iowatroopsinmexi00drey%29.pdf#page=100",
    /* 116 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_438",
    /* 117 */ "https://upload.wikimedia.org/wikipedia/commons/a/a7/Iowa_troops_in_Mexican_border_service%2C_1916-1917._%28IA_iowatroopsinmexi00drey%29.pdf#page=99",
    /* 118 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_443",
    /* 119 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/168th%20Infantry%20Regiment.pdf?ver=g1ZSpZWFyl0dT4zh3bE1AA%3D%3D#page=2",
    /* 120 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_447",
    /* 121 */ "https://history.army.mil/Portals/143/Images/Publications/ArmyHistoryMag/pdf/AH135.pdf#page=13",
    /* 122 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/06/Iowa-1938-Part-2-of-4.pdf#page=52",
    /* 123 */ "https://www.officialmilitaryribbons.com/pdf/army_divisions_brigade_lineage_honors_pdf/Headquarters%20and%20Headquarters%20Company%2C%2048th%20Infantry%20Brigade%20Combat%20Team.pdf",
    /* 124 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_505",
    /* 125 */ "https://media-cdn.dvidshub.net/pubs/pdf_45435.pdf#page=13",
    /* 126 */ "https://www.officialmilitaryribbons.com/pdf/army_divisions_brigade_lineage_honors_pdf/Headquarters%20and%20Headquarters%20Company%2C%2048th%20Infantry%20Brigade%20Combat%20Team.pdf#page=7",
    /* 127 */ "https://www.officialmilitaryribbons.com/pdf/army_divisions_brigade_lineage_honors_pdf/Headquarters%20and%20Headquarters%20Company%2C%2048th%20Infantry%20Brigade%20Combat%20Team.pdf#page=2",
    /* 128 */ "https://www.officialmilitaryribbons.com/pdf/army_divisions_brigade_lineage_honors_pdf/Headquarters%20and%20Headquarters%20Company%2C%2048th%20Infantry%20Brigade%20Combat%20Team.pdf#page=4",
    /* 129 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=197",
    /* 130 */ "https://rainbowvets.org/wp-content/uploads/AA1.pdf#page=46",
    /* 131 */ "https://www.hmdb.org/m.asp?m=315562",
    /* 132 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=299",
    /* 133 */ "https://achh.army.mil/history/book-wwi-fieldoperations-combatdivs/",
    /* 134 */ "https://rainbowvets.org/wp-content/uploads/AA1.pdf#page=44",
    /* 135 */ "https://www.pritzkermilitary.org/sites/default/files/files/149th_Field_Artillery_Newspaper_Finding_Aid_Feb_2018.pdf#page=1",
    /* 136 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_109",
    /* 137 */ "https://rainbowvets.org/wp-content/uploads/Battery-E-149th-FS-42nd-Division.pdf",
    /* 138 */ "https://uiaa.org/veterans/curtis-g-redden/",
    /* 139 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_114",
    /* 140 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_118",
    /* 141 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_122",
    /* 142 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_125",
    /* 143 */ "https://rainbowvets.org/wp-content/uploads/Battery-E-149th-FS-42nd-Division.pdf#page=13",
    /* 144 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_129",
    /* 145 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_132",
    /* 146 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_113",
    /* 147 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=515",
    /* 148 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_137",
    /* 149 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_145",
    /* 150 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_150",
    /* 151 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Indiana-1938-Part-2-of-2-wm.pdf#page=57",
    /* 152 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_154",
    /* 153 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_158",
    /* 154 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_162",
    /* 155 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Indiana-1938-Part-2-of-2-wm.pdf#page=69",
    /* 156 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_167",
    /* 157 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_138",
    /* 158 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_142",
    /* 159 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Indiana-1938-Part-2-of-2-wm.pdf#page=50",
    /* 160 */ "https://www.in.gov/indiana-national-guard/armory-rental/bloomington",
    /* 161 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/FieldArtillery/151st%20Field%20Artillery%20Regiment.pdf?ver=0InarlXNgEXcjfDxteUodA%3D%3D",
    /* 162 */ "https://www.mnhs.org/mnopedia/search/index/group/151st-field-artillery-regiment",
    /* 163 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_174",
    /* 164 */ "https://mn.gov/mnng/assets/260114_MNNG-AR25_SPREADS-1_tcm1229-730698.pdf#page=31",
    /* 165 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_180",
    /* 166 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_184",
    /* 167 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_187",
    /* 168 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_191",
    /* 169 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_195",
    /* 170 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_198",
    /* 171 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_175",
    /* 172 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_178",
    /* 173 */ "https://www.theworldwar.org/learn/about-wwi/us-42nd-division-151st-field-artillery-battery-f",
    /* 174 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_203",
    /* 175 */ "https://www.dvidshub.net/image/4913347/great-war-ends-new-york-troops-march-into-germany-army-occupation",
    /* 176 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_53",
    /* 177 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_61",
    /* 178 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_70",
    /* 179 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/Engineers/578th%20Engineer%20Battalion.pdf?ver=CR0VbcNc04zuqzGvO0obLw%3D%3D",
    /* 180 */ "https://www.academia.edu/70489174/Tigers_in_the_trenches_A_study_of_Clemson_in_the_Great_War",
    /* 181 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_73",
    /* 182 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_75",
    /* 183 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_80",
    /* 184 */ "https://www.militarymuseum.org/LH115thRSG.html",
    /* 185 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_85",
    /* 186 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/Engineers/578th%20Engineer%20Battalion.pdf?ver=CR0VbcNc04zuqzGvO0obLw%3D%3D#page=1",
    /* 187 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_90",
    /* 188 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/Engineers/578th%20Engineer%20Battalion.pdf?ver=CR0VbcNc04zuqzGvO0obLw%3D%3D#page=3",
    /* 189 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_95",
    /* 190 */ "https://rainbowvets.org/wp-content/uploads/AA1.pdf#page=45",
    /* 191 */ "https://missourioverthere.org/explore/collections/smith-richard-thompson-collection/company-a-missouri-signal-corps-christmas-menu-december-25-1916/",
    /* 192 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_21",
    /* 193 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_23",
    /* 194 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_24",
    /* 195 */ "https://collections.shsmo.org/manuscripts/columbia/c2558",
    /* 196 */ "https://www.pendergastkc.org/articles/ruby-d-garrett",
    /* 197 */ "https://missourioverthere.org/explore/collections/garrett-ruby-dwight-collection/burley-frost-1917/",
    /* 198 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=400",
    /* 199 */ "https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p2.pdf#page=603",
    /* 200 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_18",
    /* 201 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/06/1940-Virginia-National-Guard-part-2-WM.pdf#page=70",
    /* 202 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/06/1940-Virginia-National-Guard-part-2-WM.pdf#page=68",
    /* 203 */ "https://www.kckpl.org/media/document/468#page=1",
    /* 204 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_26",
    /* 205 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_36",
    /* 206 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_38",
    /* 207 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_40",
    /* 208 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_41",
    /* 209 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_29",
    /* 210 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_33",
    /* 211 */ "https://rainbowvets.org/wp-content/uploads/AA1.pdf#page=47",
    /* 212 */ "https://www.officialmilitaryribbons.com/pdf/army_divisions_brigade_lineage_honors_pdf/Headquarters%20and%20Headquarters%20Company%2C%20136th%20Maneuver%20Enhancement%20Brigade.pdf",
    /* 213 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_44",
    /* 214 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_45",
    /* 215 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_47",
    /* 216 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_48",
    /* 217 */ "https://newspapers.swco.ttu.edu/server/api/core/bitstreams/c2da093f-d0a1-4e38-91d6-4d5010cb45cf/content#page=2",
    /* 218 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_50",
    /* 219 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_51",
    /* 220 */ "https://newspaperarchive.com/wilmington-dispatch-jun-22-1917-p-5/",
    /* 221 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_100",
    /* 222 */ "https://newspaperarchive.com/wilmington-dispatch-aug-01-1917-p-5/",
    /* 223 */ "https://caswellriflerange.com/wp-content/uploads/2019/06/2019_06_27_Brunswick_Beacon_WWI_Profile_Jackson_Berry_Potter_1896-1972.pdf",
    /* 224 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Michigan-1940-PDF-Book-Part-2.pdf#page=97",
    /* 225 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_517",
    /* 226 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter16/",
    /* 227 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_519",
    /* 228 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-New-Jersey-1940-Part-2.pdf#page=45",
    /* 229 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_522",
    /* 230 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_525",
    /* 231 */ "https://worldwartwoveterans.org/wp-content/uploads/2020/10/National-Guard-of-the-State-of-Oklahoma-1938-Part-2-WM.pdf#page=47",
    /* 232 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_528",
    /* 233 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_531",
    /* 234 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_533",
    /* 235 */ "https://www.dvidshub.net/image/7338741/nebraska-hospital-corps-42nd-division-triage",
    /* 236 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_535",
    /* 237 */ "https://oregonnews.uoregon.edu/lccn/sn83045782/1917-09-02/ed-1/seq-12/",
    /* 238 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_537",
    /* 239 */ "https://achh.army.mil/history/book-wwi-fieldoperations-chapter30/",
    /* 240 */ "https://rainbowvets.org/wp-content/uploads/AA1.pdf#page=173",
    /* 241 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
    /* 242 */ "https://www.gutenberg.org/files/65236/65236-h/65236-h.htm#Page_68",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "1-165-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with four automatic rifles.",
    "165-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "165-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "165-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-149-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "149-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "149-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-150-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "117-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "149-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Hotchkiss guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-117-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "117-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "117-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "117-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "117-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "117-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "117-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "117-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "117-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "117-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "117-san-amb-165": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "117-san-amb-168": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "117-hosp-fh-165": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "117-hosp-fh-168": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 42,
    name: "42nd Division",
    subtitle: "Rainbow Division   ·   World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "83rd Infantry Brigade", ["165-inf", "166-inf", "150-mg"]],
        ["brigade-2", "84th Infantry Brigade", ["167-inf", "168-inf", "151-mg"]],
        ["artillery", "67th Field Artillery Brigade", ["149-fa", "150-fa", "151-fa", "117-mortar"]],
        ["troop-title", "Division troops", ["149-mg", "117-eng", "117-sig"]],
        ["trains", "Division trains", ["117-mp", "117-ammo", "117-supply", "117-eng-train", "117-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "83rd Brigade", "84th Brigade", "67th Artillery", "Division troops", "Trains"],
    notes: [
        "The Rainbow Division brought together National Guard units from across the United States. The cards follow the assigned organization in 1918. Temporary reinforcements appear in the Army’s order of battle.",
        "A company can predate its regiment. The first card may identify one contributing branch. The records distinguish changes of designation, transfers of personnel and later associations reported in unit histories. Where a separate company origin is unknown, the record starts with the parent unit or wartime diagram.",
        "The diagrams illustrate authorized organization. Personnel, vehicles and weapons in the field could differ. The unit notes identify known differences. State flags identify locations using the unit index’s modern flag set. The national flag shows the period star count. The cards use modern military symbols throughout."
      ],
    base: [
        [source[0], "Army War College · Commanders and organization"],
        [source[1], "American Battle Monuments Commission · 42nd Division"],
        [source[2], "Americans All · State contingents"],
        [source[3], "U.S. Army · Formation at Camp Mills"],
        [source[4], "Army lineage certificate"],
        [source[5], "1918 organization tables"],
        [source[6], "Army Medical Department · Divisional service"],
        [source[7], "New York National Guard · Current division"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/42d-infantry.svg",
    markers: {
      "1-117-eng": "../US%20Divisions/1918/42ID/units/1-117-eng.png",
      "1-149-fa": "../US%20Divisions/1918/42ID/units/1-149-fa.png",
      "1-150-fa": "../US%20Divisions/1918/42ID/units/1-150-fa.png",
      "1-151-fa": "../US%20Divisions/1918/42ID/units/1-151-fa.png",
      "117-ammo": "../US%20Divisions/1918/42ID/units/117-ammo.png",
      "117-eng-train": "../US%20Divisions/1918/42ID/units/117-eng-train.png",
      "117-eng": "../US%20Divisions/1918/42ID/units/117-eng.png",
      "117-mortar": "../US%20Divisions/1918/42ID/units/117-mortar.png",
      "117-mp": "../US%20Divisions/1918/42ID/units/117-mp.png",
      "117-san": "../US%20Divisions/1918/42ID/units/117-san.png",
      "117-sig": "../US%20Divisions/1918/42ID/units/117-sig.png",
      "117-supply": "../US%20Divisions/1918/42ID/units/117-supply.png",
      "149-fa": "../US%20Divisions/1918/42ID/units/149-fa.png",
      "149-mg": "../US%20Divisions/1918/42ID/units/149-mg.png",
      "150-fa": "../US%20Divisions/1918/42ID/units/150-fa.png",
      "150-mg": "../US%20Divisions/1918/42ID/units/150-mg.png",
      "151-fa": "../US%20Divisions/1918/42ID/units/151-fa.png",
      "151-mg": "../US%20Divisions/1918/42ID/units/151-mg.png",
      "165-inf": "../US%20Divisions/1918/42ID/units/165-inf.png",
      "166-inf": "../US%20Divisions/1918/42ID/units/166-inf.png",
      "167-inf": "../US%20Divisions/1918/42ID/units/167-inf.png",
      "168-inf": "../US%20Divisions/1918/42ID/units/168-inf.png",
      "2-117-eng": "../US%20Divisions/1918/42ID/units/2-117-eng.png",
      "2-149-fa": "../US%20Divisions/1918/42ID/units/2-149-fa.png",
      "2-150-fa": "../US%20Divisions/1918/42ID/units/2-150-fa.png",
      "2-151-fa": "../US%20Divisions/1918/42ID/units/2-151-fa.png",
      "3-150-fa": "../US%20Divisions/1918/42ID/units/3-150-fa.png",
      "artillery": "../US%20Divisions/1918/42ID/units/artillery.png",
      "brigade-1": "../US%20Divisions/1918/42ID/units/brigade-1.png",
      "brigade-2": "../US%20Divisions/1918/42ID/units/brigade-2.png",
      "hq-troop": "../US%20Divisions/1918/42ID/units/hq-troop.png",
      "hq": "../US%20Divisions/1918/42ID/units/hq.png",
      "trains": "../US%20Divisions/1918/42ID/units/trains.png",
      "troop-title": "../US%20Divisions/1918/42ID/units/troop-title.png",
      "1-165-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20165%20IN%20RGT.png",
      "1-166-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20166%20IN%20RGT.png",
      "1-167-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20167%20IN%20RGT.png",
      "1-168-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20168%20IN%20RGT.png",
      "2-165-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20165%20IN%20RGT.png",
      "2-166-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20166%20IN%20RGT.png",
      "2-167-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20167%20IN%20RGT.png",
      "2-168-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20168%20IN%20RGT.png",
      "3-165-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20165%20IN%20RGT.png",
      "3-166-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20166%20IN%20RGT.png",
      "3-167-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20167%20IN%20RGT.png",
      "3-168-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20168%20IN%20RGT.png"
    },
    entries: {
      "hq": {
        name: "42nd Division",
        origin: "National Guard contingents from across the U.S.",
        stages: [
          {symbol: "US.48.hq.div.42", year: "14 Aug 1917", title: "Division headquarters", sub: "National Guard · War Department", ref: source[4]},
          {symbol: "@hq", year: "5 Sept 1917", title: "42nd Division", sub: "Camp Mills · Long Island", ref: source[0]},
          {symbol: "US.48.inf.div.42", year: "14 July 1943", title: "42nd Infantry Division", sub: "Camp Gruber · Oklahoma", ref: source[4]},
          {symbol: "NY.50.inf.div.42", year: "Today", title: "42nd Infantry Division", sub: "Troy · New York Army National Guard", ref: source[7]}
        ],
        body: [
          ["1917 · Camp Mills", "The War Department brought National Guard units from across the country to Long Island. The Army dates the headquarters to 14 August and its organization at Camp Mills to 5 September. Maj. Gen. William A. Mann commanded the new division. Col. Douglas MacArthur served as chief of staff."],
          ["1918–19 · France to New Jersey", "The Rainbow Division fought in Champagne, along the Ourcq, at Saint-Mihiel and in the Meuse-Argonne. After occupation duty in Germany, headquarters demobilized at Camp Dix on 9 May 1919."],
          ["1943–47 · A second mobilization", "The Army reconstituted the headquarters on 5 February 1943 and activated it at Camp Gruber in July. It stood down in Austria on 29 June 1946. New York’s National Guard received federal recognition for the reorganized headquarters on 31 March 1947."],
          ["1989–2011 · Troy", "The headquarters moved to Troy on 1 December 1989. A local unit supplied the headquarters company. In 2011 the Army formed the headquarters battalion with elements in New York and New Jersey."]
        ],
        branch: {title: "Troy’s headquarters company", note: "This company served in the 27th Division during World War I. Its history joined the 42nd in 1989, when the headquarters moved to Troy. The WWI 42nd’s mounted headquarters troop came from Louisiana.", stages: [{symbol: "NY.48.hq.co.HQ.2", year: "21 June 1916", title: "Headquarters Company", sub: "2nd New York Infantry · Troy", ref: source[8]}, {symbol: "NY.48.hq.co.HQ.105", year: "1 Oct 1917", title: "105th Infantry", sub: "HQ Company · 27th Division", ref: source[8]}, {symbol: "NY.50.hq.unit.205", year: "1971", title: "205th Support Group", sub: "Headquarters and HQ Company", ref: source[9]}, {symbol: "NY.50.hq.co.HQ.42", year: "1 Dec 1989", title: "Headquarters Company", sub: "42nd Infantry Division · Troy", ref: source[4]}], extra: "The 105th’s company returned to Troy as part of the 2nd Infantry in 1920 and resumed the 105th designation in 1921. It became the headquarters of Combat Command A in 1955, then of the 1st Brigade in 1959. In 1968 it left the 27th Armored Division as headquarters of the 205th General Support Group. The shorter title followed in 1971."},
        rows: [],
        links: [
          [source[4], "Army · Division headquarters"],
          [source[8], "Army · Troy company annex"],
          [source[9], "Army · 205th Support Group"],
          [source[10], "Current headquarters company"],
          [source[7], "Current division"],
          [source[11], "State division history"],
          [source[1], "Campaign history"],
          [source[0], "Commanders"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "Louisiana cavalry · Jennings",
        stages: [
          {symbol: "LA.45.cav.plt", year: "22 Aug 1907", title: "LeBleu Rangers", sub: "Jennings platoon · Lake Charles", ref: source[12]},
          {symbol: "LA.48.cav.co.1", year: "1916–17", title: "Separate cavalry troop", sub: "Jennings · Louisiana", ref: source[13]},
          {symbol: "@hq-troop", year: "1917–18", title: "Headquarters Troop", sub: "Mounted messengers · 42nd Division", ref: source[0]},
          {symbol: "LA.48.cav.co.K.108", year: "By 1938", title: "Troop K", sub: "108th Cavalry · Jennings", ref: source[14]}
        ],
        body: [
          ["1907–16", "More than thirty men in Jennings formed a platoon of the Lake Charles LeBleu Rangers. William O. Ligon and W. W. Cockrell organized the platoon. The Jennings cavalrymen later served on the Mexican border under Capt. Fred R. Phillips."],
          ["1917–18", "The troop entered federal service on 31 March 1917. Its mounted orderlies carried messages for the division in France. The division history and Jennings veterans call the unit the First Separate Troop. The August 1917 announcement calls it the Second. Both the town and the wartime assignment identify this branch."],
          ["1919–38", "The Jennings men returned on 13 May 1919. The Louisiana Guard’s 1938 history assigns their Rainbow service to Troop K of the 108th Cavalry. It traces the New Orleans cavalry troop separately through the 39th Division."]
        ],
        rows: [
          {
            id: "hq-troop-troop",
            label: "HQ Troop",
            station: "42nd Division",
            group: "Mounted headquarters troop",
            stages: [
                {symbol: "LA.45.cav.plt", year: "1907", title: "Jennings platoon", sub: "LeBleu Rangers", ref: source[12]},
                {symbol: "LA.48.cav.co.1", year: "1917", title: "Louisiana cavalry", sub: "Jennings", ref: source[12]}
              ],
            history: "The troop furnished headquarters couriers. Its men returned to Louisiana in May 1919.",
            info: description["hq-troop-troop"],
            ref: source[13]
          }
        ],
        related: ["hq"],
        links: [
          [source[12], "Louisiana Guard · Jennings platoon"],
          [source[13], "Jennings · Veterans of Post 19"],
          [source[15], "Americans All · Troop designation"],
          [source[16], "Formation and border duty"],
          [source[17], "August 1917 announcement"],
          [source[14], "Louisiana Guard · 108th Cavalry"]
        ]
      },
      "brigade-1": {
        name: "83rd Infantry Brigade",
        origin: "Headquarters detail from the 69th New York",
        stages: [
          {symbol: "NY.48.inf.reg.69", year: "1917", title: "69th New York Infantry", sub: "New York City", ref: source[3]},
          {symbol: "NY.48.hq.co.HQ.69", year: "Camp Mills", title: "Headquarters Company", sub: "Men detailed to the brigade", ref: source[2]},
          {symbol: "@brigade-1", year: "1917–18", title: "83rd Infantry Brigade", sub: "165th and 166th Infantry", ref: source[0]}
        ],
        body: [
          ["Headquarters detachment", "The 69th New York Infantry supplied men from its headquarters company to staff the 83rd Brigade. The parent regiment became the 165th Infantry. Its regimental headquarters company and the brigade detachment had different responsibilities."],
          ["Three states", "The brigade paired New York’s 165th with Ohio’s 166th. Wisconsin supplied the core of the 150th Machine Gun Battalion. The battalion later received a fourth company from Pennsylvania."],
          ["1917–19", "Michael J. Lenihan took command in August 1917. Henry J. Reilly succeeded him in October 1918. The Army command list ends with Frank M. Caldwell on 25 April 1919. The individual regiments have their own postwar histories."]
        ],
        rows: [],
        links: [
          [source[2], "State units and brigade detail"],
          [source[3], "U.S. Army · 69th New York"],
          [source[0], "Brigade commanders"],
          [source[18], "Machine gun transfers"]
        ]
      },
      "165-inf": {
        name: "165th Infantry",
        origin: "69th New York Infantry",
        stages: [
          {symbol: "NY.13.inf.co.8.1", year: "Revolutionary War", title: "8th Company", sub: "1st New York Line · D branch", ref: source[19]},
          {symbol: "NY.31.inf.reg.69", year: "1851", title: "69th New York", sub: "New York City · Militia", ref: source[20]},
          {symbol: "@165-inf", year: "1917–18", title: "165th Infantry", sub: "83rd Infantry Brigade", ref: source[21]},
          {symbol: "NY.50.inf.bn.1.69", year: "Today", title: "1st Battalion", sub: "69th Infantry · New York", ref: source[22]}
        ],
        body: [
          ["One company’s earlier service", "A 1934 War Department finding traces a branch through the 8th Company of the 1st New York Line to Aaron Burr’s 3rd Regiment in 1786, then to the 2nd Artillery in 1806 and 9th Artillery in 1812. In 1858 it became B of the 9th Militia, then D of the 69th."],
          ["1849–98", "The Irish militia companies began organizing in 1849. New York formed the 69th in 1851. Many of its soldiers volunteered for the 69th New York Volunteers in 1861. The state militia also continued separately. New York reduced the 69th to five companies in 1893, then rebuilt it to twelve by 1898."],
          ["1916–17", "The regiment served at Mission, Texas. Back in Manhattan, it drew recruits and transfers from the 7th, 12th, 14th, 23rd and 71st New York Infantry. The 165th left its Lexington Avenue armory for Camp Mills on 20 August 1917."],
          ["After World War I", "The 165th returned to New York. The 69th Infantry carries the regiment’s heritage today. A separate War Department decision followed the history of one company through a change of letter in 1921."]
        ],
        branch: {title: "How Company D became Company A", note: "The War Department credited the Revolutionary War service to a single company. In the 1917 roster, look for D to follow that line.", stages: [{symbol: "NY.13.inf.co.8.1", year: "American Revolution", title: "8th Company", sub: "1st Regiment · New York Line", ref: source[19]}, {symbol: "NY.15.art.co..9", year: "1812", title: "9th Artillery", sub: "New York · War of 1812", ref: source[19]}, {symbol: "NY.48.inf.co.D.165", year: "1917", title: "Company D", sub: "165th Infantry · 1st Battalion", ref: source[23]}, {symbol: "NY.48.inf.co.A.165", year: "25 Nov 1921", title: "Company A", sub: "165th Infantry · New York", ref: source[19]}], extra: "New York reorganized the company as D of the 69th in 1920. In October 1921 it became D of the 165th. When it took the letter A the following month, the earlier company history followed it."},
        caption: "The 1916 dates show federal recognition. The rows pair company designations across the change of regiment. Transfers altered the membership of each company. Officers shown with the diagrams come from the 1917 Camp Mills roster.",
        rows: [
          {
            id: "1-165-a",
            label: "Company A",
            station: "1st Bn · Capt. McAdie",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.44.inf.co.A.69", year: "1893", title: "Company A", sub: "New York City", ref: source[24]},
                {symbol: "NY.48.inf.co.A.69", year: "26 June 1916", title: "Company A · 69th NY", sub: "New York City", ref: source[24]}
              ],
            history: "One of five companies retained in December 1893. The A recorded in 1917 predates the 1921 reassignment of the letter to the D branch. The 1917 Rainbow roster lists Capt. McAdie with Company A on page 227.",
            info: description["1-165-a"],
            ref: source[25]
          },
          {
            id: "1-165-b",
            label: "Company B",
            station: "1st Bn · Capt. Reilley",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.45.inf.co.B.69", year: "After March 1900", title: "New Company B", sub: "New York City", ref: source[24]},
                {symbol: "NY.48.inf.co.B.69", year: "26 June 1916", title: "Company B · 69th NY", sub: "New York City", ref: source[24]}
              ],
            history: "The B raised on 5 June 1894 disbanded on 5 March 1900. The state register records a replacement. The 1917 Rainbow roster lists Capt. Reilley with Company B on page 232.",
            info: description["1-165-a"],
            ref: source[26]
          },
          {
            id: "1-165-c",
            label: "Company C",
            station: "1st Bn · Capt. Kennelly",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.44.inf.co.C.69", year: "1893", title: "Company C", sub: "New York City", ref: source[24]},
                {symbol: "NY.48.inf.co.C.69", year: "28 June 1916", title: "Company C · 69th NY", sub: "New York City", ref: source[24]}
              ],
            history: "C remained when the regiment contracted to a battalion in December 1893. The 1917 Rainbow roster lists Capt. Kennelly with Company C on page 236.",
            info: description["1-165-a"],
            ref: source[27]
          },
          {
            id: "1-165-d",
            label: "Company D",
            station: "1st Bn · Capt. McKenna",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.13.inf.co.8.1", year: "Revolutionary War", title: "8th Company", sub: "1st New York Line", ref: source[19]},
                {symbol: "NY.48.inf.co.D.69", year: "28 June 1916", title: "Company D · 69th NY", sub: "New York City", ref: source[19]}
              ],
            history: "The New York Line branch reached the 69th as D in 1858. The company served in 1898, on the Mexican border and in the 165th. It changed from D to A in November 1921. The 1917 Rainbow roster lists Capt. McKenna with Company D on page 241.",
            info: description["1-165-a"],
            ref: source[23]
          },
          {
            id: "2-165-e",
            label: "Company E",
            station: "2nd Bn · Capt. Anderson",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.44.inf.co.E.69", year: "11 June 1895", title: "Company E", sub: "New York City", ref: source[24]},
                {symbol: "NY.48.inf.co.E.69", year: "26 June 1916", title: "Company E · 69th NY", sub: "New York City", ref: source[24]}
              ],
            history: "The battalion raised E during the return to regimental strength in 1895. The 1917 Rainbow roster lists Capt. Anderson with Company E on page 246.",
            info: description["1-165-a"],
            ref: source[28]
          },
          {
            id: "2-165-f",
            label: "Company F",
            station: "2nd Bn · Capt. Kelly",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.45.inf.co.F.69", year: "31 May 1900", title: "Company F", sub: "New York City", ref: source[24]},
                {symbol: "NY.48.inf.co.F.69", year: "28 June 1916", title: "Company F · 69th NY", sub: "New York City", ref: source[24]}
              ],
            history: "The state disbanded F in February 1900 and mustered the reorganized company in May. The 1917 Rainbow roster lists Capt. Kelly with Company F on page 251.",
            info: description["1-165-a"],
            ref: source[29]
          },
          {
            id: "2-165-g",
            label: "Company G",
            station: "2nd Bn · Capt. Archer",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.44.inf.co.G.69", year: "10 June 1895", title: "Company G", sub: "New York City", ref: source[24]},
                {symbol: "NY.48.inf.co.G.69", year: "26 June 1916", title: "Company G · 69th NY", sub: "New York City", ref: source[24]}
              ],
            history: "G joined a day before E during the expansion of the battalion. The 1917 Rainbow roster lists Capt. Archer with Company G on page 255.",
            info: description["1-165-a"],
            ref: source[30]
          },
          {
            id: "2-165-h",
            label: "Company H",
            station: "2nd Bn · Capt. Finn",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.48.inf.co.H.69", year: "26 June 1916", title: "Company H · 69th NY", sub: "New York City", ref: source[24]}
              ],
            history: "The register lists the New York City regiment. Its headquarters stood at 68 Lexington Avenue. The 1917 Rainbow roster lists Capt. Finn with Company H on page 259.",
            info: description["1-165-a"],
            ref: source[31]
          },
          {
            id: "3-165-i",
            label: "Company I",
            station: "3rd Bn · Capt. Ryan",
            group: "3rd Battalion",
            stages: [
                {symbol: "NY.44.inf.co.I.69", year: "1893", title: "Company I", sub: "New York City", ref: source[24]},
                {symbol: "NY.48.inf.co.I.69", year: "26 June 1916", title: "Company I · 69th NY", sub: "New York City", ref: source[24]}
              ],
            history: "I was one of the five companies retained at the reduction to battalion strength. The 1917 Rainbow roster lists Capt. Ryan with Company I on page 264.",
            info: description["1-165-a"],
            ref: source[32]
          },
          {
            id: "3-165-k",
            label: "Company K",
            station: "3rd Bn · Capt. Hurley",
            group: "3rd Battalion",
            stages: [
                {symbol: "NY.44.inf.co.K.69", year: "1893", title: "Company K", sub: "New York City", ref: source[24]},
                {symbol: "NY.48.inf.co.K.69", year: "28 June 1916", title: "Company K · 69th NY", sub: "New York City", ref: source[24]}
              ],
            history: "K remained with A, C, D and I when the state reduced the regiment in 1893. The 1917 Rainbow roster lists Capt. Hurley with Company K on page 268.",
            info: description["1-165-a"],
            ref: source[33]
          },
          {
            id: "3-165-l",
            label: "Company L",
            station: "3rd Bn · Capt. Merle-Smith",
            group: "3rd Battalion",
            stages: [
                {symbol: "NY.46.inf.co.L.69", year: "14 July 1911", title: "New Company L", sub: "New York City", ref: source[24]},
                {symbol: "NY.48.inf.co.L.69", year: "28 June 1916", title: "Company L · 69th NY", sub: "New York City", ref: source[24]}
              ],
            history: "The Spanish War L disbanded in April 1899. The register lists a new company in 1911. The 1917 Rainbow roster lists Capt. Merle-Smith with Company L on page 273.",
            info: description["1-165-a"],
            ref: source[34]
          },
          {
            id: "3-165-m",
            label: "Company M",
            station: "3rd Bn · Capt. Meaney",
            group: "3rd Battalion",
            stages: [
                {symbol: "NY.48.inf.co.M.69", year: "29 Dec 1913", title: "New Company M", sub: "New York City", ref: source[24]},
                {symbol: "NY.48.inf.co.M.69", year: "28 June 1916", title: "Company M · 69th NY", sub: "New York City", ref: source[24]}
              ],
            history: "The Spanish War M disbanded in April 1899. New York mustered its replacement in 1913. The 1917 Rainbow roster lists Capt. Meaney with Company M on page 277.",
            info: description["1-165-a"],
            ref: source[35]
          },
          {
            id: "165-inf-hq",
            label: "HQ Company",
            station: "Regimental troops · Capt. Powers",
            group: "Regimental companies",
            stages: [
                {symbol: "NY.48.inf.co.HQ.69", year: "26 June 1916", title: "Headquarters Co. · 69th NY", sub: "New York City", ref: source[24]}
              ],
            history: "The 69th also provided the men for the headquarters detachment of the 83rd Infantry Brigade. The 165th had its own headquarters company. The 1917 Rainbow roster lists Capt. Powers with Headquarters Company on page 215.",
            info: description["165-inf-hq"],
            ref: source[36]
          },
          {
            id: "165-inf-mg",
            label: "Machine Gun Company",
            station: "Regimental troops · Capt. Seibert",
            group: "Regimental companies",
            stages: [
                {symbol: "NY.48.inf.reg.69", year: "1917", title: "69th New York", sub: "Regimental origin", ref: source[24]}
              ],
            history: "The wartime machine gun company appears in the Camp Mills roster. The 1917 state register gives no separate recognition date for this company. The 1917 Rainbow roster lists Capt. Seibert with Machine Gun Company on page 221.",
            info: description["165-inf-mg"],
            ref: source[37]
          },
          {
            id: "165-inf-supply",
            label: "Supply Company",
            station: "Regimental troops · Capt. Mangan",
            group: "Regimental companies",
            stages: [
                {symbol: "NY.48.sup.co.S.69", year: "26 June 1916", title: "Supply Co. · 69th NY", sub: "New York City", ref: source[24]}
              ],
            history: "The register lists the New York City regiment. Its headquarters stood at 68 Lexington Avenue. The 1917 Rainbow roster lists Capt. Mangan with Supply Company on page 224.",
            info: description["165-inf-supply"],
            ref: source[38]
          }
        ],
        related: ["brigade-1"],
        links: [
          [source[2], "83rd Brigade details"],
          [source[19], "War Department ruling · D to A"],
          [source[24], "1917 company register"],
          [source[20], "Militia and volunteers"],
          [source[39], "165th in France"],
          [source[21], "Camp Mills roster"],
          [source[22], "69th Infantry lineage"],
          [source[40], "New York units"]
        ]
      },
      "166-inf": {
        name: "166th Infantry",
        origin: "4th Ohio Infantry",
        stages: [
          {symbol: "OH.27.inf.reg.2", year: "23 June 1846", title: "2nd Ohio Volunteers", sub: "Camp Washington", ref: source[41]},
          {symbol: "OH.45.inf.reg.4", year: "1898–1917", title: "4th Ohio Infantry", sub: "Central and southern Ohio", ref: source[41]},
          {symbol: "@166-inf", year: "1917–18", title: "166th Infantry", sub: "83rd Infantry Brigade", ref: source[42]},
          {symbol: "OH.50.inf.bn.1.148", year: "Since 1992", title: "1st Battalion", sub: "148th Infantry · Lima", ref: source[41]}
        ],
        body: [
          ["1846–99", "The Army traces the regiment through the 2nd Ohio Volunteers, the Civil War’s 3rd and 4th Ohio, and independent companies that formed the 5th, 6th and 14th Infantry. The 14th furnished the 4th Ohio Volunteers for Puerto Rico in 1898. Ohio disbanded the regiment in April 1899 and reorganized it in July."],
          ["1916–17", "Ohio assembled the 4th at Camp Willis for border service near El Paso. It returned to federal service in July 1917. Additional men came from Ohio’s other infantry regiments. The 4th became the 166th on 20 August 1917."],
          ["1919–21", "Camp Sherman demobilized the 166th on 17 May 1919. In 1920 Ohio combined elements of the former 4th and 7th into a new 4th at Columbus. It became the 166th of the 37th Division on 1 July 1921."],
          ["1992", "The 166th and 148th consolidated on 1 September. The combined regiment retained the number 148 and its headquarters moved to Lima."]
        ],
        caption: "The home stations come from the regiment’s 1916 list. Officers come from the 1917 Camp Mills roster. Select a diagram for its roster link.",
        rows: [
          {
            id: "1-166-a",
            label: "Company A",
            station: "1st Bn · Capt. Peck",
            group: "1st Battalion",
            stages: [
                {symbol: "OH.48.inf.co.A.4", year: "2 June 1916", title: "Company A", sub: "Cardington", ref: source[43]},
                {symbol: "OH.48.inf.co.A.4", year: "1916", title: "Company A · 4th OH", sub: "Cardington", ref: source[43]}
              ],
            history: "Capt. Virgil Peck mustered A in Cardington and brought the company to Camp Perry in 1917. The 1917 Rainbow roster lists Capt. Peck with Company A on page 294.",
            info: description["1-165-a"],
            ref: source[44]
          },
          {
            id: "1-166-b",
            label: "Company B",
            station: "1st Bn · Capt. Oyler",
            group: "1st Battalion",
            stages: [
                {symbol: "OH.38.inf.co.B.14", year: "1878", title: "Company B", sub: "Columbus", ref: source[45]},
                {symbol: "OH.48.inf.co.B.4", year: "1916", title: "Company B · 4th OH", sub: "Columbus", ref: source[45]}
              ],
            history: "Columbus raised B in 1878. The company served in the 14th Ohio, then went to Puerto Rico with the 4th in 1898. The 1917 Rainbow roster lists Capt. Oyler with Company B on page 299.",
            info: description["1-165-a"],
            ref: source[46]
          },
          {
            id: "1-166-c",
            label: "Company C",
            station: "1st Bn · Capt. Breed",
            group: "1st Battalion",
            stages: [
                {symbol: "OH.48.inf.co.C.4", year: "28 June 1915", title: "Company C", sub: "London", ref: source[47]},
                {symbol: "OH.48.inf.co.C.4", year: "1916", title: "Company C · 4th OH", sub: "London", ref: source[47]}
              ],
            history: "The London company organized in June 1915. John Volka led it to Camp Perry. The Camp Mills roster subsequently lists Amos Breed. The 1917 Rainbow roster lists Capt. Breed with Company C on page 304.",
            info: description["1-165-a"],
            ref: source[48]
          },
          {
            id: "1-166-d",
            label: "Company D",
            station: "1st Bn · Capt. Geran",
            group: "1st Battalion",
            stages: [
                {symbol: "OH.45.inf.co.C.14", year: "Before 1898", title: "Company C · 14th Ohio", sub: "Marion", ref: source[49]},
                {symbol: "OH.48.inf.co.D.4", year: "1916", title: "Company D · 4th OH", sub: "Marion", ref: source[49]}
              ],
            history: "Marion’s C became D of the 4th for Puerto Rico in 1898. Ohio mustered it out and immediately reorganized it in 1907. The 1917 Rainbow roster lists Capt. Geran with Company D on page 308.",
            info: description["1-165-a"],
            ref: source[50]
          },
          {
            id: "2-166-e",
            label: "Company E",
            station: "2nd Bn · Capt. Newlove",
            group: "2nd Battalion",
            stages: [
                {symbol: "OH.48.inf.co.E.4", year: "1916", title: "Company E · 4th OH", sub: "Marysville", ref: source[51]}
              ],
            history: "Marysville was the 4th Ohio station at the time of the border call. The 1917 Rainbow roster lists Capt. Newlove with Company E on page 313.",
            info: description["1-165-a"],
            ref: source[52]
          },
          {
            id: "2-166-f",
            label: "Company F",
            station: "2nd Bn · Capt. Lindsay",
            group: "2nd Battalion",
            stages: [
                {symbol: "OH.48.inf.co.F.4", year: "1916", title: "Company F · 4th OH", sub: "Circleville", ref: source[51]}
              ],
            history: "Circleville was the 4th Ohio station at the time of the border call. The 1917 Rainbow roster lists Capt. Lindsay with Company F on page 317.",
            info: description["1-165-a"],
            ref: source[53]
          },
          {
            id: "2-166-g",
            label: "Company G",
            station: "2nd Bn · Capt. Caldwell",
            group: "2nd Battalion",
            stages: [
                {symbol: "OH.48.inf.co.G.4", year: "1916", title: "Company G · 4th OH", sub: "Greenfield", ref: source[51]}
              ],
            history: "Greenfield was the 4th Ohio station at the time of the border call. The 1917 Rainbow roster lists Capt. Caldwell with Company G on page 322.",
            info: description["1-165-a"],
            ref: source[54]
          },
          {
            id: "2-166-h",
            label: "Company H",
            station: "2nd Bn · Capt. Houk",
            group: "2nd Battalion",
            stages: [
                {symbol: "OH.48.inf.co.H.4", year: "1916", title: "Company H · 4th OH", sub: "Chillicothe", ref: source[51]}
              ],
            history: "Chillicothe was the 4th Ohio station at the time of the border call. The 1917 Rainbow roster lists Capt. Houk with Company H on page 326.",
            info: description["1-165-a"],
            ref: source[55]
          },
          {
            id: "3-166-i",
            label: "Company I",
            station: "3rd Bn · Capt. Haubrich",
            group: "3rd Battalion",
            stages: [
                {symbol: "OH.48.inf.co.I.4", year: "1916", title: "Company I · 4th OH", sub: "Columbus", ref: source[51]}
              ],
            history: "Columbus was the 4th Ohio station at the time of the border call. The 1917 Rainbow roster lists Capt. Haubrich with Company I on page 331.",
            info: description["1-165-a"],
            ref: source[56]
          },
          {
            id: "3-166-k",
            label: "Company K",
            station: "3rd Bn · Capt. Samson",
            group: "3rd Battalion",
            stages: [
                {symbol: "OH.48.inf.co.K.4", year: "1916", title: "Company K · 4th OH", sub: "Delaware", ref: source[51]}
              ],
            history: "Delaware was the 4th Ohio station at the time of the border call. The 1917 Rainbow roster lists Capt. Samson with Company K on page 336.",
            info: description["1-165-a"],
            ref: source[57]
          },
          {
            id: "3-166-l",
            label: "Company L",
            station: "3rd Bn · Capt. Kindler",
            group: "3rd Battalion",
            stages: [
                {symbol: "OH.48.inf.co.L.4", year: "1916", title: "Company L · 4th OH", sub: "Lancaster", ref: source[51]}
              ],
            history: "Lancaster was the 4th Ohio station at the time of the border call. The 1917 Rainbow roster lists Capt. Kindler with Company L on page 340.",
            info: description["1-165-a"],
            ref: source[58]
          },
          {
            id: "3-166-m",
            label: "Company M",
            station: "3rd Bn · Capt. Hardway",
            group: "3rd Battalion",
            stages: [
                {symbol: "OH.48.inf.co.M.4", year: "1916", title: "Company M · 4th OH", sub: "Washington Court House", ref: source[51]}
              ],
            history: "Washington Court House was the 4th Ohio station at the time of the border call. The 1917 Rainbow roster lists Capt. Hardway with Company M on page 345.",
            info: description["1-165-a"],
            ref: source[59]
          },
          {
            id: "166-inf-hq",
            label: "HQ Company",
            station: "Regimental troops · Capt. Gusman",
            group: "Regimental companies",
            stages: [
                {symbol: "OH.48.inf.co.HQ.4", year: "1916", title: "Headquarters Co. · 4th OH", sub: "Columbus", ref: source[51]}
              ],
            history: "Columbus was the 4th Ohio station at the time of the border call. The 1917 Rainbow roster lists Capt. Gusman with Headquarters Company on page 286.",
            info: description["165-inf-hq"],
            ref: source[60]
          },
          {
            id: "166-inf-mg",
            label: "Machine Gun Company",
            station: "Regimental troops · Capt. Watson",
            group: "Regimental companies",
            stages: [
                {symbol: "OH.48.mg.co.MG.4", year: "1916", title: "Machine Gun Co. · 4th OH", sub: "Columbus", ref: source[51]}
              ],
            history: "Columbus was the 4th Ohio station at the time of the border call. The 1917 Rainbow roster lists Capt. Watson with Machine Gun Company on page 350.",
            info: description["165-inf-mg"],
            ref: source[61]
          },
          {
            id: "166-inf-supply",
            label: "Supply Company",
            station: "Regimental troops · Capt. Koeppel",
            group: "Regimental companies",
            stages: [
                {symbol: "OH.48.sup.co.S.4", year: "1916", title: "Supply Co. · 4th OH", sub: "Columbus", ref: source[51]}
              ],
            history: "Columbus was the 4th Ohio station at the time of the border call. The 1917 Rainbow roster lists Capt. Koeppel with Supply Company on page 291.",
            info: description["165-inf-supply"],
            ref: source[62]
          }
        ],
        links: [
          [source[41], "Army lineage · 148th Infantry"],
          [source[51], "Ohio in the Rainbow · border stations"],
          [source[63], "Rainbow Memories · 1st Battalion"],
          [source[42], "Camp Mills roster"],
          [source[2], "Ohio reinforcement drafts"]
        ]
      },
      "150-mg": {
        name: "150th Machine Gun Battalion",
        origin: "2nd Wisconsin Infantry",
        stages: [
          {symbol: "WI.38.inf.co", year: "8 Apr 1880", title: "Oshkosh Rifles", sub: "Company C branch", ref: source[64]},
          {symbol: "WI.48.inf.reg.2", year: "1916–17", title: "2nd Wisconsin", sub: "Companies E, F and G", ref: source[65]},
          {symbol: "@150-mg", year: "1917–18", title: "150th Machine Gun Battalion", sub: "83rd Infantry Brigade", ref: source[66]},
          {symbol: "WI.50.trk.co.1157", year: "30 Dec 1967", title: "1157th Transportation Company", sub: "Oshkosh branch only", ref: source[64]}
        ],
        body: [
          ["16 August 1917", "Wisconsin detached three companies from its 2nd Infantry. Appleton’s G became A, Fond du Lac’s E became B and Oshkosh’s F became C. Company M at Oconto supplied much of Maj. William Hall’s headquarters."],
          ["26 March 1918", "Company A of the 149th joined as D. This brought a Reading, Pennsylvania, company into the Wisconsin battalion."],
          ["1920–67", "Oshkosh’s branch became the 32nd Separate Company in 1920. It passed through the 127th Infantry and the 32nd Aviation Battalion before a 1967 consolidation formed the 1157th Transportation Company."]
        ],
        caption: "Three companies came from Wisconsin. Follow D back through the 149th to Pennsylvania.",
        rows: [
          {
            id: "150-mg-a",
            label: "Company A",
            station: "Appleton",
            group: "Machine gun companies",
            stages: [
                {symbol: "WI.48.inf.co.G.2", year: "1917", title: "Company G · 2nd WI", sub: "Appleton", ref: source[65]}
              ],
            history: "Capt. Lothar Graef led the Appleton company.",
            info: description["165-inf-mg"],
            ref: source[65]
          },
          {
            id: "150-mg-b",
            label: "Company B",
            station: "Fond du Lac",
            group: "Machine gun companies",
            stages: [
                {symbol: "WI.48.inf.co.E.2", year: "1917", title: "Company E · 2nd WI", sub: "Fond du Lac", ref: source[65]}
              ],
            history: "Capt. Adelbert Brunet led this company. The 1917 roster lists it as the 2nd Company.",
            info: description["165-inf-mg"],
            ref: source[65]
          },
          {
            id: "150-mg-c",
            label: "Company C",
            station: "Oshkosh",
            group: "Machine gun companies",
            stages: [
                {symbol: "WI.38.inf.co", year: "1880", title: "Oshkosh Rifles", sub: "Wisconsin National Guard", ref: source[64]},
                {symbol: "WI.48.inf.co.F.2", year: "1917", title: "Company F · 2nd WI", sub: "Oshkosh", ref: source[64]}
              ],
            history: "The Oshkosh Rifles took the letter F in 1881. The company served in the 2nd Wisconsin Volunteers in 1898 and on the Mexican border before joining the 150th.",
            info: description["165-inf-mg"],
            ref: source[64]
          },
          {
            id: "150-mg-d",
            label: "Company D",
            station: "Reading · Pennsylvania",
            group: "Machine gun companies",
            stages: [
                {symbol: "PA.45.inf.co.I.4", year: "8 June 1898", title: "Company I · 4th PA", sub: "Reading", ref: source[67]},
                {symbol: "PA.48.mg.co.A.149", year: "Aug 1917", title: "Company A", sub: "149th Machine Gun Battalion", ref: source[67]}
              ],
            history: "After Mexican border service, Reading’s company went to the 149th. On 26 March 1918 it took the letter D in the 150th.",
            info: description["165-inf-mg"],
            ref: source[67]
          }
        ],
        related: ["149-mg", "151-mg"],
        links: [
          [source[65], "Wisconsin company history"],
          [source[66], "1917 roster"],
          [source[67], "Company D · Reading"],
          [source[64], "Army lineage · Oshkosh"]
        ]
      },
      "brigade-2": {
        name: "84th Infantry Brigade",
        origin: "Men selected from the Alabama and Iowa regiments",
        stages: [
          {symbol: "AL+IA.48.inf.reg", year: "1917", title: "Two state regiments", sub: "4th Alabama and 3rd Iowa", ref: source[2]},
          {symbol: "AL+IA.48.hq.det..84", year: "Camp Mills", title: "Headquarters detail", sub: "Men from both regiments", ref: source[2]},
          {symbol: "@brigade-2", year: "1917–18", title: "84th Infantry Brigade", sub: "167th and 168th Infantry", ref: source[0]}
        ],
        body: [
          ["Headquarters detachment", "The 4th Alabama became the 167th Infantry and the 3rd Iowa became the 168th. Both regiments supplied men to the brigade’s headquarters detachment. The paired flags show that shared origin."],
          ["Fire support", "The brigade’s 151st Machine Gun Battalion drew on the Georgia Guard. Its fourth company came from Pennsylvania’s 149th Machine Gun Battalion."],
          ["1917–19", "Robert A. Brown took command on 1 September 1917. Douglas MacArthur succeeded him on 6 August 1918. William P. Screws and Frank M. Caldwell briefly led the brigade in November. MacArthur resumed command on 22 November and held it through 30 April 1919."]
        ],
        rows: [],
        links: [
          [source[2], "Americans All · Composite headquarters"],
          [source[18], "Machine gun transfers"],
          [source[0], "Army War College · Commanders"],
          [source[1], "Campaign history"]
        ]
      },
      "167-inf": {
        name: "167th Infantry",
        origin: "4th Alabama Infantry",
        stages: [
          {symbol: "AL.24.inf.unit", year: "1836", title: "Alabama volunteers", sub: "Earlier service tradition", ref: source[68]},
          {symbol: "AL.48.inf.reg.4", year: "1916", title: "4th Alabama Infantry", sub: "Montgomery · Vandiver Park", ref: source[69]},
          {symbol: "@167-inf", year: "1917–18", title: "167th Infantry", sub: "84th Infantry Brigade", ref: source[70]},
          {symbol: "AL.50.inf.bn.1.167", year: "2025", title: "1st Battalion", sub: "167th Infantry · 53rd Brigade", ref: source[71]}
        ],
        body: [
          ["1836–1916", "Alabama’s regimental tradition reaches back to the Florida campaign of 1836. The state history also cites the Mexican War and Civil War. The company records below follow the later National Guard regiment at its 1916 mobilization."],
          ["1916–17", "The 4th assembled at Montgomery, reached Nogales, Arizona, in October and returned in March 1917. It remained in federal service, guarding sites in Alabama before assembling again in June."],
          ["August 1917", "The order for the 167th reached Alabama on 14 August. Transfers from the 1st and 2nd Alabama Infantry and 1st Alabama Cavalry filled the regiment. Col. William P. Screws took it to Camp Mills."],
          ["Later branches", "The 1st Battalion still carried the 167th number in 2025. Some companies followed other paths. The Army traces Birmingham’s K into the headquarters of the 135th Sustainment Command. The 1938 Alabama Guard history traces Ozark’s G to the 31st Tank Company."]
        ],
        caption: "The 1916 station appears beside each Alabama company. The 1917 roster identifies the wartime command. Men came from across Alabama.",
        rows: [
          {
            id: "1-167-a",
            label: "Company A",
            station: "1st Bn · Capt. Haley",
            group: "1st Battalion",
            stages: [
                {symbol: "AL.48.inf.co.A.4", year: "1916", title: "Company A · 4th AL", sub: "Montgomery", ref: source[69]}
              ],
            history: "Montgomery furnished this company at the 1916 Alabama mobilization. The 1917 Rainbow roster lists Capt. Haley with Company A on page 381.",
            info: description["1-165-a"],
            ref: source[72]
          },
          {
            id: "1-167-b",
            label: "Company B",
            station: "1st Bn · Capt. Whitehurst",
            group: "1st Battalion",
            stages: [
                {symbol: "AL.48.inf.co.B.4", year: "1916", title: "Company B · 4th AL", sub: "Abbeville", ref: source[69]}
              ],
            history: "Abbeville furnished this company at the 1916 Alabama mobilization. The 1917 Rainbow roster lists Capt. Whitehurst with Company B on page 386.",
            info: description["1-165-a"],
            ref: source[73]
          },
          {
            id: "1-167-c",
            label: "Company C",
            station: "1st Bn · Capt. Green",
            group: "1st Battalion",
            stages: [
                {symbol: "AL.48.inf.co.C.4", year: "1916", title: "Company C · 4th AL", sub: "Pell City", ref: source[69]}
              ],
            history: "Pell City furnished this company at the 1916 Alabama mobilization. The 1917 Rainbow roster lists Capt. Green with Company C on page 390.",
            info: description["1-165-a"],
            ref: source[74]
          },
          {
            id: "1-167-d",
            label: "Company D",
            station: "1st Bn · Capt. Edmundson",
            group: "1st Battalion",
            stages: [
                {symbol: "AL.48.inf.co.D.4", year: "1916", title: "Company D · 4th AL", sub: "Bessemer", ref: source[69]}
              ],
            history: "Bessemer furnished this company at the 1916 Alabama mobilization. The 1917 Rainbow roster lists Capt. Edmundson with Company D on page 394.",
            info: description["1-165-a"],
            ref: source[75]
          },
          {
            id: "2-167-e",
            label: "Company E",
            station: "2nd Bn · Capt. Jackson",
            group: "2nd Battalion",
            stages: [
                {symbol: "AL.48.inf.co.E.4", year: "1916", title: "Company E · 4th AL", sub: "Decatur", ref: source[69]}
              ],
            history: "Decatur furnished this company at the 1916 Alabama mobilization. The 1917 Rainbow roster lists Capt. Jackson with Company E on page 399.",
            info: description["1-165-a"],
            ref: source[76]
          },
          {
            id: "2-167-f",
            label: "Company F",
            station: "2nd Bn · Capt. Wyatt",
            group: "2nd Battalion",
            stages: [
                {symbol: "AL.48.inf.co.F.4", year: "1916", title: "Company F · 4th AL", sub: "Gadsden", ref: source[69]}
              ],
            history: "Gadsden furnished this company at the 1916 Alabama mobilization. The 1917 Rainbow roster lists Capt. Wyatt with Company F on page 403.",
            info: description["1-165-a"],
            ref: source[77]
          },
          {
            id: "2-167-g",
            label: "Company G",
            station: "2nd Bn · Capt. Speight",
            group: "2nd Battalion",
            stages: [
                {symbol: "AL.46.inf.co.G.4", year: "11 May 1911", title: "Company G", sub: "Ozark", ref: source[78]},
                {symbol: "AL.48.inf.co.G.4", year: "1916", title: "Company G · 4th AL", sub: "Ozark", ref: source[78]}
              ],
            history: "The Ozark company guarded Nogales and Lochiel. The 1938 state history carries the line to the 31st Tank Company. The 1917 Rainbow roster lists Capt. Speight with Company G on page 408.",
            info: description["1-165-a"],
            ref: source[79]
          },
          {
            id: "2-167-h",
            label: "Company H",
            station: "2nd Bn · Capt. Thompson",
            group: "2nd Battalion",
            stages: [
                {symbol: "AL.48.inf.co.H.4", year: "1916", title: "Company H · 4th AL", sub: "Alexander City", ref: source[69]}
              ],
            history: "Alexander City furnished this company at the 1916 Alabama mobilization. The 1917 Rainbow roster lists Capt. Thompson with Company H on page 412.",
            info: description["1-165-a"],
            ref: source[80]
          },
          {
            id: "3-167-i",
            label: "Company I",
            station: "3rd Bn · Capt. Dobbins",
            group: "3rd Battalion",
            stages: [
                {symbol: "AL.48.inf.co.I.4", year: "1916", title: "Company I · 4th AL", sub: "Opelika", ref: source[69]}
              ],
            history: "Opelika furnished this company at the 1916 Alabama mobilization. The 1917 Rainbow roster lists Capt. Dobbins with Company I on page 417.",
            info: description["1-165-a"],
            ref: source[81]
          },
          {
            id: "3-167-k",
            label: "Company K",
            station: "3rd Bn · Capt. Jordan",
            group: "3rd Battalion",
            stages: [
                {symbol: "AL.46.inf.co.K.4", year: "15 July 1911", title: "Company K", sub: "Birmingham", ref: source[82]},
                {symbol: "AL.48.inf.co.K.4", year: "1916", title: "Company K · 4th AL", sub: "Birmingham", ref: source[82]}
              ],
            history: "The Army dates Birmingham’s K to 1911. It retained its letter in the 167th. The headquarters of the 135th Sustainment Command carries that branch. The 1917 Rainbow roster lists Capt. Jordan with Company K on page 421.",
            info: description["1-165-a"],
            ref: source[83]
          },
          {
            id: "3-167-l",
            label: "Company L",
            station: "3rd Bn · Capt. Esslinger",
            group: "3rd Battalion",
            stages: [
                {symbol: "AL.48.inf.co.L.4", year: "1916", title: "Company L · 4th AL", sub: "Alabama City", ref: source[69]}
              ],
            history: "Alabama City furnished this company at the 1916 Alabama mobilization. The 1917 Rainbow roster lists Capt. Esslinger with Company L on page 426.",
            info: description["1-165-a"],
            ref: source[84]
          },
          {
            id: "3-167-m",
            label: "Company M",
            station: "3rd Bn · Capt. Norris",
            group: "3rd Battalion",
            stages: [
                {symbol: "AL.48.inf.co.M.4", year: "1916", title: "Company M · 4th AL", sub: "Oxford", ref: source[69]}
              ],
            history: "Oxford furnished this company at the 1916 Alabama mobilization. The 1917 Rainbow roster lists Capt. Norris with Company M on page 430.",
            info: description["1-165-a"],
            ref: source[85]
          },
          {
            id: "167-inf-hq",
            label: "HQ Company",
            station: "Regimental troops · Capt. Waldron",
            group: "Regimental companies",
            stages: [
                {symbol: "AL.48.inf.co.HQ.4", year: "1916", title: "Headquarters Co. · 4th AL", sub: "Montgomery", ref: source[69]}
              ],
            history: "Montgomery furnished this company at the 1916 Alabama mobilization. The 1917 Rainbow roster lists Capt. Waldron with Headquarters Company on page 371.",
            info: description["165-inf-hq"],
            ref: source[86]
          },
          {
            id: "167-inf-mg",
            label: "Machine Gun Company",
            station: "Regimental troops · Capt. Newman Smith",
            group: "Regimental companies",
            stages: [
                {symbol: "AL.48.mg.co.MG.4", year: "1916", title: "Machine Gun Co. · 4th AL", sub: "Montgomery", ref: source[69]}
              ],
            history: "Montgomery furnished this company at the 1916 Alabama mobilization. The 1917 Rainbow roster lists Capt. Newman Smith with Machine Gun Company on page 375.",
            info: description["165-inf-mg"],
            ref: source[87]
          },
          {
            id: "167-inf-supply",
            label: "Supply Company",
            station: "Regimental troops · Capt. John M. Smith",
            group: "Regimental companies",
            stages: [
                {symbol: "AL.48.sup.co.S.4", year: "1916", title: "Supply Co. · 4th AL", sub: "Montgomery", ref: source[69]}
              ],
            history: "Montgomery furnished this company at the 1916 Alabama mobilization. The 1917 Rainbow roster lists Capt. John M. Smith with Supply Company on page 379.",
            info: description["165-inf-supply"],
            ref: source[88]
          }
        ],
        links: [
          [source[68], "Alabama regimental history"],
          [source[69], "Owen · 1916 stations and 1917 transfers"],
          [source[70], "Camp Mills roster"],
          [source[78], "Ozark branch"],
          [source[82], "Army lineage · Birmingham branch"],
          [source[71], "1st Battalion in 2025"]
        ]
      },
      "168-inf": {
        name: "168th Infantry",
        origin: "3rd Iowa Infantry",
        stages: [
          {symbol: "IA.31.inf.co", year: "1855", title: "Dodge Light Guards", sub: "Council Bluffs · L branch", ref: source[89]},
          {symbol: "IA.48.inf.reg.3", year: "1915", title: "3rd Iowa Infantry", sub: "Former 55th Infantry", ref: source[90]},
          {symbol: "@168-inf", year: "1917–18", title: "168th Infantry", sub: "84th Infantry Brigade", ref: source[91]},
          {symbol: "IA.50.inf.bn.1.168", year: "Modern lineage", title: "1st Battalion", sub: "168th Infantry · Iowa", ref: source[90]}
        ],
        body: [
          ["1855–92", "Company L’s border history dates the Dodge Light Guards to 1855. The Army begins the regimental line with the 4th Iowa Volunteers in August 1861. Independent companies later formed the 3rd and 5th, which consolidated in 1892."],
          ["1898–1916", "The 51st Iowa Volunteers served in the Philippines. After reorganization in Iowa the regiment became the 55th in 1902 and the 3rd in July 1915. The 3rd mustered at Camp Dodge in June 1916 for duty in Texas."],
          ["1917", "The Army designated the 3rd as the 168th on 16 August. Men from the 1st and 2nd Iowa reinforced the original companies. The company towns below refer to the 3rd Iowa contingent."],
          ["1919 onward", "The 168th demobilized at Camp Dodge in May 1919. Iowa rebuilt it in 1920–21 for the 34th Division. The headquarters moved from Des Moines to Council Bluffs in 1937. The Army’s modern lineage continues through the 1st Battalion."]
        ],
        caption: "The border histories identify the state companies. Company A drew on the matching letters of three regiments. Its prewar Winterset station and postwar Des Moines station were different. Officers shown with the diagrams come from the 1917 Camp Mills roster.",
        rows: [
          {
            id: "1-168-a",
            label: "Company A",
            station: "1st Bn · Capt. Aikins",
            group: "1st Battalion",
            stages: [
                {symbol: "IA.45.inf.co.G.51", year: "11 Mar 1901", title: "G · 51st Iowa", sub: "Winterset", ref: source[92]},
                {symbol: "IA.48.inf.co.A.3", year: "1916", title: "Company A · 3rd IA", sub: "Winterset", ref: source[92]}
              ],
            history: "Winterset’s G served in the 51st and 55th, then became A of the 3rd in July 1915. The wartime company drew men from all three Iowa infantry regiments. The 1917 Rainbow roster lists Capt. Aikins with Company A on page 449.",
            info: description["1-165-a"],
            ref: source[93]
          },
          {
            id: "1-168-b",
            label: "Company B",
            station: "1st Bn · Capt. McHenry",
            group: "1st Battalion",
            stages: [
                {symbol: "IA.48.inf.co.B.3", year: "1916", title: "Company B · 3rd IA", sub: "Des Moines", ref: source[94]}
              ],
            history: "Des Moines sent 87 men toward Brownsville in July 1916. Harry McHenry appears as a second lieutenant on the border and as captain in the Rainbow roster. The 1917 Rainbow roster lists Capt. McHenry with Company B on page 454.",
            info: description["1-165-a"],
            ref: source[95]
          },
          {
            id: "1-168-c",
            label: "Company C",
            station: "1st Bn · Capt. Horton",
            group: "1st Battalion",
            stages: [
                {symbol: "IA.48.inf.co.C.3", year: "16 May 1916", title: "Company C", sub: "Creston", ref: source[96]},
                {symbol: "IA.48.inf.co.C.3", year: "1916", title: "Company C · 3rd IA", sub: "Creston", ref: source[96]}
              ],
            history: "Creston raised C in May. The company mustered into federal service at Camp Dodge in June and left for Texas in July. The 1917 Rainbow roster lists Capt. Horton with Company C on page 458.",
            info: description["1-165-a"],
            ref: source[97]
          },
          {
            id: "1-168-d",
            label: "Company D",
            station: "1st Bn · Capt. Haynes",
            group: "1st Battalion",
            stages: [
                {symbol: "IA.37.inf.co.E.2", year: "After the Civil War", title: "E · 2nd Iowa", sub: "Centerville", ref: source[98]},
                {symbol: "IA.48.inf.co.D.3", year: "1916", title: "Company D · 3rd IA", sub: "Centerville", ref: source[98]}
              ],
            history: "Veterans formed E of the 2nd. After service in the 54th, the company briefly became the 1st Separate Company before receiving the letter D. The 1917 Rainbow roster lists Capt. Haynes with Company D on page 463.",
            info: description["1-165-a"],
            ref: source[99]
          },
          {
            id: "2-168-e",
            label: "Company E",
            station: "2nd Bn · Capt. Yates",
            group: "2nd Battalion",
            stages: [
                {symbol: "IA.45.inf.co.E", year: "Philippine service", title: "Shenandoah company", sub: "Shenandoah", ref: source[100]},
                {symbol: "IA.48.inf.co.E.3", year: "1916", title: "Company E · 3rd IA", sub: "Shenandoah", ref: source[100]}
              ],
            history: "The company history names Oliver Shaffer as commander during its Philippine service. The 1917 Rainbow roster lists Capt. Yates with Company E on page 468.",
            info: description["1-165-a"],
            ref: source[101]
          },
          {
            id: "2-168-f",
            label: "Company F",
            station: "2nd Bn · Capt. Casey",
            group: "2nd Battalion",
            stages: [
                {symbol: "IA.37.inf.co.F", year: "1873", title: "Villisca company", sub: "Villisca", ref: source[102]},
                {symbol: "IA.48.inf.co.F.3", year: "1916", title: "Company F · 3rd IA", sub: "Villisca", ref: source[102]}
              ],
            history: "Villisca maintained the unit from 1873. Local citizens financed a new armory in 1912. The 1917 Rainbow roster lists Capt. Casey with Company F on page 472.",
            info: description["1-165-a"],
            ref: source[103]
          },
          {
            id: "2-168-g",
            label: "Company G",
            station: "2nd Bn · Capt. Steller",
            group: "2nd Battalion",
            stages: [
                {symbol: "IA.38.inf.co.G.2", year: "1883", title: "G · 2nd Iowa", sub: "Ottumwa", ref: source[104]},
                {symbol: "IA.48.inf.co.G.3", year: "1916", title: "Company G · 3rd IA", sub: "Ottumwa", ref: source[104]}
              ],
            history: "Ottumwa kept G through the 2nd, the 50th during the Spanish War, the 54th and the 3rd. The 1917 Rainbow roster lists Capt. Steller with Company G on page 477.",
            info: description["1-165-a"],
            ref: source[105]
          },
          {
            id: "2-168-h",
            label: "Company H",
            station: "2nd Bn · Capt. Springer",
            group: "2nd Battalion",
            stages: [
                {symbol: "IA.48.inf.co.H.3", year: "1916", title: "Company H · 3rd IA", sub: "Oskaloosa", ref: source[106]}
              ],
            history: "Oskaloosa sent its men to Camp Dodge in June 1916. The company reported 98 enlisted men and three officers at Brownsville. The 1917 Rainbow roster lists Capt. Springer with Company H on page 481.",
            info: description["1-165-a"],
            ref: source[107]
          },
          {
            id: "3-168-i",
            label: "Company I",
            station: "3rd Bn · Capt. Dunn",
            group: "3rd Battalion",
            stages: [
                {symbol: "IA.48.inf.co.I", year: "20 May 1913", title: "Company I", sub: "Glenwood", ref: source[108]},
                {symbol: "IA.48.inf.co.I.3", year: "1916", title: "Company I · 3rd IA", sub: "Glenwood", ref: source[108]}
              ],
            history: "The state mustered a new Glenwood company under Capt. Rollin Humphrey. The 1917 Rainbow roster lists Capt. Dunn with Company I on page 486.",
            info: description["1-165-a"],
            ref: source[109]
          },
          {
            id: "3-168-k",
            label: "Company K",
            station: "3rd Bn · Capt. Hupp",
            group: "3rd Battalion",
            stages: [
                {symbol: "IA.44.inf.co.K", year: "1893", title: "Corning company", sub: "Corning", ref: source[110]},
                {symbol: "IA.48.inf.co.K.3", year: "1916", title: "Company K · 3rd IA", sub: "Corning", ref: source[110]}
              ],
            history: "The 1916 history dates the Corning station to 1893. The company joined the 51st Iowa during the Spanish War. The 1917 Rainbow roster lists Capt. Hupp with Company K on page 490.",
            info: description["1-165-a"],
            ref: source[111]
          },
          {
            id: "3-168-l",
            label: "Company L",
            station: "3rd Bn · Capt. Powell",
            group: "3rd Battalion",
            stages: [
                {symbol: "IA.31.inf.co", year: "1855", title: "Dodge Light Guards", sub: "Council Bluffs", ref: source[89]},
                {symbol: "IA.48.inf.co.L.3", year: "1916", title: "Company L · 3rd IA", sub: "Council Bluffs", ref: source[89]}
              ],
            history: "The company history credits Grenville Dodge with the organization of the Council Bluffs unit in 1855. The 1917 Rainbow roster lists Capt. Powell with Company L on page 495.",
            info: description["1-165-a"],
            ref: source[112]
          },
          {
            id: "3-168-m",
            label: "Company M",
            station: "3rd Bn · Capt. Ross",
            group: "3rd Battalion",
            stages: [
                {symbol: "IA.44.inf.co.M", year: "18 Oct 1893", title: "Red Oak company", sub: "Red Oak", ref: source[113]},
                {symbol: "IA.48.inf.co.M.3", year: "1916", title: "Company M · 3rd IA", sub: "Red Oak", ref: source[113]}
              ],
            history: "The original 29 members grew to 50. M later served under the numbers 51, 55 and 3. The 1917 Rainbow roster lists Capt. Ross with Company M on page 499.",
            info: description["1-165-a"],
            ref: source[114]
          },
          {
            id: "168-inf-hq",
            label: "HQ Company",
            station: "Regimental troops · Capt. Davis",
            group: "Regimental companies",
            stages: [
                {symbol: "IA.48.inf.co.HQ.3", year: "1916", title: "Headquarters Co. · 3rd IA", sub: "3rd Iowa staff", ref: source[115]}
              ],
            history: "The 3rd Iowa headquarters roll lists Capt. P. I. Van Order and the regimental band. The Rainbow roster lists Homer Davis. The 1917 Rainbow roster lists Capt. Davis with Headquarters Company on page 438.",
            info: description["165-inf-hq"],
            ref: source[116]
          },
          {
            id: "168-inf-mg",
            label: "Machine Gun Company",
            station: "Regimental troops · Capt. Fleur",
            group: "Regimental companies",
            stages: [
                {symbol: "IA.45.inf.co.A.55", year: "Before 1916", title: "A · 55th Iowa", sub: "Des Moines", ref: source[117]},
                {symbol: "IA.48.mg.co.MG.3", year: "1916", title: "Machine Gun Co. · 3rd IA", sub: "Des Moines", ref: source[117]}
              ],
            history: "Des Moines provided the former A of the 55th for the machine gun company. Officers and NCOs trained at Sparta, Wisconsin. The 1917 Rainbow roster lists Capt. Fleur with Machine Gun Company on page 443.",
            info: description["165-inf-mg"],
            ref: source[118]
          },
          {
            id: "168-inf-supply",
            label: "Supply Company",
            station: "Regimental troops · Capt. Johnson",
            group: "Regimental companies",
            stages: [
                {symbol: "IA.48.inf.reg.3", year: "August 1917", title: "3rd Iowa Infantry", sub: "Regimental origin", ref: source[119]}
              ],
            history: "The Camp Mills roster identifies the supply company and its personnel. Its separate prewar station remains unverified. The 1917 Rainbow roster lists Capt. Johnson with Supply Company on page 447.",
            info: description["165-inf-supply"],
            ref: source[120]
          }
        ],
        links: [
          [source[90], "Army lineage · Third Iowa"],
          [source[92], "Border company histories"],
          [source[89], "Dodge Light Guards"],
          [source[91], "Camp Mills roster"],
          [source[121], "Army History · Iowa transfers"],
          [source[122], "Company A · Winterset and Des Moines"]
        ]
      },
      "151-mg": {
        name: "151st Machine Gun Battalion",
        origin: "2nd Georgia Infantry",
        stages: [
          {symbol: "GA.24.inf.co", year: "23 Apr 1825", title: "Macon Volunteers", sub: "Company B branch", ref: source[123]},
          {symbol: "GA.48.inf.reg.2", year: "1917", title: "2nd Georgia", sub: "Companies B, C and F", ref: source[124]},
          {symbol: "@151-mg", year: "1917–18", title: "151st Machine Gun Battalion", sub: "84th Infantry Brigade", ref: source[125]},
          {symbol: "GA.50.hq.bde.48", year: "2007", title: "48th Infantry Brigade Combat Team", sub: "Headquarters · Macon branches", ref: source[123]}
        ],
        body: [
          ["1825–93", "The Macon Volunteers, Floyd Rifles and Macon Hussars entered the same infantry regiment by different routes. The Hussars began as mounted troops."],
          ["1917", "Volunteers from other companies of the 2nd Georgia and from the 1st and 5th Georgia Infantry reinforced the Macon companies. The three companies converted to machine gun service on 20 August. The Hussars retained F until 27 September when the Army changed their letter to A. Maj. Cooper Winn commanded the battalion."],
          ["1918", "The Georgia Guard identifies the incoming Pennsylvania unit as B of the 149th, serving as D in the 151st. The Army’s Lancaster lineage calls it B at the transfer. The diagram follows the Georgia account."],
          ["After 1919", "The Army’s 48th Brigade headquarters lineage includes all three Macon branches. The Volunteers became the principal headquarters line. The Floyd Rifles went through the 182nd Military Police Company, which joined brigade headquarters in 1973. The Hussars became a service company."]
        ],
        caption: "The last row follows the Pennsylvania company that reinforced the Georgia companies in France.",
        rows: [
          {
            id: "151-mg-a",
            label: "Company A",
            station: "Macon Hussars",
            group: "Machine gun companies",
            stages: [
                {symbol: "GA.38.cav.co", year: "2 July 1889", title: "Macon Hussars", sub: "Macon", ref: source[126]},
                {symbol: "GA.48.inf.co.F.2", year: "1917", title: "Company F · 2nd GA", sub: "Macon", ref: source[126]}
              ],
            history: "Troop C, then Troop K of the cavalry, became Company F of the 2nd Georgia Infantry in February 1893. Its postwar descendants served as the Service Company of the 122nd and then the 121st Infantry.",
            info: description["165-inf-mg"],
            ref: source[126]
          },
          {
            id: "151-mg-b",
            label: "Company B",
            station: "Macon Volunteers",
            group: "Machine gun companies",
            stages: [
                {symbol: "GA.24.inf.co", year: "23 Apr 1825", title: "Macon Volunteers", sub: "Macon", ref: source[127]},
                {symbol: "GA.48.inf.co.B.2", year: "1917", title: "Company B · 2nd GA", sub: "Macon", ref: source[127]}
              ],
            history: "Company B joined the 2nd Georgia Infantry in 1891. In 1898 it served as F of the 1st Georgia Volunteers and then resumed its state letter B. In 1946 the branch became Headquarters Company, 121st Infantry.",
            info: description["165-inf-mg"],
            ref: source[127]
          },
          {
            id: "151-mg-c",
            label: "Company C",
            station: "Floyd Rifles",
            group: "Machine gun companies",
            stages: [
                {symbol: "GA.26.inf.co", year: "13 Sept 1841", title: "Floyd Rifles", sub: "Macon", ref: source[128]},
                {symbol: "GA.48.inf.co.C.2", year: "1917", title: "Company C · 2nd GA", sub: "Macon", ref: source[128]}
              ],
            history: "The Rifles reorganized in April 1872 and became C of the 2nd Georgia Infantry in January 1891. After service with the 108th Armor, this branch became the 182nd Military Police Company in 1968.",
            info: description["165-inf-mg"],
            ref: source[128]
          },
          {
            id: "151-mg-d",
            label: "Company D",
            station: "Lancaster · Pennsylvania",
            group: "Machine gun companies",
            stages: [
                {symbol: "PA.45.inf.co.K.4", year: "1899", title: "Company K · 4th PA", sub: "Lancaster", ref: source[129]},
                {symbol: "PA.48.mg.co.B.149", year: "1 Sept 1917", title: "Company B", sub: "149th Machine Gun Battalion", ref: source[129]}
              ],
            history: "The unit began as B of the 11th Provisional Infantry in 1898 and became K of the 4th Pennsylvania in 1899. The Army records the transfer on 24 March 1918. The Georgia Guard identifies the receiving company as D.",
            info: description["165-inf-mg"],
            ref: source[125]
          }
        ],
        related: ["149-mg", "150-mg"],
        links: [
          [source[123], "Army lineage · Macon Volunteers and annexes"],
          [source[124], "Macon companies · 1917"],
          [source[125], "Georgia Guard · Company D"],
          [source[130], "Georgia reinforcements"],
          [source[129], "Army lineage · Lancaster"],
          [source[131], "Macon memorial"]
        ]
      },
      "artillery": {
        name: "67th Field Artillery Brigade",
        origin: "1st Illinois Field Artillery detachment",
        stages: [
          {symbol: "IL.48.art.reg.1", year: "1917", title: "1st Illinois Field Artillery", sub: "Headquarters personnel", ref: source[18]},
          {symbol: "@artillery", year: "1917–18", title: "67th Field Artillery Brigade", sub: "42nd Division · Brig. Gen. Charles Summerall", ref: source[0]},
          {symbol: "US.48.art.bde.67.42", year: "12 May 1919", title: "Brigade headquarters", sub: "Demobilized · Camp Grant, Illinois", ref: source[132]}
        ],
        body: [
          ["1917", "The 1st Illinois supplied the headquarters detachment as well as the 149th Field Artillery. Brig. Gen. Charles Summerall took command on 5 September. Two other states supplied regiments and Maryland provided the trench mortar battery."],
          ["1918", "The Illinois and Minnesota regiments fired 75 mm guns. Indiana supplied the heavy regiment with 155 mm howitzers. The brigade supported the 42nd through most operations and briefly supported the 4th, 32nd and 2nd Divisions."],
          ["1919", "Brig. Gen. George Gatley held command at the end of the war. Brigade headquarters sailed from Brest on 17 April and demobilized at Camp Grant on 12 May. The component regiments have separate postwar histories."]
        ],
        rows: [],
        links: [
          [source[18], "Headquarters detachment"],
          [source[0], "Army commanders and equipment"],
          [source[133], "Divisions supported"],
          [source[132], "Return and demobilization"]
        ]
      },
      "149-fa": {
        name: "149th Field Artillery",
        origin: "1st Illinois Field Artillery",
        stages: [
          {symbol: "IL.45.art.co.A", year: "1898", title: "Batteries A and B", sub: "Puerto Rico expedition", ref: source[134]},
          {symbol: "IL.48.art.reg.1", year: "June 1916", title: "1st Field Artillery", sub: "Springfield · Illinois", ref: source[135]},
          {symbol: "@149-fa", year: "1917–18", title: "149th Field Artillery", sub: "67th Brigade · 75 mm guns", ref: source[136]},
          {symbol: "IL.48.art.co.E.149", year: "10 May 1919", title: "Battery E", sub: "Discharged · Camp Grant", ref: source[137]}
        ],
        body: [
          ["1898–1916", "Col. Reilly traces Batteries A and B to Puerto Rico in 1898. He reports claims of Civil War ancestry for both, but gives no chain of reorganizations. Curtis Redden served with Danville’s A in Puerto Rico and later commanded that battery on the Mexican border. The six batteries assembled as the 1st Illinois Field Artillery at the state fairgrounds in Springfield in June 1916."],
          ["1917", "Col. Henry Reilly commanded the regiment. Men of the 1st Illinois Cavalry helped fill the wartime ranks. The regiment also supplied personnel for brigade headquarters."],
          ["May 1919", "The regiment paraded through Chicago and traveled to Camp Grant. Battery E records 10 May as its discharge date. The records here stop at demobilization."],
          ["Reading the batteries", "The Pritzker collection identifies each battery’s original Illinois station. The 1917 roster lists many soldiers with Chicago addresses even in batteries associated with other cities."]
        ],
        caption: "The stations at left come from the Illinois battery histories. The roster identifies the officers at mobilization.",
        rows: [
          {
            id: "1-149-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            stages: [
                {symbol: "IL.45.art.co.A", year: "1898", title: "Danville battery", sub: "Curtis Redden · Puerto Rico", ref: source[138]},
                {symbol: "IL.48.art.co.A.1", year: "1916–17", title: "Battery A · 1st IL", sub: "Danville", ref: source[138]}
              ],
            history: "The 1917 roster lists Capt. Thomas Hammond first in Battery A. Redden’s record connects the earlier battery with the border force.",
            info: description["1-149-fa-a"],
            ref: source[139]
          },
          {
            id: "1-149-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            stages: [
                {symbol: "IL.45.art.co.B", year: "1898", title: "Battery B", sub: "Puerto Rico expedition", ref: source[134]},
                {symbol: "IL.48.art.co.B.1", year: "1916–17", title: "Battery B · 1st IL", sub: "Galesburg", ref: source[134]}
              ],
            history: "The 1917 roster lists Capt. Frank Course first in Battery B. Reilly records service in Puerto Rico for both A and B.",
            info: description["1-149-fa-a"],
            ref: source[140]
          },
          {
            id: "1-149-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            stages: [
                {symbol: "IL.48.art.co.C.1", year: "1916–17", title: "Battery C · 1st IL", sub: "Waukegan", ref: source[135]}
              ],
            history: "The 1917 roster lists Capt. George Richardson first in Battery C. ",
            info: description["1-149-fa-a"],
            ref: source[141]
          },
          {
            id: "2-149-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            stages: [
                {symbol: "IL.48.art.co.D.1", year: "1916–17", title: "Battery D · 1st IL", sub: "Chicago", ref: source[135]}
              ],
            history: "The 1917 roster lists Capt. Leo Kelley first in Battery D. The Pritzker collection calls D the Board of Trade Battery.",
            info: description["1-149-fa-a"],
            ref: source[142]
          },
          {
            id: "2-149-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            stages: [
                {symbol: "IL.48.art.co.E", year: "23 Oct 1915", title: "Battery E", sub: "Chicago", ref: source[143]},
                {symbol: "IL.48.art.co.E.1", year: "1916–17", title: "Battery E · 1st IL", sub: "Chicago", ref: source[143]}
              ],
            history: "The 1917 roster lists 1st Lt. Lawrence Robbins first in Battery E. Henry Reilly commanded this battery before he took command of the regiment.",
            info: description["1-149-fa-a"],
            ref: source[144]
          },
          {
            id: "2-149-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            stages: [
                {symbol: "IL.48.art.co.F.1", year: "1916–17", title: "Battery F · 1st IL", sub: "Urbana–Champaign", ref: source[135]}
              ],
            history: "The 1917 roster lists Capt. Bruce Benedict first in Battery F. This was the University of Illinois battery.",
            info: description["1-149-fa-a"],
            ref: source[145]
          },
          {
            id: "149-fa-hq",
            label: "HQ Company",
            station: "Headquarters · Chicago",
            group: "Regimental companies",
            stages: [
                {symbol: "IL.48.art.reg.1", year: "1917", title: "1st Illinois Field Artillery", sub: "Parent regiment", ref: source[136]}
              ],
            history: "Capt. Dwight Smith heads the Headquarters Company list in the mobilization roster. The home addresses include men from Chicago.",
            info: description["149-fa-hq"],
            ref: source[136]
          },
          {
            id: "149-fa-supply",
            label: "Supply Company",
            station: "Supply · Chicago",
            group: "Regimental companies",
            stages: [
                {symbol: "IL.48.art.reg.1", year: "1917", title: "1st Illinois Field Artillery", sub: "Parent regiment", ref: source[146]}
              ],
            history: "Capt. Harry Johnson heads the Supply Company list in the mobilization roster. The home addresses include men from Chicago.",
            info: description["149-fa-supply"],
            ref: source[146]
          }
        ],
        links: [
          [source[135], "Pritzker · original stations"],
          [source[138], "Curtis Redden · Danville"],
          [source[136], "1917 Illinois roster"],
          [source[134], "Reilly · Illinois batteries"],
          [source[18], "Personnel transfers"],
          [source[137], "Battery E in France"]
        ]
      },
      "150-fa": {
        name: "150th Field Artillery",
        origin: "1st Indiana Field Artillery",
        stages: [
          {symbol: "IN.38.art.reg.1", year: "22 Nov 1882", title: "1st Light Artillery", sub: "Indiana Legion", ref: source[147]},
          {symbol: "IN.48.art.reg.1", year: "4 Aug 1917", title: "1st Field Artillery", sub: "Indiana National Guard", ref: source[147]},
          {symbol: "@150-fa", year: "1917–18", title: "150th Field Artillery", sub: "67th Brigade · 155 mm howitzers", ref: source[148]},
          {symbol: "IN.50.art.bn.2.150", year: "Today", title: "2nd Battalion", sub: "150th Field Artillery · Bloomington", ref: source[147]}
        ],
        body: [
          ["1882–1916", "The Indiana Legion grouped existing batteries in 1882 and reduced the regiment to a battalion in 1889. Indianapolis A and Fort Wayne E served as the 27th and 28th Light Batteries in 1898. The artillery battalion served on the Mexican border."],
          ["August 1917", "The battalion expanded to the 1st Indiana Field Artillery on 4 August. Ten days later the Army assigned it to the 42nd as the 150th. Col. Robert Tyndall commanded six batteries in three battalions."],
          ["1919–42", "The regiment demobilized at Camp Zachary Taylor on 9 May 1919. The state rebuilt the 1st, briefly numbered it the 181st and restored the 150th in 1922. The 1942 split sent the 1st Battalion to the 150th Field Artillery Battalion and the 2nd to the 208th."],
          ["Later service", "The 150th and 524th Field Artillery Battalions combined in 1959 as the 150th Artillery. The field artillery title returned in 1972. Indiana’s Bloomington armory now houses the 2nd Battalion."]
        ],
        caption: "The 1917 roster identifies recruiting communities. Where earlier battery locations are uncertain, the cards give the address group in that roster.",
        rows: [
          {
            id: "1-150-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            stages: [
                {symbol: "IN.45.art.co.27", year: "1898", title: "27th Light Battery", sub: "Indianapolis", ref: source[134]},
                {symbol: "IN.48.art.co.A.1", year: "1917", title: "Battery A · 1st IN", sub: "Indianapolis", ref: source[134]}
              ],
            history: "The 1917 roster lists Capt. Sidney Miller first in Battery A. Indianapolis A served as the 27th Light Battery in Puerto Rico. The battery entered federal service for border duty on 28 June 1916. It briefly carried D in 1921 before it regained A.",
            info: description["1-150-fa-a"],
            ref: source[149]
          },
          {
            id: "1-150-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            stages: [
                {symbol: "IN.48.art.co.B.1", year: "1917", title: "Battery B · 1st IN", sub: "Fort Wayne · Roster", ref: source[150]}
              ],
            history: "The 1917 roster lists Capt. Clair Scott first in Battery B. The 1917 roster shows a concentration of men from Fort Wayne. The roster alone does not establish a link to an earlier Fort Wayne battery.",
            info: description["1-150-fa-a"],
            ref: source[150]
          },
          {
            id: "2-150-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            stages: [
                {symbol: "IN.45.art.co.C", year: "1898", title: "Lafayette battery", sub: "Spanish-American War", ref: source[151]},
                {symbol: "IN.48.art.co.C.1", year: "1917", title: "Battery C · 1st IN", sub: "Lafayette", ref: source[151]}
              ],
            history: "The 1917 roster lists Capt. William Taylor first in Battery C. The battery moved to Rockville in 1908 and returned to Lafayette in December 1914. It served on the border in 1916.",
            info: description["1-150-fa-a"],
            ref: source[152]
          },
          {
            id: "2-150-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            stages: [
                {symbol: "IN.48.art.co.D.1", year: "1917", title: "Battery D · 1st IN", sub: "Fort Wayne · Roster", ref: source[153]}
              ],
            history: "The 1917 roster lists Capt. Carl Bloom first in Battery D. The 1917 roster shows a concentration of men from Fort Wayne. The roster alone does not establish a link to an earlier Fort Wayne battery.",
            info: description["1-150-fa-a"],
            ref: source[153]
          },
          {
            id: "3-150-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            stages: [
                {symbol: "IN.48.art.co.E.1", year: "1917", title: "Battery E · 1st IN", sub: "Indianapolis and Vincennes · Roster", ref: source[154]}
              ],
            history: "The 1917 roster lists Capt. Frank Kelley first in Battery E. The 1917 roster shows a concentration of men from Indianapolis and Vincennes. Shelbyville also supplied a large contingent.",
            info: description["1-150-fa-a"],
            ref: source[154]
          },
          {
            id: "3-150-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            stages: [
                {symbol: "IN.48.art.co.F", year: "3 June 1916", title: "Battery F", sub: "Bloomington", ref: source[155]},
                {symbol: "IN.48.art.co.F.1", year: "1917", title: "Battery F · 1st IN", sub: "Bloomington", ref: source[155]}
              ],
            history: "The 1917 roster lists Capt. Kenneth Williams first in Battery F. The battery mustered for border duty that September. It reformed as F of the 1st Indiana in 1921.",
            info: description["1-150-fa-a"],
            ref: source[156]
          },
          {
            id: "150-fa-hq",
            label: "HQ Company",
            station: "Headquarters · Indianapolis",
            group: "Regimental companies",
            stages: [
                {symbol: "IN.48.art.reg.1", year: "1917", title: "1st Indiana Field Artillery", sub: "Parent regiment", ref: source[157]}
              ],
            history: "Capt. Edwin Hofmann heads the Headquarters Company list in the mobilization roster. The home addresses include men from Indianapolis.",
            info: description["149-fa-hq"],
            ref: source[157]
          },
          {
            id: "150-fa-supply",
            label: "Supply Company",
            station: "Supply · Indianapolis",
            group: "Regimental companies",
            stages: [
                {symbol: "IN.48.art.reg.1", year: "1917", title: "1st Indiana Field Artillery", sub: "Parent regiment", ref: source[158]}
              ],
            history: "Capt. Paul Fechtmann heads the Supply Company list in the mobilization roster. The home addresses include men from Indianapolis.",
            info: description["149-fa-supply"],
            ref: source[158]
          }
        ],
        links: [
          [source[147], "Army lineage · printed pp. 1193–94"],
          [source[148], "1917 Indiana roster"],
          [source[159], "Indiana Guard · individual histories"],
          [source[160], "Bloomington armory"]
        ]
      },
      "151-fa": {
        name: "151st Field Artillery",
        origin: "1st Minnesota Field Artillery",
        stages: [
          {symbol: "MN.35.art.bn.1", year: "1864", title: "1st Heavy Artillery Battalion", sub: "Minnesota Volunteers", ref: source[161]},
          {symbol: "MN.48.art.reg.1", year: "10 Mar 1913", title: "1st Field Artillery", sub: "St. Paul and Minneapolis", ref: source[162]},
          {symbol: "@151-fa", year: "1917–18", title: "151st Field Artillery", sub: "67th Brigade · 75 mm guns", ref: source[163]},
          {symbol: "MN.50.art.bn.1.151", year: "Today", title: "1st Battalion", sub: "151st Field Artillery · Minnesota", ref: source[164]}
        ],
        body: [
          ["1864–93", "The Minnesota Volunteers raised a heavy artillery battalion in 1864. It grew into a regiment in February 1865. Separate artillery sections reformed in the 1870s and early 1880s. The St. Paul Cavalry Troop joined them in 1887. The 1st Artillery Battalion followed in 1893."],
          ["1913–17", "The 1913 expansion placed the 1st Battalion in St. Paul and the 2nd in Minneapolis. After border duty the Army redesignated the regiment on 18 August 1917. Infantrymen from Minnesota’s 1st, 2nd and 3rd regiments reinforced Col. George Leach’s command."],
          ["1919–42", "The regiment demobilized on 10 May 1919 at Camp Dodge. Minnesota reorganized it that November as the 1st and restored the 151st in 1921. Its battalions became the 151st and 175th Field Artillery Battalions in 1942."],
          ["Later service", "The headquarters battery went to the 634th Tank Destroyer Battalion. Its branch rejoined the 151st in October 1946. Minnesota’s 2025 report records the 1st Battalion in service with M109A6 howitzers."]
        ],
        caption: "The earlier cards identify the two battalion stations in 1913. Men joined from both cities and other communities.",
        rows: [
          {
            id: "1-151-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            stages: [
                {symbol: "MN.48.art.bn.1.1", year: "1913", title: "1st Battalion", sub: "St. Paul", ref: source[161]},
                {symbol: "MN.48.art.co.A.1", year: "1917", title: "Battery A · 1st MN", sub: "Minnesota · 1st Battalion", ref: source[161]}
              ],
            history: "The 1917 roster lists Capt. Charles Baird first in Battery A. The roster includes substantial groups from both Twin Cities.",
            info: description["1-149-fa-a"],
            ref: source[165]
          },
          {
            id: "1-151-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            stages: [
                {symbol: "MN.48.art.bn.1.1", year: "1913", title: "1st Battalion", sub: "St. Paul", ref: source[161]},
                {symbol: "MN.48.art.co.B.1", year: "1917", title: "Battery B · 1st MN", sub: "Minnesota · 1st Battalion", ref: source[161]}
              ],
            history: "The 1917 roster lists Capt. Alfred Pautot first in Battery B. ",
            info: description["1-149-fa-a"],
            ref: source[166]
          },
          {
            id: "1-151-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            stages: [
                {symbol: "MN.48.art.bn.1.1", year: "1913", title: "1st Battalion", sub: "St. Paul", ref: source[161]},
                {symbol: "MN.48.art.co.C.1", year: "1917", title: "Battery C · 1st MN", sub: "Minnesota · 1st Battalion", ref: source[161]}
              ],
            history: "The 1917 roster lists Capt. Philip McCauley first in Battery C. ",
            info: description["1-149-fa-a"],
            ref: source[167]
          },
          {
            id: "2-151-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            stages: [
                {symbol: "MN.48.art.bn.2.1", year: "1913", title: "2nd Battalion", sub: "Minneapolis", ref: source[161]},
                {symbol: "MN.48.art.co.D.1", year: "1917", title: "Battery D · 1st MN", sub: "Minnesota · 2nd Battalion", ref: source[161]}
              ],
            history: "The 1917 roster lists Capt. Hugh Barber first in Battery D. ",
            info: description["1-149-fa-a"],
            ref: source[168]
          },
          {
            id: "2-151-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            stages: [
                {symbol: "MN.48.art.bn.2.1", year: "1913", title: "2nd Battalion", sub: "Minneapolis", ref: source[161]},
                {symbol: "MN.48.art.co.E.1", year: "1917", title: "Battery E · 1st MN", sub: "Minnesota · 2nd Battalion", ref: source[161]}
              ],
            history: "The 1917 roster lists Capt. Jerome Jackman first in Battery E. ",
            info: description["1-149-fa-a"],
            ref: source[169]
          },
          {
            id: "2-151-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            stages: [
                {symbol: "MN.48.art.bn.2.1", year: "1913", title: "2nd Battalion", sub: "Minneapolis", ref: source[161]},
                {symbol: "MN.48.art.co.F.1", year: "1917", title: "Battery F · 1st MN", sub: "Minnesota · 2nd Battalion", ref: source[161]}
              ],
            history: "The 1917 roster lists Capt. Arthur Gow first in Battery F. The roster includes substantial groups from Baltimore and Minneapolis.",
            info: description["1-149-fa-a"],
            ref: source[170]
          },
          {
            id: "151-fa-hq",
            label: "HQ Company",
            station: "Headquarters · Minneapolis and St. Paul",
            group: "Regimental companies",
            stages: [
                {symbol: "MN.48.art.reg.1", year: "1917", title: "1st Minnesota Field Artillery", sub: "Parent regiment", ref: source[171]}
              ],
            history: "Capt. Joseph McKinney heads the Headquarters Company list in the mobilization roster. The home addresses include men from Minneapolis and St. Paul.",
            info: description["149-fa-hq"],
            ref: source[171]
          },
          {
            id: "151-fa-supply",
            label: "Supply Company",
            station: "Supply · Minneapolis and St. Paul",
            group: "Regimental companies",
            stages: [
                {symbol: "MN.48.art.reg.1", year: "1917", title: "1st Minnesota Field Artillery", sub: "Parent regiment", ref: source[172]}
              ],
            history: "Capt. William Hoag heads the Supply Company list in the mobilization roster. The home addresses include men from Minneapolis and St. Paul.",
            info: description["149-fa-supply"],
            ref: source[172]
          }
        ],
        links: [
          [source[161], "Army lineage · 1864 onward"],
          [source[162], "Minnesota Historical Society"],
          [source[18], "Infantry reinforcements"],
          [source[163], "1917 Minnesota roster"],
          [source[173], "Battery F photograph"],
          [source[164], "Minnesota Guard · 2025"]
        ]
      },
      "117-mortar": {
        name: "117th Trench Mortar Battery",
        origin: "Maryland Coast Artillery",
        stages: [
          {symbol: "MD.48.art.co.3", year: "1917", title: "3rd and 4th Companies", sub: "Maryland Coast Artillery", ref: source[174]},
          {symbol: "@117-mortar", year: "1917–18", title: "117th Trench Mortar Battery", sub: "67th Field Artillery Brigade", ref: source[18]},
          {symbol: "MD.48.art.co.117", year: "Jan 1919", title: "117th Battery", sub: "Kreuzberg · Occupation duty", ref: source[175]}
        ],
        body: [
          ["1917", "The division roster and Army photograph credit the 3rd and 4th Maryland Coast Artillery Companies. The division history singles out the 3rd. Capt. Robert Gill took command of the new battery."],
          ["1918–19", "Gill’s battery served at Lunéville in March 1918. Army photographers recorded the officers in Kreuzberg, Germany, on 3 January 1919. The battery sailed from Saint-Nazaire on 9 April. A later battery designation remains unconfirmed."]
        ],
        rows: [
          {
            id: "117-mortar-battery",
            label: "Mortar Battery",
            station: "Trench mortars",
            group: "Trench mortar battery",
            stages: [
                {symbol: "MD.48.art.co.3", year: "1917", title: "Maryland Coast Artillery", sub: "3rd and 4th Companies", ref: source[175]}
              ],
            history: "The coast artillerymen formed one battery under Capt. Robert Gill. The two Maryland companies appear together in the Army’s photograph caption.",
            info: description["117-mortar-battery"],
            ref: source[175]
          }
        ],
        links: [
          [source[174], "Maryland roster"],
          [source[18], "Division account"],
          [source[175], "Army photograph · January 1919"],
          [source[132], "Return voyage"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "Direct support for division headquarters",
        stages: [
          {symbol: "US.48.hq.unit", year: "1917", title: "State contingents", sub: "Pennsylvania, the Carolinas, California and Missouri", ref: source[18]},
          {symbol: "@troop-title", year: "1917–18", title: "Division troops", sub: "Machine guns, engineers and signals", ref: source[0]}
        ],
        body: [
          ["Direct command", "The 149th Machine Gun Battalion, 117th Engineers and 117th Field Signal Battalion served under division headquarters. The mounted headquarters troop appears with headquarters in this index."],
          ["Company transfers", "Pennsylvania’s 149th sent its Reading and Lancaster companies to the brigade battalions. Each became a Company D. The division history and unit records disagree about their earlier letters, which the 149th record discusses. Two companies remained under division headquarters."]
        ],
        rows: [],
        links: [
          [source[2], "Original units"],
          [source[18], "Company transfers and technical troops"],
          [source[0], "Assigned troops"]
        ]
      },
      "149-mg": {
        name: "149th Machine Gun Battalion",
        origin: "3rd Battalion, 4th Pennsylvania Infantry",
        stages: [
          {symbol: "PA.45.inf.co.B.11", year: "17 June 1898", title: "Company B", sub: "11th Provisional Infantry · Lancaster branch", ref: source[129]},
          {symbol: "PA.48.inf.bn.3.4", year: "1917", title: "3rd Battalion", sub: "4th Pennsylvania Infantry", ref: source[176]},
          {symbol: "@149-mg", year: "1917–18", title: "149th Machine Gun Battalion", sub: "Division troops · Pennsylvania", ref: source[130]}
        ],
        body: [
          ["1917", "Maj. Quintin Reitzel led four Pennsylvania companies. Reading supplied I, Lancaster K, Easton L and Bethlehem M. These became A, B, C and D, respectively, in the first organization. The 6th and 8th Pennsylvania Infantry supplied additional men."],
          ["March 1918", "The two brigade battalions gained a fourth company apiece. The Reading company moved to the 150th and the Lancaster company to the 151st. Two companies remained with the division."],
          ["Conflicting letters", "The divisional history names C and D as the transfers. The Wisconsin roster identifies A from Reading and the Army and Georgia Guard trace B from Lancaster. The company records here follow the local and Army evidence."],
          ["Lancaster after 1919", "The Lancaster company returned as B of the 2nd Separate Infantry Battalion in 1920. It became Battery F of the 213th Artillery in 1922. This later history belongs to the branch transferred to the 151st."]
        ],
        branch: {title: "The Lancaster company", note: "The Army traces a Pennsylvania company through three changes of letter. Its records and the Georgia Guard history connect Lancaster to the 151st.", stages: [{symbol: "PA.45.inf.co.K.4", year: "1899", title: "Company K", sub: "4th Pennsylvania Infantry", ref: source[129]}, {symbol: "PA.48.mg.co.B.149", year: "1 Sept 1917", title: "Company B", sub: "149th Machine Gun Battalion", ref: source[129]}, {symbol: "PA.48.mg.co.D.151", year: "March 1918", title: "Company D", sub: "151st Machine Gun Battalion", ref: source[125]}, {symbol: "PA.48.art.co.F.213", year: "1922", title: "Battery F", sub: "213th Artillery", ref: source[129]}], extra: "The other departing company came from Reading. Its record appears under Company D of the 150th Machine Gun Battalion."},
        caption: "The diagrams use A and B for the two 1918 positions. The surviving evidence does not establish which letter belonged to Easton or Bethlehem. The dotted divider marks that uncertainty.",
        rows: [
          {
            id: "149-mg-a",
            label: "Company A",
            station: "Company letter uncertain",
            group: "Divisional machine gun companies",
            stages: [
                {symbol: "PA.48.inf.bn.3.4", year: "1917", title: "3rd Battalion", sub: "4th Pennsylvania Infantry", ref: source[177]}
              ],
            history: "Easton’s L under Capt. Frank Godley and Bethlehem’s M under Capt. John Shonk appear in the 1917 roster. The two diagrams show the reduced battalion. The records do not establish which of these two companies took each position.",
            comparison: true,
            info: description["149-mg-a"],
            ref: source[177]
          },
          {
            id: "149-mg-b",
            label: "Company B",
            station: "Company letter uncertain",
            group: "Divisional machine gun companies",
            stages: [
                {symbol: "PA.48.inf.bn.3.4", year: "1917", title: "3rd Battalion", sub: "4th Pennsylvania Infantry", ref: source[177]}
              ],
            history: "Easton’s L under Capt. Frank Godley and Bethlehem’s M under Capt. John Shonk appear in the 1917 roster. The two diagrams show the reduced battalion. The records do not establish which of these two companies took each position.",
            comparison: true,
            info: description["149-mg-a"],
            ref: source[177]
          }
        ],
        related: ["150-mg", "151-mg"],
        links: [
          [source[176], "Pennsylvania roster · I, K, L and M"],
          [source[130], "Division account · differing letters"],
          [source[67], "Reading to the 150th"],
          [source[129], "Army lineage · Lancaster"],
          [source[125], "Georgia Guard · Lancaster transfer"]
        ]
      },
      "117-eng": {
        name: "117th Engineers",
        origin: "South Carolina and California Engineers",
        stages: [
          {symbol: "SC+CA.48.eng.unit", year: "1916–17", title: "State engineers", sub: "South Carolina and California", ref: source[18]},
          {symbol: "SC+CA.48.eng.bn", year: "1917", title: "Two battalions", sub: "1st · South Carolina and 2nd · California", ref: source[178]},
          {symbol: "@117-eng", year: "1917–18", title: "117th Engineers", sub: "Two state battalions", ref: source[178]},
          {symbol: "CA.50.eng.bn.578", year: "1997", title: "578th Engineer Battalion", sub: "California · E and F branches", ref: source[179]}
        ],
        body: [
          ["Two battalions", "The South Carolina and California organizations formed in parallel. South Carolina furnished the 1st Battalion. California’s A, B and C became D, E and F in the 2nd Battalion on 14 August 1917."],
          ["1916–17", "Maj. J. Monroe Johnson expanded South Carolina’s border veterans into three companies, drawing on Clemson men. Transfers from South Carolina and North Carolina infantry and Tennessee cavalry reinforced the battalion. Maj. Jay A. Given commanded the California battalion."],
          ["1919–47", "The California companies demobilized at Camp Jackson on 14 May 1919. Sacramento’s D continued through the 115th Quartermaster Regiment to the headquarters of the 115th Support Group. E and F fed separate quartermaster branches that joined the 578th Engineer Combat Battalion in 1947."],
          ["1954–97", "The combined Southern California branch served as the 132nd Armored Engineer Battalion and then the 132nd Engineers. Its headquarters line passed through the 140th Engineer Company and Company B of the 132nd before expanding into the 578th again in 1997."]
        ],
        branch: {title: "The Los Angeles branch", note: "The California companies had separate postwar histories. This line follows the men of Company B through the change of letters at mobilization.", stages: [{symbol: "CA.48.eng.co.B", year: "12 Oct 1916", title: "Company B", sub: "California Engineers", ref: source[179]}, {symbol: "CA.48.eng.co.E.117", year: "14 Aug 1917", title: "Company E", sub: "117th Engineers", ref: source[179]}, {symbol: "CA.48.eng.bn.578", year: "1947", title: "578th Engineer Combat Battalion", sub: "California · E and F branches", ref: source[179]}, {symbol: "CA.50.eng.bn.578", year: "1997", title: "578th Engineer Battalion", sub: "California", ref: source[179]}], extra: "The first battalion’s South Carolina companies appear separately below."},
        caption: "Companies A–C came from the South Carolina battalion. California’s A–C became D–F. Only the Los Angeles branches E and F appear in the later 578th lineage.",
        rows: [
          {
            id: "1-117-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            stages: [
                {symbol: "SC.48.eng.co.A.1", year: "1916", title: "Company A", sub: "Marion · SC", ref: source[180]}
              ],
            history: "The original South Carolina company provided the base for expansion. Capt. J. Roy Pennell commanded A on the division roster.",
            info: description["1-117-eng-a"],
            ref: source[181]
          },
          {
            id: "1-117-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            stages: [
                {symbol: "SC.48.eng.co.B.1", year: "1917", title: "Company B", sub: "Columbia · SC", ref: source[180]}
              ],
            history: "South Carolina raised B at Columbia. The roster lists Capt. William F. R. Johnson.",
            info: description["1-117-eng-a"],
            ref: source[182]
          },
          {
            id: "1-117-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            stages: [
                {symbol: "SC.48.eng.co.C.1", year: "1917", title: "Company C", sub: "Spartanburg · SC", ref: source[180]}
              ],
            history: "South Carolina raised C at Spartanburg. Capt. Arthur V. Hooks commanded the company.",
            info: description["1-117-eng-a"],
            ref: source[183]
          },
          {
            id: "2-117-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            stages: [
                {symbol: "CA.48.eng.co.A.1", year: "21 July 1916", title: "Company A", sub: "Sacramento · CA", ref: source[184]}
              ],
            history: "Sacramento’s Company A became D. It reformed as Company A, 115th Quartermaster Regiment in 1936 and changed to E in 1939.",
            info: description["1-117-eng-a"],
            ref: source[185]
          },
          {
            id: "2-117-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            stages: [
                {symbol: "CA.48.eng.co.B.1", year: "12 Oct 1916", title: "Company B", sub: "Los Angeles · CA", ref: source[186]}
              ],
            history: "Company B became E, then Company C of the 115th Quartermaster Regiment in 1937. It later became the 184th Quartermaster Depot Company.",
            info: description["1-117-eng-a"],
            ref: source[187]
          },
          {
            id: "2-117-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            stages: [
                {symbol: "CA.48.eng.co.C.1", year: "28 May 1917", title: "Company C", sub: "Los Angeles · CA", ref: source[188]}
              ],
            history: "Company C became F. Its postwar line ran through Company D of the 115th Quartermaster Regiment and the 139th Transportation Corps Truck Company.",
            info: description["1-117-eng-a"],
            ref: source[189]
          }
        ],
        related: ["117-eng-train"],
        links: [
          [source[18], "State contributions"],
          [source[190], "Battalion commanders"],
          [source[180], "Clemson and the South Carolina battalion"],
          [source[178], "1917 engineer roster"],
          [source[184], "Sacramento lineage"],
          [source[179], "Army lineage · 578th Engineers"]
        ]
      },
      "117-sig": {
        name: "117th Field Signal Battalion",
        origin: "Missouri Signal Corps",
        stages: [
          {symbol: "MO.46.sig.co.A", year: "1908", title: "Company A", sub: "Missouri Signal Corps", ref: source[190]},
          {symbol: "MO.48.sig.co.A", year: "1916–17", title: "Border service", sub: "Camp Wilson · San Antonio", ref: source[191]},
          {symbol: "MO.48.sig.bn.1", year: "Spring 1917", title: "Signal battalion", sub: "Missouri · A, B and C", ref: source[190]},
          {symbol: "@117-sig", year: "1917–18", title: "117th Field Signal Battalion", sub: "Radio, wire and outposts", ref: source[192]}
        ],
        body: [
          ["1908–17", "Capt. Ruby D. Garrett led Missouri’s Company A in border service from June 1916 to January 1917. The state raised B and C in the spring of 1917 and combined the companies under Garrett, now a major and a Kansas City lawyer with Regular Army communications experience."],
          ["1917–18", "The Camp Mills rolls show Kansas City addresses across all three companies. Their field assignments divided communications between radio, wire networks and forward outposts. The Missouri archive preserves Garrett’s papers and photographs."]
        ],
        rows: [
          {
            id: "117-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            stages: [
                {symbol: "MO.46.sig.co.A", year: "1908", title: "Company A", sub: "Missouri Signal Corps", ref: source[190]},
                {symbol: "MO.48.sig.co.A", year: "25 Dec 1916", title: "Camp Wilson", sub: "San Antonio · Texas", ref: source[190]}
              ],
            history: "The 1917 roster lists Capt. Richard T. Smith in command. The Missouri collection identifies Kansas City’s Burley Frost as a cook in Company A.",
            info: description["117-sig-a"],
            ref: source[192]
          },
          {
            id: "117-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            stages: [
                {symbol: "MO.48.sig.co.B", year: "Spring 1917", title: "Company B", sub: "Missouri Signal Corps", ref: source[190]}
              ],
            history: "The 1917 roster lists Capt. Silas M. Ransopher in command.",
            info: description["117-sig-b"],
            ref: source[193]
          },
          {
            id: "117-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            stages: [
                {symbol: "MO.48.sig.co.C", year: "Spring 1917", title: "Company C", sub: "Missouri Signal Corps", ref: source[190]}
              ],
            history: "The 1917 roster lists Capt. Claude A. Mahan in command.",
            info: description["117-sig-c"],
            ref: source[194]
          }
        ],
        links: [
          [source[190], "Missouri company origins"],
          [source[192], "Signal roster"],
          [source[195], "State Historical Society of Missouri"],
          [source[191], "Company A · Christmas 1916"],
          [source[196], "Kansas City Public Library · Garrett"],
          [source[197], "Company A · Burley Frost"],
          [source[198], "Field signal organization"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "Transport, military police, medical and repair units",
        stages: [
          {symbol: "US.48.sup.unit", year: "1917", title: "National Guard trains", sub: "State transport and medical units", ref: source[15]},
          {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "Supply, engineering, ammunition and medical support", ref: source[0]}
        ],
        body: [
          ["At Camp Mills", "Virginia coast artillerymen took up military police duties. Kansas provided the ammunition train, Texas the supply train and North Carolina the engineer train. Ambulance and hospital companies from seven states and the District of Columbia formed the sanitary train."],
          ["In France", "The mobile ordnance repair shop joined the division in 1918. Its Regular Army personnel form a separate branch. The records below distinguish units that transported stores from the technical units that used them."]
        ],
        rows: [],
        links: [
          [source[18], "Police and engineers"],
          [source[15], "Supply, ammunition and medicine"],
          [source[2], "Mobile repair shop"],
          [source[0], "Order of battle"],
          [source[6], "Medical service"]
        ]
      },
      "117-mp": {
        name: "117th Train HQ and Military Police",
        origin: "1st and 2nd Virginia Coast Artillery companies",
        stages: [
          {symbol: "VA.48.art.unit", year: "1915–16", title: "Coast artillery companies", sub: "Roanoke and Lynchburg", ref: source[199]},
          {symbol: "@117-mp", year: "1917–18", title: "117th Train HQ and Military Police", sub: "Virginia · Two companies", ref: source[200]},
          {symbol: "VA.48.art.reg.246", year: "1920s", title: "246th Coast Artillery", sub: "Batteries F and E", ref: source[199]}
        ],
        body: [
          ["1915–16", "The 1st Company began drilling in civilian clothing at Roanoke in December 1915. Federal recognition followed in spring 1916. Capt. Frank B. Varney organized the 2nd at Lynchburg in 1916."],
          ["August 1917", "Captains Tice and Varney trained at Fort Monroe when the Army offered overseas service. On 18 August Virginia’s 1st and 2nd Coast Artillery companies became A and B of the train headquarters and military police. Other Virginia coast artillery units furnished additional men."],
          ["October 1918", "The military police left train headquarters. Company A went to the First Army, with a detail also serving Second Army headquarters. Company B remained with the Rainbow Division."],
          ["1919", "The Army dates the First Army company’s demobilization to 19 April in France. The Virginia account dates its muster out to 7 May after the men returned. The divisional company demobilized at Camp Meade on 17 May."],
          ["1921–23", "Lynchburg’s men reorganized the 2nd in 1921. The 409th designation followed in 1922, then Battery E of the 246th Coast Artillery in 1923. The Roanoke branch returned as the 416th in 1922 and later became Battery F of the same regiment."]
        ],
        caption: "The diagrams use company numbers. The Army lineage gives their equivalents as A and B.",
        rows: [
          {
            id: "117-mp-1",
            label: "1st MP Company",
            station: "Transferred to First Army",
            group: "Military police",
            stages: [
                {symbol: "VA.48.art.co.1", year: "Dec 1915", title: "1st Company", sub: "Roanoke · Coast Artillery", ref: source[201]},
                {symbol: "VA.48.mp.co.A.117", year: "18 Aug 1917", title: "Company A", sub: "117th Train HQ and MP", ref: source[201]}
              ],
            history: "On 29 October 1918 the first company became B of the First Army Military Police Battalion.",
            info: description["117-mp-1"],
            ref: source[199]
          },
          {
            id: "117-mp-2",
            label: "2nd MP Company",
            station: "Remained with 42nd Division",
            group: "Military police",
            stages: [
                {symbol: "VA.48.art.co.2", year: "1916", title: "2nd Company", sub: "Lynchburg · Coast Artillery", ref: source[202]},
                {symbol: "VA.48.mp.co.B.117", year: "18 Aug 1917", title: "Company B", sub: "117th Train HQ and MP", ref: source[202]}
              ],
            history: "On 29 October 1918 the second company became the 42nd Military Police Company.",
            info: description["117-mp-1"],
            ref: source[199]
          }
        ],
        related: ["trains"],
        links: [
          [source[199], "Army lineage · Virginia 246th"],
          [source[202], "Lynchburg · Battery E"],
          [source[201], "Roanoke · Battery F"],
          [source[16], "Fort Monroe selection"],
          [source[2], "Division and army police split"],
          [source[200], "Virginia roster"]
        ]
      },
      "117-ammo": {
        name: "117th Ammunition Train",
        origin: "1st Kansas Ammunition Train",
        stages: [
          {symbol: "KS.48.trk.co", year: "June 1917", title: "Twelve truck companies", sub: "Kansas recruiting districts", ref: source[203]},
          {symbol: "KS.48.ammo.unit.1", year: "1917", title: "1st Ammunition Train", sub: "Kansas National Guard", ref: source[15]},
          {symbol: "@117-ammo", year: "1917–18", title: "117th Ammunition Train", sub: "Motor and horse sections", ref: source[204]}
        ],
        body: [
          ["June 1917", "The first six truck companies recruited on Mount Marty at Rosedale, drawing men from both sides of the Kansas–Missouri line. Chanute furnished Nos. 7 and 8. Dodge City, Parsons, Manhattan and Pratt raised Nos. 9 through 12 respectively."],
          ["Camp Mills", "Kansas infantry, field artillery and cavalry also sent personnel. The October roster shows Lt. Col. Frank L. Travis in command. Maj. Albert H. Herman led the motor section and Maj. George J. Frank led the horse section. The division then listed four truck companies, two caisson companies and one wagon company."],
          ["May 1919", "On 12 May Rosedale welcomed the veterans home. The city later commemorated the train at its Memorial Arch."]
        ],
        caption: "The October 1917 roster numbers companies by type. The 1918 diagrams use letters. The comparisons below follow order within each type. The original twelve recruiting companies cannot be assigned one to one to these seven formations. A dotted divider marks a comparison by roster position. An arrow shows a documented connection.",
        rows: [
          {
            id: "117-ammo-a",
            label: "Company A",
            station: "By role and order only",
            group: "Motor battalion",
            stages: [
                {symbol: "KS.48.ammo.co.1.117", year: "October 1917", title: "Truck Company 1", sub: "Chanute and Kansas City", ref: source[205]}
              ],
            history: "Capt. William H. Knight led the truck company in the 1917 roster. The towns are places of residence on that roll. The comparison is by function and roster order. A direct letter change remains unverified.",
            comparison: true,
            info: description["117-ammo-a"],
            ref: source[205]
          },
          {
            id: "117-ammo-b",
            label: "Company B",
            station: "By role and order only",
            group: "Motor battalion",
            stages: [
                {symbol: "KS.48.ammo.co.2.117", year: "October 1917", title: "Truck Company 2", sub: "Parsons and Kansas City", ref: source[206]}
              ],
            history: "Capt. Carl S. Marshall led the truck company in the 1917 roster. The towns are places of residence on that roll. The comparison is by function and roster order. A direct letter change remains unverified.",
            comparison: true,
            info: description["117-ammo-a"],
            ref: source[206]
          },
          {
            id: "117-ammo-c",
            label: "Company C",
            station: "By role and order only",
            group: "Motor battalion",
            stages: [
                {symbol: "KS.48.ammo.co.3.117", year: "October 1917", title: "Truck Company 3", sub: "Pratt and Hugoton", ref: source[207]}
              ],
            history: "Capt. Erling C. Theller led the truck company in the 1917 roster. The towns are places of residence on that roll. The comparison is by function and roster order. A direct letter change remains unverified.",
            comparison: true,
            info: description["117-ammo-a"],
            ref: source[207]
          },
          {
            id: "117-ammo-d",
            label: "Company D",
            station: "By role and order only",
            group: "Motor battalion",
            stages: [
                {symbol: "KS.48.ammo.co.4.117", year: "October 1917", title: "Truck Company 4", sub: "Chanute and Kansas City", ref: source[208]}
              ],
            history: "Capt. Banty E. Hackney led the truck company in the 1917 roster. The towns are places of residence on that roll. The comparison is by function and roster order. A direct letter change remains unverified.",
            comparison: true,
            info: description["117-ammo-a"],
            ref: source[208]
          },
          {
            id: "117-ammo-e",
            label: "Company E",
            station: "By role and order only",
            group: "Horse battalion",
            stages: [
                {symbol: "KS.48.ammo.co.1.117", year: "October 1917", title: "Caisson Company 1", sub: "Kansas City and Manhattan", ref: source[209]}
              ],
            history: "Capt. Norval L. DeArmond led the caisson company in the 1917 roster. The towns are places of residence on that roll. The comparison is by function and roster order. A direct letter change remains unverified.",
            comparison: true,
            info: description["117-ammo-e"],
            ref: source[209]
          },
          {
            id: "117-ammo-f",
            label: "Company F",
            station: "By role and order only",
            group: "Horse battalion",
            stages: [
                {symbol: "KS.48.ammo.co.2.117", year: "October 1917", title: "Caisson Company 2", sub: "Kansas City and Topeka", ref: source[210]}
              ],
            history: "Capt. William R. Baker led the caisson company in the 1917 roster. The towns are places of residence on that roll. The comparison is by function and roster order. A direct letter change remains unverified.",
            comparison: true,
            info: description["117-ammo-e"],
            ref: source[210]
          },
          {
            id: "117-ammo-g",
            label: "Company G",
            station: "Wagon company",
            group: "Horse battalion",
            stages: [
                {symbol: "KS.48.ammo.co..117", year: "October 1917", title: "Wagon Company", sub: "Kansas City and Iola", ref: source[204]}
              ],
            history: "Capt. Chauncey E. Sawyer led the wagon company in the 1917 roster. The towns are places of residence on that roll. It was the train’s only wagon company.",
            info: description["117-ammo-g"],
            ref: source[204]
          }
        ],
        links: [
          [source[203], "Kansas City Public Library · recruiting towns"],
          [source[15], "Kansas Guard transfers"],
          [source[211], "Motor and horse sections"],
          [source[204], "Camp Mills roster · ammunition"],
          [source[198], "1918 train tables"]
        ]
      },
      "117-supply": {
        name: "117th Supply Train",
        origin: "15th Division Supply Train · Texas",
        stages: [
          {symbol: "TX.48.sup.unit..15", year: "30 May 1917", title: "15th Division Supply Train", sub: "Texas National Guard · Houston", ref: source[212]},
          {symbol: "@117-supply", year: "1917–18", title: "117th Supply Train", sub: "Six truck companies", ref: source[213]},
          {symbol: "TX.48.sup.unit..36", year: "1927", title: "36th Division Train", sub: "Austin · 111th and 117th combined", ref: source[212]},
          {symbol: "TX.50.hq.bde.136", year: "2008", title: "136th Maneuver Enhancement Brigade", sub: "Headquarters line · Texas", ref: source[212]}
        ],
        body: [
          ["1917", "Texas organized its train on 4 June with headquarters at Houston. Dallas, Austin, Houston and Big Spring furnished the motor truck companies. On 20 August the Army assigned it to the 42nd as the 117th Supply Train. Maj. Albert E. Devine Sr. commanded."],
          ["1919–36", "The 117th demobilized at Camp Bowie on 15 May 1919. The Army later joined the 117th and 111th Supply Trains to form the 36th Division Train, recognized in Austin on 21 June 1927. It became the 111th Quartermaster Regiment in 1936."],
          ["1942–2008", "After a wartime split the headquarters line passed through the 36th Quartermaster Company, 111th Supply and Transport Battalion, 111th Transportation Group and 111th Support Group. It became the 136th Maneuver Enhancement Brigade headquarters in 2008 and moved to Round Rock in 2011."]
        ],
        caption: "The Big Spring records link Motor Truck Company No. 4 to Company D. Dotted dividers pair the other companies by roster order only. Their individual changes of letter remain unverified.",
        rows: [
          {
            id: "117-supply-a",
            label: "Company A",
            station: "By roster order only",
            group: "Truck companies",
            stages: [
                {symbol: "TX.48.trk.co.1.117", year: "October 1917", title: "Motor Truck No. 1", sub: "Dallas", ref: source[213]}
              ],
            history: "The roster places Lt. Royal A. Ferris Jr. with Motor Truck No. 1. The listed locations reflect addresses on the roll. The link to the lettered company is provisional.",
            comparison: true,
            info: description["117-supply-a"],
            ref: source[213]
          },
          {
            id: "117-supply-b",
            label: "Company B",
            station: "By roster order only",
            group: "Truck companies",
            stages: [
                {symbol: "TX.48.trk.co.2.117", year: "October 1917", title: "Motor Truck No. 2", sub: "Austin", ref: source[214]}
              ],
            history: "The roster places Lt. Wellborn R. Hudson with Motor Truck No. 2. The listed locations reflect addresses on the roll. The link to the lettered company is provisional.",
            comparison: true,
            info: description["117-supply-a"],
            ref: source[214]
          },
          {
            id: "117-supply-c",
            label: "Company C",
            station: "By roster order only",
            group: "Truck companies",
            stages: [
                {symbol: "TX.48.trk.co.3.117", year: "October 1917", title: "Motor Truck No. 3", sub: "Houston", ref: source[215]}
              ],
            history: "The roster places Lt. Robert L. Smith with Motor Truck No. 3. The listed locations reflect addresses on the roll. The link to the lettered company is provisional.",
            comparison: true,
            info: description["117-supply-a"],
            ref: source[215]
          },
          {
            id: "117-supply-d",
            label: "Company D",
            station: "Big Spring",
            group: "Truck companies",
            stages: [
                {symbol: "TX.48.trk.co.4.117", year: "October 1917", title: "Motor Truck No. 4", sub: "Big Spring", ref: source[216]}
              ],
            history: "The Big Spring Herald identifies James T. Brooks and 56 men as the nucleus of D on 5 August 1917. The October roll lists Brooks with No. 4.",
            info: description["117-supply-a"],
            ref: source[217]
          },
          {
            id: "117-supply-e",
            label: "Company E",
            station: "By roster order only",
            group: "Truck companies",
            stages: [
                {symbol: "TX.48.trk.co.5.117", year: "October 1917", title: "Motor Truck No. 5", sub: "Dallas and Mesquite", ref: source[218]}
              ],
            history: "The roster places Lt. Thomas A. Moseley with Motor Truck No. 5. The listed locations reflect addresses on the roll. The link to the lettered company is provisional.",
            comparison: true,
            info: description["117-supply-a"],
            ref: source[218]
          },
          {
            id: "117-supply-f",
            label: "Company F",
            station: "By roster order only",
            group: "Truck companies",
            stages: [
                {symbol: "TX.48.trk.co.6.117", year: "October 1917", title: "Motor Truck No. 6", sub: "Houston and Galveston", ref: source[219]}
              ],
            history: "The roster places Lt. Sam W. Becker with Motor Truck No. 6. The listed locations reflect addresses on the roll. The link to the lettered company is provisional.",
            comparison: true,
            info: description["117-supply-a"],
            ref: source[219]
          }
        ],
        links: [
          [source[212], "Army lineage certificate · 136th Brigade"],
          [source[213], "1917 Texas motor truck companies"],
          [source[217], "Big Spring Herald · Company D"],
          [source[130], "15th Division transport"]
        ]
      },
      "117-eng-train": {
        name: "117th Engineer Train",
        origin: "North Carolina Engineer Train",
        stages: [
          {symbol: "NC.48.eng.unit", year: "June 1917", title: "Engineer Train", sub: "Wilmington · North Carolina", ref: source[220]},
          {symbol: "@117-eng-train", year: "1917–18", title: "117th Engineer Train", sub: "Capt. Richard D. Clowe", ref: source[221]}
        ],
        body: [
          ["June–August 1917", "North Carolina authorized Capt. Richard D. Clowe of Wilmington to raise a new engineer train in June. The Wilmington Dispatch reported its mobilization that summer. Selection for the Rainbow Division brought the number 117."],
          ["Division trains", "Clowe remained in command on the Camp Mills roster. The train moved engineer supplies and equipment. Brunswick County contributed wagoners including Jackson B. Potter, along with horseshoer James E. Gilbert and saddler Josiah C. Maultsby. South Carolina and California furnished the field companies of the separate engineer regiment."]
        ],
        rows: [
          {
            id: "117-eng-train-train",
            label: "Engineer Train",
            station: "Engineer transport",
            group: "Transport",
            stages: [],
            history: "The North Carolina train supported the six field engineer companies.",
            info: description["117-eng-train-train"],
            ref: source[221]
          }
        ],
        related: ["117-eng"],
        links: [
          [source[220], "Wilmington Dispatch · organization"],
          [source[222], "Wilmington mobilization"],
          [source[223], "Brunswick County wagoners"],
          [source[221], "Engineer train roster"],
          [source[211], "North Carolina train"],
          [source[198], "Engineer train organization"]
        ]
      },
      "117-san": {
        name: "117th Sanitary Train",
        origin: "Seven states and the District of Columbia",
        stages: [
          {symbol: "MI.45.med.unit..1", year: "19 July 1904", title: "Medical Detachment", sub: "Michigan · 168th Ambulance branch", ref: source[224]},
          {symbol: "US.48.med.unit", year: "1917", title: "Eight Guard units", sub: "Four ambulance companies and four hospitals", ref: source[225]},
          {symbol: "@117-san", year: "1917–18", title: "117th Sanitary Train", sub: "Ambulance and hospital sections", ref: source[226]},
          {symbol: "MI.48.med.co.G.107", year: "1940 register", title: "Company G", sub: "107th Medical Regiment · Michigan branch", ref: source[224]}
        ],
        body: [
          ["Camp Mills", "The District of Columbia’s field hospital reached Camp Mills before the rest of the division. As the Army revised its tables, the eight state and district units formed two sections under Capt. Dunning S. Wilson and Maj. Charles O. Boswell."],
          ["St. Mihiel · September 1918", "Each ambulance company evacuated the infantry regiment with the same number. The triage at Essey handled 584 cases in 24 hours. Hospitals 165 and 167 staffed its shock and operating rooms while 166 and 168 worked at Ansauville."],
          ["Meuse–Argonne · November 1918", "At Authe the hospitals changed jobs. On 4 November the 168th opened a triage station and the 167th handled gas casualties. The 165th waited in reserve."],
          ["After the war", "The companies dispersed along different state lines. New Jersey’s branch became the 155th Ambulance Company and Oklahoma’s became the 159th. Michigan records its 168th as an ancestor of Company G, 107th Medical Regiment. The top line illustrates that Michigan branch."]
        ],
        caption: "The towns identify home stations or concentrations of addresses on the 1917 roster. Ambulance companies and hospitals with identical numbers came from different places.",
        rows: [
          {
            id: "117-san-amb-165",
            label: "Ambulance Co. 165",
            station: "Motor transport · NJ",
            group: "Ambulance companies",
            stages: [
                {symbol: "NJ.48.med.co.1", year: "1915", title: "1st Ambulance Co.", sub: "Red Bank · NJ", ref: source[227]},
                {symbol: "NJ.48.med.co.1", year: "1916", title: "Border service", sub: "Douglas · Arizona", ref: source[227]}
              ],
            history: "New Jersey mobilized the company at Sea Girt in 1916 and sent it to Douglas, Arizona. In 1917 it became the 165th. Paterson later raised a unit to carry its history, the 155th Ambulance Company of the 119th Medical Regiment.",
            info: description["117-san-amb-165"],
            ref: source[228]
          },
          {
            id: "117-san-amb-166",
            label: "Ambulance Co. 166",
            station: "Motor transport · TN",
            group: "Ambulance companies",
            stages: [
                {symbol: "TN.48.med.co.1", year: "1917 roster", title: "1st Ambulance Co.", sub: "Memphis and Knoxville · TN", ref: source[229]}
              ],
            history: "Capt. Percy A. Perkins of Memphis commanded the Tennessee ambulance company. The 1917 roll also shows a Knoxville contingent. At St. Mihiel the 166th evacuated the Ohio infantry regiment.",
            info: description["117-san-amb-165"],
            ref: source[229]
          },
          {
            id: "117-san-amb-167",
            label: "Ambulance Co. 167",
            station: "Motor transport · OK",
            group: "Ambulance companies",
            stages: [
                {symbol: "OK.48.med.co.1", year: "1916", title: "1st Ambulance Co.", sub: "Tulsa · OK", ref: source[230]},
                {symbol: "OK.48.med.co.1.12", year: "August 1916", title: "Border service", sub: "12th Provisional Division", ref: source[230]}
              ],
            history: "Tulsa’s ambulance company served on the Mexican border with the 12th Provisional Division. Oklahoma records its postwar redesignation on 23 May 1923 as the 159th Ambulance Company of the 120th Medical Regiment.",
            info: description["117-san-amb-165"],
            ref: source[231]
          },
          {
            id: "117-san-amb-168",
            label: "Ambulance Co. 168",
            station: "Animal transport · MI",
            group: "Ambulance companies",
            stages: [
                {symbol: "MI.46.med.co.1", year: "1911–12", title: "1st Ambulance Co.", sub: "Detroit · MI", ref: source[232]},
                {symbol: "MI.48.med.co.1", year: "1916", title: "Border service", sub: "El Paso · Texas", ref: source[232]}
              ],
            history: "Michigan’s Company G history traces the 168th to the 1st Infantry’s medical detachment, formed in 1904. The state dates conversion to an ambulance company to 1911–12. It served at El Paso in 1916 and returned from France in 1919.",
            info: description["117-san-amb-168"],
            ref: source[224]
          },
          {
            id: "117-hosp-fh-165",
            label: "Field Hospital 165",
            station: "Motor transport · DC",
            group: "Field hospitals",
            stages: [
                {symbol: "DC.48.med.co.1", year: "1917 roster", title: "1st Field Hospital", sub: "Washington, D.C. · DC", ref: source[233]}
              ],
            history: "Maj. Herbert J. Bryson led the first Rainbow medical unit to reach Camp Mills. In September 1918 the 165th moved from Mandres to Essey with the 167th.",
            info: description["117-hosp-fh-165"],
            ref: source[211]
          },
          {
            id: "117-hosp-fh-166",
            label: "Field Hospital 166",
            station: "Motor transport · NE",
            group: "Field hospitals",
            stages: [
                {symbol: "NE.48.med.co.1", year: "1917 roster", title: "1st Field Hospital", sub: "Lincoln · NE", ref: source[234]}
              ],
            history: "Nebraska’s hospital corps supplied the 166th. Maj. John F. Spealman of Lincoln commanded on the 1917 roll. The Nebraska Guard documents the division’s triage work at Heippes.",
            info: description["117-hosp-fh-165"],
            ref: source[235]
          },
          {
            id: "117-hosp-fh-167",
            label: "Field Hospital 167",
            station: "Motor transport · OR",
            group: "Field hospitals",
            stages: [
                {symbol: "OR.48.med.co.1", year: "1917", title: "1st Field Hospital", sub: "La Grande · OR", ref: source[236]},
                {symbol: "OR.48.med.co.1", year: "September 1917", title: "Field Hospital No. 1", sub: "Camp Withycombe · Oregon", ref: source[236]}
              ],
            history: "Oregon’s hospital detachment gathered at Camp Withycombe before going east. The 167th staffed surgical facilities at Essey in September and treated gas casualties at Authe in November.",
            info: description["117-hosp-fh-165"],
            ref: source[237]
          },
          {
            id: "117-hosp-fh-168",
            label: "Field Hospital 168",
            station: "Animal transport · CO",
            group: "Field hospitals",
            stages: [
                {symbol: "CO.48.med.co.1", year: "1917 roster", title: "1st Field Hospital", sub: "Denver and Pueblo · CO", ref: source[238]}
              ],
            history: "Maj. Edward W. Lazell of Denver commanded Colorado’s field hospital. The 168th worked at Ansauville and Beaumont in September, then set up triage at Authe on 4 November.",
            info: description["117-hosp-fh-168"],
            ref: source[239]
          }
        ],
        links: [
          [source[225], "Eight original organizations"],
          [source[211], "Camp Mills medical service"],
          [source[226], "Army Medical Department · St. Mihiel"],
          [source[239], "Army Medical Department · Meuse–Argonne"],
          [source[228], "New Jersey medical register"],
          [source[231], "Oklahoma medical register"],
          [source[224], "Michigan company history"],
          [source[235], "Nebraska hospital corps"],
          [source[237], "Oregon contingent"]
        ]
      },
      "ord-shop": {
        name: "117th Mobile Ordnance Repair Shop",
        origin: "2nd Division Ordnance Company",
        stages: [
          {symbol: "US.48.hq.co..2", year: "October 1917", title: "Ordnance Company", sub: "2nd Division · Regular Army", ref: source[240]},
          {symbol: "@ord-shop", year: "1918", title: "117th Mobile Ordnance Repair Shop", sub: "Lunéville · France", ref: source[241]}
        ],
        body: [
          ["October 1917", "The Army organized the 2nd Division Ordnance Company at Chickamauga Park, Georgia. Capt. Charles F. Benton reported an initial strength of three officers and 44 enlisted men. A separate Ordnance Detachment appears in the Rainbow’s October roster."],
          ["January–February 1918", "The company sailed aboard Aurania on 7 January with the 2nd Division’s ammunition train. It reached that division on 2 February. Orders on 15 February sent it to the 42nd at Lunéville, where it took the number 117."]
        ],
        rows: [
          {
            id: "ord-shop",
            label: "Mobile Ordnance Repair Shop",
            station: "Mobile repair shop",
            group: "Workshop",
            stages: [],
            history: "The shop joined in February 1918. Its initial personnel strength and the later table of organization describe different dates.",
            info: description["ord-shop"],
            ref: source[240]
          }
        ],
        links: [
          [source[240], "Capt. Benton · shop history"],
          [source[2], "Regular Army origins"],
          [source[242], "1917 ordnance detachment"],
          [source[241], "Mobile repair shop table"]
        ]
      },
    }
  };
})();
