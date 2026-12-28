// World War I unit lineages. Each row ends at a diagram on the 1918 division board.
// A symbol is @marker or state.stars.branch.echelon.unit.parent.
window.divisionLineage = (() => {
  "use strict";
  const source = [
    /* 0 */ "https://www.libraryweb.org/~digitized/books/Pictorial_record_of_the_27th_Division.pdf#page=9",
    /* 1 */ "https://www.libraryweb.org/~digitized/books/Pictorial_record_of_the_27th_Division.pdf#page=10",
    /* 2 */ "https://museum.dmna.ny.gov/unit-history/conflict/world-war-1-1914-1918/27th-infantry-division",
    /* 3 */ "https://museum.dmna.ny.gov/unit-history/conflict/world-war-1-1914-1918/new-yorks-world-war-one-units",
    /* 4 */ "https://museum.dmna.ny.gov/application/files/7715/8022/3037/AG_Report_1917.pdf",
    /* 5 */ "https://museum.dmna.ny.gov/application/files/3815/8022/4731/AG_Report_1926.pdf",
    /* 6 */ "https://museum.dmna.ny.gov/application/files/3115/8022/4756/AG_Report_1927.pdf",
    /* 7 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf",
    /* 8 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf",
    /* 9 */ "https://dmna.ny.gov/units/",
    /* 10 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/108th%20Infantry%20Regiment.pdf?ver=N8MfcALj8-gwPdgvgvu8yw%3D%3D#page=1",
    /* 11 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/108th%20Infantry%20Regiment.pdf?ver=N8MfcALj8-gwPdgvgvu8yw%3D%3D#page=2",
    /* 12 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/108th%20Infantry%20Regiment.pdf?ver=N8MfcALj8-gwPdgvgvu8yw%3D%3D#page=3",
    /* 13 */ "https://museum.dmna.ny.gov/application/files/6816/0528/8502/27thDivNews_1941_02_18.pdf#page=4",
    /* 14 */ "https://archive.org/details/landmarksofosweg00chur/page/410/mode/2up",
    /* 15 */ "https://oswegohistorical.org/education/old-market-house-oswegos-first-city-hall/",
    /* 16 */ "https://museum.dmna.ny.gov/application/files/1315/8014/9643/AG_Report_1881.pdf#page=149",
    /* 17 */ "https://museum.dmna.ny.gov/application/files/2315/8014/9287/AG_Report_1885.pdf#page=129",
    /* 18 */ "https://museum.dmna.ny.gov/application/files/8717/2589/4125/Inf3rdRoster_SpanAm.pdf#page=1",
    /* 19 */ "https://museum.dmna.ny.gov/application/files/8717/2589/4125/Inf3rdRoster_SpanAm.pdf#page=5",
    /* 20 */ "https://museum.dmna.ny.gov/application/files/9415/8015/6676/AG_Report_1899.pdf#page=21",
    /* 21 */ "https://museum.dmna.ny.gov/application/files/6315/8022/2880/AG_Report_1913.pdf#page=176",
    /* 22 */ "https://museum.dmna.ny.gov/armories-arsenals/medina-armory",
    /* 23 */ "https://museum.dmna.ny.gov/application/files/9515/5579/4234/New_York_Division_NG_Record_Mexican_Border.pdf#page=81",
    /* 24 */ "https://museum.dmna.ny.gov/application/files/8115/5579/8031/Short_History_Illustrated_Roster_108th_1917.pdf#page=12",
    /* 25 */ "https://museum.dmna.ny.gov/application/files/8115/5579/8031/Short_History_Illustrated_Roster_108th_1917.pdf#page=15",
    /* 26 */ "https://museum.dmna.ny.gov/application/files/1815/8022/4636/AG_Report_1922.pdf#page=7",
    /* 27 */ "https://museum.dmna.ny.gov/application/files/2915/8022/4763/AG_Report_1929.pdf#page=48",
    /* 28 */ "https://museum.dmna.ny.gov/application/files/3115/8022/4756/AG_Report_1927.pdf#page=178",
    /* 29 */ "https://museum.dmna.ny.gov/unit-history/conflict/world-war-2-1939-1945/108th-infantry-regiment",
    /* 30 */ "https://museum.dmna.ny.gov/application/files/7616/8477/6515/AG_Report_1953.pdf#page=30",
    /* 31 */ "https://museum.dmna.ny.gov/application/files/3216/1141/9631/AG_Report_1955.pdf#page=54",
    /* 32 */ "https://museum.dmna.ny.gov/application/files/3216/1141/9631/AG_Report_1955.pdf#page=10",
    /* 33 */ "https://museum.dmna.ny.gov/application/files/8716/1141/3774/AG_Report_1971.pdf#page=13",
    /* 34 */ "https://dmna.ny.gov/gt/gt_novdec_04.pdf#page=2",
    /* 35 */ "https://dmna.ny.gov/gt/gt_fall_13.pdf#page=45",
    /* 36 */ "https://museum.dmna.ny.gov/application/files/2315/8014/9287/AG_Report_1885.pdf#page=124",
    /* 37 */ "https://museum.dmna.ny.gov/application/files/2315/8014/9287/AG_Report_1885.pdf#page=131",
    /* 38 */ "https://museum.dmna.ny.gov/application/files/3816/1141/3473/AG_Report_1946.pdf#page=109",
    /* 39 */ "https://museum.dmna.ny.gov/application/files/3115/8022/4756/AG_Report_1927.pdf#page=97",
    /* 40 */ "https://museum.dmna.ny.gov/application/files/5916/5652/3455/AG_Report_1916.pdf#page=73",
    /* 41 */ "https://dmna.ny.gov/arng/27bct/?id=history",
    /* 42 */ "https://museum.dmna.ny.gov/application/files/3115/8022/4756/AG_Report_1927.pdf#page=254",
    /* 43 */ "https://museum.dmna.ny.gov/application/files/3115/8022/4756/AG_Report_1927.pdf#page=111",
    /* 44 */ "https://museum.dmna.ny.gov/application/files/3115/8022/4756/AG_Report_1927.pdf#page=193",
    /* 45 */ "https://museum.dmna.ny.gov/application/files/3715/8022/4644/AG_Report_1921.pdf#page=10",
    /* 46 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/Finance/7th%20Finance%20Deatchment.pdf?ver=q3p5ptuZP10N3QDaFxJLWQ%3D%3D#page=1",
    /* 47 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/Finance/7th%20Finance%20Deatchment.pdf?ver=q3p5ptuZP10N3QDaFxJLWQ%3D%3D#page=2",
    /* 48 */ "https://museum.dmna.ny.gov/application/files/7715/8022/3037/AG_Report_1917.pdf#page=21",
    /* 49 */ "https://dmna.ny.gov/?id=1618843811",
    /* 50 */ "https://dmna.ny.gov/units/?unit=1204822834",
    /* 51 */ "https://museum.dmna.ny.gov/application/files/7717/2589/4107/Inf2ndRoster_SpanAm.pdf#page=1",
    /* 52 */ "https://museum.dmna.ny.gov/application/files/7715/8022/3037/AG_Report_1917.pdf#page=116",
    /* 53 */ "https://museum.dmna.ny.gov/application/files/3415/5579/7582/Short_History_Illustrated_Roster_105th_1917.pdf#page=12",
    /* 54 */ "https://dmna.ny.gov/pressroom/?id=1508765990",
    /* 55 */ "https://museum.dmna.ny.gov/application/files/3415/5579/7582/Short_History_Illustrated_Roster_105th_1917.pdf#page=41",
    /* 56 */ "https://museum.dmna.ny.gov/application/files/3415/5579/7582/Short_History_Illustrated_Roster_105th_1917.pdf#page=47",
    /* 57 */ "https://museum.dmna.ny.gov/application/files/7715/8022/3037/AG_Report_1917.pdf#page=117",
    /* 58 */ "https://museum.dmna.ny.gov/application/files/3415/5579/7582/Short_History_Illustrated_Roster_105th_1917.pdf#page=54",
    /* 59 */ "https://museum.dmna.ny.gov/application/files/3415/5579/7582/Short_History_Illustrated_Roster_105th_1917.pdf#page=62",
    /* 60 */ "https://museum.dmna.ny.gov/application/files/3415/5579/7582/Short_History_Illustrated_Roster_105th_1917.pdf#page=69",
    /* 61 */ "https://museum.dmna.ny.gov/application/files/3415/5579/7582/Short_History_Illustrated_Roster_105th_1917.pdf#page=76",
    /* 62 */ "https://museum.dmna.ny.gov/application/files/3415/5579/7582/Short_History_Illustrated_Roster_105th_1917.pdf#page=84",
    /* 63 */ "https://museum.dmna.ny.gov/application/files/3415/5579/7582/Short_History_Illustrated_Roster_105th_1917.pdf#page=90",
    /* 64 */ "https://museum.dmna.ny.gov/application/files/7715/8022/3037/AG_Report_1917.pdf#page=118",
    /* 65 */ "https://museum.dmna.ny.gov/application/files/3415/5579/7582/Short_History_Illustrated_Roster_105th_1917.pdf#page=98",
    /* 66 */ "https://museum.dmna.ny.gov/application/files/3415/5579/7582/Short_History_Illustrated_Roster_105th_1917.pdf#page=106",
    /* 67 */ "https://museum.dmna.ny.gov/application/files/3415/5579/7582/Short_History_Illustrated_Roster_105th_1917.pdf#page=112",
    /* 68 */ "https://museum.dmna.ny.gov/application/files/3415/5579/7582/Short_History_Illustrated_Roster_105th_1917.pdf#page=120",
    /* 69 */ "https://museum.dmna.ny.gov/application/files/3415/5579/7582/Short_History_Illustrated_Roster_105th_1917.pdf#page=26",
    /* 70 */ "https://museum.dmna.ny.gov/application/files/3415/5579/7582/Short_History_Illustrated_Roster_105th_1917.pdf#page=34",
    /* 71 */ "https://museum.dmna.ny.gov/application/files/3415/5579/7582/Short_History_Illustrated_Roster_105th_1917.pdf#page=22",
    /* 72 */ "https://museum.dmna.ny.gov/application/files/3715/8022/4644/AG_Report_1921.pdf#page=9",
    /* 73 */ "https://museum.dmna.ny.gov/application/files/3115/8022/4756/AG_Report_1927.pdf#page=114",
    /* 74 */ "https://www.hartcluett.org/finding-aids",
    /* 75 */ "https://museum.dmna.ny.gov/application/files/6315/5579/7687/1999.0011_02_Chap02.pdf#page=4",
    /* 76 */ "https://museum.dmna.ny.gov/application/files/7715/8022/3037/AG_Report_1917.pdf#page=172",
    /* 77 */ "https://museum.dmna.ny.gov/application/files/4915/5579/7715/Short_History_Illustrated_Roster_106th_1917.pdf#page=8",
    /* 78 */ "https://dmna.ny.gov/arng/106rti/history/",
    /* 79 */ "https://museum.dmna.ny.gov/application/files/6315/5579/7687/1999.0011_02_Chap02.pdf#page=10",
    /* 80 */ "https://museum.dmna.ny.gov/application/files/4915/5579/7715/Short_History_Illustrated_Roster_106th_1917.pdf#page=39",
    /* 81 */ "https://museum.dmna.ny.gov/application/files/4915/5579/7715/Short_History_Illustrated_Roster_106th_1917.pdf#page=45",
    /* 82 */ "https://museum.dmna.ny.gov/application/files/4915/5579/7715/Short_History_Illustrated_Roster_106th_1917.pdf#page=53",
    /* 83 */ "https://museum.dmna.ny.gov/application/files/4915/5579/7715/Short_History_Illustrated_Roster_106th_1917.pdf#page=60",
    /* 84 */ "https://museum.dmna.ny.gov/application/files/4915/5579/7715/Short_History_Illustrated_Roster_106th_1917.pdf#page=67",
    /* 85 */ "https://museum.dmna.ny.gov/application/files/4915/5579/7715/Short_History_Illustrated_Roster_106th_1917.pdf#page=74",
    /* 86 */ "https://museum.dmna.ny.gov/application/files/4915/5579/7715/Short_History_Illustrated_Roster_106th_1917.pdf#page=81",
    /* 87 */ "https://museum.dmna.ny.gov/application/files/4915/5579/7715/Short_History_Illustrated_Roster_106th_1917.pdf#page=88",
    /* 88 */ "https://museum.dmna.ny.gov/application/files/4915/5579/7715/Short_History_Illustrated_Roster_106th_1917.pdf#page=96",
    /* 89 */ "https://museum.dmna.ny.gov/application/files/4915/5579/7715/Short_History_Illustrated_Roster_106th_1917.pdf#page=103",
    /* 90 */ "https://museum.dmna.ny.gov/application/files/4915/5579/7715/Short_History_Illustrated_Roster_106th_1917.pdf#page=111",
    /* 91 */ "https://museum.dmna.ny.gov/application/files/4915/5579/7715/Short_History_Illustrated_Roster_106th_1917.pdf#page=117",
    /* 92 */ "https://museum.dmna.ny.gov/application/files/4915/5579/7715/Short_History_Illustrated_Roster_106th_1917.pdf#page=23",
    /* 93 */ "https://museum.dmna.ny.gov/application/files/4915/5579/7715/Short_History_Illustrated_Roster_106th_1917.pdf#page=32",
    /* 94 */ "https://museum.dmna.ny.gov/application/files/4915/5579/7715/Short_History_Illustrated_Roster_106th_1917.pdf#page=19",
    /* 95 */ "https://museum.dmna.ny.gov/application/files/9515/5579/4234/New_York_Division_NG_Record_Mexican_Border.pdf#page=95",
    /* 96 */ "https://museum.dmna.ny.gov/application/files/3115/8022/4756/AG_Report_1927.pdf#page=128",
    /* 97 */ "https://museum.dmna.ny.gov/unit-history/conflict/world-war-2-1939-1945/106th-infantry-regiment",
    /* 98 */ "https://museum.dmna.ny.gov/application/files/5916/5652/3455/AG_Report_1916.pdf#page=74",
    /* 99 */ "https://museum.dmna.ny.gov/application/files/7715/8022/3037/AG_Report_1917.pdf#page=60",
    /* 100 */ "https://museum.dmna.ny.gov/unit-history/conflict/world-war-1-1914-1918/105th-machine-gun-bn-ww1",
    /* 101 */ "https://museum.dmna.ny.gov/application/files/3115/8022/4756/AG_Report_1927.pdf#page=412",
    /* 102 */ "https://museum.dmna.ny.gov/application/files/5816/4614/4312/105th_MG_Bn-narrative.pdf#page=23",
    /* 103 */ "https://museum.dmna.ny.gov/application/files/7715/8022/3037/AG_Report_1917.pdf#page=63",
    /* 104 */ "https://museum.dmna.ny.gov/application/files/4615/7971/5563/NYNG1931_11.pdf#page=38",
    /* 105 */ "https://museum.dmna.ny.gov/application/files/3115/8022/4756/AG_Report_1927.pdf#page=160",
    /* 106 */ "https://museum.dmna.ny.gov/application/files/7715/8022/3037/AG_Report_1917.pdf#page=134",
    /* 107 */ "https://museum.dmna.ny.gov/application/files/9515/5579/4234/New_York_Division_NG_Record_Mexican_Border.pdf#page=87",
    /* 108 */ "https://museum.dmna.ny.gov/application/files/8115/5579/7906/History_107th_Jacobson.pdf#page=47",
    /* 109 */ "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/SupportSustainment/53d%20Support%20Detachment.pdf?ver=KOTQqIgRkPINAqMH96uLUQ%3D%3D#page=2",
    /* 110 */ "https://museum.dmna.ny.gov/application/files/8115/5579/7906/History_107th_Jacobson.pdf#page=608",
    /* 111 */ "https://museum.dmna.ny.gov/application/files/8115/5579/7906/History_107th_Jacobson.pdf#page=611",
    /* 112 */ "https://museum.dmna.ny.gov/application/files/8115/5579/7906/History_107th_Jacobson.pdf#page=615",
    /* 113 */ "https://museum.dmna.ny.gov/application/files/8115/5579/7906/History_107th_Jacobson.pdf#page=618",
    /* 114 */ "https://museum.dmna.ny.gov/application/files/8115/5579/7906/History_107th_Jacobson.pdf#page=622",
    /* 115 */ "https://museum.dmna.ny.gov/application/files/8115/5579/7906/History_107th_Jacobson.pdf#page=625",
    /* 116 */ "https://museum.dmna.ny.gov/application/files/8115/5579/7906/History_107th_Jacobson.pdf#page=628",
    /* 117 */ "https://museum.dmna.ny.gov/application/files/8115/5579/7906/History_107th_Jacobson.pdf#page=631",
    /* 118 */ "https://museum.dmna.ny.gov/application/files/8115/5579/7906/History_107th_Jacobson.pdf#page=635",
    /* 119 */ "https://museum.dmna.ny.gov/application/files/8115/5579/7906/History_107th_Jacobson.pdf#page=639",
    /* 120 */ "https://museum.dmna.ny.gov/application/files/8115/5579/7906/History_107th_Jacobson.pdf#page=643",
    /* 121 */ "https://museum.dmna.ny.gov/application/files/8115/5579/7906/History_107th_Jacobson.pdf#page=646",
    /* 122 */ "https://museum.dmna.ny.gov/application/files/8115/5579/7906/History_107th_Jacobson.pdf#page=649",
    /* 123 */ "https://museum.dmna.ny.gov/application/files/8115/5579/7906/History_107th_Jacobson.pdf#page=655",
    /* 124 */ "https://museum.dmna.ny.gov/application/files/8115/5579/7906/History_107th_Jacobson.pdf#page=658",
    /* 125 */ "https://museum.dmna.ny.gov/unit-history/infantry/7th-regiment-new-york-national-guard",
    /* 126 */ "https://museum.dmna.ny.gov/unit-history/conflict/world-war-1-1914-1918/107th-infantry-regiment",
    /* 127 */ "https://museum.dmna.ny.gov/application/files/3115/8022/4756/AG_Report_1927.pdf#page=162",
    /* 128 */ "https://dmna.ny.gov/pressroom/?id=1463143282",
    /* 129 */ "https://museum.dmna.ny.gov/application/files/6315/8022/2880/AG_Report_1913.pdf#page=113",
    /* 130 */ "https://museum.dmna.ny.gov/application/files/7715/8022/3037/AG_Report_1917.pdf#page=51",
    /* 131 */ "https://museum.dmna.ny.gov/unit-history/conflict/world-war-1-1914-1918/106th-machine-gun-battalion-world-war-one",
    /* 132 */ "https://museum.dmna.ny.gov/application/files/9316/4622/2417/D_570_34_106th_K84_1919.pdf#page=9",
    /* 133 */ "https://upload.wikimedia.org/wikipedia/commons/b/bd/The_company_history%3B_the_story_of_Company_B_%28IA_companyhistoryst00bake%29.pdf#page=15",
    /* 134 */ "https://museum.dmna.ny.gov/application/files/3115/8022/4756/AG_Report_1927.pdf#page=410",
    /* 135 */ "https://museum.dmna.ny.gov/application/files/4816/4624/1034/104th_MG_Bn_roster_WW1.pdf#page=208",
    /* 136 */ "https://museum.dmna.ny.gov/application/files/7716/4622/3828/106th_MG_Bn_roster_WW1.pdf#page=346",
    /* 137 */ "https://museum.dmna.ny.gov/application/files/3115/8022/4756/AG_Report_1927.pdf#page=399",
    /* 138 */ "https://museum.dmna.ny.gov/application/files/4815/7971/3571/NYNG1929_04.pdf#page=11",
    /* 139 */ "https://history.army.mil/portals/143/Images/Publications/catalog/23-2.pdf#page=143",
    /* 140 */ "https://museum.dmna.ny.gov/application/files/7715/8022/3037/AG_Report_1917.pdf#page=64",
    /* 141 */ "https://museum.dmna.ny.gov/application/files/9515/5579/4234/New_York_Division_NG_Record_Mexican_Border.pdf#page=75",
    /* 142 */ "https://museum.dmna.ny.gov/application/files/3115/8022/4756/AG_Report_1927.pdf#page=197",
    /* 143 */ "https://museum.dmna.ny.gov/application/files/3115/8022/4756/AG_Report_1927.pdf#page=209",
    /* 144 */ "https://museum.dmna.ny.gov/application/files/7715/8022/3037/AG_Report_1917.pdf#page=70",
    /* 145 */ "https://museum.dmna.ny.gov/application/files/1616/2342/9204/Pictorial_History_27th_Division_1940-41.pdf#page=70",
    /* 146 */ "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/F%20Pdf/CMH_Pub_60-11_pt2.pdf?ver=UFFPgB4JbbSA-PJcjbzqHQ%3D%3D#page=609",
    /* 147 */ "https://museum.dmna.ny.gov/application/files/7715/8022/3037/AG_Report_1917.pdf#page=77",
    /* 148 */ "https://museum.dmna.ny.gov/application/files/5916/5652/3455/AG_Report_1916.pdf#page=278",
    /* 149 */ "https://museum.dmna.ny.gov/application/files/5916/5652/3455/AG_Report_1916.pdf#page=24",
    /* 150 */ "https://museum.dmna.ny.gov/application/files/6315/8022/2880/AG_Report_1913.pdf#page=178",
    /* 151 */ "https://museum.dmna.ny.gov/unit-history/102nd-trench-mortar-battery",
    /* 152 */ "https://museum.dmna.ny.gov/application/files/4816/4624/1034/104th_MG_Bn_roster_WW1.pdf#page=296",
    /* 153 */ "https://museum.dmna.ny.gov/application/files/4816/4624/1034/104th_MG_Bn_roster_WW1.pdf#page=140",
    /* 154 */ "https://museum.dmna.ny.gov/application/files/4816/4624/1034/104th_MG_Bn_roster_WW1.pdf#page=309",
    /* 155 */ "https://museum.dmna.ny.gov/application/files/4816/4624/1034/104th_MG_Bn_roster_WW1.pdf#page=219",
    /* 156 */ "https://museum.dmna.ny.gov/application/files/3115/8022/4756/AG_Report_1927.pdf#page=411",
    /* 157 */ "https://museum.dmna.ny.gov/application/files/4715/5579/6244/StoryOfThe27th_vol1_Chap17.pdf#page=37",
    /* 158 */ "https://museum.dmna.ny.gov/application/files/8415/7971/3217/NYNG1928_11.pdf#page=11",
    /* 159 */ "https://museum.dmna.ny.gov/application/files/7715/8022/3037/AG_Report_1917.pdf#page=45",
    /* 160 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle3.pdf#page=502",
    /* 161 */ "https://museum.dmna.ny.gov/application/files/9316/5650/2258/AG_Report_1898.pdf#page=165",
    /* 162 */ "https://museum.dmna.ny.gov/application/files/9515/5579/4234/New_York_Division_NG_Record_Mexican_Border.pdf#page=59",
    /* 163 */ "https://museum.dmna.ny.gov/application/files/3815/8022/4731/AG_Report_1926.pdf#page=257",
    /* 164 */ "https://museum.dmna.ny.gov/application/files/7715/8022/3037/AG_Report_1917.pdf#page=43",
    /* 165 */ "https://museum.dmna.ny.gov/application/files/9515/5579/4234/New_York_Division_NG_Record_Mexican_Border.pdf#page=53",
    /* 166 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle3.pdf#page=680",
    /* 167 */ "https://museum.dmna.ny.gov/application/files/4815/5579/4423/RGR_Issue18.pdf#page=3",
    /* 168 */ "https://museum.dmna.ny.gov/application/files/1815/5579/7157/Gas_Attack_v2_1919_Home_Coming.pdf#page=54",
    /* 169 */ "https://museum.dmna.ny.gov/application/files/3115/8022/4756/AG_Report_1927.pdf#page=247",
    /* 170 */ "https://museum.dmna.ny.gov/application/files/3115/8022/4756/AG_Report_1927.pdf#page=196",
    /* 171 */ "https://museum.dmna.ny.gov/application/files/7715/8022/3037/AG_Report_1917.pdf#page=22",
    /* 172 */ "https://museum.dmna.ny.gov/application/files/1815/5579/7157/Gas_Attack_v2_1919_Home_Coming.pdf#page=24",
    /* 173 */ "https://museum.dmna.ny.gov/application/files/3115/8022/4756/AG_Report_1927.pdf#page=105",
    /* 174 */ "https://museum.dmna.ny.gov/application/files/7715/8022/3037/AG_Report_1917.pdf#page=24",
    /* 175 */ "https://museum.dmna.ny.gov/application/files/1815/5579/7157/Gas_Attack_v2_1919_Home_Coming.pdf#page=58",
    /* 176 */ "https://museum.dmna.ny.gov/application/files/1815/5579/7157/Gas_Attack_v2_1919_Home_Coming.pdf#page=55",
    /* 177 */ "https://museum.dmna.ny.gov/application/files/7715/8022/3037/AG_Report_1917.pdf#page=26",
    /* 178 */ "https://museum.dmna.ny.gov/application/files/7715/8022/3037/AG_Report_1917.pdf#page=27",
    /* 179 */ "https://museum.dmna.ny.gov/application/files/7715/8022/3037/AG_Report_1917.pdf#page=28",
    /* 180 */ "https://museum.dmna.ny.gov/application/files/3815/8022/4731/AG_Report_1926.pdf#page=178",
    /* 181 */ "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OrderofBattle4.pdf#page=323",
    /* 182 */ "https://museum.dmna.ny.gov/application/files/3715/8022/4644/AG_Report_1921.pdf#page=58",
    /* 183 */ "https://museum.dmna.ny.gov/unit-history/conflict/world-war-1-1914-1918/102nd-sanitary-train",
    /* 184 */ "https://museum.dmna.ny.gov/application/files/6415/7971/7184/NYNG1933_09.pdf#page=12",
    /* 185 */ "https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo113323/pdf/GOVPUB-D114-PURL-gpo113323.pdf#page=417",
    /* 186 */ "https://history.army.mil/Portals/143/Images/Publications/catalog/23-12.pdf#page=672",
  ];

  const description = {
    "hq-troop-troop": "Headquarters Troop provided messengers and services for division headquarters. Mounted orderlies, runners and transport are representative.",
    "1-105-a": "The captain’s group of eight and the service group of twelve form company headquarters. Each of four platoons has six at headquarters, twelve hand bombers, nine rifle grenadiers, seventeen riflemen and fifteen automatic riflemen and assistants with two Lewis guns.",
    "105-inf-hq": "Regimental headquarters, signals, sappers and bombers, pioneers and the one-pounder platoon. The six Stokes mortars of the sappers and bombers appear separately. Three 37 mm guns equip the one-pounder platoon.",
    "105-inf-mg": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Vickers guns. Section leaders appear in the first row of each pair. Gun carts carried the weapons. Transport is omitted.",
    "105-inf-supply": "Regimental supply with detachments for the headquarters, machine gun company and three infantry battalions. Wagons and crews are representative.",
    "1-104-fa-a": "Battery headquarters, special details, two firing platoons with two 75 mm guns each, and a combat train. Ammunition vehicles and crews are representative.",
    "104-fa-hq": "Regimental headquarters with representative communications, observation, transport and maintenance personnel.",
    "104-fa-supply": "Headquarters and three display groups illustrate the work of the regimental supply company. The number of vehicles and men is illustrative.",
    "1-106-fa-a": "Battery headquarters, special details, two firing platoons with two 155 mm howitzers each, and a combat train. Ammunition vehicles and crews are representative.",
    "102-mortar-battery": "The 1918 table calls for twelve 6-inch Newton mortars, four in each platoon. Headquarters, support and gun crews are illustrative.",
    "104-mg-a": "Headquarters has 24 men. The two train rows show 13 men and four spare guns. Each of three platoons has a headquarters and two sections of two Vickers guns. Section leaders appear in the first row of each pair. The motorized battalion used special cars. Transport is omitted.",
    "1-102-eng-a": "Engineer headquarters and representative teams with pioneer tools. The four wagons illustrate the company’s four tool wagons. The crews are illustrative.",
    "102-sig-a": "Radio company with illustrative wireless sets and messengers.",
    "102-sig-b": "Wire company with representative cable reels, line crews and transport.",
    "102-sig-c": "Outpost company with four platoons for the infantry regiments. Telephone and wireless teams are illustrative.",
    "102-mp-1": "Mounted military police teams for route control, patrol and escort duties. The diagram follows the two-company table, with representative details.",
    "102-ammo-a": "Twenty-seven ammunition trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "102-ammo-e": "Eighteen ammunition caissons and one spare French 75 mm gun. Support personnel and drivers are illustrative.",
    "102-ammo-g": "Thirty-three combat wagons in three display groups. Support personnel and drivers are illustrative.",
    "102-supply-a": "Twenty-seven cargo trucks in three groups of nine. Support personnel and drivers are illustrative.",
    "102-eng-train-train": "Six ammunition vehicles, thirteen tool wagons, four technical wagons and twelve trucks. Draft animals and some crews are omitted.",
    "102-san-amb-105": "Dressing station and litter bearers with twelve motor ambulances. The three vehicle groups and crews are illustrative.",
    "102-san-amb-108": "Dressing station and litter bearers with twelve horse-drawn ambulances, represented by wagons. The three vehicle groups and crews are illustrative.",
    "102-hosp-fh-105": "Representative field hospital staff, receiving and treatment tents, wards and motor transport. Tent and personnel counts are illustrative.",
    "102-hosp-fh-108": "Representative field hospital staff, receiving and treatment tents, wards and wagon transport. Tent and personnel counts are illustrative.",
    "ord-shop": "Model for the repair shop attached to an ammunition train. Headquarters, equipment and machinery sections have six repair trucks, six supply trucks and three ammunition trucks. The ammunition detail appears separately from its machinery section.",
  };

  return {
    number: 27,
    name: "27th Division",
    subtitle: "New York National Guard   ·   World War I",
    order: [
        ["hq", "Division headquarters", ["hq-troop"]],
        ["brigade-1", "53rd Infantry Brigade", ["105-inf", "106-inf", "105-mg"]],
        ["brigade-2", "54th Infantry Brigade", ["107-inf", "108-inf", "106-mg"]],
        ["artillery", "52nd Field Artillery Brigade", ["104-fa", "105-fa", "106-fa", "102-mortar"]],
        ["troop-title", "Division troops", ["104-mg", "102-eng", "102-sig"]],
        ["trains", "Division trains", ["102-mp", "102-ammo", "102-supply", "102-eng-train", "102-san", "ord-shop"]]
      ],
    nav: ["Headquarters", "53rd Brigade", "54th Brigade", "52nd Artillery", "Division troops", "Trains"],
    notes: [
        "The 1918 order of battle sets the structure. The division’s artillery and ammunition train served apart from the infantry in France. The cards retain their assigned places.",
        "A company can predate its regiment. The first card may identify one contributing branch. The records distinguish changes of designation, transfers of personnel and later associations reported by the state museum. Where a separate company origin is unknown, the record starts with the parent unit or wartime diagram.",
        "The diagrams illustrate authorized organization. Personnel, vehicles and weapons in the field could differ. The unit notes identify known differences. Flags and symbols follow the unit index conventions."
      ],
    base: [
        [source[0], "Division organization · infantry and artillery"],
        [source[1], "Division organization · support units"],
        [source[2], "New York State Military Museum"],
        [source[3], "New York successor index"],
        [source[4], "1917 state register"],
        [source[5], "1926 state register"],
        [source[6], "1927 state register"],
        [source[7], "Army order of battle"],
        [source[8], "Wartime organization tables"],
        [source[9], "Current New York units"]
      ],
    patch: "../US%20Infantry%20Regiments/images/division-patches/27th-infantry.svg",
    markers: {
      "1-102-eng": "../US%20Divisions/1918/27ID/units/1-102-eng.png",
      "1-104-fa": "../US%20Divisions/1918/27ID/units/1-104-fa.png",
      "1-105-fa": "../US%20Divisions/1918/27ID/units/1-105-fa.png",
      "1-106-fa": "../US%20Divisions/1918/27ID/units/1-106-fa.png",
      "102-ammo": "../US%20Divisions/1918/27ID/units/102-ammo.png",
      "102-eng-train": "../US%20Divisions/1918/27ID/units/102-eng-train.png",
      "102-eng": "../US%20Divisions/1918/27ID/units/102-eng.png",
      "102-mortar": "../US%20Divisions/1918/27ID/units/102-mortar.png",
      "102-mp": "../US%20Divisions/1918/27ID/units/102-mp.png",
      "102-san": "../US%20Divisions/1918/27ID/units/102-san.png",
      "102-sig": "../US%20Divisions/1918/27ID/units/102-sig.png",
      "102-supply": "../US%20Divisions/1918/27ID/units/102-supply.png",
      "104-fa": "../US%20Divisions/1918/27ID/units/104-fa.png",
      "104-mg": "../US%20Divisions/1918/27ID/units/104-mg.png",
      "105-fa": "../US%20Divisions/1918/27ID/units/105-fa.png",
      "105-inf": "../US%20Divisions/1918/27ID/units/105-inf.png",
      "105-mg": "../US%20Divisions/1918/27ID/units/105-mg.png",
      "106-fa": "../US%20Divisions/1918/27ID/units/106-fa.png",
      "106-inf": "../US%20Divisions/1918/27ID/units/106-inf.png",
      "106-mg": "../US%20Divisions/1918/27ID/units/106-mg.png",
      "107-inf": "../US%20Divisions/1918/27ID/units/107-inf.png",
      "108-inf": "../US%20Divisions/1918/27ID/units/108-inf.png",
      "2-102-eng": "../US%20Divisions/1918/27ID/units/2-102-eng.png",
      "2-104-fa": "../US%20Divisions/1918/27ID/units/2-104-fa.png",
      "2-105-fa": "../US%20Divisions/1918/27ID/units/2-105-fa.png",
      "2-106-fa": "../US%20Divisions/1918/27ID/units/2-106-fa.png",
      "3-106-fa": "../US%20Divisions/1918/27ID/units/3-106-fa.png",
      "artillery": "../US%20Divisions/1918/27ID/units/artillery.png",
      "brigade-1": "../US%20Divisions/1918/27ID/units/brigade-1.png",
      "brigade-2": "../US%20Divisions/1918/27ID/units/brigade-2.png",
      "hq-troop": "../US%20Divisions/1918/27ID/units/hq-troop.png",
      "hq": "../US%20Divisions/1918/27ID/units/hq.png",
      "trains": "../US%20Divisions/1918/27ID/units/trains.png",
      "troop-title": "../US%20Divisions/1918/27ID/units/troop-title.png",
      "1-105-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20105%20IN%20RGT.png",
      "1-106-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20106%20IN%20RGT.png",
      "1-107-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20107%20IN%20RGT.png",
      "1-108-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%201%20BN%20108%20IN%20RGT.png",
      "2-105-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20105%20IN%20RGT.png",
      "2-106-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20106%20IN%20RGT.png",
      "2-107-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20107%20IN%20RGT.png",
      "2-108-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20108%20IN%20RGT.png",
      "3-105-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20105%20IN%20RGT.png",
      "3-106-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20106%20IN%20RGT.png",
      "3-107-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20107%20IN%20RGT.png",
      "3-108-inf": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%203%20BN%20108%20IN%20RGT.png",
      "rgt": "../US%20Infantry%20Regiments/images/BLU%20USA%20108%20IN%20RGT.png",
      "bn": "../US%20Infantry%20Regiments/images/battalion%20images/BLU%20USA%202%20BN%20108%20IN%20RGT.png"
    },
    sources108: {
      "cmh": source[10],
      "cmh2": source[11],
      "cmh3": source[12],
      "trad": source[13],
      "osw": source[14],
      "soc": source[15],
      "orders": source[16],
      "roots": source[17],
      "roster": source[18],
      "renumber": source[19],
      "bns": source[20],
      "jam": source[21],
      "medina": source[22],
      "pharr": source[23],
      "wwi": source[24],
      "ton": source[25],
      "swap22": source[26],
      "swap29": source[27],
      "interwar": source[28],
      "war2": source[29],
      "ny53": source[30],
      "ny55": source[31],
      "rome": source[32],
      "ny71": source[33],
      "iraq": source[34],
      "ithaca": source[35],
      "now": source[9],
      "reg": source[3],
      "oswA": source[36],
      "syr": source[37],
      "neworg": source[38]
    },
    entries: {
      "hq": {
        name: "27th Division",
        origin: "New York Division",
        stages: [
          {symbol: "NY.46.inf.div.NY", year: "1908", title: "New York Division", sub: "Statewide National Guard", ref: source[39]},
          {symbol: "NY.48.inf.div.6", year: "1916–17", title: "6th Division", sub: "McAllen · Texas border", ref: source[40]},
          {symbol: "@hq", year: "1917–18", title: "27th Division", sub: "American Expeditionary Forces", ref: source[0]},
          {symbol: "NY.50.inf.bde.27", year: "Today", title: "27th Infantry Brigade Combat Team", sub: "Syracuse · New York Army National Guard", ref: source[41]}
        ],
        body: [
          ["1908–16", "New York law grouped the Guard into a single division. The command first operated as a complete tactical division on the Texas border under Maj. Gen. John F. O’Ryan."],
          ["1917", "The Army assigned New York the number 27 in July. At Camp Wadsworth in South Carolina, the division reorganized from three infantry brigades into two. Four reinforced infantry regiments formed its combat core."],
          ["1918", "Division headquarters served in France and Belgium. The 52nd Field Artillery Brigade and 102nd Ammunition Train operated away from the infantry. The chart follows assignment, even when units fought under other headquarters."],
          ["1921–68", "New York reconstituted the headquarters after the war. The 27th Infantry Division became an armored division in 1955. In 1968 the state retained the 27th as a brigade in the 50th Armored Division."],
          ["Today", "The 27th Infantry Brigade Combat Team carries the division’s heritage. Its headquarters is in Syracuse. The wartime headquarters troop has its own record below."]
        ],
        rows: [],
        links: [
          [source[39], "State register · Division HQ"],
          [source[42], "Wartime 53rd Brigade HQ"],
          [source[43], "Wartime 54th Brigade HQ"],
          [source[44], "Artillery brigade HQ"],
          [source[40], "1916 border stations"],
          [source[45], "1921 state orders"],
          [source[41], "27th Brigade history"],
          [source[3], "Museum successor index"],
          [source[9], "New York unit directory"]
        ]
      },
      "hq-troop": {
        name: "Headquarters Troop",
        origin: "New York Division HQ Troop",
        stages: [
          {symbol: "NY.48.cav.co.HQ", year: "25 May 1917", title: "Headquarters Troop", sub: "New York Division · New York City", ref: source[46]},
          {symbol: "@hq-troop", year: "1917–18", title: "Headquarters Troop", sub: "27th Division · Capt. Tristam Tupper", ref: source[1]},
          {symbol: "NY.48.hq.co.HQ.42", year: "1946", title: "Headquarters Company", sub: "42nd Infantry Division", ref: source[46]},
          {symbol: "NY.50.fin.det.7", year: "1 Oct 1993", title: "7th Finance Detachment", sub: "New York · Army lineage", ref: source[47]}
        ],
        body: [
          ["1917–19", "New York raised the troop on 25 May. It entered federal service on 24 July, became the 27th’s Headquarters Troop on 1 October and demobilized at Camp Upton on 1 April 1919."],
          ["1921–46", "The troop combined with Company A of the 1st Machine Gun Battalion, New York Guard. The combined company became the 27th Division’s headquarters company in 1937. Its 1946 consolidation with the 42nd’s headquarters company appears in the Army’s lineage for the 7th Finance Detachment."],
          ["1959–93", "The company became the 42nd Administration Company in 1959 and the 42nd Adjutant General Company in 1971. In 1990 it became Detachment 1. In 1993 the Army divided that detachment into the 7th and 37th Finance Detachments. The two have separate lineages from that point."],
          ["Whitestone", "New York recorded the 7th Financial Management Detachment at Whitestone in 2021. Its current directory lists the 7th Finance Company there under the 27th Finance Battalion. The Army certificate uses the detachment designation."]
        ],
        rows: [
          {
            id: "hq-troop-troop",
            label: "HQ Troop",
            station: "Mounted headquarters personnel",
            group: "Organization diagram",
            stages: [],
            info: description["hq-troop-troop"],
            ref: source[48]
          }
        ],
        links: [
          [source[46], "Army lineage · Headquarters Troop"],
          [source[1], "Wartime troop"],
          [source[45], "Special Troops in 1921"],
          [source[47], "Finance lineage · split in 1993"],
          [source[49], "Whitestone · April 2021"],
          [source[50], "Current finance company"]
        ]
      },
      "brigade-1": {
        name: "53rd Infantry Brigade",
        origin: "1st New York Brigade HQ",
        stages: [
          {symbol: "NY.38.inf.bde.1", year: "1886", title: "1st Brigade HQ", sub: "New York National Guard", ref: source[42]},
          {symbol: "NY.48.inf.bde.2.6", year: "1916", title: "2nd Brigade HQ", sub: "McAllen · 6th Division", ref: source[42]},
          {symbol: "@brigade-1", year: "1917–18", title: "53rd Infantry Brigade", sub: "105th and 106th Infantry", ref: source[0]},
          {symbol: "NY.48.inf.bde.87.44", year: "After World War I", title: "87th Brigade HQ", sub: "44th Division · State register", ref: source[42]}
        ],
        body: [
          ["1916–17", "The headquarters that took the 7th, 12th and 71st New York Infantry to McAllen as the 2nd Brigade mobilized in July 1917 as the 1st Brigade. At Wadsworth its staff became headquarters of the 53rd."],
          ["1918", "The 105th and 106th Infantry served alongside the 105th Machine Gun Battalion. Follow their separate company histories below."],
          ["After the war", "The 1927 register traces the wartime headquarters through the postwar 87th. New York assigned the number 53 to a headquarters associated with the wartime 54th. The museum lists today’s 53rd Troop Command at Cortlandt Manor as the 53rd Brigade’s successor. These records track different parts of the formation."]
        ],
        rows: [],
        links: [
          [source[42], "Wartime 53rd Brigade HQ"],
          [source[43], "Wartime 54th Brigade HQ"],
          [source[45], "Postwar brigade assignments"],
          [source[3], "Museum successor index"],
          [source[9], "New York unit directory"]
        ]
      },
      "105-inf": {
        name: "105th Infantry",
        origin: "2nd New York Infantry",
        stages: [
          {symbol: "NY.24.inf.co", year: "1835", title: "Troy Citizens’ Corps", sub: "An early branch of Company A", ref: source[51]},
          {symbol: "NY.45.inf.reg.2", year: "1898", title: "2nd New York", sub: "Volunteer Infantry · Troy", ref: source[52]},
          {symbol: "@105-inf", year: "1917–18", title: "105th Infantry", sub: "53rd Infantry Brigade", ref: source[53]},
          {symbol: "NY.50.eod.bn.501", year: "Today", title: "501st EOD Battalion", sub: "Newburgh · Ordnance", ref: source[54]}
        ],
        body: [
          ["1898", "On 27 April the governor directed New York’s 3rd Brigade to raise volunteer regiments. Twelve separate companies made up the 2nd. The state retained the regiment in November. The 13th Battalion supplied A through D, the 14th supplied I, K, L and M, and the 15th supplied E through H, including the original G from Mohawk."],
          ["1900–16", "The original G at Mohawk left for the 4th Battalion in 1900. Gloversville’s newly organized 19th Separate Company replaced it. The regiment served at Mission, Texas, in 1916."],
          ["1917", "At Wadsworth, the 2nd became the 105th. General Orders No. 9 called for 1,375 enlisted men from the 71st and 142 from the 12th to join it. The two donor regiments had their own histories."],
          ["1921", "Gloversville’s G and Amsterdam’s H exchanged letters. Whitehall’s I became Howitzer Company. Hoosick Falls’ M became 1st Battalion Headquarters Company. The machine gun company became M and Supply became Service."],
          ["Later branches", "New York traces the regiment to the 501st Ordnance Battalion, which took up explosive ordnance disposal in 2005. The museum follows Company K separately to the 466th Area Medical Company in Queensbury."]
        ],
        caption: "New York’s separate companies entered the 2nd as volunteers in 1898. The state retained them after the war. Gloversville supplied a replacement for Mohawk’s Company G in 1900.",
        rows: [
          {
            id: "1-105-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.24.inf.co.", year: "1835", title: "Troy Citizens’ Corps", sub: "Troy", ref: source[52]},
                {symbol: "NY.45.inf.co.A.2", year: "May 1898", title: "Company A · 2nd NY", sub: "6th Separate · 13th Bn", ref: source[51]},
                {symbol: "NY.48.inf.co.A.2", year: "1916–17", title: "Company A · 2nd NY", sub: "Troy · Mission, Texas", ref: source[52]}
              ],
            history: "The corps suspended operations during the Civil War, reorganized in 1877 and regained the number 6 in 1878. In 1898 the 6th Separate Company of the 13th Battalion became Company A of the 2nd New York Volunteers.",
            info: description["1-105-a"],
            ref: source[55]
          },
          {
            id: "1-105-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.37.inf.co.3", year: "1876", title: "3rd Separate Company", sub: "Cohoes", ref: source[52]},
                {symbol: "NY.45.inf.co.B.2", year: "May 1898", title: "Company B · 2nd NY", sub: "7th Separate · 13th Bn", ref: source[51]},
                {symbol: "NY.48.inf.co.B.2", year: "1916–17", title: "Company B · 2nd NY", sub: "Cohoes · Mission, Texas", ref: source[52]}
              ],
            history: "Organized on 26 February 1876, the company took the number 7 before the Spanish-American War. In 1898 the 7th Separate Company of the 13th Battalion became Company B of the 2nd New York Volunteers.",
            info: description["1-105-a"],
            ref: source[56]
          },
          {
            id: "1-105-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.37.inf.co.4", year: "1876", title: "4th Separate Company", sub: "Troy", ref: source[57]},
                {symbol: "NY.45.inf.co.C.2", year: "May 1898", title: "Company C · 2nd NY", sub: "12th Separate · 13th Bn", ref: source[51]},
                {symbol: "NY.48.inf.co.C.2", year: "1916–17", title: "Company C · 2nd NY", sub: "Troy · Mission, Texas", ref: source[57]}
              ],
            history: "The Troy company formed on 20 March 1876 and later became the 12th Separate Company. In 1898 the 12th Separate Company of the 13th Battalion became Company C of the 2nd New York Volunteers.",
            info: description["1-105-a"],
            ref: source[58]
          },
          {
            id: "1-105-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.38.inf.co.7", year: "1877", title: "7th Separate Company", sub: "Troy", ref: source[57]},
                {symbol: "NY.45.inf.co.D.2", year: "May 1898", title: "Company D · 2nd NY", sub: "21st Separate · 13th Bn", ref: source[51]},
                {symbol: "NY.48.inf.co.D.2", year: "1916–17", title: "Company D · 2nd NY", sub: "Troy · Mission, Texas", ref: source[57]}
              ],
            history: "The Tibbits Cadets formed in Troy. New York designated the company the 21st in December 1877. In 1898 the 21st Separate Company of the 13th Battalion became Company D of the 2nd New York Volunteers.",
            info: description["1-105-a"],
            ref: source[59]
          },
          {
            id: "2-105-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.38.inf.co.36", year: "1880", title: "36th Separate Company", sub: "Schenectady", ref: source[57]},
                {symbol: "NY.45.inf.co.E.2", year: "May 1898", title: "Company E · 2nd NY", sub: "36th Separate · 15th Bn", ref: source[51]},
                {symbol: "NY.48.inf.co.E.2", year: "1916–17", title: "Company E · 2nd NY", sub: "Schenectady · Mission, Texas", ref: source[57]}
              ],
            history: "Schenectady organized this company on 9 June 1880. In 1898 the 36th Separate Company of the 15th Battalion became Company E of the 2nd New York Volunteers.",
            info: description["1-105-a"],
            ref: source[60]
          },
          {
            id: "2-105-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.38.inf.co.37", year: "1880", title: "37th Separate Company", sub: "Schenectady", ref: source[57]},
                {symbol: "NY.45.inf.co.F.2", year: "May 1898", title: "Company F · 2nd NY", sub: "37th Separate · 15th Bn", ref: source[51]},
                {symbol: "NY.48.inf.co.F.2", year: "1916–17", title: "Company F · 2nd NY", sub: "Schenectady · Mission, Texas", ref: source[57]}
              ],
            history: "The second Schenectady company organized on 10 June, a day after the 36th. In 1898 the 37th Separate Company of the 15th Battalion became Company F of the 2nd New York Volunteers.",
            info: description["1-105-a"],
            ref: source[61]
          },
          {
            id: "2-105-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.45.inf.co.19", year: "1900", title: "19th Separate Company", sub: "Gloversville", ref: source[57]},
                {symbol: "NY.45.inf.co.G.2", year: "9 Nov 1900", title: "Company G · 2nd NY", sub: "New state company", ref: source[52]},
                {symbol: "NY.48.inf.co.G.2", year: "1916–17", title: "Company G · 2nd NY", sub: "Gloversville · Mission, Texas", ref: source[57]}
              ],
            history: "The original G came from Mohawk’s 31st Separate Company, part of the 15th Battalion in 1898. It left the regiment on 9 November 1900 and later became M of the 1st New York. Gloversville’s new 19th Separate Company took over as G that same day. The state changed its letter to H in 1921.",
            info: description["1-105-a"],
            ref: source[62]
          },
          {
            id: "2-105-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.38.inf.co.46", year: "1888", title: "46th Separate Company", sub: "Amsterdam", ref: source[57]},
                {symbol: "NY.45.inf.co.H.2", year: "May 1898", title: "Company H · 2nd NY", sub: "46th Separate · 15th Bn", ref: source[51]},
                {symbol: "NY.48.inf.co.H.2", year: "1916–17", title: "Company H · 2nd NY", sub: "Amsterdam · Mission, Texas", ref: source[57]}
              ],
            history: "Organized on 6 September 1888. Amsterdam’s H took the letter G in 1921. In 1898 the 46th Separate Company of the 15th Battalion became Company H of the 2nd New York Volunteers.",
            info: description["1-105-a"],
            ref: source[63]
          },
          {
            id: "3-105-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            stages: [
                {symbol: "NY.37.inf.co.2", year: "1876", title: "2nd Separate Company", sub: "Whitehall", ref: source[64]},
                {symbol: "NY.45.inf.co.I.2", year: "May 1898", title: "Company I · 2nd NY", sub: "9th Separate · 14th Bn", ref: source[51]},
                {symbol: "NY.48.inf.co.I.2", year: "1916–17", title: "Company I · 2nd NY", sub: "Whitehall · Mission, Texas", ref: source[64]}
              ],
            history: "Formed in April 1876, the Whitehall company became the 9th in 1877. In 1921 the state designated it Howitzer Company. In 1898 the 9th Separate Company of the 14th Battalion became Company I of the 2nd New York Volunteers.",
            info: description["1-105-a"],
            ref: source[65]
          },
          {
            id: "3-105-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            stages: [
                {symbol: "NY.37.inf.co.5", year: "1876", title: "5th Separate Company", sub: "Glens Falls", ref: source[64]},
                {symbol: "NY.45.inf.co.K.2", year: "May 1898", title: "Company K · 2nd NY", sub: "18th Separate · 14th Bn", ref: source[51]},
                {symbol: "NY.48.inf.co.K.2", year: "1916–17", title: "Company K · 2nd NY", sub: "Glens Falls · Mission, Texas", ref: source[64]}
              ],
            history: "Glens Falls raised the company in November 1876. It became the 18th Separate Company. The museum links this branch to the 466th Area Medical Company. In 1898 the 18th Separate Company of the 14th Battalion became Company K of the 2nd New York Volunteers.",
            info: description["1-105-a"],
            ref: source[66]
          },
          {
            id: "3-105-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            stages: [
                {symbol: "NY.38.inf.co.22", year: "1878", title: "22nd Separate Company", sub: "Saratoga Springs", ref: source[64]},
                {symbol: "NY.45.inf.co.L.2", year: "May 1898", title: "Company L · 2nd NY", sub: "22nd Separate · 14th Bn", ref: source[51]},
                {symbol: "NY.48.inf.co.L.2", year: "1916–17", title: "Company L · 2nd NY", sub: "Saratoga Springs · Mission, Texas", ref: source[64]}
              ],
            history: "Organized at Saratoga Springs on 14 March 1878. In 1898 the 22nd Separate Company of the 14th Battalion became Company L of the 2nd New York Volunteers.",
            info: description["1-105-a"],
            ref: source[67]
          },
          {
            id: "3-105-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            stages: [
                {symbol: "NY.38.inf.co.32", year: "1885", title: "32nd Separate Company", sub: "Hoosick Falls", ref: source[64]},
                {symbol: "NY.45.inf.co.M.2", year: "May 1898", title: "Company M · 2nd NY", sub: "32nd Separate · 14th Bn", ref: source[51]},
                {symbol: "NY.48.inf.co.M.2", year: "1916–17", title: "Company M · 2nd NY", sub: "Hoosick Falls · Mission, Texas", ref: source[64]}
              ],
            history: "The Hoosick Falls company dates to 20 March 1885. It furnished 1st Battalion Headquarters Company in 1921. In 1898 the 32nd Separate Company of the 14th Battalion became Company M of the 2nd New York Volunteers.",
            info: description["1-105-a"],
            ref: source[68]
          },
          {
            id: "105-inf-hq",
            label: "HQ Company",
            station: "Regimental troops",
            group: "Regimental companies",
            stages: [
                {symbol: "NY.48.inf.co.HQ.2", year: "21 June 1916", title: "Headquarters Company", sub: "2nd New York", ref: source[52]}
              ],
            history: "The state mustered the headquarters company in June 1916.",
            info: description["105-inf-hq"],
            ref: source[69]
          },
          {
            id: "105-inf-mg",
            label: "Machine Gun Company",
            station: "Regimental troops",
            group: "Regimental companies",
            stages: [
                {symbol: "NY.48.inf.co.MG.2", year: "21 June 1916", title: "Machine Gun Company", sub: "2nd New York", ref: source[52]}
              ],
            history: "The machine gun company formed in 1916. In the postwar regiment the state assigned it the letter M.",
            info: description["105-inf-mg"],
            ref: source[70]
          },
          {
            id: "105-inf-supply",
            label: "Supply Company",
            station: "Regimental troops",
            group: "Regimental companies",
            stages: [
                {symbol: "NY.48.inf.co.S.2", year: "21 June 1916", title: "Supply Company", sub: "2nd New York", ref: source[52]}
              ],
            history: "The supply company became Service Company in 1921.",
            info: description["105-inf-supply"],
            ref: source[71]
          }
        ],
        links: [
          [source[52], "1917 state register · pp. 112–114"],
          [source[53], "105th illustrated roster"],
          [source[40], "1916 border stations"],
          [source[72], "Company changes in 1921"],
          [source[73], "1927 company register"],
          [source[74], "Tibbits Cadets"],
          [source[54], "Guard lineage · 501st"],
          [source[3], "Museum successor index"],
          [source[9], "New York unit directory"],
          [source[51], "1898 volunteer roster"]
        ]
      },
      "106-inf": {
        name: "106th Infantry",
        origin: "23rd New York Infantry",
        stages: [
          {symbol: "NY.33.inf.co", year: "May 1861", title: "Brooklyn Relief Guard", sub: "Recruits for Companies A and C", ref: source[75]},
          {symbol: "NY.34.inf.reg.23", year: "1862", title: "23rd New York", sub: "Brooklyn · Bedford Avenue", ref: source[76]},
          {symbol: "@106-inf", year: "1917–18", title: "106th Infantry", sub: "53rd Infantry Brigade", ref: source[77]},
          {symbol: "NY.50.trn.reg.106", year: "Today", title: "106th Regiment", sub: "Regional Training Institute · Camp Smith", ref: source[78]}
        ],
        body: [
          ["1861–63", "The Brooklyn Relief Guard formed when Company G of the 13th left for service. Men of its City Guard Reserve helped raise A and C. The 23rd formed around six companies in July 1862. Its field officers received commissions on 14 July."],
          ["1916–17", "The 23rd went to Pharr, Texas. Called again in March 1917, it guarded public utilities and supplied 350 men to the 69th. At Wadsworth it became the 106th. Orders assigned it 1,292 men from the 14th. The division’s pictorial record also credits a detachment from the 12th."],
          ["1921–40", "The state’s 23rd resumed the number 106 in 1921. In 1940 the Brooklyn regiment split into the 186th Field Artillery and the 101st Military Police Battalion. The Pacific war’s 106th came from upstate New York’s 10th Infantry."],
          ["1946 onward", "Brooklyn again raised a 106th Regimental Combat Team in the 42nd Division. The Regional Training Institute traces that history to the 106th Regiment at Camp Smith."]
        ],
        caption: "The early columns trace the state companies. The last column shows the 1918 battalion and company positions. The wartime companies also took drafts from other units.",
        rows: [
          {
            id: "1-106-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.33.inf.co", year: "1861–62", title: "City Guard Reserve", sub: "Brooklyn", ref: source[79]},
                {symbol: "NY.48.inf.co.A.23", year: "1916–17", title: "Company A · 23rd NY", sub: "Brooklyn · Pharr, Texas", ref: source[79]}
              ],
            history: "The Brooklyn Relief Guard became the City Guard Reserve. Thirty-five members helped form Company A in January 1862.",
            info: description["1-105-a"],
            ref: source[80]
          },
          {
            id: "1-106-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.34.inf.co", year: "Jan 1862", title: "Excelsior Guard", sub: "Brooklyn", ref: source[79]},
                {symbol: "NY.48.inf.co.B.23", year: "1916–17", title: "Company B · 23rd NY", sub: "Brooklyn · Pharr, Texas", ref: source[79]}
              ],
            history: "This Brooklyn company joined the six-company nucleus of the 23rd.",
            info: description["1-105-a"],
            ref: source[81]
          },
          {
            id: "1-106-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.34.inf.co", year: "Jan 1862", title: "City Guard Reserve", sub: "Brooklyn", ref: source[79]},
                {symbol: "NY.48.inf.co.C.23", year: "1916–17", title: "Company C · 23rd NY", sub: "Brooklyn · Pharr, Texas", ref: source[79]}
              ],
            history: "Thirty members of the reserve helped form Company C.",
            info: description["1-105-a"],
            ref: source[82]
          },
          {
            id: "1-106-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.34.inf.co.D.23", year: "19 Mar 1862", title: "Company D", sub: "Brooklyn", ref: source[79]},
                {symbol: "NY.48.inf.co.D.23", year: "1916–17", title: "Company D · 23rd NY", sub: "Brooklyn · Pharr, Texas", ref: source[79]}
              ],
            history: "D joined A, B, C, E and F in the original 23rd.",
            info: description["1-105-a"],
            ref: source[83]
          },
          {
            id: "2-106-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.34.inf.co.E.23", year: "21 June 1862", title: "Company E", sub: "Brooklyn", ref: source[79]},
                {symbol: "NY.48.inf.co.E.23", year: "1916–17", title: "Company E · 23rd NY", sub: "Brooklyn · Pharr, Texas", ref: source[79]}
              ],
            history: "E formed in Brooklyn shortly before the July regimental organization.",
            info: description["1-105-a"],
            ref: source[84]
          },
          {
            id: "2-106-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.34.inf.co.F.23", year: "2 July 1862", title: "Company F", sub: "Brooklyn", ref: source[79]},
                {symbol: "NY.48.inf.co.F.23", year: "1916–17", title: "Company F · 23rd NY", sub: "Brooklyn · Pharr, Texas", ref: source[79]}
              ],
            history: "F completed the first six companies.",
            info: description["1-105-a"],
            ref: source[85]
          },
          {
            id: "2-106-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.34.inf.co.G.23", year: "10 Oct 1862", title: "Company G", sub: "Brooklyn", ref: source[79]},
                {symbol: "NY.48.inf.co.G.23", year: "1916–17", title: "Company G · 23rd NY", sub: "Brooklyn · Pharr, Texas", ref: source[79]}
              ],
            history: "G and K joined during the autumn expansion.",
            info: description["1-105-a"],
            ref: source[86]
          },
          {
            id: "2-106-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.34.inf.co.H.23", year: "4 Dec 1862", title: "Company H", sub: "Brooklyn", ref: source[79]},
                {symbol: "NY.48.inf.co.H.23", year: "1916–17", title: "Company H · 23rd NY", sub: "Brooklyn · Pharr, Texas", ref: source[79]}
              ],
            history: "H joined the Brooklyn regiment in December.",
            info: description["1-105-a"],
            ref: source[87]
          },
          {
            id: "3-106-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            stages: [
                {symbol: "NY.34.inf.co.I.23", year: "16 Jan 1863", title: "Company I", sub: "Brooklyn", ref: source[79]},
                {symbol: "NY.48.inf.co.I.23", year: "1916–17", title: "Company I · 23rd NY", sub: "Brooklyn · Pharr, Texas", ref: source[79]}
              ],
            history: "The regiment added I the winter after its formation.",
            info: description["1-105-a"],
            ref: source[88]
          },
          {
            id: "3-106-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            stages: [
                {symbol: "NY.34.inf.co.K.23", year: "10 Oct 1862", title: "Company K", sub: "Brooklyn", ref: source[79]},
                {symbol: "NY.48.inf.co.K.23", year: "1916–17", title: "Company K · 23rd NY", sub: "Brooklyn · Pharr, Texas", ref: source[79]}
              ],
            history: "K and G joined on the same day.",
            info: description["1-105-a"],
            ref: source[89]
          },
          {
            id: "3-106-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            stages: [
                {symbol: "NY.45.inf.co.L.23", year: "4 June 1906", title: "Company L", sub: "Brooklyn", ref: source[76]},
                {symbol: "NY.48.inf.co.L.23", year: "1916–17", title: "Company L · 23rd NY", sub: "Brooklyn · Pharr, Texas", ref: source[76]}
              ],
            history: "The state mustered L in 1906.",
            info: description["1-105-a"],
            ref: source[90]
          },
          {
            id: "3-106-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            stages: [
                {symbol: "NY.46.inf.co.M.23", year: "10 Nov 1908", title: "Company M", sub: "Brooklyn", ref: source[76]},
                {symbol: "NY.48.inf.co.M.23", year: "1916–17", title: "Company M · 23rd NY", sub: "Brooklyn · Pharr, Texas", ref: source[76]}
              ],
            history: "The state ordered the addition of Company M in 1908.",
            info: description["1-105-a"],
            ref: source[91]
          },
          {
            id: "106-inf-hq",
            label: "HQ Company",
            station: "Regimental troops",
            group: "Regimental companies",
            stages: [
                {symbol: "NY.48.inf.co.HQ.23", year: "30 June 1916", title: "Headquarters Company", sub: "23rd New York", ref: source[76]}
              ],
            history: "The War Department recognized the headquarters company in June 1916.",
            info: description["105-inf-hq"],
            ref: source[92]
          },
          {
            id: "106-inf-mg",
            label: "Machine Gun Company",
            station: "Regimental troops",
            group: "Regimental companies",
            stages: [
                {symbol: "NY.48.inf.co.MG.23", year: "30 June 1916", title: "Machine Gun Company", sub: "23rd New York", ref: source[76]}
              ],
            history: "The 23rd received authority to raise a 22-man machine gun platoon in 1912. The postwar organization became Howitzer Company.",
            info: description["105-inf-mg"],
            ref: source[93]
          },
          {
            id: "106-inf-supply",
            label: "Supply Company",
            station: "Regimental troops",
            group: "Regimental companies",
            stages: [
                {symbol: "NY.48.inf.co.S.23", year: "1 July 1916", title: "Supply Company", sub: "23rd New York", ref: source[76]}
              ],
            history: "The state renamed this unit Service Company after the war.",
            info: description["105-inf-supply"],
            ref: source[94]
          }
        ],
        links: [
          [source[75], "Brooklyn company histories"],
          [source[76], "23rd Infantry register"],
          [source[95], "The 23rd on the border"],
          [source[77], "106th illustrated roster"],
          [source[0], "Personnel contributions"],
          [source[96], "1927 register"],
          [source[78], "Training institute history"],
          [source[97], "The other 106th"],
          [source[3], "Museum successor index"],
          [source[9], "New York unit directory"],
          [source[98], "Border stations · 1916"]
        ]
      },
      "105-mg": {
        name: "105th Machine Gun Battalion",
        origin: "Squadron A, New York Cavalry",
        stages: [
          {symbol: "NY.38.cav.co.A", year: "1889", title: "Troop A", sub: "New York City", ref: source[99]},
          {symbol: "NY.48.cav.bn.A", year: "1895–1917", title: "Squadron A", sub: "Madison Avenue · Manhattan", ref: source[99]},
          {symbol: "@105-mg", year: "1917–18", title: "105th Machine Gun Battalion", sub: "53rd Infantry Brigade", ref: source[100]},
          {symbol: "NY.48.mg.bn.51", year: "1921", title: "51st Machine Gun Squadron", sub: "51st Cavalry Brigade", ref: source[101]}
        ],
        body: [
          ["1889–1914", "Troop A expanded into Squadron A in 1895. A composite troop served in Puerto Rico in 1898. The squadron joined the 1st Cavalry, then became independent again. A separate machine gun troop joined it."],
          ["1917–18", "The squadron formed three gun companies in October 1917. The transfer of A from the 104th supplied a fourth in March 1918. The squadron headquarters furnished the battalion staff."],
          ["1921", "New York rebuilt Squadron A with returning personnel and redesignated it the 51st Machine Gun Squadron."]
        ],
        rows: [
          {
            id: "105-mg-a",
            label: "Company A",
            station: "Company record",
            group: "Machine gun companies",
            stages: [
                {symbol: "NY.48.cav.co.A.A", year: "October 1917", title: "Troops A and B", sub: "Squadron A", ref: source[100]}
              ],
            history: "The two Manhattan troops combined into the new machine gun company.",
            info: description["105-inf-mg"],
            ref: source[100]
          },
          {
            id: "105-mg-b",
            label: "Company B",
            station: "Company record",
            group: "Machine gun companies",
            stages: [
                {symbol: "NY.48.cav.co.D.A", year: "October 1917", title: "Troop D", sub: "Squadron A", ref: source[100]}
              ],
            history: "Troop D supplied the nucleus for Company B.",
            info: description["105-inf-mg"],
            ref: source[100]
          },
          {
            id: "105-mg-c",
            label: "Company C",
            station: "Company record",
            group: "Machine gun companies",
            stages: [
                {symbol: "NY.48.cav.co.C.A", year: "October 1917", title: "Troop C and MG Troop", sub: "Squadron A", ref: source[100]}
              ],
            history: "The separate machine gun troop joined Troop C to form Company C.",
            info: description["105-inf-mg"],
            ref: source[100]
          },
          {
            id: "105-mg-d",
            label: "Company D",
            station: "Company record",
            group: "Machine gun companies",
            stages: [
                {symbol: "NY.48.mg.co.A.104", year: "March 1918", title: "A · 104th MG Battalion", sub: "6 March 1918", ref: source[102]}
              ],
            history: "The 104th’s original Company A became D of the 105th. John F. Griffin’s record follows him from Avon’s Troop M through both companies.",
            info: description["105-inf-mg"],
            ref: source[102]
          }
        ],
        links: [
          [source[99], "Squadron A"],
          [source[103], "Separate machine gun troop"],
          [source[100], "Organization of the 105th"],
          [source[102], "Company D transfer"],
          [source[101], "51st Machine Gun Squadron"],
          [source[104], "Company D in France"]
        ]
      },
      "brigade-2": {
        name: "54th Infantry Brigade",
        origin: "3rd New York Brigade HQ",
        stages: [
          {symbol: "NY.38.inf.bde.3", year: "1886", title: "3rd Brigade HQ", sub: "New York National Guard", ref: source[43]},
          {symbol: "NY.48.inf.bde.1.6", year: "1916", title: "1st Brigade HQ", sub: "Mission and McAllen", ref: source[43]},
          {symbol: "@brigade-2", year: "1917–18", title: "54th Infantry Brigade", sub: "107th and 108th Infantry", ref: source[0]},
          {symbol: "NY.48.inf.bde.53.27", year: "After World War I", title: "53rd Brigade HQ", sub: "27th Division · State register", ref: source[43]}
        ],
        body: [
          ["1917", "The 3rd Brigade headquarters mobilized in July with the 2nd, 3rd and 74th New York Infantry. At Wadsworth the headquarters took command of the 54th Brigade. The 107th and 108th Infantry and 106th Machine Gun Battalion served under it."],
          ["After the war", "The state register follows the wartime staff into the reconstituted 53rd Brigade. New York formed the postwar 54th headquarters from the former 4th Brigade. Its personnel had served overseas or in the wartime state organization."]
        ],
        rows: [],
        links: [
          [source[43], "Wartime 54th Brigade HQ"],
          [source[105], "Postwar 54th headquarters"],
          [source[24], "General Orders No. 9"],
          [source[45], "Postwar brigade assignments"]
        ]
      },
      "107-inf": {
        name: "107th Infantry",
        origin: "7th New York Infantry",
        stages: [
          {symbol: "NY.15.art.co", year: "1806", title: "Four artillery companies", sub: "New York City · Later A–D", ref: source[106]},
          {symbol: "NY.48.inf.reg.7", year: "1916", title: "7th New York", sub: "Park Avenue · Manhattan", ref: source[107]},
          {symbol: "@107-inf", year: "1917–18", title: "107th Infantry", sub: "54th Infantry Brigade", ref: source[108]},
          {symbol: "NY.50.hq.det.53", year: "Today", title: "53rd Support Detachment", sub: "Manhattan · Digital liaison", ref: source[109]}
        ],
        body: [
          ["1806–40s", "The first four companies entered state service on 25 June 1806. As artillerymen they joined the 3rd Regiment in 1807, then the 11th in 1812. The battalion took the name National Guards in 1824. It became the 27th Artillery and, in the 1840s, the 7th Regiment."],
          ["1916–17", "The 7th served at McAllen. In 1917 it sent men to the 69th. Men from the 1st and 12th New York Infantry helped bring the new 107th to wartime strength."],
          ["October 1917", "The 107th’s history records 1,600 men from the 1st New York and 320 from the 12th. Many arrivals from the 1st kept their former letters. The company notes identify those source towns where the 1st recruited."],
          ["1919–47", "The 107th demobilized in 1919 and joined the state 7th in 1921. As the 207th Coast Artillery it split in 1943. Headquarters became the 207th Antiaircraft Group. Its battalions became the 771st Gun, 7th Automatic Weapons and 247th Searchlight Battalions. In 1947 the branches reunited as the 107th Infantry."],
          ["1991–2006", "The headquarters passed through the 107th Brigade and 107th Support Group. A merger with the 27th Support Center produced the 53rd Support Detachment."]
        ],
        caption: "The early columns trace the state companies. The last column shows the 1918 battalion and company positions. The wartime companies also took drafts from other units.",
        rows: [
          {
            id: "1-107-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.15.art.co.1", year: "1806", title: "1st Artillery Company", sub: "Manhattan", ref: source[106]},
                {symbol: "NY.48.inf.co.A.7", year: "1916–17", title: "Company A · 7th NY", sub: "Manhattan · McAllen, Texas", ref: source[106]}
              ],
            history: "One of the four Manhattan companies organized in April and recognized by the state on 25 June 1806. The 1st New York’s A recruited at Utica. The regimental account describes a general practice of retaining letters. Individual assignments varied.",
            info: description["1-105-a"],
            ref: source[110]
          },
          {
            id: "1-107-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.15.art.co.2", year: "1806", title: "2nd Artillery Company", sub: "Manhattan", ref: source[106]},
                {symbol: "NY.48.inf.co.B.7", year: "1916–17", title: "Company B · 7th NY", sub: "Manhattan · McAllen, Texas", ref: source[106]}
              ],
            history: "One of the four Manhattan companies organized in April and recognized by the state on 25 June 1806. The 1st New York’s B recruited at Utica. The regimental account describes a general practice of retaining letters. Individual assignments varied.",
            info: description["1-105-a"],
            ref: source[111]
          },
          {
            id: "1-107-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.15.art.co.3", year: "1806", title: "3rd Artillery Company", sub: "Manhattan", ref: source[106]},
                {symbol: "NY.48.inf.co.C.7", year: "1916–17", title: "Company C · 7th NY", sub: "Manhattan · McAllen, Texas", ref: source[106]}
              ],
            history: "One of the four Manhattan companies organized in April and recognized by the state on 25 June 1806. The 1st New York’s C recruited at Watertown. The regimental account describes a general practice of retaining letters. Individual assignments varied.",
            info: description["1-105-a"],
            ref: source[112]
          },
          {
            id: "1-107-d",
            label: "Company D",
            station: "1st Battalion",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.15.art.co.4", year: "1806", title: "4th Artillery Company", sub: "Manhattan", ref: source[106]},
                {symbol: "NY.48.inf.co.D.7", year: "1916–17", title: "Company D · 7th NY", sub: "Manhattan · McAllen, Texas", ref: source[106]}
              ],
            history: "One of the four Manhattan companies organized in April and recognized by the state on 25 June 1806. The 1st New York’s D recruited at Ogdensburg. The regimental account describes a general practice of retaining letters. Individual assignments varied.",
            info: description["1-105-a"],
            ref: source[113]
          },
          {
            id: "2-107-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.24.art.co.5", year: "Dec 1824", title: "5th Company", sub: "Manhattan", ref: source[106]},
                {symbol: "NY.48.inf.co.E.7", year: "1916–17", title: "Company E · 7th NY", sub: "Manhattan · McAllen, Texas", ref: source[106]}
              ],
            history: "The battalion raised its fifth company in December 1824. The 1st New York’s E recruited at Newburgh. The regimental account describes a general practice of retaining letters. Individual assignments varied.",
            info: description["1-105-a"],
            ref: source[114]
          },
          {
            id: "2-107-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.24.art.co.6", year: "Dec 1824", title: "6th Company", sub: "Manhattan", ref: source[106]},
                {symbol: "NY.48.inf.co.F.7", year: "1916–17", title: "Company F · 7th NY", sub: "Manhattan · McAllen, Texas", ref: source[106]}
              ],
            history: "Capt. Stevens brought his company from the New York Artillery. The 1st New York’s F recruited at Walton. The regimental account describes a general practice of retaining letters. Individual assignments varied.",
            info: description["1-105-a"],
            ref: source[115]
          },
          {
            id: "2-107-g",
            label: "Company G",
            station: "2nd Battalion",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.24.art.co.7", year: "Oct 1825", title: "7th Company", sub: "Manhattan", ref: source[106]},
                {symbol: "NY.48.inf.co.G.7", year: "1916–17", title: "Company G · 7th NY", sub: "Manhattan · McAllen, Texas", ref: source[106]}
              ],
            history: "The seventh company joined as the battalion took independent status. The 1st New York’s G recruited at Oneonta. The regimental account describes a general practice of retaining letters. Individual assignments varied.",
            info: description["1-105-a"],
            ref: source[116]
          },
          {
            id: "2-107-h",
            label: "Company H",
            station: "2nd Battalion",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.24.art.co.8", year: "May 1826", title: "8th Company", sub: "Manhattan", ref: source[106]},
                {symbol: "NY.48.inf.co.H.7", year: "1916–17", title: "Company H · 7th NY", sub: "Manhattan · McAllen, Texas", ref: source[106]}
              ],
            history: "The eighth company completed its organization on 4 May 1826. The 1st New York’s H recruited at Binghamton. The regimental account describes a general practice of retaining letters. Individual assignments varied.",
            info: description["1-105-a"],
            ref: source[117]
          },
          {
            id: "3-107-i",
            label: "Company I",
            station: "3rd Battalion",
            group: "3rd Battalion",
            stages: [
                {symbol: "NY.26.cav.co.", year: "Apr 1838", title: "Cavalry troop", sub: "Manhattan", ref: source[106]},
                {symbol: "NY.48.inf.co.I.7", year: "1916–17", title: "Company I · 7th NY", sub: "Manhattan · McAllen, Texas", ref: source[106]}
              ],
            history: "This troop entered the regiment on 17 April 1838 and became its ninth infantry company in 1861. The 1st New York’s I recruited at Middletown. The 107th’s Company I also received men from the 10th and 12th.",
            info: description["1-105-a"],
            ref: source[118]
          },
          {
            id: "3-107-k",
            label: "Company K",
            station: "3rd Battalion",
            group: "3rd Battalion",
            stages: [
                {symbol: "NY.30.eng.co.", year: "Apr 1849", title: "Engineer corps", sub: "Manhattan · Engineers", ref: source[106]},
                {symbol: "NY.48.inf.co.K.7", year: "1916–17", title: "Company K · 7th NY", sub: "Manhattan · McAllen, Texas", ref: source[106]}
              ],
            history: "The engineers formed in 1849 and became the tenth infantry company by 1861. The 1st New York’s K recruited at Malone. The regimental account describes a general practice of retaining letters. Individual assignments varied.",
            info: description["1-105-a"],
            ref: source[119]
          },
          {
            id: "3-107-l",
            label: "Company L",
            station: "3rd Battalion",
            group: "3rd Battalion",
            stages: [
                {symbol: "NY.46.inf.co.L.7", year: "11 May 1909", title: "Company L", sub: "Manhattan", ref: source[106]},
                {symbol: "NY.48.inf.co.L.7", year: "1916–17", title: "Company L · 7th NY", sub: "Manhattan · McAllen, Texas", ref: source[106]}
              ],
            history: "New York authorized L in May 1909. The 1st New York’s L recruited at Newburgh. A hundred enlisted men from L of the 1st joined this company, together with smaller groups from the 10th and 12th.",
            info: description["1-105-a"],
            ref: source[120]
          },
          {
            id: "3-107-m",
            label: "Company M",
            station: "3rd Battalion",
            group: "3rd Battalion",
            stages: [
                {symbol: "NY.46.inf.co.M.7", year: "2 Dec 1910", title: "Company M", sub: "Manhattan", ref: source[106]},
                {symbol: "NY.48.inf.co.M.7", year: "1916–17", title: "Company M · 7th NY", sub: "Manhattan · McAllen, Texas", ref: source[106]}
              ],
            history: "New York authorized M in December 1910. The 1st New York’s M recruited at Mohawk. The regimental account describes a general practice of retaining letters. Individual assignments varied.",
            info: description["1-105-a"],
            ref: source[121]
          },
          {
            id: "107-inf-hq",
            label: "HQ Company",
            station: "Regimental troops",
            group: "Regimental companies",
            stages: [
                {symbol: "NY.48.inf.co.HQ.7", year: "25 June 1916", title: "Headquarters Company", sub: "7th New York", ref: source[106]}
              ],
            history: "The War Department recognized the headquarters company in June 1916.",
            info: description["105-inf-hq"],
            ref: source[122]
          },
          {
            id: "107-inf-mg",
            label: "Machine Gun Company",
            station: "Regimental troops",
            group: "Regimental companies",
            stages: [
                {symbol: "NY.48.inf.co.MG.7", year: "24 Apr 1914", title: "Machine Gun Company", sub: "7th New York", ref: source[106]}
              ],
            history: "The 7th raised a machine gun platoon in 1912 and a company in April 1914. The postwar organization became Howitzer Company.",
            info: description["105-inf-mg"],
            ref: source[123]
          },
          {
            id: "107-inf-supply",
            label: "Supply Company",
            station: "Regimental troops",
            group: "Regimental companies",
            stages: [
                {symbol: "NY.48.inf.co.S.7", year: "26 June 1916", title: "Supply Company", sub: "7th New York", ref: source[106]}
              ],
            history: "The state renamed this unit Service Company after the war.",
            info: description["105-inf-supply"],
            ref: source[124]
          }
        ],
        links: [
          [source[125], "7th Regiment · 1806 origins"],
          [source[106], "Company register"],
          [source[107], "The 7th on the border"],
          [source[126], "107th Infantry in France"],
          [source[127], "State history"],
          [source[109], "Army lineage · 53rd Support Detachment"],
          [source[128], "Digital liaison detachment"],
          [source[3], "Museum successor index"],
          [source[9], "New York unit directory"],
          [source[108], "Personnel drafts, October 1917"],
          [source[129], "1st New York company origins"],
          [source[98], "Border stations · 1916"]
        ]
      },
      "108-inf": {
        name: "108th Infantry",
        origin: "3rd New York Infantry",
        stages: [
          {symbol: "NY.26.inf.co", year: "1838", title: "Oswego Guards", sub: "Company D branch"},
          {symbol: "NY.45.inf.reg.3", year: "1898", title: "3rd New York", sub: "Volunteer Infantry"},
          {symbol: "@108-inf", year: "1917–18", title: "108th Infantry", sub: "54th Infantry Brigade"},
          {symbol: "NY.50.inf.bn.2.108", year: "Today", title: "2nd Battalion", sub: "108th Infantry · Utica"}
        ],
        body: [],
        rows: [],
        links: []
      },
      "106-mg": {
        name: "106th Machine Gun Battalion",
        origin: "1st New York Cavalry",
        stages: [
          {symbol: "NY.44.cav.co.C", year: "1895", title: "Troop C", sub: "Brooklyn · Squadron C branch", ref: source[130]},
          {symbol: "NY.48.cav.reg.1", year: "1913–17", title: "1st New York Cavalry", sub: "Statewide troops · Brooklyn HQ", ref: source[130]},
          {symbol: "@106-mg", year: "1917–18", title: "106th Machine Gun Battalion", sub: "54th Infantry Brigade", ref: source[131]},
          {symbol: "NY.50.cav.bn.1.101", year: "Through 2006", title: "1st Squadron, 101st Cavalry", sub: "Museum association · Inactive", ref: source[3]}
        ],
        body: [
          ["1912–17", "The 2nd Cavalry drew several troops from Squadron C. They passed into the reorganized 1st Cavalry. Troops E, G, H, K and L, along with elements of F, headquarters and supply, furnished men for the 106th."],
          ["1918", "The 54th Brigade fielded four gun companies. Company histories document the composition of A and B. Service records identify contributors to C. Corresponding names and service numbers connect D to the original B of the 104th."],
          ["Postwar", "The state museum connects this battalion and the 104th to the same later 101st Cavalry branch."]
        ],
        rows: [
          {
            id: "106-mg-a",
            label: "Company A",
            station: "Company record",
            group: "Machine gun companies",
            stages: [
                {symbol: "NY.48.cav.co.K.1", year: "October 1917", title: "Troop K and part of H", sub: "1st New York Cavalry", ref: source[132]}
              ],
            history: "Troop K grew out of Brooklyn’s Squadron C. All of K and 71 men of Rochester’s Troop H formed Company A.",
            info: description["105-inf-mg"],
            ref: source[132]
          },
          {
            id: "106-mg-b",
            label: "Company B",
            station: "Company record",
            group: "Machine gun companies",
            stages: [
                {symbol: "NY.48.cav.co.L.1", year: "October 1917", title: "L and parts of G, H and F", sub: "1st New York Cavalry", ref: source[133]}
              ],
            history: "The company history dates formation to 17 October 1917. Troop L joined men from three other troops and a smaller infantry contingent.",
            info: description["105-inf-mg"],
            ref: source[133]
          },
          {
            id: "106-mg-c",
            label: "Company C",
            station: "Company record",
            group: "Machine gun companies",
            stages: [
                {symbol: "NY.48.cav.co.G.1", year: "October 1917", title: "Men from Troops G and E", sub: "Individual records", ref: source[134]}
              ],
            history: "Utica’s Troop G contributed men to C. Service entries also place men from Troop E in the same company.",
            info: description["105-inf-mg"],
            ref: source[134]
          },
          {
            id: "106-mg-d",
            label: "Company D",
            station: "Company record",
            group: "Machine gun companies",
            stages: [
                {symbol: "NY.48.mg.co.B.104", year: "March 1918", title: "B · 104th MG Battalion", sub: "Matching muster rolls", ref: source[135]}
              ],
            history: "The February roll of B in the 104th and the April roll of D in the 106th list Morgan, Donnelly and Wells together with Schlieper, Johnson and Dreimiller. The three senior NCOs kept serial numbers 1200248–50. William Toole’s record dates his transfer to 6 March.",
            info: description["105-inf-mg"],
            ref: source[136]
          }
        ],
        links: [
          [source[0], "Contributions to the three battalions"],
          [source[137], "Cavalry origins"],
          [source[130], "1917 cavalry register"],
          [source[3], "Museum successor index"],
          [source[9], "New York unit directory"],
          [source[131], "106th battalion history"],
          [source[132], "Company A history"],
          [source[133], "Company B history"],
          [source[134], "Company C transfers"],
          [source[43], "Company D transfer"],
          [source[135], "February · B of the 104th"],
          [source[136], "April · D of the 106th"],
          [source[138], "Troop histories"]
        ]
      },
      "artillery": {
        name: "52nd Field Artillery Brigade",
        origin: "6th Division Artillery",
        stages: [
          {symbol: "NY.48.art.bde..6", year: "1916–17", title: "6th Division Artillery", sub: "McAllen · Brigade headquarters", ref: source[44]},
          {symbol: "@artillery", year: "1917–18", title: "52nd Field Artillery Brigade", sub: "Three regiments and a mortar battery", ref: source[0]},
          {symbol: "NY.48.art.bde.52.27", year: "1927 register", title: "52nd Brigade", sub: "104th and 105th Field Artillery", ref: source[44]}
        ],
        body: [
          ["1916–17", "The brigade headquarters formed at McAllen with the 1st, 2nd and 3rd New York Field Artillery. It entered federal service on 27 July 1917 and received its new number at Camp Wadsworth."],
          ["1918", "The 104th and 105th used 75 mm guns. The 106th used 155 mm howitzers. The brigade and 102nd Ammunition Train served with other formations, including the American 33rd and 79th Divisions. British and Australian guns supported the 27th’s infantry."],
          ["1919–27", "The artillery rejoined the division for the return journey. After demobilization, the state register lists the reconstituted 52nd with two artillery regiments and the 102nd Ammunition Train."]
        ],
        rows: [],
        links: [
          [source[44], "Artillery brigade HQ"],
          [source[0], "Artillery regiments"],
          [source[139], "Army order of battle"],
          [source[2], "Division campaigns"]
        ]
      },
      "104-fa": {
        name: "104th Field Artillery",
        origin: "1st New York Field Artillery",
        stages: [
          {symbol: "NY.36.art.co.K.1", year: "1867", title: "Battery K", sub: "1st New York Artillery", ref: source[140]},
          {symbol: "NY.48.art.reg.1", year: "1912–17", title: "1st Field Artillery", sub: "New York City · Broadway HQ", ref: source[140]},
          {symbol: "@104-fa", year: "1917–18", title: "104th Field Artillery", sub: "52nd Brigade · 75 mm guns", ref: source[0]},
          {symbol: "NY.50.art.bn.1.258", year: "Museum successor", title: "1st Battalion, 258th Field Artillery", sub: "Jamaica · Queens", ref: source[3]}
        ],
        body: [
          ["1867–1913", "Battery K survived the dissolution of its regiment as a separate battery. It became the 1st Battery in 1881 and expanded into Batteries D, E and F of the 2nd Battalion in 1911. The regiment formed in 1912 and exchanged batteries with the 2nd Field Artillery."],
          ["1916–18", "The regiment served on the Texas border and entered federal service again on 9 July 1917. A detachment of the 12th New York Infantry augmented the new 104th."],
          ["After the war", "The state rebuilt the 104th around the 1st Field Artillery. The 1927 register lists a new Battery B in Binghamton, distinct from the wartime New York City battery. The museum links both the 104th and 105th to the 258th."]
        ],
        caption: "The left column identifies an earlier battery or contributing unit. The middle shows the New York battery before federal renumbering. Select the battery at right for its wartime gun diagram.",
        rows: [
          {
            id: "1-104-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.46.art.co.A", year: "1911", title: "Syracuse battery", sub: "Syracuse", ref: source[140]},
                {symbol: "NY.48.art.co.A.1", year: "1916–17", title: "Battery A · 1st NY", sub: "Syracuse", ref: source[140]}
              ],
            history: "After service as E of the 2nd Field Artillery, the Syracuse battery joined the 1st as Battery A in May 1913.",
            info: description["1-104-fa-a"],
            ref: source[140]
          },
          {
            id: "1-104-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.48.art.co.B.1", year: "May 1913", title: "New Battery B", sub: "New York City", ref: source[140]},
                {symbol: "NY.48.art.co.B.1", year: "1916–17", title: "Battery B · 1st NY", sub: "New York City", ref: source[140]}
              ],
            history: "The 1913 order created this B while moving Syracuse’s E into A.",
            info: description["1-104-fa-a"],
            ref: source[140]
          },
          {
            id: "1-104-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.37.art.co..28", year: "1870", title: "28th Brigade battery", sub: "Binghamton", ref: source[140]},
                {symbol: "NY.48.art.co.C.1", year: "1916–17", title: "Battery C · 1st NY", sub: "Binghamton", ref: source[140]}
              ],
            history: "Formed on 15 September 1870. The 6th Battery designation followed in 1881. It became Battery C in 1911.",
            info: description["1-104-fa-a"],
            ref: source[140]
          },
          {
            id: "2-104-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.36.art.co.K.1", year: "1867", title: "Battery K", sub: "New York City", ref: source[140]},
                {symbol: "NY.48.art.co.D.1", year: "1916–17", title: "Battery D · 1st NY", sub: "New York City", ref: source[140]}
              ],
            history: "The old 1st Battery expanded on 30 August 1911. Battery D formed part of the new 2nd Battalion.",
            info: description["1-104-fa-a"],
            ref: source[140]
          },
          {
            id: "2-104-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.36.art.co.K.1", year: "1867", title: "Battery K", sub: "New York City", ref: source[140]},
                {symbol: "NY.48.art.co.E.1", year: "1916–17", title: "Battery E · 1st NY", sub: "New York City", ref: source[140]}
              ],
            history: "The old 1st Battery expanded on 30 August 1911. Battery E formed part of the new 2nd Battalion.",
            info: description["1-104-fa-a"],
            ref: source[140]
          },
          {
            id: "2-104-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.36.art.co.K.1", year: "1867", title: "Battery K", sub: "New York City", ref: source[140]},
                {symbol: "NY.48.art.co.F.1", year: "1916–17", title: "Battery F · 1st NY", sub: "New York City", ref: source[140]}
              ],
            history: "The old 1st Battery expanded on 30 August 1911. Battery F formed part of the new 2nd Battalion.",
            info: description["1-104-fa-a"],
            ref: source[140]
          },
          {
            id: "104-fa-hq",
            label: "HQ Company",
            station: "Headquarters",
            group: "Regimental companies",
            stages: [
                {symbol: "NY.48.art.co.HQ.1", year: "New York regiment", title: "1st Field Artillery", sub: "New York City · Regimental HQ", ref: source[140]}
              ],
            history: "The 1917 state register records federal recognition of headquarters in June 1916.",
            info: description["104-fa-hq"],
            ref: source[140]
          },
          {
            id: "104-fa-supply",
            label: "Supply Company",
            station: "Supply",
            group: "Regimental companies",
            stages: [
                {symbol: "NY.48.art.co.S.1", year: "New York regiment", title: "1st Field Artillery", sub: "New York City · Regimental HQ", ref: source[140]}
              ],
            history: "The supply company supported both the regimental staff and the firing battalions. The source identifies the parent regiment.",
            info: description["104-fa-supply"],
            ref: source[140]
          }
        ],
        links: [
          [source[140], "Battery origins and transfers"],
          [source[141], "Border account"],
          [source[142], "Postwar 104th"],
          [source[0], "Personnel sources"],
          [source[3], "Museum successor index"],
          [source[9], "New York unit directory"]
        ]
      },
      "105-fa": {
        name: "105th Field Artillery",
        origin: "2nd New York Field Artillery",
        stages: [
          {symbol: "NY.24.art.co", year: "1833", title: "Washington Gray Troop", sub: "Horse artillery · Battery D branch", ref: source[143]},
          {symbol: "NY.48.art.reg.2", year: "1912–17", title: "2nd Field Artillery", sub: "Brooklyn and the Bronx", ref: source[144]},
          {symbol: "@105-fa", year: "1917–18", title: "105th Field Artillery", sub: "52nd Brigade · 75 mm guns", ref: source[0]},
          {symbol: "NY.50.art.bn.1.258", year: "Museum successor", title: "1st Battalion, 258th Field Artillery", sub: "Jamaica · Queens", ref: source[3]}
        ],
        body: [
          ["1908–13", "The 1st Field Artillery Battalion drew on three separate batteries in 1908. It became the 2nd Regiment in 1912, briefly reverted to a battalion and expanded again in 1913. The original Syracuse E transferred to the 1st as A."],
          ["1916–18", "The 2nd went to the Texas border in 1916. In July 1917 it reentered federal service. Men from the 14th New York Infantry joined the regiment at Wadsworth."],
          ["After the war", "The regiment demobilized at Camp Upton in April 1919. The state’s 2nd resumed the 105th designation in 1921. The 2nd Battalion became the 105th Field Artillery Battalion in 1942."]
        ],
        caption: "The left column identifies an earlier battery or contributing unit. The middle shows the New York battery before federal renumbering. Select the battery at right for its wartime gun diagram.",
        rows: [
          {
            id: "1-105-fa-a",
            label: "Battery A",
            station: "75 mm guns",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.48.art.co.A.2", year: "1913", title: "Battery A", sub: "Brooklyn", ref: source[144]},
                {symbol: "NY.48.art.co.A.2", year: "1916–17", title: "Battery A · 2nd NY", sub: "Brooklyn", ref: source[144]}
              ],
            history: "The regiment’s 1913 expansion established this battery.",
            info: description["1-104-fa-a"],
            ref: source[144]
          },
          {
            id: "1-105-fa-b",
            label: "Battery B",
            station: "75 mm guns",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.35.art.co.A.1", year: "1864", title: "A · 1st Light Artillery Bn", sub: "Brooklyn", ref: source[144]},
                {symbol: "NY.48.art.co.B.2", year: "1916–17", title: "Battery B · 2nd NY", sub: "Brooklyn", ref: source[144]}
              ],
            history: "The company organized in 1864 and became the 3rd Battery in 1882.",
            info: description["1-104-fa-a"],
            ref: source[144]
          },
          {
            id: "1-105-fa-c",
            label: "Battery C",
            station: "75 mm guns",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.48.art.co.C.2", year: "1913", title: "Battery C", sub: "Brooklyn", ref: source[144]},
                {symbol: "NY.48.art.co.C.2", year: "1916–17", title: "Battery C · 2nd NY", sub: "Brooklyn", ref: source[144]}
              ],
            history: "The regiment’s 1913 expansion established this battery.",
            info: description["1-104-fa-a"],
            ref: source[144]
          },
          {
            id: "2-105-fa-d",
            label: "Battery D",
            station: "75 mm guns",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.24.art.co", year: "1833", title: "Washington Gray Troop", sub: "Bronx", ref: source[144]},
                {symbol: "NY.48.art.co.D.2", year: "1916–17", title: "Battery D · 2nd NY", sub: "Bronx", ref: source[144]}
              ],
            history: "From horse artillery to I of the 8th Regiment, cavalry and then Battery E, the unit became the 2nd Battery in 1881, then A of the 1st Battalion and finally D of the 2nd Regiment.",
            info: description["1-104-fa-a"],
            ref: source[144]
          },
          {
            id: "2-105-fa-e",
            label: "Battery E",
            station: "75 mm guns",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.48.art.co.E.2", year: "1913", title: "Battery E", sub: "Bronx", ref: source[144]},
                {symbol: "NY.48.art.co.E.2", year: "1916–17", title: "Battery E · 2nd NY", sub: "Bronx", ref: source[144]}
              ],
            history: "After Syracuse’s E moved to the 1st, New York authorized a replacement E in the Bronx.",
            info: description["1-104-fa-a"],
            ref: source[144]
          },
          {
            id: "2-105-fa-f",
            label: "Battery F",
            station: "75 mm guns",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.48.art.co.F.2", year: "1913", title: "Battery F", sub: "Bronx", ref: source[144]},
                {symbol: "NY.48.art.co.F.2", year: "1916–17", title: "Battery F · 2nd NY", sub: "Bronx", ref: source[144]}
              ],
            history: "The regiment’s 1913 expansion established this battery.",
            info: description["1-104-fa-a"],
            ref: source[144]
          },
          {
            id: "105-fa-hq",
            label: "HQ Company",
            station: "Headquarters",
            group: "Regimental companies",
            stages: [
                {symbol: "NY.48.art.co.HQ.2", year: "New York regiment", title: "2nd Field Artillery", sub: "Brooklyn · Regimental HQ", ref: source[144]}
              ],
            history: "The state organized both headquarters and supply companies on 24 July 1916.",
            info: description["104-fa-hq"],
            ref: source[144]
          },
          {
            id: "105-fa-supply",
            label: "Supply Company",
            station: "Supply",
            group: "Regimental companies",
            stages: [
                {symbol: "NY.48.art.co.S.2", year: "New York regiment", title: "2nd Field Artillery", sub: "Brooklyn · Regimental HQ", ref: source[144]}
              ],
            history: "The state organized both headquarters and supply companies on 24 July 1916.",
            info: description["104-fa-supply"],
            ref: source[144]
          }
        ],
        links: [
          [source[144], "1917 register · batteries"],
          [source[143], "Washington Gray Troop"],
          [source[145], "Regimental battery history"],
          [source[0], "Personnel sources"],
          [source[146], "Army field artillery lineage"],
          [source[3], "Museum successor index"],
          [source[9], "New York unit directory"]
        ]
      },
      "106-fa": {
        name: "106th Field Artillery",
        origin: "3rd New York Field Artillery",
        stages: [
          {symbol: "NY.30.inf.reg.65", year: "1848", title: "65th New York Infantry", sub: "Buffalo", ref: source[147]},
          {symbol: "NY.48.art.reg.3", year: "July 1916", title: "3rd Field Artillery", sub: "4.7-inch howitzers", ref: source[147]},
          {symbol: "@106-fa", year: "1917–18", title: "106th Field Artillery", sub: "52nd Brigade · 155 mm howitzers", ref: source[0]},
          {symbol: "NY.50.cav.bn.2.101", year: "Museum successor", title: "2nd Squadron, 101st Cavalry", sub: "Niagara Falls", ref: source[3]}
        ],
        body: [
          ["1898–1916", "The Buffalo regiment served as the 65th New York Volunteers in 1898. General Orders No. 22 of 11 July 1916 converted the infantry into two artillery battalions. The regiment took 4.7-inch howitzers to the border."],
          ["1917–18", "Detachments of the 1st, 71st and 74th New York Infantry augmented the new regiment. Six batteries served in three battalions of 155 mm howitzers."],
          ["Battery E", "The state printed C twice in its conversion list. Capt. Nelson True Barrett appears with Company I in 1913 and Battery E in 1916. His record supports an individual connection. The company assignment remains uncertain."]
        ],
        caption: "The left column identifies an earlier battery or contributing unit. The middle shows the New York battery before federal renumbering. Select the battery at right for its wartime gun diagram.",
        rows: [
          {
            id: "1-106-fa-a",
            label: "Battery A",
            station: "155 mm howitzers",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.48.inf.co.L.65", year: "1916", title: "Companies L and M", sub: "Buffalo", ref: source[147]},
                {symbol: "NY.48.art.co.A.3", year: "1916–17", title: "Battery A · 3rd NY", sub: "Buffalo", ref: source[147]}
              ],
            history: "The 65th Infantry combined Companies L and M to form Battery A of the 3rd New York Field Artillery.",
            info: description["1-106-fa-a"],
            ref: source[147]
          },
          {
            id: "1-106-fa-b",
            label: "Battery B",
            station: "155 mm howitzers",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.48.inf.co.A.65", year: "1916", title: "Companies A and F", sub: "Buffalo", ref: source[147]},
                {symbol: "NY.48.art.co.B.3", year: "1916–17", title: "Battery B · 3rd NY", sub: "Buffalo", ref: source[147]}
              ],
            history: "The 65th Infantry combined Companies A and F to form Battery B of the 3rd New York Field Artillery.",
            info: description["1-106-fa-a"],
            ref: source[147]
          },
          {
            id: "2-106-fa-c",
            label: "Battery C",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.48.inf.co.H.65", year: "1916", title: "Companies H and K", sub: "Buffalo", ref: source[147]},
                {symbol: "NY.48.art.co.C.3", year: "1916–17", title: "Battery C · 3rd NY", sub: "Buffalo", ref: source[147]}
              ],
            history: "The 65th Infantry combined Companies H and K to form Battery C of the 3rd New York Field Artillery.",
            info: description["1-106-fa-a"],
            ref: source[147]
          },
          {
            id: "2-106-fa-d",
            label: "Battery D",
            station: "155 mm howitzers",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.48.inf.co.C.65", year: "1916", title: "Companies C and D", sub: "Buffalo", ref: source[147]},
                {symbol: "NY.48.art.co.D.3", year: "1916–17", title: "Battery D · 3rd NY", sub: "Buffalo", ref: source[147]}
              ],
            history: "The 65th Infantry combined Companies C and D to form Battery D of the 3rd New York Field Artillery.",
            info: description["1-106-fa-a"],
            ref: source[147]
          },
          {
            id: "3-106-fa-e",
            label: "Battery E",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            stages: [
                {symbol: "NY.48.inf.co.I.65", year: "1916", title: "Company I · Capt. Barrett", sub: "Personnel link only", ref: source[148]},
                {symbol: "NY.48.art.co.E.3", year: "1916–17", title: "Battery E · 3rd NY", sub: "Buffalo", ref: source[148]}
              ],
            history: "Personnel evidence only. The official conversion table duplicates Battery C and omits E.",
            info: description["1-106-fa-a"],
            ref: source[147]
          },
          {
            id: "3-106-fa-f",
            label: "Battery F",
            station: "155 mm howitzers",
            group: "3rd Battalion",
            stages: [
                {symbol: "NY.48.inf.co.B.65", year: "1916", title: "Companies B and G", sub: "Buffalo", ref: source[147]},
                {symbol: "NY.48.art.co.F.3", year: "1916–17", title: "Battery F · 3rd NY", sub: "Buffalo", ref: source[147]}
              ],
            history: "The 65th Infantry combined Companies B and G to form Battery F of the 3rd New York Field Artillery.",
            info: description["1-106-fa-a"],
            ref: source[147]
          },
          {
            id: "106-fa-hq",
            label: "HQ Company",
            station: "Headquarters",
            group: "Regimental companies",
            stages: [
                {symbol: "NY.48.art.co.HQ.3", year: "New York regiment", title: "3rd Field Artillery", sub: "Buffalo · Regimental HQ", ref: source[147]}
              ],
            history: "The 1917 state register records federal recognition of headquarters in September 1916.",
            info: description["104-fa-hq"],
            ref: source[147]
          },
          {
            id: "106-fa-supply",
            label: "Supply Company",
            station: "Supply",
            group: "Regimental companies",
            stages: [
                {symbol: "NY.48.art.co.S.3", year: "New York regiment", title: "3rd Field Artillery", sub: "Buffalo · Regimental HQ", ref: source[147]}
              ],
            history: "The supply company supported both the regimental staff and the firing battalions. The source identifies the parent regiment.",
            info: description["104-fa-supply"],
            ref: source[147]
          }
        ],
        links: [
          [source[147], "65th conversion table"],
          [source[149], "Border howitzers"],
          [source[148], "Barrett · Battery E"],
          [source[150], "Barrett · Company I"],
          [source[0], "Personnel sources"],
          [source[3], "Museum successor index"],
          [source[9], "New York unit directory"]
        ]
      },
      "102-mortar": {
        name: "102nd Trench Mortar Battery",
        origin: "Troop I, 1st New York Cavalry",
        stages: [
          {symbol: "NY.46.cav.co.I", year: "7 May 1912", title: "Troop I", sub: "Buffalo · New York", ref: source[138]},
          {symbol: "NY.48.cav.co.I.1", year: "1913–16", title: "Troop I", sub: "Buffalo · 1st Cavalry", ref: source[151]},
          {symbol: "@102-mortar", year: "1917–18", title: "102nd Trench Mortar Battery", sub: "52nd Field Artillery Brigade", ref: source[1]},
          {symbol: "NY.50.cav.bn.1.101", year: "Through 2006", title: "1st Squadron, 101st Cavalry", sub: "Museum association · Inactive", ref: source[3]}
        ],
        body: [
          ["1913–16", "Buffalo’s Troop I joined the reorganized 1st Cavalry. It performed duty at Depew in 1914 and mobilized for the Mexican border in 1916."],
          ["1917–18", "The division converted the troop to a trench mortar battery under Capt. Charles Pearson Jr. The state museum’s dedicated battery history and the division’s organization chart both identify Troop I as the source."],
          ["After the war", "Gen. DeWitt Clinton Falls traces Buffalo’s troop to its reconstitution as Troop E, 121st Cavalry. The state museum lists a later association with the 101st Cavalry."]
        ],
        rows: [
          {
            id: "102-mortar-battery",
            label: "Mortar Battery",
            station: "6-inch Newton mortars",
            group: "Organization diagram",
            stages: [],
            info: description["102-mortar-battery"],
            ref: source[151]
          }
        ],
        links: [
          [source[151], "Battery history"],
          [source[1], "Organization chart"],
          [source[137], "Cavalry transfers"],
          [source[3], "Museum successor index"],
          [source[138], "Buffalo troop history"]
        ]
      },
      "troop-title": {
        name: "Division troops",
        origin: "New York Division",
        stages: [
          {symbol: "NY.48.hq.div.6", year: "1916", title: "6th Division", sub: "Signals and engineers on the border", ref: source[40]},
          {symbol: "@troop-title", year: "1917–18", title: "Division troops", sub: "27th Division · Direct support", ref: source[1]}
        ],
        body: [
          ["1917–18", "The division controlled its headquarters troop, machine gun battalion, engineers and signal battalion directly. The headquarters troop also appears with division headquarters in this index. Each unit had a different source in the New York Guard."]
        ],
        rows: [],
        links: [
          [source[40], "1916 border stations"],
          [source[0], "Machine gun battalions"],
          [source[1], "Technical troops"],
          [source[41], "27th organization"]
        ]
      },
      "104-mg": {
        name: "104th Machine Gun Battalion",
        origin: "1st New York Cavalry",
        stages: [
          {symbol: "NY.38.sig.co.3", year: "1893", title: "3rd Signal Corps", sub: "Albany · Troop B branch", ref: source[137]},
          {symbol: "NY.48.cav.reg.1", year: "1913–17", title: "1st New York Cavalry", sub: "Statewide troops · Brooklyn HQ", ref: source[130]},
          {symbol: "@104-mg", year: "1917–18", title: "104th Machine Gun Battalion", sub: "Division troops · Two companies", ref: source[102]},
          {symbol: "NY.50.cav.bn.1.101", year: "Through 2006", title: "1st Squadron, 101st Cavalry", sub: "Museum association · Inactive", ref: source[3]}
        ],
        body: [
          ["1893–1914", "Albany’s signal unit became Troop B in 1902. Brooklyn’s Troop C formed in 1895 and grew into Squadron C in 1904. In 1913 the state rebuilt the 1st Cavalry around the former 2nd Cavalry. Avon supplied Troop M in 1914."],
          ["October 1917", "Troops A, B, C, D and M, the machine gun troop and portions of Troop F, headquarters and supply furnished men. The original battalion included more companies than the two shown on the 1918 board."],
          ["March 1918", "The 104th began with four companies. On 6 March the original A became D of the 105th, and men from B appear together in D of the 106th. The two brigade battalions now had four companies apiece. The 104th retained two."],
          ["After the war", "Veterans returned to New York cavalry units. The state museum associates the 104th with the 1st Squadron, 101st Cavalry, inactivated in 2006."]
        ],
        caption: "The division planned to motorize the 104th. Its diagrams show that plan. The winter and spring muster rolls identify the men behind the change of letters.",
        rows: [
          {
            id: "104-mg-a",
            label: "Company A",
            station: "Motorization planned",
            group: "Machine gun companies",
            stages: [
                {symbol: "NY.48.mg.co.C.104", year: "Winter 1917–18", title: "Company C", sub: "104th Machine Gun Battalion", ref: source[152]}
              ],
            history: "Vanderbilt, Cashin, Brodsky and McCormack appear in C and later in A. This connection follows the personnel on both rolls. The vehicle layout represents the proposed organization.",
            info: description["104-mg-a"],
            ref: source[153]
          },
          {
            id: "104-mg-b",
            label: "Company B",
            station: "Motorization planned",
            group: "Machine gun companies",
            stages: [
                {symbol: "NY.48.mg.co.D.104", year: "Winter 1917–18", title: "Company D", sub: "104th Machine Gun Battalion", ref: source[154]}
              ],
            history: "Capt. King, Lt. Black, Donald Armstrong and Julian Barrett appear in D and later in B. This connection follows the personnel on both rolls. The vehicle layout represents the proposed organization.",
            info: description["104-mg-a"],
            ref: source[155]
          }
        ],
        links: [
          [source[0], "Contributions to the three battalions"],
          [source[137], "Cavalry origins"],
          [source[130], "1917 cavalry register"],
          [source[3], "Museum successor index"],
          [source[9], "New York unit directory"],
          [source[102], "March transfer"],
          [source[43], "William F. Toole"],
          [source[156], "John F. Griffin"],
          [source[157], "Two companies in France"],
          [source[152], "Winter C"],
          [source[153], "Spring A"],
          [source[154], "Winter D"],
          [source[155], "Spring B"],
          [source[135], "Winter B"],
          [source[136], "Spring D · 106th"],
          [source[138], "Cavalry origins"]
        ]
      },
      "102-eng": {
        name: "102nd Engineers",
        origin: "22nd New York Engineers",
        stages: [
          {symbol: "NY.34.inf.reg.22", year: "1861", title: "22nd New York Infantry", sub: "New York City", ref: source[158]},
          {symbol: "NY.45.eng.reg.22", year: "1902", title: "22nd Engineers", sub: "Fort Washington Avenue", ref: source[159]},
          {symbol: "@102-eng", year: "1917–18", title: "102nd Engineers", sub: "Division troops", ref: source[1]},
          {symbol: "NY.48.eng.reg.102", year: "1921", title: "102nd Engineer Regiment", sub: "New York National Guard", ref: source[160]}
        ],
        body: [
          ["1861–1902", "The Linsey Blues, Federal Chasseurs and Union Greys helped form the 22nd. In 1898 it consolidated its own men into eight companies. The 13th New York provided D, F, L and M for that volunteer regiment. The state converted the 22nd to engineers in February 1902."],
          ["1914–16", "New York dissolved the old regimental structure in December 1914. The 1st Battalion had four pioneer companies, A–D. The 2nd had four pontoon companies, E–H. In September 1916 at McAllen, B and F disbanded. D became B, G became D and H became F."],
          ["1917–21", "Men from the 1st, 12th, 14th, 71st and 74th Infantry and the engineer train reinforced the six companies. The postwar 22nd received recognition in 1920 and the number 102 in 1921. The museum associates the regiment with Delaware’s 198th Signal Battalion. It gives no company transfers for that later link."]
        ],
        caption: "Read the original 1914 letter at left and its September 1916 replacement in the middle. The wartime diagram at right shows the six-company regiment.",
        rows: [
          {
            id: "1-102-eng-a",
            label: "Company A",
            station: "1st Battalion",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.48.eng.co.A.1", year: "1914–15", title: "Company A", sub: "Pioneer · 1st Battalion", ref: source[159]},
                {symbol: "NY.48.eng.co.A.22", year: "4 Sept 1916", title: "Company A", sub: "22nd Engineers · McAllen", ref: source[159]}
              ],
            history: "The company kept its letter during the September reorganization.",
            info: description["1-102-eng-a"],
            ref: source[159]
          },
          {
            id: "1-102-eng-b",
            label: "Company B",
            station: "1st Battalion",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.48.eng.co.D.1", year: "1914–15", title: "Company D", sub: "Pioneer · 1st Battalion", ref: source[159]},
                {symbol: "NY.48.eng.co.B.22", year: "4 Sept 1916", title: "Company B", sub: "22nd Engineers · McAllen", ref: source[159]}
              ],
            history: "The 6th Division changed pioneer Company D to Company B in the new 22nd Engineer Regiment.",
            info: description["1-102-eng-a"],
            ref: source[159]
          },
          {
            id: "1-102-eng-c",
            label: "Company C",
            station: "1st Battalion",
            group: "1st Battalion",
            stages: [
                {symbol: "NY.48.eng.co.C.1", year: "1914–15", title: "Company C", sub: "Pioneer · 1st Battalion", ref: source[159]},
                {symbol: "NY.48.eng.co.C.22", year: "4 Sept 1916", title: "Company C", sub: "22nd Engineers · McAllen", ref: source[159]}
              ],
            history: "The company kept its letter during the September reorganization.",
            info: description["1-102-eng-a"],
            ref: source[159]
          },
          {
            id: "2-102-eng-d",
            label: "Company D",
            station: "2nd Battalion",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.48.eng.co.G.2", year: "1914–15", title: "Company G", sub: "Pontoon · 2nd Battalion", ref: source[159]},
                {symbol: "NY.48.eng.co.D.22", year: "4 Sept 1916", title: "Company D", sub: "22nd Engineers · McAllen", ref: source[159]}
              ],
            history: "The 6th Division changed pontoon Company G to Company D in the new 22nd Engineer Regiment.",
            info: description["1-102-eng-a"],
            ref: source[159]
          },
          {
            id: "2-102-eng-e",
            label: "Company E",
            station: "2nd Battalion",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.48.eng.co.E.2", year: "1914–15", title: "Company E", sub: "Pontoon · 2nd Battalion", ref: source[159]},
                {symbol: "NY.48.eng.co.E.22", year: "4 Sept 1916", title: "Company E", sub: "22nd Engineers · McAllen", ref: source[159]}
              ],
            history: "The company kept its letter during the September reorganization.",
            info: description["1-102-eng-a"],
            ref: source[159]
          },
          {
            id: "2-102-eng-f",
            label: "Company F",
            station: "2nd Battalion",
            group: "2nd Battalion",
            stages: [
                {symbol: "NY.48.eng.co.H.2", year: "1914–15", title: "Company H", sub: "Pontoon · 2nd Battalion", ref: source[159]},
                {symbol: "NY.48.eng.co.F.22", year: "4 Sept 1916", title: "Company F", sub: "22nd Engineers · McAllen", ref: source[159]}
              ],
            history: "The 6th Division changed pontoon Company H to Company F in the new 22nd Engineer Regiment.",
            info: description["1-102-eng-a"],
            ref: source[159]
          }
        ],
        links: [
          [source[158], "22nd Regiment origins"],
          [source[161], "1898 volunteer companies"],
          [source[159], "The 1916 eight-to-six conversion"],
          [source[162], "McAllen service"],
          [source[1], "Reinforcements"],
          [source[160], "Interwar Army register"],
          [source[3], "Museum successor index"]
        ]
      },
      "102-sig": {
        name: "102nd Field Signal Battalion",
        origin: "1st New York Signal Battalion",
        stages: [
          {symbol: "NY.38.sig.co.1", year: "1888", title: "1st and 2nd Signal Corps", sub: "New York and Brooklyn", ref: source[163]},
          {symbol: "NY.48.sig.bn.1", year: "1914", title: "1st Signal Battalion", sub: "Companies A and B", ref: source[164]},
          {symbol: "@102-sig", year: "1917–18", title: "102nd Field Signal Battalion", sub: "Radio, wire and outposts", ref: source[163]},
          {symbol: "NY.50.sig.bn.101", year: "Later branch", title: "101st Signal Battalion", sub: "Yonkers · New York", ref: source[9]}
        ],
        body: [
          ["1888–1917", "The two brigade signal units served in the U.S. Volunteer Signal Corps in 1898. On 17 February 1914 the state made them A and B of its 1st Signal Battalion. Both deployed to McAllen. C joined in May 1917."],
          ["After the war", "Brooklyn’s Company B became the 27th Division Signal Company. The remaining New York elements furnished the 101st Signal Battalion. The current state directory places its headquarters in Yonkers."]
        ],
        rows: [
          {
            id: "102-sig-a",
            label: "Company A",
            station: "Radio",
            group: "Signal companies",
            stages: [
                {symbol: "NY.38.sig.co.1", year: "1888", title: "1st Signal Corps", sub: "1st Brigade", ref: source[163]},
                {symbol: "NY.48.sig.co.A.1", year: "1914–17", title: "Company A · 1st Bn", sub: "104 East 34th Street · NYC", ref: source[163]}
              ],
            history: "A handled wireless communication on the border.",
            info: description["102-sig-a"],
            ref: source[163]
          },
          {
            id: "102-sig-b",
            label: "Company B",
            station: "Wire",
            group: "Signal companies",
            stages: [
                {symbol: "NY.38.sig.co.2", year: "1888", title: "2nd Signal Corps", sub: "2nd Brigade", ref: source[163]},
                {symbol: "NY.48.sig.co.B.1", year: "1914–17", title: "Company B · 1st Bn", sub: "801 Dean Street · Brooklyn", ref: source[163]}
              ],
            history: "B operated wire communications. Its postwar organization became the division signal company.",
            info: description["102-sig-b"],
            ref: source[163]
          },
          {
            id: "102-sig-c",
            label: "Company C",
            station: "Outpost",
            group: "Signal companies",
            stages: [
                {symbol: "NY.48.sig.co.C", year: "25 May 1917", title: "New Company C", sub: "New York City", ref: source[163]},
                {symbol: "NY.48.sig.co.C.1", year: "1917", title: "Company C · 1st Bn", sub: "104 East 34th Street · NYC", ref: source[163]}
              ],
            history: "C joined the battalion after its return from Texas. The wartime table assigns C to outpost communications.",
            info: description["102-sig-c"],
            ref: source[163]
          }
        ],
        links: [
          [source[163], "Signal lineage"],
          [source[164], "Three companies in 1917"],
          [source[165], "Radio and wire on the border"],
          [source[166], "Division Signal Company"],
          [source[3], "Museum successor index"],
          [source[9], "New York unit directory"]
        ]
      },
      "trains": {
        name: "Division trains",
        origin: "New York Division trains",
        stages: [
          {symbol: "NY.48.wagon.unit..6", year: "1916", title: "Division Supply Train", sub: "McAllen · Motor transport", ref: source[98]},
          {symbol: "NY.48.hq.unit..NY", year: "1917", title: "Trains and Military Police", sub: "New York Division", ref: source[167]},
          {symbol: "@trains", year: "1917–18", title: "Division trains", sub: "27th Division", ref: source[1]}
        ],
        body: [
          ["1917", "Col. Charles Hine’s train headquarters coordinated supplies, ammunition, engineers and medical transport. New York’s division trains assembled at the former 8th Regiment armory at 94th Street and Park Avenue."],
          ["1918", "Separate missions took the supply trucks to Brest and the ammunition train to other divisions. The headquarters shed its policing duties in October. Select a train below for its companies."],
          ["Postwar", "The state used familiar numbers for new formations. For example, the interwar 27th Division Train came from Brooklyn’s 47th Infantry. The state's 1921 ammunition train had its own White Plains history."]
        ],
        rows: [],
        links: [
          [source[167], "New York Division trains in 1917"],
          [source[1], "Division organization"],
          [source[168], "1919 return accounts"],
          [source[169], "Quartermaster train"],
          [source[170], "Ammunition train"]
        ]
      },
      "102-mp": {
        name: "102nd Train HQ and Military Police",
        origin: "New York Trains and Military Police",
        stages: [
          {symbol: "NY.48.mp.co..6", year: "1916", title: "Border military police", sub: "McAllen · Division duties", ref: source[98]},
          {symbol: "NY.48.mp.unit..NY", year: "July 1917", title: "Train HQ and MP", sub: "New York City", ref: source[171]},
          {symbol: "@102-mp", year: "1917–18", title: "102nd Train HQ and Military Police", sub: "Two companies", ref: source[168]},
          {symbol: "NY.48.mp.co.27", year: "1918–19", title: "27th MP Company", sub: "Separate return listing", ref: source[172]}
        ],
        body: [
          ["1916–17", "New York set up military policing on the border in July 1916. A year later the state listed a train headquarters and two mounted infantry companies for police duties. A 12th Infantry detachment reinforced the new organization."],
          ["1918", "Train headquarters arrived in France in May. It administered the military police until October. Afterward the commander of trains oversaw horse transport and inspections. The return roster lists the 27th Military Police Company separately."],
          ["Postwar", "New York raised the interwar 27th Military Police Company using a different line from G of the 10th Infantry."]
        ],
        rows: [
          {
            id: "102-mp-1",
            label: "1st MP Company",
            station: "Mounted infantry",
            group: "Military police",
            stages: [
                {symbol: "NY.48.mp.co.1", year: "July 1917", title: "1st MP Company", sub: "New York City", ref: source[171]}
              ],
            history: "The 1917 state register lists both companies. The 1918 chart depicts their authorized military police role.",
            info: description["102-mp-1"],
            ref: source[171]
          },
          {
            id: "102-mp-2",
            label: "2nd MP Company",
            station: "Mounted infantry",
            group: "Military police",
            stages: [
                {symbol: "NY.48.mp.co.2", year: "July 1917", title: "2nd MP Company", sub: "New York City", ref: source[171]}
              ],
            history: "The 1917 state register lists both companies. The 1918 chart depicts their authorized military police role.",
            info: description["102-mp-1"],
            ref: source[171]
          }
        ],
        links: [
          [source[167], "New York Division trains in 1917"],
          [source[1], "Division organization"],
          [source[98], "Border police duties"],
          [source[171], "Two MP companies"],
          [source[168], "Train headquarters in France"],
          [source[172], "Return roster"],
          [source[173], "Postwar police"]
        ]
      },
      "102-ammo": {
        name: "102nd Ammunition Train",
        origin: "New York Ammunition Train",
        stages: [
          {symbol: "NY.48.ammo.unit..NY", year: "1917", title: "NY Ammunition Train", sub: "New York City and Syracuse", ref: source[174]},
          {symbol: "@102-ammo", year: "1917–18", title: "102nd Ammunition Train", sub: "Motor and horse battalions", ref: source[1]},
          {symbol: "NY.48.ammo.unit.102", year: "1918", title: "Ammunition support", sub: "33rd and 79th Divisions", ref: source[175]}
        ],
        body: [
          ["1917", "New York listed headquarters and Artillery Section truck companies 7–12 in New York City. The Small Arms Section was at Syracuse. The 1st Cavalry and 12th Infantry contributed detachments. The records do not match these earlier numbered companies to individual wartime letters."],
          ["1918", "Companies A–D furnished the motor battalion. Companies E and F never received the horses and caissons drawn on the organization diagrams. They worked ammunition dumps and loading details. G received mules and wagons."],
          ["1921", "The new 102nd Ammunition Train came from a White Plains unit that began as Company L of the 10th Infantry in 1907. Its shared number alone cannot establish wartime continuity."]
        ],
        caption: "The diagrams show the 1918 table. E and F worked on foot in France.",
        rows: [
          {
            id: "102-ammo-a",
            label: "Company A",
            station: "Motor battalion",
            group: "Motor battalion",
            stages: [],
            history: "The motor battalion carried ammunition by truck. The earlier numbered truck companies cannot be matched individually to A–D.",
            info: description["102-ammo-a"],
            ref: source[175]
          },
          {
            id: "102-ammo-b",
            label: "Company B",
            station: "Motor battalion",
            group: "Motor battalion",
            stages: [],
            history: "The motor battalion carried ammunition by truck. The earlier numbered truck companies cannot be matched individually to A–D.",
            info: description["102-ammo-a"],
            ref: source[175]
          },
          {
            id: "102-ammo-c",
            label: "Company C",
            station: "Motor battalion",
            group: "Motor battalion",
            stages: [],
            history: "The motor battalion carried ammunition by truck. The earlier numbered truck companies cannot be matched individually to A–D.",
            info: description["102-ammo-a"],
            ref: source[175]
          },
          {
            id: "102-ammo-d",
            label: "Company D",
            station: "Motor battalion",
            group: "Motor battalion",
            stages: [],
            history: "The motor battalion carried ammunition by truck. The earlier numbered truck companies cannot be matched individually to A–D.",
            info: description["102-ammo-a"],
            ref: source[175]
          },
          {
            id: "102-ammo-e",
            label: "Company E",
            station: "Caissons authorized · served on foot",
            group: "Horse battalion",
            stages: [],
            history: "This is the authorized caisson layout. The company worked ammunition dumps and loading details without horses or caissons.",
            info: description["102-ammo-e"],
            ref: source[175]
          },
          {
            id: "102-ammo-f",
            label: "Company F",
            station: "Caissons authorized · served on foot",
            group: "Horse battalion",
            stages: [],
            history: "This is the authorized caisson layout. The company worked ammunition dumps and loading details without horses or caissons.",
            info: description["102-ammo-e"],
            ref: source[175]
          },
          {
            id: "102-ammo-g",
            label: "Company G",
            station: "Mules and wagons",
            group: "Horse battalion",
            stages: [],
            history: "G used mules and wagons to move supplies, including hand grenades.",
            info: description["102-ammo-g"],
            ref: source[175]
          }
        ],
        links: [
          [source[167], "New York Division trains in 1917"],
          [source[1], "Division organization"],
          [source[174], "Artillery and small arms sections"],
          [source[175], "Companies E, F and G in France"],
          [source[170], "The postwar White Plains unit"]
        ]
      },
      "102-supply": {
        name: "102nd Supply Train",
        origin: "New York Division Supply Train",
        stages: [
          {symbol: "NY.48.wagon.unit..6", year: "Sept 1916", title: "NY Supply Train", sub: "McAllen · Six truck companies", ref: source[98]},
          {symbol: "@102-supply", year: "1917–18", title: "102nd Supply Train", sub: "Six motor truck companies", ref: source[1]},
          {symbol: "NY.48.wagon.unit.102", year: "July 1918", title: "Port transport", sub: "Brest · France", ref: source[176]}
        ],
        body: [
          ["1916–17", "New York mustered the supply train on 20 September 1916. It entered federal service four days later. The division used six motor truck companies. A detachment from the 12th Infantry joined the wartime train."],
          ["1918", "The train arrived at Brest on 13 July. Drivers and mechanics ran the port’s motor transportation for three months, then rejoined the division. The armistice arrived before the train could support the division in combat."]
        ],
        caption: "The 1917 account identifies six companies collectively. Individual prewar letters and later successor units remain unverified.",
        rows: [
          {
            id: "102-supply-a",
            label: "Company A",
            station: "Motor transport",
            group: "Motor truck companies",
            stages: [],
            history: "The supply train handled port traffic in Brest. This diagram represents the authorized truck company.",
            info: description["102-supply-a"],
            ref: source[176]
          },
          {
            id: "102-supply-b",
            label: "Company B",
            station: "Motor transport",
            group: "Motor truck companies",
            stages: [],
            history: "The supply train handled port traffic in Brest. This diagram represents the authorized truck company.",
            info: description["102-supply-a"],
            ref: source[176]
          },
          {
            id: "102-supply-c",
            label: "Company C",
            station: "Motor transport",
            group: "Motor truck companies",
            stages: [],
            history: "The supply train handled port traffic in Brest. This diagram represents the authorized truck company.",
            info: description["102-supply-a"],
            ref: source[176]
          },
          {
            id: "102-supply-d",
            label: "Company D",
            station: "Motor transport",
            group: "Motor truck companies",
            stages: [],
            history: "The supply train handled port traffic in Brest. This diagram represents the authorized truck company.",
            info: description["102-supply-a"],
            ref: source[176]
          },
          {
            id: "102-supply-e",
            label: "Company E",
            station: "Motor transport",
            group: "Motor truck companies",
            stages: [],
            history: "The supply train handled port traffic in Brest. This diagram represents the authorized truck company.",
            info: description["102-supply-a"],
            ref: source[176]
          },
          {
            id: "102-supply-f",
            label: "Company F",
            station: "Motor transport",
            group: "Motor truck companies",
            stages: [],
            history: "The supply train handled port traffic in Brest. This diagram represents the authorized truck company.",
            info: description["102-supply-a"],
            ref: source[176]
          }
        ],
        links: [
          [source[167], "New York Division trains in 1917"],
          [source[1], "Division organization"],
          [source[177], "Supply train muster"],
          [source[98], "McAllen station"],
          [source[176], "The supply train at Brest"]
        ]
      },
      "102-eng-train": {
        name: "102nd Engineer Train",
        origin: "New York Engineer Train",
        stages: [
          {symbol: "NY.48.eng.unit..NY", year: "July 1917", title: "NY Engineer Train", sub: "Albany · Capt. David D. Mohler", ref: source[178]},
          {symbol: "@102-eng-train", year: "1917–18", title: "102nd Engineer Train", sub: "Capt. William F. S. Root", ref: source[1]}
        ],
        body: [
          ["1917", "The Albany organization included a pontoon section. It gained federal recognition in July and entered the federal draft on 5 August. A detachment went to the 102nd Engineers. The rest continued as the engineer train."],
          ["Function", "The train transported engineer tools and bridging equipment. The six field companies appear under the separate 102nd Engineers record."]
        ],
        rows: [
          {
            id: "102-eng-train-train",
            label: "Engineer Train",
            station: "Engineer transport",
            group: "Organization diagram",
            stages: [],
            info: description["102-eng-train-train"],
            ref: source[178]
          }
        ],
        links: [
          [source[167], "New York Division trains in 1917"],
          [source[1], "Division organization"],
          [source[178], "Engineer train and pontoon section"]
        ]
      },
      "102-san": {
        name: "102nd Sanitary Train",
        origin: "New York Sanitary Train",
        stages: [
          {symbol: "NY.45.med.co.1", year: "1906", title: "NY Field Hospital", sub: "First hospital branch · New York City", ref: source[179]},
          {symbol: "NY.48.med.unit..NY", year: "1917", title: "NY Sanitary Train", sub: "Four ambulance and four hospital units", ref: source[179]},
          {symbol: "@102-san", year: "1917–18", title: "102nd Sanitary Train", sub: "27th Division", ref: source[180]},
          {symbol: "NY.48.med.reg.102", year: "1921", title: "102nd Medical Regiment", sub: "Reorganized medical units", ref: source[181]}
        ],
        body: [
          ["1917", "New York sent four ambulance companies and four field hospitals to Camp Wadsworth. They took new federal numbers. Two Adjutant General reports agree that the 4th ambulance became the 105th and the 1st became the 108th. The state museum’s summary reverses those two."],
          ["1918", "Ambulance Companies 106 and 107 and Field Hospitals 105 and 106 stayed with division operations throughout. The others served on detached duty. All except Ambulance Company 105 had rejoined by October."],
          ["1919–21", "The train demobilized at Camp Upton in April 1919. The state reorganized its medical units as the 102nd Medical Regiment in 1921. Open a New York marker to see where each branch went."]
        ],
        caption: "Left to right, each row follows a New York unit from its home station through border service to its federal number. The types of transport illustrated for the two units numbered 108 are estimates.",
        rows: [
          {
            id: "102-san-amb-105",
            label: "Ambulance Co. 105",
            station: "102nd Sanitary Train",
            group: "Ambulance companies",
            stages: [
                {symbol: "NY.48.med.co.4", year: "10 Nov 1915", title: "4th Ambulance Co.", sub: "Syracuse", ref: source[179]},
                {symbol: "NY.48.med.co.4.6", year: "1916–17", title: "McAllen, Texas", sub: "6th Division · 4th NY", ref: source[179]}
              ],
            history: "New York continued this unit as the 105th Ambulance Company after the war.",
            info: description["102-san-amb-105"],
            ref: source[180]
          },
          {
            id: "102-san-amb-106",
            label: "Ambulance Co. 106",
            station: "102nd Sanitary Train",
            group: "Ambulance companies",
            stages: [
                {symbol: "NY.46.med.co.2", year: "20 Dec 1911", title: "2nd Ambulance Co.", sub: "Rochester", ref: source[179]},
                {symbol: "NY.48.med.co.2.6", year: "1916–17", title: "Pharr, Texas", sub: "6th Division · 2nd NY", ref: source[179]}
              ],
            history: "The state made this branch the 104th Sanitary Company. It became the 104th Collecting Company in 1924.",
            info: description["102-san-amb-105"],
            ref: source[180]
          },
          {
            id: "102-san-amb-107",
            label: "Ambulance Co. 107",
            station: "102nd Sanitary Train",
            group: "Ambulance companies",
            stages: [
                {symbol: "NY.48.med.co.3", year: "28 Jan 1913", title: "3rd Ambulance Co.", sub: "New York City", ref: source[179]},
                {symbol: "NY.48.med.co.3.6", year: "1916–17", title: "McAllen, Texas", sub: "6th Division · 3rd NY", ref: source[179]}
              ],
            history: "The 3rd supplied the postwar 104th Ambulance Company.",
            info: description["102-san-amb-105"],
            ref: source[180]
          },
          {
            id: "102-san-amb-108",
            label: "Ambulance Co. 108",
            station: "102nd Sanitary Train",
            group: "Ambulance companies",
            stages: [
                {symbol: "NY.46.med.co.1", year: "29 Nov 1911", title: "1st Ambulance Co.", sub: "Binghamton", ref: source[179]},
                {symbol: "NY.48.med.co.1.6", year: "1916–17", title: "Mission, Texas", sub: "6th Division · 1st NY", ref: source[179]}
              ],
            history: "The medical register records no continuation for the Binghamton 1st after the war.",
            info: description["102-san-amb-108"],
            ref: source[180]
          },
          {
            id: "102-hosp-fh-105",
            label: "Field Hospital 105",
            station: "102nd Sanitary Train",
            group: "Field hospitals",
            stages: [
                {symbol: "NY.45.med.co", year: "14 Mar 1906", title: "Field Hospital", sub: "New York City", ref: source[179]},
                {symbol: "NY.48.med.co.1.6", year: "1916–17", title: "McAllen, Texas", sub: "6th Division · 1st NY", ref: source[179]}
              ],
            history: "Numbered in 1911. It contributed the postwar medical supply and laboratory sections and veterinary company.",
            info: description["102-hosp-fh-105"],
            ref: source[180]
          },
          {
            id: "102-hosp-fh-106",
            label: "Field Hospital 106",
            station: "102nd Sanitary Train",
            group: "Field hospitals",
            stages: [
                {symbol: "NY.46.med.co.1", year: "10 Dec 1910", title: "1st Ambulance Co.", sub: "Albany", ref: source[179]},
                {symbol: "NY.48.med.co.2.6", year: "1916–17", title: "2nd Field Hospital", sub: "McAllen, Texas · 1916–17", ref: source[179]}
              ],
            history: "New York authorized an earlier 1st Ambulance Company in Albany and reorganized it as the 2nd Field Hospital in November 1911. It later became the 106th Hospital Company.",
            info: description["102-hosp-fh-105"],
            ref: source[180]
          },
          {
            id: "102-hosp-fh-107",
            label: "Field Hospital 107",
            station: "102nd Sanitary Train",
            group: "Field hospitals",
            stages: [
                {symbol: "NY.48.med.co.4", year: "22 Sept 1916", title: "4th Field Hospital", sub: "New York City", ref: source[179]},
                {symbol: "NY.48.med.co.4.6", year: "1916–17", title: "McAllen, Texas", sub: "6th Division · 4th NY", ref: source[179]}
              ],
            history: "The register places the wartime hospital on Fort Washington Avenue. The postwar register records no continuation.",
            info: description["102-hosp-fh-105"],
            ref: source[180]
          },
          {
            id: "102-hosp-fh-108",
            label: "Field Hospital 108",
            station: "102nd Sanitary Train",
            group: "Field hospitals",
            stages: [
                {symbol: "NY.48.med.co.3", year: "5 May 1916", title: "3rd Field Hospital", sub: "Brooklyn", ref: source[179]},
                {symbol: "NY.48.med.co.3.6", year: "1916–17", title: "McAllen, Texas", sub: "6th Division · 3rd NY", ref: source[179]}
              ],
            history: "The 3rd Field Hospital supplied the postwar 104th Hospital Company.",
            info: description["102-hosp-fh-108"],
            ref: source[180]
          }
        ],
        links: [
          [source[179], "Eight original stations"],
          [source[40], "1916 border stations"],
          [source[180], "1926 register · explicit renumbering"],
          [source[182], "1921 register · corroboration"],
          [source[183], "Operations in France"],
          [source[181], "Postwar organization"],
          [source[3], "Museum summary"]
        ]
      },
      "ord-shop": {
        name: "102nd Mobile Ordnance Repair Shop",
        origin: "Attached ordnance personnel",
        stages: [
          {symbol: "NY.48.eng.reg.102", year: "Personnel source", title: "102nd Engineers", sub: "Capt. Bobb’s earlier assignment", ref: source[184]},
          {symbol: "@ord-shop", year: "1918", title: "102nd Mobile Ordnance Repair Shop", sub: "Attached to the division trains", ref: source[185]}
        ],
        body: [
          ["Command", "A 1933 National Guardsman account traces Capt. Bobb from New York’s 22nd Regiment through the 102nd Engineers to command of the mobile repair shop in France. The left card follows the officer. No source assigns the whole shop an engineer lineage."],
          ["Equipment", "An AEF message described the shop’s equipment section awaiting its gear. The diagram represents the organization table."]
        ],
        rows: [
          {
            id: "ord-shop",
            label: "Mobile Ordnance Repair Shop",
            station: "Mobile repair section",
            group: "Organization diagram",
            stages: [],
            info: description["ord-shop"],
            ref: source[185]
          }
        ],
        links: [
          [source[184], "Capt. Bobb and the repair shop"],
          [source[186], "AEF equipment correspondence"],
          [source[185], "Repair shop organization"]
        ]
      },
    }
  };
})();
