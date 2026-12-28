// Pennsylvania home arrangements, 1776–1783. The state index supplies the county guide links.
(() => {
  "use strict";
  const guide = ["Pennsylvania State Archives · Enrollment and active duty", "https://www.pa.gov/agencies/phmc/pa-state-archives/research-online/research-guides/revolutionary-war-militia-overview"];
  const acts = [
    ["Pennsylvania militia law of 1777 · pp. 77–78", "https://www.palrb.gov/getfile.cfm?file=resources%2Fpreservation-project%2Fstatutesatlarge%2F17001799%2F1777%2F0%2Fact%2F0750.pdf&view=true#page=3"],
    ["Pennsylvania militia law of 1780 · pp. 146–149", "https://www.palrb.gov/getfile.cfm?file=resources%2Fpreservation-project%2Fstatutesatlarge%2F17001799%2F1780%2F0%2Fact%2F0902.pdf&view=true#page=3"]
  ];
  const heitman = ["F. B. Heitman · Historical Register, Pennsylvania Line, pp. 47–52", "https://www.suvcwmo.org/uploads/3/0/9/6/30960503/heitmans_historical_register_of_officers_of_the_continental_army.pdf#page=50"];
  const rolls = page => ["Pennsylvania Archives · Fifth Series, Vol. II, p. " + (page - 6),
    "https://tile.loc.gov/storage-services/public/gdcmassbookdig/musterrollsetc1700mont/musterrollsetc1700mont.pdf#page=" + page];
  const trenton = ["Ten Crucial Days · Trenton Ferry and Bristol, 25 December, pp. 5–6", "https://tencrucialdays.org/wp-content/uploads/2024/04/TCD-Order-of-Battle-1.pdf#page=5"];
  const wright = page => ["R. K. Wright Jr. · The Continental Army, p. " + page,
    "https://history.army.mil/portals/143/Images/Publications/catalog/60-4-1.pdf#page=" + (page + 20)];
  // Keys are state-index source number, arrangement year, battalion number (0 for artillery).
  // Each company lists number, district, captain(s), then optional officers or enrollment.
  const districts = {
    "84-1777-1": [[["Col.","William Parker"],["Lt. Col.","Charles Cessna"],["Major","Robert Culbertson"]], [
      ["1","","Thomas Buck",[["1st Lt.","Samuel Moore"],["2nd Lt.","John Moore"],["Ensign","Joshua Owens"]]],
      ["2","","Gideon Ritchey",[["1st Lt.","Edward Roose"],["2nd Lt.","James Dinsmore"],["Ensign","Henry Williams"]]],
      ["3","Brothers' Valley","Henry Rhoads",[["1st Lt.","Frederick Am---l"],["2nd Lt.","Jacob Glessnor"],["Ensign","Philip Cable"]]],
      ["4","Turkey Foot","William Black",[["1st Lt.","Oliver Drake"],["2nd Lt.","David Jones"],["Ensign","Henry Abrams"]]],
      ["5","Quemahoning","James Wells",[["1st Lt.","David Wright"],["2nd Lt.","Aaron Wright"],["Ensign","Solomon Adams"]]],
      ["6","Bedford Town","Richard Dunlap",[["1st Lt.","Cornelius McAuley"],["2nd Lt.","James Beatty"],["Ensign","Henry Ewalt"]]]
    ]],
    "84-1781-1": [[["Lt. Col.","Charles Cessna"],["Major","Andrew McCann"]], [
      ["1","Bethel Township","Henry Rush",[["Lt.","John Longstretch"],["Ensign","Jacob Shingletaker"]]],
      ["2","Providence Township","Thomas Davies",[["Lt.","James John"],["Ensign","Thomas Harrod"]]],
      ["3","Cumberland Valley","Evan Cessna",[["Lt.","Samuel Borland"],["Ensign","Dickey Berkshire"]]],
      ["4","Cumberland Valley","Samuel Paxton",[["Lt.","Mathew Kelly"],["Ensign","Richard Wood"]]],
      ["5","Air Township","Charles Taggart",[["Lt.","David Hunter"],["Ensign","John Rankin"]]],
      ["6","Providence Township, south of the Juniata with local exceptions","George Enslow",[["Lt.","unknown"],["Ensign","George Peck"]]],
      ["7","Colerain Township","Gideon Ritchey",[["Lt.","Edward Rose Wnsign Henry Williams"]]],
      ["8","Air and Bethel Townships","James McKenny",[["Lt.","Abednego Stephens"],["Ensign","Moses Graham"]]]
    ]],
    "84-1777-2": [[["Col.","George Ashman"],["Lt. Col.","Thomas Paxton"],["Major","Martin Longstrath"]], [
      ["1","","James Martin",[["1st Lt.","Campbell Lefevre"],["2nd Lt.","Isaac Lefevre"],["Ensign","Samuel Martin"]]],
      ["2","","Hugh Prather",[["1st Lt.","William Kelly"],["2nd Lt.","Thomas Morgan"],["Ensign","Joseph Cornelius"]]],
      ["3","","Thomas Blair",[["1st Lt.","Joseph Orbison"],["2nd Lt.","Robert Garner"],["Ensign","Robert Galbraith"]]],
      ["4","","John Hamilton",[["1st Lt.","Frederick Storts"],["2nd Lt.","Philip Longstreth"],["Ensign","Henry Lavary"]]],
      ["5","","James Gibson",[["1st Lt.","John Galloway"],["2nd Lt.","William Alexander"],["Ensign","David Hunter"]]],
      ["6","","Abraham Covalt",[["1st Lt.","Samuel McFadden"],["2nd Lt.","Henry Rush, Sr."],["Ensign","Bethuel Covalt"]]],
      ["7","","James Warford",[["1st Lt.","Jonathan Payne"],["2nd Lt.","Samuel Payne"],["Ensign","Joseph Coombs"]]],
      ["8","","Evan Shelby",[["1st Lt.","Azer Russ"],["2nd Lt.","Thomas Davy"],["Ensign","David Evans"]]]
    ]],
    "84-1781-2": [[["Lt. Col.","Hugh Davidson"],["Major","John Shaver"]], [
      ["1","Baree Township","John Spencer",[["Lt.","Edward Rickets"],["Ensign","Thomas Wolson"]]],
      ["2","Dublin Township","David Walker",[["Lt.","James Swagers"],["Ensign","Samuel Coyle"]]],
      ["3","Baree Township","John Dean",[["Lt.","John Swagers"],["Ensign","Samuel Coyle"]]],
      ["4","Huntington Township","John Thorlton",[["Lt.","Thomas Montgomery"],["Ensign","James Maginess"]]],
      ["5","Shirley Township","George Wilson",[["Lt.","John Morton"],["Ensign","George Gooshorn"]]],
      ["6","Providence Township","Jacob Gonow (Ganor)",[["Lt.","John Free"],["Ensign","Robert Criswell"]]],
      ["7","Lower District Barree Township","Gavin Cluggage",[["Lt.","William Byron"],["Ensign","Benjamin Brown"]]],
      ["8","Dublin Township","Thomas Blair",[["Lt.","Robert Gardner"],["Ensign","Nicholas Koons"]]]
    ]],
    "84-1777-3": [[["Col.","William McAlevt"],["Lt. Col.","Samuel Jack"],["Major","Andrew Devinney"]], [
      ["1","","William Simonton",[["1st Lt.","Jacob Laird"],["2nd Lt.","James Vansant"],["Ensign","John Vansant"]]],
      ["2","","John Thompson",[["1st Lt.","James Caldwell"],["2nd Lt.","Samuel Rhea"],["Ensign","James Crawford"]]],
      ["3","","Joshua Davis",[["1st Lt.","Morris Cain"],["2nd Lt.","Thomas Miller"],["Ensign","Jacob Shoub"]]],
      ["4","","John Shaver",[["1st Lt.","Thomas Willson"],["2nd Lt.","George Jackson"],["Ensign","William Enyart"]]],
      ["5","","Henry Black",[["1st Lt.","William Devinny"],["2nd Lt.","William Moore"],["Ensign","Andrew Jones"]]],
      ["6","","William Johnston",[["1st Lt.","Thomas Johnston"],["2nd Lt.","William Caldwell"],["Ensign","Robert Kirkpatrick"]]],
      ["7","","John Little",[["1st Lt.","John Willson"],["2nd Lt.","Alexander McCormick"],["Ensign","Alexander Ewing"]]],
      ["8","","Daniel Carpenter",[["1st Lt.","Francis Cluggage"],["2nd Lt.","Adam Thompson"],["Ensign","John Lewis"]]]
    ]],
    "84-1781-3": [[["Lt. Col.","Bernard Dougherty"],["Major","John Woods"]], [
      ["1","Turkey Foot Township","Oliver Drake"],
      ["2","Brothers Valley","Christopher Brigeley"],
      ["3","Brothers Valley?","George Hostadler"],
      ["4","","Samuel Moore"],
      ["5","Milford Township","Peter Ankeny"],
      ["6","Bedford Township","Solomon Adams"],
      ["7","","William McCall"],
      ["8","Brothers Valley?","Philip Cable"]
    ]],
    "85-1777-1": [[["Col.","Daniel Hunter"],["Col.","John Guldin (1779)"]], [
      ["1","Rockland Township","Matthias Wick · Christopher Folk (1778)"],
      ["2","Colebrookdale Township","Stephen Crumrine"],
      ["3","East District","Sebastian Lentz"],
      ["4","(West) Oley Township","George Focht"],
      ["5","West District","Jacob Hill"],
      ["6","Ruscomb Manor","Peter Wanner"],
      ["7","(East) Oley Township","Daniel Reiff"],
      ["8","Hereford Township","David Strause"]
    ]],
    "85-1780-5": [[["Lt. Col.","John Cunius"]], [
      ["1","Rockland Township","Abraham Keefer"],
      ["2","Colebrookdale Township","Henry Knouse"],
      ["3","East District","Anthony Shreader"],
      ["4","(West) Oley Township","Jacob Grisemer (Krismore) · John Stableton (1781) · Christoph Weigel"],
      ["5","West District","Jacob Hill · John Covrum (1781) · John Colter"],
      ["6","Ruscomb Manor","Henry Strauch"],
      ["7","(East) Oley Township","Daniel Leimbach (Linebach)"],
      ["8","Hereford Township","David Strause · John Miller · Christian Johnson (May 1781)"]
    ]],
    "85-1777-2": [[["Col.","Daniel Udree"]], [
      ["1","Long Swamp and Maxatawny","Charles Crouse"],
      ["2","Greenwich Township","Peter Smith"],
      ["3","Richmond Township","Jacob Rothermel (Rodearmel)"],
      ["4","Maxatawny Township","George Kemp"],
      ["5","Maxatawny Township","Casper Smeck"],
      ["6","Richmond Township","Michael Voyge"],
      ["7","Maiden Creek Township","Abraham Huy"],
      ["8","Long Swamp Township","Henry Egner · John Egnor (1778)"]
    ]],
    "85-1780-1": [[["Lt. Col.","Samuel Ely"]], [
      ["1","Long Swamp and Maxatawny","Charles Crouse"],
      ["2","Greenwich Township","Jacob Ladich"],
      ["3","Richmond Township","Jacob Rothermel (Rodearmel)"],
      ["4","Maxatawny Township","Jacob Mouser"],
      ["5","Maxatawny Township","George Beaver (Bieber)"],
      ["6","Richmond Township","Jacob Baldy"],
      ["7","Maiden Creek Township","Leonard Stone (Stein)"],
      ["8","Long Swamp Township","Valentine Houpt · Jacob Richstein"]
    ]],
    "85-1777-3": [[["Col.","Michael Lindemuth"]], [
      ["1","Brunswick Township","Jacob Wetstein"],
      ["2","Brunswick Township","Conrad Minich"],
      ["3","Bern Township","Jacob Shraedel (Shartel)"],
      ["4","Bern Township","Sebastian Emrich"],
      ["5","Bern Township","John Soder"],
      ["6","Windsor (South)","Jacob Schappell (Schabell)"],
      ["7","Windsor (North)","Daniel Will"],
      ["8","Albany Township","Ferdinand Ritter"]
    ]],
    "85-1780-4": [[["Lt. Col.","Michael Lindemuth"]], [
      ["1","Bern Township","Jacob Ftantz"],
      ["2","Brunswick Township","Jacob Wetstein"],
      ["3","Brunswick Township","Christian Balty"],
      ["4","Windsor (North)","Daniel Will"],
      ["5","Bern Township","Francis Umpenhacker (Umbehacker)"],
      ["6","Windsor (South)","Jacob Schappell (Schabell)"],
      ["7","Albany Township","Ferdinand Ritter"],
      ["8","Bern Township","Francis Umpenhacker (Umbehacker)"]
    ]],
    "85-1777-4": [[["Col.","Nicholas Lutz"]], [
      ["1","Reading","Conrad Geist"],
      ["2","Reading (Upper)","John Reuthmyer (Rightmyer) · Christian Crouse"],
      ["3","Alsace Township","Daniel DeTurk"],
      ["4","Reading (Middle)","Peter Nagle (Naugle)"],
      ["5","Cumru Township (Brecknock was also probably attached to one of these companies)","George Reehm (Rheim)"],
      ["6","Heidelberg (now Spring? Township)","Conrad Eckert"],
      ["7","Cumru Township (Brecknock was also probably attached to one of these companies)","Sebastian Miller"],
      ["8","Cumru Township (Brecknock was also probably attached to one of these companies)","Philip Creek (Krick, Kruck)"]
    ]],
    "85-1780-6": [[["Lt. Col.","Joseph Hiester"]], [
      ["1","Cumru Township (Brecknock was also probably attached to one of these companies)","Sebastian Miller"],
      ["2","Reading","Conrad Geist"],
      ["3","Heidelberg (now Spring? Township)","Conrad Eckert"],
      ["4","Alsace Township","Paul Feager"],
      ["4","Reading (Middle)","Peter Nagle (Naugle)"],
      ["6","Reading (Upper)","Charles Gobin"],
      ["7","Cumru Township (Brecknock was also probably attached to one of these companies)","George Reehm (Rhiem, Rheim)"],
      ["8","Cumru Township (Brecknock was also probably attached to one of these companies)","John Spohn · Jacob Myer (Moyer)"]
    ]],
    "85-1777-5": [[["Col.","Jacob Weaver"]], [
      ["1","Union Township","Thomas Parry · (James) McMurray · (Joseph) McMurray · George Oxx"],
      ["2","Robeson Township","William Lewis · John Harris"],
      ["3","Exeter Township","John Bishop"],
      ["4","Exeter Township","Adam Alstatt · Jacob Graul? · George Growk"],
      ["5","Amity Township","Jacob Rhoads · Joseph Sands"],
      ["6","Douglass Township","George Boocher · Samuel Sands"],
      ["7","Robeson (South) Township","Joseph Davis (Davies) · Peter Keim"],
      ["8","Caernarvon Township","David Morgan"]
    ]],
    "85-1780-3": [[["Lt. Col.","Jonathan Jones"],["Capt.","Edward Larkins (1782)"]], [
      ["1","Amity Township","David Weidner"],
      ["2","Robeson (South) Township","Thomas Hamilton"],
      ["3","Robeson Township","Adam Beard (Bard)"],
      ["4","Douglass Township","Michael Stophel (Stophlet) · Samuel Sands (1781)"],
      ["5","Exeter Township","George Graul · John Schneider (1781)"],
      ["6","Union Township","Charles Crouse"],
      ["7","Exeter Township","John Ludwig"],
      ["8","Caernarvon Township","David Morgan · Aron Rettew · John Robeson (Robinson) (1781) · Mathias Kalar (April 1782)"]
    ]],
    "85-1777-6": [[["Col.","Henry Spycker"]], [
      ["1","Tulpehocken Township","John Lesher"],
      ["2","Bethel Township","George Battorff"],
      ["3","Tulpehocken Township","Henry Shepler · Jacob Shepler"],
      ["4","Heidelberg Township","Conrad Weiser · Daniel Womelsdorf"],
      ["5","Pine Grove Township","Michael Bretz"],
      ["6","Tulpehocken Township","Henry Weaver · John Sheafer"],
      ["7","Bethel Township","(Jacob Kremer Henry) · John Folmer"],
      ["8","Heidelberg Township","Philip Filbert (Philbert)"]
    ]],
    "85-1780-2": [[["Lt. Col.","Henry Spycker"]], [
      ["1","Tulpehocken Township","Henry Shepler · Jon. Reegels? (1781) · John Rigel"],
      ["2","Heidelberg Township","Daniel Grove (Daniel Graeff)"],
      ["3","Tulpehocken Township","John Anspach"],
      ["4","Bethel Township","Michael Wolf"],
      ["5","Pine Grove Township","Jacob Ftantz"],
      ["6","Heidelberg Township","Philip Filbert (Philbert)"],
      ["7","Tulpehocken Township","John Sheffer · Conrad Shirman (1781)"],
      ["8","Bethel Township","John Fulmer (Folmer)"]
    ]],
    "86-1777-1": [[["Col.","Hugh Tomb"],["Lt. Col.","James McMasters"]], [
      ["1","Newtown","Robert Ramsey (resigned) · Thomas Huston (26 April 1779)"],
      ["2","Warminster Township","Joseph Hart"],
      ["3","Northampton Township","Abram Dubois"],
      ["4","Northampton Township","Gayen Adams"],
      ["5","Southampton and Warrick Townships","Zephaniah Lott"],
      ["6","Wrightstown","Ralph Williamson"],
      ["7","Upper Makefield Township","William Neely"],
      ["8","Upper Makefield and Warrington Townships","William McConkey"]
    ]],
    "86-1780-1": [[["Lt. Col.","James McMasters"]], [
      ["1","Newtown","Thomas Huston · William Carter · Daniel Hogland (Fall 1781)"],
      ["2","Northampton Township","Gayen Adams"],
      ["3","Warminster Township","Joseph Hart"],
      ["4","Wrightstown","Ralph Williamson"],
      ["5","Southampton and Warrick Townships","John Jamison"],
      ["6","Upper Makefield Township","William Neely · John Hunter (1 year?)"],
      ["7","Northampton Township","Leffert, Lefferts (Leffordson)"],
      ["8","Upper Makefield and Warrington Townships","William Walker"]
    ]],
    "86-1777-2": [[["Col.","Arthur Erwin"]], [
      ["1","Tinicum Township","Nicholas Patterson"],
      ["2","Hilltown, Eastern Division","Mathew Greer"],
      ["3","Plumstead Township","Robert Thorn"],
      ["4","Rockhill Township","Conrad (Cunrad) Stenger"],
      ["5","Bedminster Township","William McHenry"],
      ["6","Plumstead Township","Not Given"],
      ["7","Plumstead Township","William McCalla · Robert Gibson"],
      ["8","Hilltown, Southwest Division","Amos Thomas"]
    ]],
    "86-1780-2": [[["Lt. Col.","Robert Robinson"],["Lt. Col.","John Keller"]], [
      ["1","Tinicum Township, Haycock Township","Philip Stevers Manus Yost (elected 30 April 1781)"],
      ["2","Rockhill Township","Abraham Kachline"],
      ["3","Lower Milford Township, Newtown?","Elias (Rader) · Cuder (Kuter, Kooder) · Krister"],
      ["4","Nochimixen Township","Jacob Shoop (Shoup)"],
      ["6","Springfield Township","Christopher Wiegnor"],
      ["7","Richland Township","David Mellinger"],
      ["8","Durham Township","George Heinline"],
      ["8","Lower Milford Township","(Henry Huber?) · George Wickhart"]
    ]],
    "86-1777-3": [[["Col.","John Keller"]], [
      ["1","Haycock Township","Philip Steevers"],
      ["2","Nockomison Township","Jacob Shoop"],
      ["3","Richland Township","David Mellinger"],
      ["4","Richland Township","Jacob Burk"],
      ["5","Milford Township","George Wickert"],
      ["6","Springfield Township","Josiah Bryan"],
      ["7","Durham Township","George Heinlein"],
      ["8","Milford Township","George Harlocker"]
    ]],
    "86-1780-3": [[["Lt. Col.","William Roberts"],["Lt. Col.","Robert Robinson (1781)"]], [
      ["1","Tinicum Township","Nicholas Patterson · William Erwin"],
      ["2","Buckingham Township","John Thomas"],
      ["3","Bedminster Township","William McHenry"],
      ["4","Solebury Township","Paul Kester · Robert Lamming (Lammen)"],
      ["5","Hilltown (East)","Mathew Greir (Greer)"],
      ["6","Plumstead Township","Robert Gibson"],
      ["7","Hilltown (Southwest)","Nathan Evans"],
      ["8","New Britain Township","Henry Darrock · William Hynes"]
    ]],
    "86-1777-4": [[["Col.","William Roberts"]], [
      ["1","Upper New Britain Township","William Pugh"],
      ["2?","Buckingham Township","John Thomas"],
      ["3","Warrington Township","William Walker"],
      ["4","Solebury Township","Wm. Bennett · George Wall"],
      ["5","Salisbury Township","Henry Lott"],
      ["6","Warrick Township","William Ransey"],
      ["7","Lower New Britain Township","Henru Darrock"],
      ["?","","(William) Flack"]
    ]],
    "86-1780-4": [[["Lt. Col.","Joshua Anderson"]], [
      ["2","Lower Makefield Township","Richard Stillwell"],
      ["3","Bristol Boro","Edmund Nuth · Daniel Thompson"],
      ["4","Falls Township","Lambert Pitner"],
      ["6","Middletown","John Gregg"],
      ["6","Lower Middletown","Joseph White"],
      ["8","Bensalem Township, Wrightstown?","Isaac Osburn · John Harrison · Ralph Williamson?"],
      ["?","Bristol Township","Robert Patterson"]
    ]],
    "86-1777-5": [[["Col.","Joseph McIlvaine"],["Col.","Joseph Anderson (from 24 May 1779)"]], [
      ["1","Middletown","John Thomson · Joseph White"],
      ["2","","John Woods"],
      ["3","Bensalem Township","Jacob Vandegrift"],
      ["4","","John Lyne James Ledden (10 September 1779)"],
      ["5","","Abraham Brittin"],
      ["6","Lower Makefield Township","Joshua Anderson · Richard Stillwell (24 May 1779)"],
      ["7","Falls Township","Lambert Pitner"],
      ["8","Middletown","Thomas Miller · John Gregg (10 September 1779)"]
    ]],
    "87-1777-1": [[["Col.","John Hannum"]], [
      ["1","Birmingham Township","Edward Simonson · James Anderson (1778)"],
      ["2","East Bradford Township","John Underwood"],
      ["3","West Kennett Township","John Walter?"],
      ["4","New Garden Township","Samuel Miller (refused to serve)"],
      ["5","East Kennett Township","John Craig"],
      ["6","Pennsbury Township","William Craif"],
      ["7","Newlin Township","Robert Cowen"],
      ["8","West Bradford Township","Jacob Buffington"]
    ]],
    "87-1780-3": [[["Lt. Col.","John Hannum"]], [
      ["1","West Bradford Township","Thomas Carpenter"],
      ["2","Pennsbury Township","Joseph Mendenhall (1780-1782)"],
      ["3","New Garden Township","William Whitesides (appointed 1780-1782)"],
      ["4","Birmingham Township","Edward Simonson"],
      ["5","East Bradford Township","Peter Strud (Strode) (died 1781)"],
      ["6","West Kennett Township","John Craig"],
      ["6","East Kennett Township","John Craig (1780-1782)"],
      ["7","Newlin Township","Joseph Luckie (1780-1782)"]
    ]],
    "87-1777-2": [[["Col.","Evan Evans"]], [
      ["1","Londonderry Township","John Ramsey"],
      ["2","London Grove Township","Allen Cuningham"],
      ["3","West Nottingham Township","Ephraim Blackburn"],
      ["4","New London Township","John McKee"],
      ["5","East Nottingham Township","Joseph Gardner · John Bryan (1779)"],
      ["6","Lower Oxford Township","David Hays · James Fulton (1778)"],
      ["7","Upper Oxford Township","John Kinkaid · William Armstrong (1778)"],
      ["8","London Britain Township","Samuel Evans"]
    ]],
    "87-1780-5": [[["Lt. Col.","John McDowell"]], [
      ["1","West Nottingham Township","Ephraim Blackburn"],
      ["2","Upper Oxford Township","John Kinkaid"],
      ["3","London Britain Township","Robert Correy"],
      ["4","London Grove Township","Francis Williamson"],
      ["5","New London Township","David Corray"],
      ["6","Lower Oxford Township","David Hays"],
      ["7","Londonderry Township","David Crosby"],
      ["8","East Nottingham Township","John Bryan"]
    ]],
    "87-1777-3": [[["Col.","Caleb Davis"]], [
      ["1","Ridley Township","William Price"],
      ["2","Lower Darby Township","Jacob Rudolph"],
      ["3","Upper Darby Township","Boas Mattews"],
      ["4","Haverford Township","William Brookes"],
      ["5","Tinicum Township","Nicholas Deihle"],
      ["6","Springfield-Marple","Thomas Lewis"],
      ["7","Providence Township","William Maddock"],
      ["8","Newton-Marple","Hugh Jones?"]
    ]],
    "87-1780-6": [[["Lt. Col.","Caleb Davis"],["Lt. Col.","(George Pierce)"]], [
      ["1","Haverford Township","John Lindsay (1780-1782)"],
      ["2","Newton-Marple","Hugh Jones (1780) · John Quinn (1781-early 1782) · Hezekiah Camp (1782)"],
      ["3","Springfield-Marple","Curtis Lownes (1780-1782)"],
      ["4","Tinicum Township","Lewis Trimble (1780) · John Quandril (1781-1782"],
      ["5","Lower Darby Township","William Smith (1780-1781) ·",[["Lt.","Nathaniel Smith (1782)"]]],
      ["6","Providence Township","Jonathan Vernon (1780-1782)"],
      ["7","Ridley Township","William Price (1780)"],
      ["8","Upper Darby Township","William Kirk"]
    ]],
    "87-1777-4": [[["Col.","William Evans"]], [
      ["1","Upper Coventry Township","John Hiester"],
      ["2","Pikeland Township","George Irish (Eirig)"],
      ["3","","Thomas Wilson"],
      ["4","Pikeland Township","John Snider"],
      ["5","Vincent Township","Henry Barber"],
      ["6","","John McKee"],
      ["7","","William -----"],
      ["8","","Boylan (1779) · Griffith (1779) Michael Cypher (1779)"]
    ]],
    "87-1780-2": [[["Lt. Col.","Thomas Bull"]], [
      ["1","East Nantmeal Township","Abraham Beatty (1780-1782)"],
      ["2","East Nantmeal Township","Daniel Griffith (1780-1782) · Foulkirth (1783)"],
      ["3","Upper Coventry Township","James Carrell (1780) · John Cummings (1782)"],
      ["4","Lower Coventry Township","Benjamin Brumback (1780-1782) · John Shull (1782)"],
      ["5","Lower Vincent","Michael Holman"],
      ["6","Lower Pikeland Township","Andrew Snyder (1780-1782)"],
      ["7","West Vincent Township","James Barber"],
      ["8","Pikeland Township","George Eyry (1780-1782)"]
    ]],
    "87-1777-5": [[["Col.","Richard Thomas"],["Col.","John Bartholomew (1779)"]], [
      ["1","Radnor Township","Mordecai Morgan"],
      ["2","Willistown","Owen Brooks"],
      ["3","West Whiteland, North Goshen Township","Evan Anderson"],
      ["4","Tredyffrin Township","Jonathan Rowland"],
      ["5","East Whiteland Township","William Harris"],
      ["6","Charlestown","William Bodly · Sampson Thomas"],
      ["7","Easttown","Samuel Vanleer"],
      ["8","Goshen Township","Joseph Johnson"]
    ]],
    "87-1780-4": [[["Lt. Col.","John Bartholomew"]], [
      ["1","Willistown","John Harris (1780-1782)"],
      ["2","West Whiteland, North Goshen Township","Evan Anderson"],
      ["3","Goshen Township","Joseph Johnson (1780-1781) · Alexander Boggs (1782)"],
      ["4","East Whiteland Township","William Harris (1780-1782)"],
      ["5","Easttown","Israel Moore (1780-1781) · John Jenkins (1782)"],
      ["6","Tredyffrin Township","Jonathan Rowland (1780-1781) · David Wilson (1782)"],
      ["7","Charlestown","Sampson Thomas (1780) · Samuel Roberts (1782)"],
      ["8","Radnor Township","Mordecai Morgan (1780-1782)"]
    ]],
    "87-1777-6": [[["Col.","Thomas Taylor"]], [
      ["1","Chester Township","David Cowpland"],
      ["2","Concord Township","Daniel McCoy"],
      ["3","Edgmont Township","Robert McAfee"],
      ["5","Chichester Township",""],
      ["6","Thornberry Township","Hugh Reed"],
      ["7","Aston Township","James Thompso"],
      ["8","Westown Township","John Hunt"],
      ["9","Bethel Township","Samuel Trimble"]
    ]],
    "87-1780-7": [[["Lt. Col.","George Pierce"]], [
      ["1?","Middletown","John Pitt (1780–1782)"],
      ["2","Edgmont Township","Joseph Black (1780-1782) · Daniel Calvert (1782) (Robert McCaffey elected 1780)"],
      ["3","Chichester Township","John Flowers (1780) · James Huston (1782)"],
      ["4","Concord and Bethel Township","Alexander Lockhard"],
      ["4","Middletown","John Hunter"],
      ["5","Thornberry Township","Hugh Reed (1780-1782)"],
      ["6","Chester Township","Edward Vernon (1780) · James Dinning (1782)"],
      ["7","Aston Township","James McClaskey (1780-1782)"],
      ["8","Westown Township","James Ramage (1780) · Thomas Taylor (1780-1782)"]
    ]],
    "87-1777-7": [[["Col.","William Gibbons"],["Col.","John Gardner (1778)"]], [
      ["1","","William Scott"],
      ["2","","David Philips"],
      ["3","","Alexander Fleming"],
      ["4","Eastern East Caln Township","Henry Barker"],
      ["5","Northern East Caln Township","Robert Lockhart"],
      ["6","","John Gardner"],
      ["7","","David Denny"],
      ["8","","David Denny"]
    ]],
    "87-1780-1": [[["Lt. Col.","John Gardner"]], [
      ["1","West Nantmeal Township","John Graham (1780-1781)"],
      ["2","West Nantmeal Township","Ephraim Allen (1780-1781)"],
      ["3","Uwchlan Township","James Denny (1780-1782)"],
      ["4","West Nantmeal and East Caln Townships","Isaac Thomas (1780-1782)"],
      ["5","Lower East Caln Township","Robert Elton (1780-1781 · Hughs (1786)"],
      ["6","West Nantmeal Township","John Craig (1780-1781)"],
      ["7","Lower Uwchlan Township","John Scott (1780-1782)"],
      ["8","East Caln Township","Robert Lockhart (1780-1781)"]
    ]],
    "87-1777-8": [[["Col.","Patterson Bell"]], [
      ["1","","Gilbert Gibbs (1778-1779)"],
      ["2","Sadsbury Township","William March"],
      ["3","East Fallowfield Township?","Bezaleel Bentley (1778) · Morras (1779)"],
      ["4","Lower East Caln Township","William Witheron (1778-1779)"],
      ["5","West Fallowfield Township","James Dunn (1778-1779)"],
      ["6","","Henry Keys (1778) · Hector McNeal (1779)"],
      ["7","West Marlborough Township","David Through (1778) · Tristram Moore (1779)"],
      ["8","","George Gryst (1778) · Nunan (1779)"]
    ]],
    "87-1780-8": [[["Lt. Col.","Matthew Boyd"]], [
      ["1","West Caln Township","William Henry (1780-1781)"],
      ["2","East Fallowfield Township","Robert Morrell (1780-1781)"],
      ["3","Sadsbury Township","William Marsh (1780-1781)"],
      ["4","West Marlborough Township","Tristram Moore (1780-1781, 1788)"],
      ["5","East Marlborough Township","William Newnam (1780) · Ezekiel Bowen (1782)"],
      ["6","West Fallowfield-Sadsbury Township","John Smith"],
      ["7","West Fallowfield Township","Robert Cochran"],
      ["8","West Caln Township","Gilbert Gibbs (until at least 17 June 1780) · David Hays (1780-1781) · John Skiles (1782)"]
    ]],
    "88-1777-1": [[["Col.","James Dunlap"]], [
      ["1","Fannett Township","Thomas Askey (Askins)"],
      ["2","Newton Township","Robert Shannon · Samuel Fenton"],
      ["3","Fannett Township","Noah Abraham"],
      ["4","Hopewell Township","Alexander Peebles (Peoples)"],
      ["5","Newton Township","Patrick Jack"],
      ["6","Lurgan Township","John Campbell"],
      ["7","Hopewell Township","Joseph Brady · William Moorhead"],
      ["8","Lurgan Township","Charles Maclay"]
    ]],
    "88-1780-6": [[["Lt. Col.","James Dunlap"]], [
      ["1","Newton Township","Samuel Fenton"],
      ["2","Hopewell Township","William Moorhead"],
      ["3","Hopewell Township","Alexander Peebles (Peoples)"],
      ["4","Lurgan Township","Isaac Miller (James?)"],
      ["5","Lurgan Township","William Strain"],
      ["6","Newton Township","John Hodge"],
      ["7","Fannett Township","Noah Abraham"],
      ["8","Fannett Township","Thomas Askey (Askins)"]
    ]],
    "88-1777-2": [[["Col.","John Davis"]], [
      ["1","Middleton Township","Matthew Gregg · James Douglass"],
      ["2","West Pennsborough Township","Thomas Kennedy"],
      ["3","West Pennsborough Township","William Donaldson"],
      ["4","Carlisle","Andrew McKee · Asa Hill"],
      ["5","West Pennsborough Township","William McClure"],
      ["6","Carlisle","Thomas Gisson · John Jordon"],
      ["7","West Pennsborough Township","William Denny · William Moor"],
      ["8","West Pennsborough Township","Charles Leeper · Walter Denny"]
    ]],
    "88-1780-2": [[["Lt. Col.","Thomas Gisson"]], [
      ["1","West Pennsborough Township","William Moor"],
      ["2","West Pennsborough Township","James McFarlane"],
      ["3","Middleton Township","James Douglass"],
      ["4","West Pennsborough Township","John Carothers"],
      ["5","West Pennsborough Township","James Irwin"],
      ["6","Carlisle","Asa (Isaiah) Hill"],
      ["7","West Pennsborough Township","William Donaldson · William Swansea"],
      ["8","Carlisle","John Jordon (Gordon)"]
    ]],
    "88-1777-3": [[["Col.","William Chambers"]], [
      ["1","Allen Township","John Mateer"],
      ["2","East Pennsborough Township","John Trindle"],
      ["3","Middleton (South) Township","James Laird · James Floyd"],
      ["4","Allen Township","John Lamb"],
      ["5","Allen Township","Samuel Wallace"],
      ["6","East Pennsborough Township","James Semple"],
      ["7","East Pennsborough Township","James Wood"],
      ["8","Middleton (South) Township","Robert Sanderson"]
    ]],
    "88-1780-3": [[["Lt. Col.","Samuel Irvine"]], [
      ["1","East Pennsborough Township","James Bell"],
      ["2","Middleton (South) Township","John Stewart · William Drennon"],
      ["3","East Pennsborough Township","John McCormick"],
      ["4","Allen Township","John Lamb"],
      ["5","Allen Township","Thomas Laird"],
      ["6","Allen Township","James McCurdy"],
      ["7","East Pennsborough Township","John Carothers · Samuel Agnew"],
      ["8","Middleton (South) Township","James Floyd · David White"]
    ]],
    "88-1777-4": [[["Col.","Samuel Lyon"]], [
      ["1","Milford Township","John Williams"],
      ["2","Greenwood Township","John Foutz"],
      ["3","Milford Township","John Elliott"],
      ["4","Greenwood Township","Philip Mathews"],
      ["5","Fermanagh Township","John Hamilton"],
      ["6","Lack Township","Jonathan Robison"],
      ["7","Lack Township","James McConnell"],
      ["8","Fermanagh","Robert McTeer"]
    ]],
    "88-1780-7": [[["Lt. Col.","James Purdy"]], [
      ["1","Fermanagh","Hugh McAlister"],
      ["2","Greenwood Township","David Boal (Bole)"],
      ["3","Greenwood Township","Philip Mathews"],
      ["4","Lack Township","William Campbell"],
      ["5","Lack Township","Andrew Farrier"],
      ["6?","Milford Township","Daniel McClelland"],
      ["7","Fermanagh Township","John Taylor"],
      ["8?","Milford Township","James Harrell"]
    ]],
    "88-1777-5": [[["Col.","Arthur Buchanan"]], [
      ["1","Derry Township","Alexander McCoy"],
      ["2","Armagh Township","William Wilson"],
      ["3","Armagh Township","Henry Taylor"],
      ["4","Derry Township","James Adams · Richard Coulter?"],
      ["5","Derry Township","Samuel Holliday"],
      ["6","Armagh Township","Thomas Thompson"],
      ["7","Armagh Township","Thomas Alexander"],
      ["8","Derry Township","George Bell"]
    ]],
    "88-1780-8": [[["Lt. Col.","Alexander Brown"]], [
      ["1","Derry Township","Samuel Holliday"],
      ["2","Armagh Township","Joseph Brown"],
      ["3","Derry Township","Robert Samuels"],
      ["4","Armagh Township","John Fleming"],
      ["5","Derry Township","William Lamb"],
      ["6","Armagh Township","Hugh McClellan"],
      ["7","Derry Township","Robert Means"],
      ["8","Armagh Township","William Wilson"]
    ]],
    "88-1777-6": [[["Col.","Samuel Gibertson"]], [
      ["1","Peters Township","George Crawford"],
      ["2","Hamilton Township","Patrick Jack"],
      ["3","Hamilton Township","Samuel Patton"],
      ["4","Peters Township","James Patton"],
      ["5","Letterkenny Township","Joseph Cultertson"],
      ["6","Peters Township","William Houston"],
      ["7","Peters Township","Robert McCoy"],
      ["8","Letterkenny Township","John McConnell"]
    ]],
    "88-1780-4": [[["Lt. Col.","Samuel Culbertson"]], [
      ["1","Letterkenny Township","John McConnell"],
      ["2","Hamilton Township","Samuel Patton"],
      ["3","Letterkenny Township","Joseph Culbertson"],
      ["4","Peters Township","John Orbison"],
      ["5","Peters Township","William Houston"],
      ["6","Hamilton Township","Patrick Jack"],
      ["7","Peters Township","James Patton · Robert Dickey"],
      ["8","Peters Township","Walter McKinney (McKinnley)"]
    ]],
    "88-1777-7": [[["Col.","Frederick Watts"]], [
      ["1","Tyrone Township","James Fisher"],
      ["2","Rye Township","James Power"],
      ["3","Tyrone Township","William Sanderson"],
      ["4","Toboyne Township","William Blaine"],
      ["5","Rye Township","Frederick Taylor"],
      ["7","Rye Township","Edward Grimes (Graham)"],
      ["7","Tyrone Township","John Buchanan"],
      ["8","Toboyne Township","Thomas Clark"]
    ]],
    "88-1780-5": [[["Lt. Col.","David Mitchell"]], [
      ["1","Tyrone Township","James Fisher"],
      ["2","Toboyne Township","Samuel Lemon"],
      ["3","Rye Township","David Marshall"],
      ["4","Rye Township","Matthew McCoy"],
      ["6","Tyrone Township","James Gass"],
      ["7","Rye Township","Edward Graham (Grimes)"],
      ["7","Tyrone Township","William Black"],
      ["8","Toboyne Township","John Nelson"]
    ]],
    "88-1777-8": [[["Col.","Abraham Smith"]], [
      ["1","Washington Township","Samuel Royar"],
      ["2","Antrim Township","John Jack"],
      ["3","Antrim Township","James Poe"],
      ["4","Guilford Township","William Long"],
      ["5","Guilford Township","James Young"],
      ["6","Antrim","Elias Davis"],
      ["7","Washington Township","William Finley"],
      ["8","Antrim Township","John Ray (Rea)"]
    ]],
    "88-1780-1": [[["Lt. Col.","James Johnson"]], [
      ["1","Washington Township","Daniel Clapsadler"],
      ["2","Antrim Township","John Rea (Ray)"],
      ["3","Antrim","William Berryhill"],
      ["4","Guilford Township","Conrad Snider"],
      ["5","Washington Township","John Stitt"],
      ["6","Antrim Township","Thomas Johnston"],
      ["7","Antrim Township","John Woods"],
      ["8","Guilford Township","James Young · Terence Campbell"]
    ]],
    "89-1777-1": [[["Col.","Phillip Greenawalt"]], [
      ["1","Bethel Township","Casper Stoever"],
      ["2","Lebanon Township","William Paine"],
      ["3","Lebanon Township","Philip Weiser"],
      ["4","Heidelberg Township","George Noll (Null)"],
      ["5","Lebanon Township","Michael Holderbaum"],
      ["6","Heidelberg Township","Leonard Immel"],
      ["7","Bethel Township","Valentine Shouffler"],
      ["8","Heidelberg Township","Henry Sheaffer"],
      ["9","Lebanon Township","Daniel Oldenbreck"]
    ]],
    "89-1780-2": [[["Lt. Col.","Thomas Edwards"]], [
      ["1","Lebanon Township","Balzer Orth"],
      ["2","Lebanon Township","Michael Holderbaum"],
      ["3","Bethel Township","Casper Stoever"],
      ["4","Lebanon Township","David Krause"],
      ["5","Heidelberg Township","George Moor (a merger)"],
      ["5","Heidelberg Township","John Moor (a merger)"],
      ["6","Lebanon Township","John Stone"],
      ["7","Heidelberg Township","Wendel Weaver"],
      ["8","Bethel Township","John Gassert · Matthias Henning (1782)"]
    ]],
    "89-1777-2": [[["Col.","James Watson"]], [
      ["1","Little Britain Township","John Scott · Wm. Arbuckle"],
      ["2","Colerain Township","Joshua Anderson · Rovert Miller"],
      ["3","Sadsbury Township","John Johnston · Joseph Walker"],
      ["4","Martick Township","Thomas White · Thomas Clark"],
      ["5","Drumore Township","James Morrison · Robert King"],
      ["6","Little Britain Township","Joseph Allison"],
      ["7","Eastern Drumore Township","Patrick Marshall · John Caldwell"],
      ["8","Bart Township","John Paxton"]
    ]],
    "89-1780-6": [[["Lt. Col.","James Taylor"]], [
      ["1","Eastern Drumore Township","· John Caldwell"],
      ["2","Little Britain Township","Robert Campbell"],
      ["3","Little Britain Township","John Duncan"],
      ["4","Colerain Township","Robert Miller"],
      ["5","Drumore Township","· James Clark"],
      ["6","Sadsbury Township","Joseph Walker"],
      ["7","Martick Township","John Patton"],
      ["8","Bart Township","Thomas Gourly · Robert Ramsey"]
    ]],
    "89-1777-3": [[["Col.","Alexander Lowrey"]], [
      ["1","Derry Township","Robert McKee"],
      ["2","Mount Joy Township","Thomas Robinson"],
      ["3","Donegal Township","Joseph Work"],
      ["4","Londonderry Township","David McQueen (McQuown)"],
      ["5","Donegal Township","Robert Craig"],
      ["6","Donegal Township","Andrew Boggs"],
      ["7","Mount Joy Township","Abraham Scott"],
      ["8","Rapho Township","Hugh Pedan"],
      ["9","Rapho Township","Christian Erhard · Abraham Forry"]
    ]],
    "89-1780-7": [[["Lt. Col.","Alexander Lowrey"]], [
      ["1","Donegal Township","Andrew Boggs"],
      ["2","Mount Joy Township","Abraham Scott"],
      ["3","Mount Joy Township","Thomas Robinson"],
      ["4","Londonderry Township","David McQueen"],
      ["5","Rapho Township","Noah Kesey"],
      ["6","Donegal Township","William Willson"],
      ["7","Derry Township","Robert McKee"],
      ["8","Rapho Township","Hugh Pedan · Patrick Hays"]
    ]],
    "89-1783-4": [[["Lt. Col.","Jacob Cook"]], [

    ]],
    "89-1777-4": [[["Col.","Robert Elder"]], [
      ["1","Upper Paxtang Township","James Murray"],
      ["2","Paxton Township","James Collier · Henry McKinney"],
      ["3","Paxton Township","John Rutherford"],
      ["4","Paxton Township","James Crouch · Jonathan McClure"],
      ["5","Upper Paxtang Township","James Clark"],
      ["6","Upper Paxtang Township","Martin Weaver"],
      ["7","Paxton Township","Michael Whitley · Andrew Stewart"],
      ["8","Paxton Township","John Gilchrist"]
    ]],
    "89-1780-10": [[["Lt. Col.","Robert Elder"]], [
      ["1","Upper Paxtang Township","James Murray"],
      ["2","Paxton Township","George McMillan"],
      ["3","Upper Paxtang Township","William Johnston"],
      ["4","Paxton Township","Hugh Robinson"],
      ["5","Paxton Township","Andrew Stewart"],
      ["6","Paxton Township","Samuel Cochran"],
      ["7","Upper Paxtang Township","Martin Weaver · James Weaver (1782)"],
      ["8","Paxton Township","Jonathan McClure"]
    ]],
    "89-1777-5": [[["Col.","Jacob Clatz"]], [
      ["1","","Michael App"],
      ["2","","James Krug"],
      ["3","","John Graff"],
      ["4","","George Franciscus"],
      ["5","","Peter Shaffner"],
      ["6","","Christ. Petrie"],
      ["7","","Samuel Davis"],
      ["8","","Adam Wilhelm"]
    ]],
    "89-1780-8": [[["Lt. Col.","James Ross"]], [
      ["1","Lancaster Borough and Township","John Hubley · George Trisler"],
      ["2","Lancaster Borough and Township","John Ewing"],
      ["3","Lancaster Borough","Joseph Hubley"],
      ["4","Lancaster Borough","William Wirtz"],
      ["5","Lancaster Borough","Samuel Boyd"],
      ["6","Lancaster Borough","John Miller"],
      ["7","Manheim Township","Thomas Davis · Martin Weybright"],
      ["8","Manheim Township","Jacob Wilhelm"]
    ]],
    "89-1777-6": [[["Col.","John Rogers"]], [
      ["1","Hanover Township","William McCullough"],
      ["2","Hanover Township","Ambrose Crain"],
      ["3","Hanover Township","Thomas Coppenhaver"],
      ["4","Hanover Township","James McCreight"],
      ["5","Londonderry Township","Patrick Hays"],
      ["6","Hanover Township","Joseph McClure"],
      ["7","Derry Township","William Laird"],
      ["8","Hanover Township","Michael Moyer"]
    ]],
    "89-1780-9": [[["Lt. Col.","John Rogers"]], [
      ["1","Hanover Township","William Allen"],
      ["2","Hanover Township","Daniel Bradley"],
      ["2","Londonderry Township","Patrick Hays"],
      ["3","Hanover Township","Ambrose Crain"],
      ["4","Hanover Township","John Herkerider · Michael Brown"],
      ["5","Hanover Township","James McCreight"],
      ["6","Hanover Township","James Wilson"],
      ["8","Derry Township","William Laird"]
    ]],
    "89-1783-1": [[["Lt. Col.","John Rogers"]], [
      ["1","Hanover Township","James Wilson"],
      ["2","Hanover Township","James McCreight"],
      ["6","Derry Township","William Laird"],
      ["8","Londonderry Township","Robert McCallen"]
    ]],
    "89-1777-7": [[["Col.","John Boyd"]], [
      ["1","Western Strasburg Township","James Brown"],
      ["2","Salisbury Township","David Whitehill"],
      ["3","Northwestern Leacock Township","John Rowland"],
      ["4","Lampeter Township","Samuel Heans · John Craig"],
      ["5","Eastern Strasburg Township","John Slaymaker"],
      ["6","Salisbury Township","William Brisben · John Hopkins"],
      ["7","Lower Leacock Township","Robert McCurdy"],
      ["8","Eastern Lampeter Township","Henry Kendrick"]
    ]],
    "89-1780-1": [[["Lt. Col.","John Boyd"],["Lt. Col.","James Messer (1781)"]], [
      ["1","Lampeter Township","John Slater"],
      ["2","Salisbury Township","Enoch Hastings"],
      ["3","Eastern Strasburg Township","Alexander White · Matthias Slaymaker"],
      ["4","Lower Leacock Township","William Skiles"],
      ["5","Western Strasburg Township","William Smyth · Edmond Lintner"],
      ["6","Eastern Lampeter Township","Samuel Henry"],
      ["7","Northwestern Leacock Township","Martin Huey"],
      ["8","Salisbury Township","William Brisben"]
    ]],
    "89-1777-8": [[["Col.","Michael Haverstick"]], [
      ["1","Conestoga Township","Jacob Metzger"],
      ["2","Hempfield Township","Ludwig Meyer"],
      ["3","Hempfield Township","Henry Kuster"],
      ["4","Manor Township","Conrad Korer"],
      ["5","Lower Manor Township","Frederick Ziegler"],
      ["6","Hempfield Township","James Barber"],
      ["7","Manor Township","Joseph Wright"],
      ["8","Conestoga Township","George Radfang"]
    ]],
    "89-1780-4": [[["Lt. Col.","Ludwig Meyer"],["Lt. Col.","Frederick Ziegler"]], [
      ["1","Conestoga Township","Frederick Radfang Philip Baker"],
      ["2","Lower Manor Township","Jacob Brand"],
      ["3","Conestoga Township","Jacob Metzger"],
      ["4","Manor Township","Barnhart Mann · Christian Domen"],
      ["5","Hempfield Township","Alexander Scott"],
      ["6","Manor Township","Conrad Corr · Joseph Wright"],
      ["7","Hempfield Township","James Patten"],
      ["8","Hempfield Township","James Beard"]
    ]],
    "89-1783-9": [[["Lt. Col.","Frederick Ziegler"]], [

    ]],
    "89-1777-9": [[["Col.","John Huber"]], [
      ["1","Warwick Township","John Gingrich"],
      ["2","Cocalico Township","Bernhard Gartner"],
      ["3","Warwick Township (Lititz)","George Feather"],
      ["4","Cocalico Township (East Adamstown)","Isaac Adams"],
      ["5","Cocalico Township","Joseph Gehr"],
      ["6","Warwick Township","Christian Hollinger"],
      ["7","Cocalico Township","John Smuller"],
      ["8","Elizabeth Township","George Volick (Volck, Foulke)"]
    ]],
    "89-1780-3": [[["Lt. Col.","Jacob Bower"]], [
      ["1","Elizabeth Township","Philip Duck"],
      ["2","Cocalico Township","Andrew Rehm (Andreas Ream)"],
      ["3","Warwick Township","George Reist · Henry Custer"],
      ["4","Cocalico Township","Joseph Gehr"],
      ["5","Cocalico Township (East Adamstown)","Jacob Vanderslice · Nicholas Lutz"],
      ["6","Cocalico Township","Philip Beck · Michael Oberly"],
      ["7","Warwick Township","John Ashton"],
      ["8","Warwick Township (Lititz)","John Smuller"]
    ]],
    "89-1783-6": [[["Lt. Col.","John Huber"]], [

    ]],
    "89-1777-10": [[["Col.","David Jenkins"]], [
      ["1","Brecknock Township","John Lutz"],
      ["2","Brecknock and Carnarvon Townships","James Davies"],
      ["3","Earl Township","Martin Bowman"],
      ["4","Earl Township","George Rees"],
      ["5","Carnarvon Township","Joseph Jenkins"],
      ["6","Earl Township","James Watson"],
      ["7","Earl Township","Emanuel Carpenter"],
      ["8","Earl Township","William Crawford"]
    ]],
    "89-1780-5": [[["Lt. Col.","Jacob Carpenter"]], [
      ["1","Earl Township","William Crawford"],
      ["2","Brecknock and Carnarvon Townships","Samuel Elliott"],
      ["3","Earl Township","Alexander McIlvain"],
      ["4","Carnarvon Township","Joseph Jenkins"],
      ["5","Brecknock Township","John Lutz"],
      ["6","Earl Township","Martin Bowman"],
      ["7","Earl Township","Conrad Corr · Rudopph Statler"],
      ["8","Earl Township","Martin Holman · Jas. McConnall"]
    ]],
    "89-1783-8": [[["Lt. Col.","Joseph Jenkins"]], [

    ]],
    "90-1777-1": [[["Col.","George Hubner"]], [
      ["1","Williams and Lower Saucon Townships","Joseph Frey"],
      ["2","Upper Saucon Township","Christopher Johnson"],
      ["3","Northampton Town","George Groff"],
      ["4","Lower Saucon Township","Edward Sheimer"],
      ["5","Upper Saucon Township","John Roberts"],
      ["6","Williams Township","Frederick Kleinhantz"],
      ["7","Salisbury Township","Francis Rhoads (Roth)"],
      ["8","Lower Saucon Township","Jacob Wagner"]
    ]],
    "90-1780-4": [[["Lt. Col.","Philip Beehm (Boehm)"]], [
      ["1","Williams and Lower Saucon Townships","Anthony Lark (Larch)"],
      ["2","Upper Saucon Township","Christopher Johnson"],
      ["3","Northampton Town","George Shriver"],
      ["4","Lower Saucon Township","Jesse Jones"],
      ["5","Upper Saucon Township","John Stahl"],
      ["6","Williams Township","Peter Hay"],
      ["7","Salisbury Township","Felix Good"],
      ["8","Lower Saucon Township","Jacob Wagner"]
    ]],
    "90-1783-2": [[["Lt. Col.","Philip Beehm"]], [
      ["1","Williams Township","Peter Hay"],
      ["2","Lower Saucon Township","Jesse Jones"],
      ["3","Northampton Town","Abraham Runker"],
      ["4","Upper Saucon Township","William Bell"],
      ["5","Lower Saucon Township","Nicholas Marsteller"],
      ["6","Upper Saucon Township","John Stahl"],
      ["7","Salisbury Township","Martin Ritter"],
      ["8","Williams and Lower Saucon Townships","Anthony Larch"]
    ]],
    "90-1777-2": [[["Col.","George Breinig"]], [
      ["1","Upper Milford Township","Wilhelm Sheffer · Joseph Koocken"],
      ["2","Macungie Township","George Knappenberger"],
      ["3","Upper Milford Township","Peter Shuler (Schuller)"],
      ["4","Whitehall Township","John Moritz"],
      ["5","Macungie Township","Peter Traxler, Jr."],
      ["6","Whitehall Township","Henry Ritz (Reitz)"],
      ["7","Whitehall Township","Christian Fisher"],
      ["8","Whitehall Township","Daniel Snyder"]
    ]],
    "90-1780-1": [[["Lt. Col.","Stephen Balliett"]], [
      ["1","Whitehall Township","Adam Zerfass · Joseph Kooken"],
      ["2","Upper Milford Township","John Jacoby"],
      ["3","Whitehall Township","Daniel Good"],
      ["4","Whitehall Township","George Drine · Peter Filler"],
      ["5","Upper Milford Township","Peter Kooken"],
      ["6","Macungie Township","John Traxler"],
      ["7","Macungie Township","Casimir Grienlmyer (Greenemeyer)"],
      ["8","Whitehall Township","Henry Ritz (Reitz)"]
    ]],
    "90-1783-3": [[["Lt. Col.","Peter Traxler"]], [
      ["1","Macungie Township","Michael Shaffer"],
      ["2","Upper Milford Township","Joseph Kooken"],
      ["3","Macungie Township","Jacom Grim"],
      ["4","Whitehall Township","Godfrey Knouse"],
      ["5","Whitehall Township","John Moritz"],
      ["6","Whitehall Township","Daniel Good"],
      ["7","Whitehall Township","Jacob Wirth"],
      ["8","Upper Milford Township","John Jacoby"]
    ]],
    "90-1777-3": [[["Col.","Michael Bobst"]], [
      ["1","Lynn Township","Jacob Wetstein"],
      ["2","Penn Township","William Mayer"],
      ["3","Weisenberg Township","Christian Marburger"],
      ["4","Lowhill Township","Jacob Horner"],
      ["5","Heidelberg Township","Conrad Reader (Ritter)"],
      ["6","Lynn Township","Matthias Probst"],
      ["7","Heidelberg Township","John Krom (Crum)"],
      ["8","Weisenberg Township","Joseph Sigfried"]
    ]],
    "90-1780-6": [[["Lt. Col.","Henry Giger"]], [
      ["1","Lynn Township","Adam Staller (Stahler)"],
      ["2","Penn Township","William Moyer (Myer, Meyer)"],
      ["3","Weisenberg Township","Jacob Greenawalt"],
      ["4","Lowhill Township","Andrew Daber"],
      ["5","Heidelberg Township","Conrad Reader"],
      ["6","Lynn Township","Matthias Probsr"],
      ["7","Heidelberg Township","George Shmetter (Smather)"],
      ["8","Weisenberg Township","Adam Diehl"]
    ]],
    "90-1783-1": [[["Lt. Col.","Michael Bobst"]], [
      ["1","Lynn Township","Samuel Everett"],
      ["2","Penn Township","Christian Bowman"],
      ["4","Lowhill Township","Christian Gilbert"],
      ["5","Weisenberg Township","Greenawalt"],
      ["5","Heidelberg Township","Conrad Reader"],
      ["6","Lynn Township","Matthias Probst"],
      ["7","Heidelberg Township","Nicholas Miller"],
      ["8","Weisenberg Township","Killan Leiby"]
    ]],
    "90-1777-4": [[["Col.","John Sigfrit"]], [
      ["1","Chestnut Hill","John Gregory"],
      ["2","Allen Township","George Edleman"],
      ["3","Towamensing Township","Henry Bowman"],
      ["4","Moore Township","William Kromer"],
      ["5","Lehigh Township","Frederick Coon"],
      ["6","Allen Township","John Ralstone"],
      ["7","Allen Township","George Rondebush"],
      ["8","Moore Township","Paul Flick"]
    ]],
    "90-1780-3": [[["Lt. Col.","Nicholas Kern"]], [
      ["1","Moore Township","John Ritter"],
      ["2","Allen Township","Jacob Clater"],
      ["3","Chestnut Hill","John Gregory"],
      ["4","Towamensing Township","Peter Road (Roth)"],
      ["5","Allen Township","Adam Clindinen"],
      ["6","Lehigh Township","Frederick Coons (Cowns)"],
      ["7","Moore Township","John Deeter, Sr."],
      ["8","Allen Township","Paul Knaus (Knows)"]
    ]],
    "90-1783-4": [[["Lt. Col.","Nicholas Kern"]], [
      ["1","Moore Township","Enoch Beer"],
      ["2","Allen Township","John Sigfried"],
      ["3","Chestnut Hill","John Gregory"],
      ["4","Towamensing Township","Nicholas Kern"],
      ["5","Allen Township","Adam Cindenin"],
      ["6","Moore Township","John Ritter"],
      ["7","Allen Township","Jacob Clater"],
      ["8","Lehigh Township","Frederick Kuntz"]
    ]],
    "90-1777-5": [[["Col.","Abraham Labar"]], [
      ["1","Easton Township","William Raup · Jacob Buss"],
      ["2","Forks Township","Jacob Weygandt"],
      ["3","Bethlehem (Middle) Township","Henry Lawall"],
      ["4","Bethlehem Township","Michael Hubber · ------ Reeser"],
      ["5","Easton Township","John Deichman"],
      ["6","Plainfield Township","Adam Sorwer · Charles Hymer?"],
      ["7","Plainfield Township","George Engle"],
      ["8","Bethlehem Township","John Sentee (Santee)"]
    ]],
    "90-1780-2": [[["Lt. Col.","William Raup"]], [
      ["1","Easton Township","Jacob Buss"],
      ["2","Forks Township","John Lyle"],
      ["2","Easton Township","Henry Alshouse · Abraham Horn"],
      ["3","Bethlehem (Middle) Township","George Nolff"],
      ["4","Plainfield Township","Jacob Haller (Heller)"],
      ["5","Bethlehem Township","Jacob Balliet"],
      ["6","Plainfield Township","Lewis Stacher (Stregker)"],
      ["8","Bethlehem Township","John Sentee"]
    ]],
    "90-1783-6": [[["Lt. Col.","Henry Lawall"]], [
      ["1","Easton Township","Jacob Buss"],
      ["2","Easton Township","Abraham Horn"],
      ["3","Forks Township","John Lyle"],
      ["4","Plainfield Township","Jacob Haller"],
      ["5","Bethlehem Township","Jacob Balliet"],
      ["6","Bethlehem Township","John Sentee"],
      ["7","Plainfield Township","Lewis Stacher"],
      ["8","Bethlehem (Middle) Township","Nicholas Michael"]
    ]],
    "90-1777-6": [[["Col.","Jacob Stroud"]], [
      ["1","Upper Smithfield Township","Anthony Shymer"],
      ["2","Mount Bethel Township","Alexander Forseman"],
      ["3","Mount Bethel Township","John Nilson"],
      ["4","Delaware Township","John Van Etten"],
      ["5","Hamilton Township","Henry Sewitz"],
      ["6","Mount Bethel Township","Patrick Campbell"],
      ["7","Lower Smithfield Township","Timothy Jayne"],
      ["8","Lower Smithfield Township","Samuel Hover"]
    ]],
    "90-1780-5": [[["Lt. Col.","Jacob Buss"]], [
      ["1","Delaware Township","John Van Etten · Jacob Dervile"],
      ["2","Lower Smithfield Township","Benjamin Schoonover"],
      ["3","Upper Smithfield Township","Jacob Dewit · Jonas Vanetten"],
      ["4","Mount Bethel Township","John Long, Jr."],
      ["5","Lower Smithfield Township","Henry Shoemaker"],
      ["6","Mount Bethel Township","Patrick Capbell"],
      ["7","Mount Bethel Township","Hugh Gaston"],
      ["8","Hamilton Township","Richard Shaw"]
    ]],
    "90-1783-5": [[["Lt. Col.","Jacob Buss"]], [
      ["1","Delaware Township","John Van Etten"],
      ["2","Mount Bethel Township","John Brown"],
      ["3","Mount Bethel Township","John Long, Jr."],
      ["4","Lower Smithfield Township","Benjamin Schoonover"],
      ["5","Mount Bethel Township","Peter Middough"],
      ["5","Lower Smithfield Township","Timothy Jayne"],
      ["6","Upper Smithfield Township","Jacob Dewit"],
      ["7","Hamilton Township","Christopher Keller"]
    ]],
    "91-1778-3": [[["Col.","Peter Hosterman"]], [
      ["1","","Casper Reed",37],
      ["2","","Michael Weaver",63],
      ["3","","Samuel Harris",54],
      ["4","","John Mull",55],
      ["5","","John Black",45],
      ["6","Upper Penn's Township","John Wyrick (Weirick)",56],
      ["7","","Adam Shaffer",82],
      ["8","","Michael Motze",46]
    ]],
    "91-1778-4": [[["Col.","Cookson Long"]], [
      ["1","","Thomas Wilson",84],
      ["2","","Simon Cool",42],
      ["3","","Joseph Kewman",43],
      ["4","","Joseph Kemplen",46],
      ["5","","William Hepburn",45],
      ["6","","Alexander Hamilton",41]
    ]],
    "91-1782-1": [[["Col.","Jno. White"]], [
      ["1","","Benj. Patterson",[["Lt.","John Lyon"],["Ensign","Henry Vanderslice"]]],
      ["2","","Geo. Dougherty",[["Lt.","Griffith Kerr"],["Ensign","Jno. Irvine"]]],
      ["3","","Paul Baulty",[["Lt.","Jacaob Youner"],["Ensign","Henry Bucher"]]],
      ["4","","Michael Sheffer",[["Lt.","Jonathan Coleman"],["Ensign","Nicholas Hedrick"]]],
      ["5","","Dan'l Broshia",[["Lt.","Adam Kemple"],["Ensign","Jno. Yegley"]]],
      ["6","","Sam'l Auchmety",[["Lt.","Casper Snyder"],["Ensign","Philip Youckem"]]],
      ["7","","Lucas Bross",[["Lt.","Geo. Brong"],["Ensign","Jacob Faust"]]]
    ]],
    "93-1777-1": [[["Col.","William Bradford"],["Lt. Col.","Joh Keppele"],["Major","James Reed"],["Major","Samuel McLane"]], [
      ["1","Middle Ward (West side of Third Street to East Third Street)","Ezekiel Letts"],
      ["2","Middle Ward","Charles Syng"],
      ["3","Middle Ward (West side of 2nd Street, Market Street to Chestnut, East and West of Strawberry Alley)","William Smith (resigned) · George Taylor (chosen 21 August 1779)"],
      ["4","Walnut Ward, Chestnut Ward","John Byrne"],
      ["5","Middle Ward","Robert Smith"],
      ["6","Chestnut Ward, Middle Ward","Thomas Bradford (resigned)"],
      ["7","Middle Ward","John Linton"],
      ["8","South Ward, Middle Ward","James Read (promoted) · Samuel McLanr (App. Major 3 August 1777)"]
    ]],
    "93-1780-1": [[["Lt. Col.","James Read"],["Major","Alexander Boyd"],["Adjutant","William Matlack"]], [
      ["1","Middle Ward (West side of Third Street to East Third Street)","Lazarus Stow (resigned) · David Tew"],
      ["2","Middle Ward","John Davis"],
      ["3","Middle Ward (West side of 2nd Street, Market Street to Chestnut, East and West of Strawberry Alley)","John Linton"],
      ["4","Walnut Ward, Chestnut Ward","Richard Humphrey (resigned) · Barnabas McShane"],
      ["5","Middle Ward","Ezekiel Letts (resigned) · Tench Francis"],
      ["6","Chestnut Ward, Middle Ward","Samuel McLane"],
      ["7","Middle Ward","George Taylor"],
      ["8","South Ward, Middle Ward","John Reynolds"]
    ]],
    "93-1777-2": [[["Col.","Sharp Delaney"],["Lt. Col.","Paul Cox"],["Major","Elias Boise"]], [
      ["1","Dock Ward, Northern Liberties","Robert Duncan (resigned) · Edward Paschall"],
      ["2","Dock Ward, Northern Liberties","John Downey (died) · Davis Bevan"],
      ["3","Dock Ward, Northern Liberties","John McCullock (promoted to Artillery) · Philip Pancake"],
      ["4","Dock Ward, Northern Liberties","John Snowden (resigned) · Jona. Wainright (died) · Derick Peterson"],
      ["5","Dock Ward, Northern Liberties","George Goodwin (resigned) · James Hood"],
      ["6","Dock Ward, Northern Liberties","William McCullock · William Semple"],
      ["7","Dock Ward, Northern Liberties","William Young"],
      ["8","Dock Ward, Northern Liberties","John Imlay"]
    ]],
    "93-1780-2": [[["Lt. Col.","Benjamin Eyre"],["Major","Richard Salter"],["Major","William Bowers"]], [
      ["1","Dock Ward, Northern Liberties","Isaac Cooper"],
      ["2","Dock Ward, Northern Liberties","George Nice"],
      ["3","Dock Ward, Northern Liberties","John Kling"],
      ["4","Dock Ward, Northern Liberties","John Hewson"],
      ["5","Dock Ward, Northern Liberties","William Bowers (promoted) · Jacob Bender"],
      ["6","Dock Ward, Northern Liberties","John Bergman"],
      ["7","Dock Ward, Northern Liberties","Philip Wagener"],
      ["8","Dock Ward, Northern Liberties","George Forepaugh"]
    ]],
    "93-1777-3": [[["Col.","Jacob Morgan (resigned)"],["Lt. Col.","William Will"],["Lt. Col.","William Holliday"],["Major","Joseph Kerr"]], [
      ["1","West Mulberry","George Easterly"],
      ["2","West Mulberry","Peter Mehrlin (resigned) · George Smith"],
      ["3","West Mulberry","Conrad Rush"],
      ["4","East Mulberry (Race above 5th Street, Upper Cherry Alley)","Elijah Weed (resigned) · Jacob Bender"],
      ["5","East Mulberry","Williamson Tolbert (resigned) · James Pickering"],
      ["6","West and East Mulberry","George Reinhardt"],
      ["7","East Mulberry","Jacob Weidman (resigned) · Jacob Geiger"],
      ["8","East Mulberry","Jacob Linnington (resigned) · John Peters, Jr."]
    ]],
    "93-1780-3": [[["Lt. Col.","William Will"],["Major","Joseph Kerr"]], [
      ["1","West Mulberry","Alexander Quarrier"],
      ["2","West Mulberry","Michael Gilbert"],
      ["3","West Mulberry","George Easterly"],
      ["4","East Mulberry (Race above 5th Street, Upper Cherry Alley)","Andrew Burkhart"],
      ["5","East Mulberry","John Geyer"],
      ["6","West and East Mulberry","Conrad Rush"],
      ["7","East Mulberry","James Pickering · Jacob Geiger"],
      ["8","East Mulberry","John Peters, Jr. · Jacob Geiger"]
    ]],
    "93-1777-4": [[["Col.","John Bayard"],["Lt. Col.","Jonathan B. Smith"],["Major","Alexander Boyd"]], [
      ["1","Southern District of Upper Delaware, Dock Ward","Isaac Austin"],
      ["2","High Street, Dock Ward","Lazarus Pine"],
      ["3","North, Dock Ward","Adam Foulk"],
      ["4","High Street","Charles Wilson Peale"],
      ["5","North","Lambert Wilmore"],
      ["6","North side of Market Street to South side of Arch to Schuylkill exclusive of West side of 6th)","Christian Shaffer"],
      ["7","Lower Delaware, Dock Ward","Samuel Massey (resigned) · Jeremiah Fisher (resigned) · John McCartney"],
      ["8","Upper Delaware, Dock Ward","Anthony Wilkinson (lost at sea in 1779)"]
    ]],
    "93-1780-4": [[["Lt. Col.","Paul Cox"],["Lt. Col.","Joseph Dean"],["Major","Philip Pancake"]], [
      ["1","Southern District of Upper Delaware, Dock Ward","William McDowell"],
      ["2","High Street, Dock Ward","John Flinn (left the state) · Charles Wilson Peale"],
      ["3","North, Dock Ward","John McCalla, Jr."],
      ["4","High Street","James Rosbothem"],
      ["5","North","Jacob Martin"],
      ["6","North side of Market Street to South side of Arch to Schuylkill exclusive of West side of 6th)","James Hood"],
      ["7","Lower Delaware, Dock Ward","William Semple"],
      ["8","Upper Delaware, Dock Ward","John Cornish"]
    ]],
    "93-1777-5": [[["Col.","Christopher Coperthwaite"],["Lt. Col.","Christr. Kucher (resigned)"],["Lt. Col.","John Rice"],["Major","John Brown (resigned)"],["Major","Benjamin Eyre"]], [
      ["1","Northern Liberties, Upper Delaware","George Forepaugh"],
      ["2","Northern Liberties, High Street","George Nice"],
      ["3","Northern Liberties, High Street","Anthony Leghner"],
      ["4","Northern Liberties, Southern District of Delaware","James Bruster (resigned) · Saml. Salter (chosen 28 Sept. 1778) · Richard Salter"],
      ["5","Northern Liberties, North side of Market Street to South side of Arch to Schuylkill exclusive of West side of 6th","Philip Wagener"],
      ["6","Northern Liberties","William Bowers"],
      ["7","Northern Liberties","John Bergman · Andrew Bower"],
      ["8","Northern Liberties, Lower Delaware","Isaac Cooper"]
    ]],
    "93-1780-5": [[["Lt. Col.","John Smee"],["Major","David Reese"]], [
      ["1","Northern Liberties, Upper Delaware","Thomas Willis"],
      ["2","Northern Liberties, High Street","Elijah Weed (resigned) · Benjamin Freeman"],
      ["3","Northern Liberties, High Street","John Barker"],
      ["4","Northern Liberties, Southern District of Delaware","Isaac Austin"],
      ["5","Northern Liberties, North side of Market Street to South side of Arch to Schuylkill exclusive of West side of 6th","Christian Shaffer"],
      ["6","Northern Liberties","Adam Foulk"],
      ["7","Northern Liberties","Nathaniel Twinning"],
      ["8","Northern Liberties, Lower Delaware","John McCartney"]
    ]],
    "93-1777-6": [[["Col.","Robert Knox"],["Lt. Col.","Robert Allison"],["Major","Thomas Caster"]], [
      ["1","Southwark","John Smith"],
      ["2","Moyomensing, Southwark","Jacob Link"],
      ["3","Southwark, Moyomensing","Ephraim Falkner"],
      ["4","Southwark","Joseph Rhoades"],
      ["5","Southwark","Joseph Mash · Warwick Coates, Jr."],
      ["6","Southwark","Philip Ryan"],
      ["7","Passyunk","Christian Grover"],
      ["8","Southwark","Joshua Humphrey (resigned 19 April 1779) · John Turner"]
    ]],
    "93-1780-6": [[["Lt. Col.","Robert Knox"],["Major","Thomas Casdrop"]], [
      ["1","Southwark","Silas Engles"],
      ["2","Moyomensing, Southwark","Joseph Falkner"],
      ["3","Southwark, Moyomensing","George Sheibler"],
      ["4","Southwark","James Brown"],
      ["5","Southwark","Philip Ryan"],
      ["6","Southwark","Warwick Coates, Jr."],
      ["7","Passyunk","Jacob Link"],
      ["8","Southwark","Jonathan Grice"]
    ]],
    "93-1777-0": [[], [
      ["1","","John McCullock"],
      ["2","","Samuel Massey"],
      ["3","","Peter Brown"],
      ["4","","William Prowell"],
      ["5","(Composed principally of mechanics.)","Andrew Summers"],
      ["6","","John Ruper"]
    ]],
    "93-1779-0": [[], [
      ["1","","John McGinley"],
      ["2","","John McCullock"],
      ["3","","Peter Brown"],
      ["4","","James Lang"],
      ["5","(Composed principally of mechanics.)","Andrew Summers"],
      ["6","",""]
    ]],
    "93-1780-0": [[], [
      ["1","","Joseph Watkins"],
      ["2","","John Ogborn"],
      ["3","","Andrew Summers"],
      ["4","","James Pearson"],
      ["5","(Composed principally of mechanics.)","William Linard"],
      ["6","","Anthony Cuthbert"],
      ["7","","James Lang"],
      ["8","","John Connelly"]
    ]],
    "94-1777-1": [[["Col.","Daniel Hiester"]], [
      ["1","Lower Salford Township","William Tennis · Andrew Campbell"],
      ["2","Franconia Township","John Cope"],
      ["3","Upper Salford Township (Lower District)","Philip Gable"],
      ["4","Skippack Township (Lower District)","William Bull · John Smith"],
      ["5","Skippack Township (Upper District)","Isaac Suhler · Casper Dull"],
      ["6","Towamensing Township","Benjamin Weaver"],
      ["7","Upper Salford Township","Peter Shryner · George Egert"],
      ["8","Hatfield Township","Andrew Morgan · John Sheive"]
    ]],
    "94-1780-5": [[["Lt. Col.","Daniel Hiester"],["Lt. Col.","Mathew Jones"]], [
      ["1","Towamensing Township","Daniel Springer"],
      ["2","Upper Salford Township (Lower District)","Philip Gable"],
      ["3","Skippack Township (Lower District)","Bernard Haines · Nicholas Nickum · John Markley"],
      ["4","Franconia Township","John Cope"],
      ["5","Skippack Township (Upper District)","John Harple"],
      ["6","Hatfield Township","Philip Reed"],
      ["7","Upper Salford Township","Henry Neeble"],
      ["8","Lower Salford Township","Andrew Campbell"]
    ]],
    "94-1777-2": [[["Col.","John Moor"],["Officer","Matthew Holgate"]], [
      ["1","Germantown Township (Upper District)","Gerhard Shlatter · James Irvine"],
      ["2","Germantown Township","Matthew Genssel"],
      ["3","Germantown Township","Christian Snyder"],
      ["4","Roxborough Township","Matthew Holgate · John Holgate"],
      ["5","Germantown Township","James Haslet"],
      ["6","Germantown Township","Jacob Sommer · Peter Frailey"],
      ["7","Springfield Township","William Hicks (Hix) · Balser Heydrick"],
      ["8","Bristol Township","Caleb Armitage"]
    ]],
    "94-1780-7": [[["Lt. Col.","Matthew Holgate"],["Lt. Col.","George Smith"]], [
      ["1","Germantown Township (Upper District)","James Irvine"],
      ["2","Springfield Township","Andrew Redhieffer"],
      ["3","Bristol Township","Caleb Armitage"],
      ["4","Germantown Township","Noah Townsend"],
      ["5","Germantown Township","Jacob Hall"],
      ["6","Roxborough Township","John Levering"],
      ["7","Germantown Township","Peter Frailey"],
      ["8","Germantown Township","Daniel Beck"]
    ]],
    "94-1777-3": [[["Col.","Benjamin McVeagh"]], [
      ["1?","Oxford Township","(William Tobert?)"],
      ["1","Cheltenham Township","Jacob Leach"],
      ["2","Lower Dublin Township","Jonathan Dungan"],
      ["4?","Lower Dublin Township","(Jacob Laughlin?)"],
      ["5","Abington Township","Thomas Dungan · Demas Worrel"],
      ["6","Byberry Township","Marshall Edwards"],
      ["7","Morland Township (Lower District)","Samuel Swift"],
      ["8","Oxford Township","William Harper"]
    ]],
    "94-1780-6": [[["Lt. Col.","Benjamin McVeagh"]], [
      ["1","Oxford Township","Benjamin Dungan"],
      ["2","Lower Dublin Township","Thomas Holms"],
      ["3","Byberry Township","Jacob Roads"],
      ["4","Oxford Township","Isaac Worrell"],
      ["5","Abington Township","Demas Worrell"],
      ["6","Cheltenham Township","John McGloughlin"],
      ["7","Morland Township (Lower District)","Samuel Swift"],
      ["8","Lower Dublin Township","Joseph Dearman"]
    ]],
    "94-1777-4": [[["Col.","William Dean"]], [
      ["1","Gwynedth Hill","Christian Dull"],
      ["2","Morland Township","Joseph Hart"],
      ["3","Gwynedth Township","Stephen Bloom"],
      ["4","Montgomery Township","Samuel Hines"],
      ["5","Morland Township","Joseph Folwell"],
      ["6","Horsham Township","David Marpole"],
      ["7","Upper Dublin Township","John Mann"]
    ]],
    "94-1780-1": [[["Lt. Col.","George Smith"],["Lt. Col.","Benjamin McVeagh"]], [
      ["1","Morland Township","Joseph Folwell"],
      ["2","Montgomery Township","Samuel Hines"],
      ["3","Morland Township","Andrew van Buskirk"],
      ["4","Gwynedth Township","Stephen Bloom"],
      ["5","Horsham Township","David Marpole · David Dowlin?"],
      ["6","Gwynedth Hill","John Shelmire"],
      ["7","Whitemarsh Township","Joseph McClean"],
      ["8","Upper Dublin Township","John Mann"]
    ]],
    "94-1777-5": [[["Col.","Robert Curry"]], [
      ["1?","Plymouth Township","(John Hamnleton?)"],
      ["3","Providence Township (Lower District)","Arnold Francis"],
      ["4","Providence Township (Upper District)","Jacob Peterman"],
      ["5","Whitemarsh Township","Joseph McClean"],
      ["6","Whitemarsh Township","William Johnson"],
      ["7","Norriton Township","Daniel Trump"],
      ["8","Whitpain Township","Abraham Wentz"]
    ]],
    "94-1777-6": [[["Col.","Frederick Antes"]], [
      ["1","Limerick Township","John Brooke"],
      ["2","Limerick Township","Benjamin Brooke"],
      ["3","Upper Hanover Township","Peter Sower (Lower)"],
      ["4","New Hanover Township","Philip Hawn"],
      ["5","Douglas Township","Peter Richard"],
      ["6","Frederick Township","Michael Dotterer"],
      ["7","Marlborough Township","Andrew Reed"],
      ["8","Douglas Township","Nathaniel Childs"]
    ]],
    "94-1780-4": [[["Lt. Col.","Anthony Bitting"]], [
      ["1","Upper Hanover Township","Joseph Sigfried"],
      ["2","Limerick Township","John Missimer"],
      ["3","Douglas Township","Frederick Beiteman (Biddeman)"],
      ["4","New Hanover Township","Benjamin Markly"],
      ["5","Marlborough Township","John Schooler (Shuler)"],
      ["6","Frederick Township","Henry Boyer · Michael Gougler"],
      ["7","Douglas Township","Jacob Witz"],
      ["8","Limerick Township","Isaiah Davis"]
    ]],
    "94-1777-7": [[["Col.","Isaac Warner"]], [
      ["1","Lower Merion Township","Llewelyn"],
      ["2","Lower Merion Township","Israel Jones"],
      ["3","Lower Merion Township","Peter Richard"],
      ["4","Kingsessing Township","Benjamin Eastburn"],
      ["5","Upper Merion Township","Samuel Houlston · Amos Sturgis"],
      ["6","Blockley Township","Edward Heston",[["Lt.","William Warner"]]],
      ["7","Upper Merion Township (Upper District)","Charles Justice"],
      ["8","","Joseph Jones"]
    ]],
    "94-1780-3": [[["Lt. Col.","James Barry"]], [
      ["1","Lower Merion Township","Israel Jones"],
      ["2","Upper Merion Township","Amos Sturgis"],
      ["3","Blockley Township","Richard Roberts"],
      ["4","Lower Merion Township","John Young"],
      ["5","Lower Merion Township","Ludwig Knolls · Lewis Knolls"],
      ["6","Upper Merion Township (Upper District)","Peter Holstein"],
      ["7","Kingsessing Township","Charles Justice · Robert Gray"],
      ["8","","William Rose"]
    ]],
    "95-1781-1": [[["Lt. Col.","Henry Enoch"]], [
      ["1","Morgan Township","Andrew Ferley"],
      ["2","Morgan Township","Benjamin Stites"],
      ["3","Greene Township","William Crawford"],
      ["4","Monongahela between Whitlely and Muddy Creek, probably Big Whitely in Cumberland or Greene Township","(John) Huston"],
      ["5","Cumberland Township","James Archor"],
      ["6","Greene Township","John Guthery"],
      ["7","Cumberland Township","Jesse Pigman"],
      ["8","Amwell Township","John Miller"]
    ]],
    "95-1781-2": [[["Col.","Vallandingham"]], [
      ["1","Peters Township","Samuel Cunningham"],
      ["2","Nottingham Township","James Munn"],
      ["3","Peters Township","Joseph Beeler"],
      ["4","Peters Township","William Fife · Andrew Hood"],
      ["5","Cecil Township","Thomas Rankin"],
      ["6","\"Waters of Cross Creek and Racoon,\" probably Smith Township","Henry Graham"],
      ["7","Smith and Robinson Townships","(Peter) Kidd"],
      ["8","","Peter Baxter"]
    ]],
    "95-1781-3": [[["Lt. Col.","David Williamson"]], [
      ["1","Strabane Township","George Sharp Samuel Shannon"],
      ["2","Donegal Township","Eleazer Williamson"],
      ["3","Amwell Township","Abner Howell"],
      ["4","Cecil Township","Andrew Swearingen · Charles Belderbeck"],
      ["5","Strabane Township",""],
      ["6","Strabane Township","David Hosack"],
      ["7","Hopewell Township","Timothy Downing"],
      ["8","Strabane Township","James Scott"]
    ]],
    "95-1781-4": [[["Lt. Col.","John Marshal"]], [
      ["1","Hopewell Township","William Scott"],
      ["2","Cecil Township","Charles Reed"],
      ["3","Heads of Racoon and Millers Run, probably Cecil Township","David Reed"],
      ["4","Cecil Township","Robert Miller"],
      ["5","Robinson Township","Joseph Cisna"],
      ["6","Nottingham Township","John Walls"],
      ["7","Peters Township","Zadock Wright"],
      ["8","Nottingham Township","William Bruce"]
    ]],
    "95-1781-5": [[["Lt. Col.","Thomas Crook"]], [
      ["1","Bethlehem Township","George Myars"],
      ["2","Bethlehem Township","Ezekiel Rose"],
      ["3","Fallowfield Township","Jacob White · Benjamin White"],
      ["4","Fallowfield Township","Thomas Parkison"],
      ["5","Somerset Township","Robert Ramsey"],
      ["6","Bethlehem Township","Robert Sweany"],
      ["7","Fallowfield Township","James Hopkins"],
      ["8","Somerset Township","James Craven"]
    ]],
    "96-1777-1": [[["Col.","Alexander Barr"],["Lt. Col.","John Pomery"],["Major","James Wilkins"]], [
      ["1","","John Hopkins",[["1st Lt.","William Evens (Wm. Lemmons 25 April 1778)"],["2nd Lt.","Wm. Simmon (John Lemmons 25 April 1778)"],["Ensign","John Lemmon (Joseph Hopkins 25 April 1778)"]]],
      ["2","","Robert Knox",[["1st Lt.","Edward Hafferty"],["2nd Lt.","Andrew Brown"],["Ensign","Wm. Porter"]]],
      ["3","","John Hinkston",[["1st Lt.","John Wood"],["2nd Lt.","John Sellers"],["Ensign","Thos Woods (David Willison 25 April 1778)"]]],
      ["4","","Richard Williams",[["1st Lt.","Peter Timbold (Broke? 25 April 1778)"],["2nd Lt.","Wm. Kerns"],["Ensign","Henry Marshall"]]],
      ["5","","Robert McGuffey",[["1st Lt.","Wm. Currey"],["2nd Lt.","Edwd. McDowell"],["Ensign","Jacob Hagernet"]]],
      ["6","","Saml. Dixon",[["1st Lt.","Robert Reyburn"],["2nd Lt.","John Miller (deceased by 25 April 1778)"],["Ensign","Robert Mitchel"]]],
      ["7","","Andrew Lowers",[["1st Lt.","James Barr"],["2nd Lt.","Harden Hill"],["Ensign","Daniel Karns"]]],
      ["8","","Wm. Love",[["1st Lt.","Alex. Craig"],["2nd Lt.","Adam Maxwell"],["Ensign","Thos. Watson"]]]
    ]],
    "96-1777-2": [[["Col.","John Perry"],["Lt. Col.","John Shields"],["Major","Christopher Lavengair"]], [
      ["1","","James Clark",[["1st Lt.","Thomas Fletcher"],["2nd Lt.","Saml. Coulter"],["Ensign","Robt. Waddle"]]],
      ["2","","Hugh Martin",[["1st Lt.","Abraham Leasure"],["2nd Lt.","Isaac McHenry"],["Ensign","Chas. Fiskey"]]],
      ["3","","David Marchant",[["1st Lt.","Wm. Callan"],["2nd Lt.","Robert Hall"],["Ensign","George McEnterfer"]]],
      ["4","","John Moore",[["1st Lt.","James Moore"],["2nd Lt.","Thos. Burbridge"],["Ensign","John Nesbit"]]],
      ["5","","Robert McKee",[["1st Lt.","John Goiley (Gowala)"],["2nd Lt.","George Pattey"],["Ensign","John Reddick"]]],
      ["6","Mt. Pleasant township","John McClellan",[["1st Lt.","John Wingfield"],["2nd Lt.","Robert Dilworth"],["Ensign","Alex McClellan"]]],
      ["7","","David McKee",[["1st Lt.","James Scott (William Robinson 25 April 1778)"],["2nd Lt.","James Hill"],["Ensign","Robt. Taylor"]]],
      ["8","","Christopher Truby",[["1st Lt.","Jas. Clingingsmith"],["2nd Lt.","Henry Heasley"],["Ensign","John Conkle"]]]
    ]],
    "96-1778-3": [[["Col.","James Smith"],["Lt. Col.","Providence Mounts"],["Major","Joseph McGerraugh"]], [
      ["1","","James Leetch",[["Lt.","Ebenezer Goe"]]],
      ["2","","George Beard (Baird)",[["Lt.","Alexander McGrew"]]],
      ["3","","Hugh Mitchell",[["Lt.","Hugh Emason"]]],
      ["4","","James Torrence (Darrans)",[["Lt.","David Lindsey"]]],
      ["5","","David Vance"],
      ["6","","John Sampson"],
      ["7","","John Cristie",[["Lt.","George Gray"]]]
    ]],
    "96-1778-4": [[["Col.","Benjamin Davis"],["Lt. Col.","John McCleland"],["Major","Samuel Wilson"]], [
      ["1","","William Sparks"],
      ["2","","William Conwell"],
      ["3","","John Vanteatre"],
      ["4","","John Kyle"],
      ["5","","Andrew Robb"],
      ["6","","Thomas Morton"],
      ["7","","Phillip Rodgers"],
      ["8","","James Marshall"]
    ]],
    "97-1777-1": [[["Col.","James Thompson"],["Lt. Col.","Samuel Neilson"],["Major","Jas. Chamberlain"]], [
      ["1","Huntington Township","William Dodds"],
      ["2","Monaghan Township","Daniel Williams"],
      ["3","Dover Township","Christan Kauffman · John Schaeffer"],
      ["4","Dover Township","Daniel May"],
      ["5","Warrington Township","James Parkinson"],
      ["6","Monaghan Township","Benjamin Kobel"],
      ["7","Huntington Township","Francis Bonner"],
      ["8","Reading Township","John Oblenis"]
    ]],
    "97-1780-6": [[["Lt. Col.","Samuel Nelson"],["Major","James Chamberlain"]], [
      ["1","Dover Township","Peter Spiess"],
      ["2","Monaghan Township","William Coulson"],
      ["3","Warrington Township","Alexander Nesbit"],
      ["4","Monaghan Township","Andrew Willson"],
      ["5","Huntington Township","Francis Bonner"],
      ["6","Huntington Township","William Dodds"],
      ["7","Reading Township","John Oblanas"],
      ["8","Dover Township","Daniel May"]
    ]],
    "97-1777-2": [[["Col.","William Rankin"],["Lt. Col.","John Ewing"],["Major","John Morgan"]], [
      ["1","Newberry Township","William Aston"],
      ["2","Newberry Township","John Rankin"],
      ["3","Manchester Township","Simon Copenhafer, Jr."],
      ["4","Hellam Township","Philip Cartner"],
      ["5","Manchester Township","Emanuel Herman"],
      ["6","Newberry Township","John Mansberger"],
      ["7","Manchester Township","Yost Harbaugh"],
      ["8","Hellam Township","William Walls"]
    ]],
    "97-1780-3": [[["Lt. Col.","Michael Smyser"],["Major","William Ashton"]], [
      ["1","Manchester Township","Reinhart Bott"],
      ["2","Newberry Township","Henry Matthias"],
      ["3","Newberry Township","John McMaster"],
      ["4","Manchester Township","Philip Jacob King"],
      ["5","Newberry Township","Thomas Goald"],
      ["6","Hellam Township","Jacob Comfort"],
      ["7","Manchester Township","Simon Koppenhaffer"]
    ]],
    "97-1777-3": [[["Col.","David Jamison"],["Lt. Col.","Albright"],["Major","Wm. Scott"]], [
      ["1","Windsor Township","Jacob Beaver"],
      ["2","York Township","Godfrey Frey"],
      ["3","York Town","Peter Ford"],
      ["4","York Town","Christopher Lauman"],
      ["5","Windsor Township","Alexander Ligget"],
      ["6","York Township","George Long"],
      ["7","York Town","Michael Hahn"]
    ]],
    "97-1780-1": [[["Lt. Col.","Henry Miller"],["Major","William Bailey"]], [
      ["1","York Town","John Ehrman"],
      ["2","York Township","George Long"],
      ["3","York Town","Michael Hahn"],
      ["4","York Township","Peter Ford"],
      ["5","Windsor Township","Conrad Reader"],
      ["6","Windsor Township","Michael Kaufelt"],
      ["7","York Town","Ephraim Pennington"]
    ]],
    "97-1777-4": [[["Col.","John Andrews"],["Lt. Col.","Wm. Walker"],["Major","Simon Vanorsdale"]], [
      ["1","Menallen Township","William Hamilton"],
      ["2","Tyrone Township","John King"],
      ["3","Menallen Township","William Gilliland"],
      ["4","Straban Township","Samuel Morrison"],
      ["5","Mount Pleasant Township","John McIlvain"],
      ["6","Menallen Township","John Stockton"],
      ["7","Mount Pleasant Township","Samuel Irwin"],
      ["8","Straban Township","Thomas Stockton"]
    ]],
    "97-1780-4": [[["Lt. Col.","William Gillellan"],["Major","John King"]], [
      ["1","Menallen Township","John Colmery"],
      ["2","Straban Township","Robert Campble"],
      ["3","Menallen Township","David Stockton"],
      ["4","Menallen Township","Joseph Pollack"],
      ["5","Mount Pleasant Township","Josiah Carr"],
      ["6","Tyrone Township","James Elliott"],
      ["7","Straban Township","Andrew Peterson"],
      ["8","Mount Pleasant Township","John McIlwane"]
    ]],
    "97-1777-5": [[["Col.","Joseph Jeffries"],["Lt. Col.","Michael Ege"]], [
      ["1","Cumberland Township","Thomas Latta · John Mayer"],
      ["2","Cumberland Township","Adam Black"],
      ["3","Hamiltonban Township","William McClean"],
      ["4","Hamiltonban Township","David Wilson"],
      ["5","Cumberland Township","Joseph Morrison"],
      ["6","Hamiltonban Township","William Miller"],
      ["7","Mount Joy Township","Thomas Orbison"],
      ["8","Cumberland Township","John Baxton"]
    ]],
    "97-1780-2": [[["Lt. Col.","Moses McClean"],["Major","John Edie"]], [
      ["1","Cumberland Township","Samuel Cabane"],
      ["2","Hamiltonban Township","Thomas Bigham"],
      ["3","Cumberland Township","Robert Bigham"],
      ["4","Hamiltonban Township","James Miller"],
      ["5","Mount Joy Township","Thomas Orbison"],
      ["6","Cumberland Township","Thomas Johnston"],
      ["7","Cumberland Township","William Lindsay"],
      ["8","Hamiltonban Township","Thomas Clingen"]
    ]],
    "97-1777-6": [[["Col.","Wm. Ross"]], [
      ["1","Fawn Township","John Laird"],
      ["2","Hopewell Township","Isaac McKissick"],
      ["3","Chanceford Township","Joseph Reed (ferryman)"],
      ["4","Fawn Township","William Gray"],
      ["5","Hopewell Township","James Maffet"],
      ["6","Chanceford Township","John Rippey"],
      ["7","Chanceford Township","Joseph Reed, Esq."],
      ["8","Chanceford Township","Thomas McNarry"]
    ]],
    "97-1780-8": [[["Lt. Col.","John Laird"],["Major","David Wiley"]], [
      ["1","Hopewell Township","James Maffet"],
      ["2","Chanceford Township","Thomas Manery"],
      ["3","Fawn Township","Humphrey Andrews"],
      ["4","Chanceford Township","John Caldwell"],
      ["5","Hopewell Township","Samuel Fulton"],
      ["6","Fawn Township","James Edger"]
    ]],
    "97-1777-7": [[["Col.","David Kennedy"],["Lt. Col.","Jas. Agnew"],["Major","John Weams"]], [
      ["1","Codorus Township","John Meyer"],
      ["2","Paradise Township","Thomas White"],
      ["3","Shrewsbury Township","John Miller"],
      ["4","Paradise Township","Peter Zollinger"],
      ["5","Shrewsbury Township","John Ehrman"],
      ["6","Codorus Township","George Geiselman"],
      ["7","Paradise Township","Jacob Ament"],
      ["8","Codorus Township","John Shearer"]
    ]],
    "97-1780-5": [[["Lt. Col.","Francis Jacob Remer"],["Major","Joseph Willson"]], [
      ["1","Paradise Township","Thomas White"],
      ["2","Shrewsbury Township","Aquilla Wiley"],
      ["3","Paradise Township","Peter Zollinger"],
      ["4","Codorus Township","Michael Leighner Resler"],
      ["5","Shrewsbury Township","Henry Ferree"],
      ["6","Paradise Township","Andrew Paly"],
      ["7","Codorus Township","George Geishelman"],
      ["8","Codorus Township","John Sherrer"]
    ]],
    "97-1777-8": [[["Col.","Henry Slagle"]], [
      ["1","Heidelberg Township","Nicholas Gelwix"],
      ["2","Heidelberg Township","Casper Reinacker"],
      ["3","Manheim Township","Henru Dewalt (ensign) · Jos. Reed"],
      ["4","Germany Township","Frederick Kurtz"],
      ["5","Berwick Township","Peter Ickes"],
      ["6","Manheim Township","Leonard Jennewein"],
      ["7","Berwick Township","Andrew Foreman"],
      ["8","Germany Township","Abraham Sell"]
    ]],
    "97-1780-7": [[["Lt. Col.","Adam Winterode"],["Major","Joseph Lilley"]], [
      ["1","Heidelberg Township","Simon Clare"],
      ["2","Heidelberg Township","Michael Carl"],
      ["3","Manheim Township","Conrad Sherets"],
      ["4","Germany Township","Abraham Forrie"],
      ["5","Germany Township","Henry Moore"],
      ["6","Berwick Township","Peter Ickes"],
      ["6","Berwick Township","Andrew Foreman"],
      ["7","Manheim Township","John Wampler"]
    ]],
    "94-1780-6B": [[["Lt. Col.","Robert Curry"]], [
      ["1","Plymouth Township","Andrew Norry (Curry)"],
      ["2","Whitpain Township","Abraham Wentz · George Walter (April 1782)"],
      ["3","Worcester Township","John Lowry"],
      ["4","Providence Township (Upper District)","Thomas Austin · Jacob Peterman"],
      ["5","Norriton Township","John Wentz"],
      ["6","Whitemarsh Township","William Johnson"],
      ["7","Providence Township (Middle District)","William Nelson"],
      ["8","Providence Township (Lower District)","Arnold Francis"]
    ]]
  };

  function district(unit, row, year) {
    const [start,, name,,,, ref] = row;
    const number = parseInt(name, 10) || 0;
    const key = [ref,start,number].join("-");
    if (!districts[key]) return;
    const [staff, entries] = districts[key];
    const artillery = !number;
    const enrolled = ref === 91 && start === 1778;
    const later = year >= 1780;
    const uncertain = new Set(entries.map(c => c[0])).size !== entries.length || entries.some(c => c[0].includes("?"));
    const complete = !uncertain && (entries.length >= 8 || artillery);
    const notes = [];
    if (key === "94-1780-6") {
      const [other, list] = districts["94-1780-6B"];
      notes.push("The county guide labels two lists as the 6th Battalion in 1780. The chart follows McVeagh’s list. The separate list under " +
        other[0][0] + " " + other[0][1] + " names " + list.map(([,town,captain]) => captain + " (" + town + ")").join(", ") + ".");
    }
    if (ref === 89 && start === 1783) notes.push(entries.length ?
      "Only four companies are explicitly identified for 1783." :
      "The 1783 heading names the field officer. The company columns below it cover 1777 and 1780.");
    if (key === "89-1777-5") notes.push("The archives report no surviving 1777 rolls. The captain names are tentative and the district matches uncertain.");
    if (ref === 95 && [2,4].includes(number)) notes.push("The 2nd and 4th battalions exchanged Companies 5 through 8 before 22 March 1782. The roster follows the earlier districts.");
    if (key === "87-1780-7") notes.push("The guide puts John Pitt under 1777 but dates his term to 1780–82. His number is uncertain.");
    if (uncertain) notes.push("The source repeats or questions some company numbers. Each line identifies a recorded entry.");
    if (entries.length && !complete && !uncertain && !notes.length) notes.push("The guide identifies " + entries.length + " companies. The full district total is uncertain.");
    const companies = entries.map(([id, town, names, detail]) => {
      const n = parseInt(id,10);
      const title = n ? n + (["","st","nd","rd"][n] || "th") + " Company" + (id.includes("?") ? " (?)" : "") : "Unnumbered company";
      const [captain, ...also] = names.split(" · ");
      return {title, number:id, captain, officers:Array.isArray(detail) ? detail : [],
        note:[town, also.length ? "Also listed as captain · " + also.join(" · ") : ""].filter(Boolean).join(" · "),
        ...(typeof detail === "number" ? {roles:{"Men enrolled":detail}} : {})};
    });
    Object.assign(unit, {
      summary: artillery ? "The Philadelphia artillery list for " + start + " identifies " + entries.length + " companies." :
        "The " + start + " arrangement groups men by home district. When a class entered active service, its men formed new companies drawn from those districts.",
      note:["Officer names cover the arrangement and may include successors.", ...notes].join(" "),
      staff, companies, count:complete ? companies.length : null,
      partialRoles:true, companyTitle:enrolled ? "First company enrollment" : "Commissioned company officers",
      roles:artillery ? {Captain:1} : enrolled ? null : {Captain:1, [later ? "Lieutenant" : "Lieutenants"]:later ? 1 : 2, Ensign:1},
      companyNote:enrolled ? "The 1 May 1778 return counts men enrolled in each company. Field strength could differ." :
        artillery ? "The diagram shows the captain’s post. The guide gives no company strengths." +
          (year === 1779 ? " It leaves the 6th Company’s captain unnamed." : "") :
        "Only commissioned company posts under the " + (later ? "1780" : "1777") + " militia law are shown. The law provided for eight subdivisions per district. Local returns vary.",
      sources:artillery ? [guide] : [guide,acts[later ? 1 : 0]]
    });
  }

  // Company lists use the order of the printed returns, not tactical position.
  // The six numbered 1776 battalions became the 2nd through 7th regiments.
  const battalions = [
    null,
    [72, "John Philip De Haas", "James Irvine", "Anthony James Morris", "Jonathan Jones|William Williams|Josiah Harmar|Thomas Dorsey|William Jenkins|Augustin Willet|Marien Lamar|Benjamin Davis"],
    [99, "Arthur St. Clair", "William Allen", "Joseph Wood", "Thomas Craig|William Butler|John Brisban|Rudolph Bunner|Stephen Bayard|John Huling|John Reese|Samuel Watson"],
    [132, "John Shee", "Lambert Cadwalader", "Henry Bicker", "William West|Alexander Graydon|David Lennox|Thomas Langhorne Byles|Joseph Hubley|Walter Stewart|Peter Scull|Henry Allice"],
    [166, "Anthony Wayne", "Francis Johnston", "Nicholas Haussegger", "Thomas Robinson|Caleb North|Thomas Church|Frederick Vernon|James Moore|James Taylor|Joseph Potts|Alexander Johnston (acting)"],
    [174, "Robert Magaw", "Joseph Penrose", "George Nagel", "John Beatty|John Miller|Samuel Benezet|Christopher Stuart|John Spohn|Nathaniel Vansandt|Peter Decker|John Richardson"],
    [208, "William Irvine", "Thomas Hartley", "James Dunlop", "David Grier|Abraham Smith|Samuel Hay|Jeremiah Tolbert|William Rippey|Moses McClaine|James A. Wilson|Robert Adams"]
  ];
  const sixthOfficers = [
    ["John McDowal","Abdul McCallister","William Nichols"],
    ["John Alexander","William Irvine","Samuel Montgomery"],
    ["John Grier","Alexander Parker","William Miller"],
    ["John McDonald","Thomas Brown","William Graham"],
    ["William Alexander","John Brooke","William Lusk"],
    ["Samuel Eddy","John Hoge","Robert Hoops"],
    ["Lewis Bush","Robert Wilson","Joseph Culbertson"],
    ["William Bratton","Samuel McFerran","Wm. Neiper"]
  ];
  const colonels = [
    null,
    ["James Chambers","James Chambers","James Chambers","James Chambers","Daniel Brodhead","Daniel Brodhead","Daniel Brodhead"],
    ["Henry Bicker","Walter Stewart","Walter Stewart","Walter Stewart","Walter Stewart","Walter Stewart","Richard Humpton"],
    ["Thomas Craig","Thomas Craig","Thomas Craig","Thomas Craig","Thomas Craig","Thomas Craig","Richard Butler"],
    ["Lambert Cadwalader","Lambert Cadwalader","William Butler","William Butler","William Butler","William Butler"],
    ["Francis Johnston","Francis Johnston","Francis Johnston","Francis Johnston","Richard Butler","Richard Butler"],
    ["Robert Magaw","Robert Magaw","Robert Magaw","Robert Magaw","Richard Humpton","Richard Humpton"],
    ["William Irvine","William Irvine","William Irvine","Josiah Harmar"],
    ["Daniel Brodhead","Daniel Brodhead","Daniel Brodhead","Daniel Brodhead"],
    ["Richard Butler","Richard Butler","Richard Butler","Richard Butler"],
    ["George Nagel","Richard Humpton","Richard Humpton","Richard Humpton"],
    ["Richard Humpton","Richard Humpton","Adam Hubley","Adam Hubley"],
    ["William Cooke","William Cooke"]
  ];

  // Selected concurrent field commissions in Heitman's Pennsylvania Line.
  // A change of command need not have coincided with a change in establishment.
  function fieldOfficers(n, year, early) {
    const beforeJuly = year < 1778 || (year === 1778 && early);
    switch (n) {
      case 1: return year === 1783 ? ["Josiah Harmar","Frederick Vernon"] : ["Thomas Robinson","James Moore"];
      case 2:
        if (beforeJuly) return ["Henry Miller","William Williams"];
        if (year === 1783) return ["Thomas Robinson","James Moore"];
        return [year < 1781 ? "John Murray" : "Caleb North","James Hamilton"];
      case 3:
        if (beforeJuly) return ["Rudolph Bunner","John Huling"];
        if (year === 1783) return ["Stephen Bayard","James Grier"];
        if (year < 1780) return ["William Williams","Thomas L. Byles"];
        return [year === 1780 ? "Christopher Stuart" : "Josiah Harmar","William Alexander"];
      case 4: return ["William Butler",year < 1781 ? "Thomas Church" : "Evan Edwards"];
      case 5: return [year < 1779 ? "Persifor Frazer" : "Francis Mentges",
        year < 1780 ? "Christopher Stuart" : year === 1780 ? "George Tudor" : "Thomas L. Moore"];
      case 6: return [year < 1781 ? "Josiah Harmar" : "Stephen Bayard",year < 1781 ? "Jeremiah Talbot" : "James Grier"];
      case 7: return [year < 1780 ? "David Grier" : "Josiah Harmar",year < 1779 ? "Samuel Hay" : "James Parr"];
      case 8: return ["Stephen Bayard","Frederick Vernon"];
      case 9: return [beforeJuly ? "Matthew Smith" : "Caleb North",year < 1779 ? "Francis Nichols" : "Thomas L. Moore"];
      case 10: return [beforeJuly ? "Adam Hubley" : "Samuel Hay","James Grier"];
      case 11: return year < 1779 ? ["Caleb North","Francis Mentges"] : ["Adam Hubley","Evan Edwards"];
      case 12: return ["Neigel Gray",year < 1778 ? "James Crawford" : null];
      default: return [];
    }
  }

  function continental(unit, year, name) {
    const n = parseInt(name, 10);
    if (name === "1st Continental Regiment") {
      Object.assign(unit, {
        count:9, strength:"", caption:"Rifle companies", early:false, switchPeriod:null,
        summary:"William Thompson’s Pennsylvania riflemen became the 1st Continental on 1 January. Edward Hand’s letter from Delancey’s Mills lists nine captains by seniority.",
        note:"Hand asked Washington to fill the vacant majority. The regiment reorganized as the eight-company 1st Pennsylvania on 1 January 1777.",
        staff:[["Colonel","Edward Hand"],["Lt. Col.","James Chambers"],["Major","Vacant in Hand’s letter"],["Adjutant","David Ziegler"],["Quartermaster","Frederick Hubley"]],
        companies:["Robert Cluggage","Mathew Smith","James Ross","Henry Miller","Charles Craig","James Grier","David Harris","James Parr","James Hamilton"].map(captain => ({captain,arm:"light"})),
        roles:{Captain:1,Lieutenants:3}, partialRoles:true, companyTitle:"Rifle company officers",
        companyNote:"The rifle rolls distinguish three grades of lieutenant. This record lists only commissioned positions.",
        sources:[rolls(615), rolls(21), rolls(633)]
      });
      return;
    }
    unit.sources.push(heitman);
    if (year === 1776 && name.endsWith("Pennsylvania Battalion")) {
      const [page, col, lt, major, names] = battalions[n];
      unit.staff.splice(0,1,["Colonel",col],["Lt. Col.",lt],["Major",major]);
      unit.companies = names.split("|").map((captain,i) => n === 6 ? {captain,
        officers:sixthOfficers[i].map((person,j) => [["1st Lt.","2nd Lt.","Ensign"][j],person])} : {captain});
      unit.summary = "The " + name + " supplied the nucleus of the " + ["","2nd","3rd","4th","5th","6th","7th"][n] + " Pennsylvania Regiment.";
      unit.note = "These officers appear in the 1776 lists and may have served at different times. The company model shows authorized positions.";
      unit.sources.push(rolls(page));
      if (n === 1) {
        unit.roles = {Captain:1,Lieutenant:1,Ensign:1,Sergeants:4,Corporals:4,Privates:68};
        unit.companyTitle = "Original company plan";
        unit.strength = "";
        unit.caption = "Original company plan";
        unit.early = false;
        unit.switchPeriod = null;
        unit.companyNote = "The first battalion began under the October 1775 establishment. Captains changed during recruitment.";
        unit.sources = [heitman,rolls(62),rolls(72)];
      }
      return;
    }
    if (name.startsWith("Mackay")) {
      unit.staff.splice(0,1,["Colonel","Aeneas Mackay"],["Lt. Col.","George Wilson"],["Major","Richard Butler"]);
      unit.summary = "Eight companies organized at Kittanning for frontier defense. They became the 8th Pennsylvania on 1 January 1777.";
      return;
    }
    const officer = year === 1776 ? "William Cooke" :
      year === 1778 && unit.early && n === 2 ? "Henry Bicker" :
      year === 1778 && unit.early && n === 10 ? "George Nagel" : colonels[n]?.[year-1777];
    if (officer) {
      const rank = ["William Butler","Josiah Harmar","Adam Hubley"].includes(officer) ? "Lt. Col." : "Colonel";
      const [lt,major] = fieldOfficers(n,year,unit.early);
      const selected = [[rank,officer]];
      if (lt && lt !== officer) selected.push(["Lt. Col.",lt]);
      if (major) selected.push(["Major",major]);
      unit.staff.splice(0,1,...selected);
      unit.note += " The names identify selected field commissions during the year. Officers could be absent or prisoners.";
    }
  }

  function stateTroops(unit, name, year) {
    if (name === "Pennsylvania State Musketry Battalion") {
      Object.assign(unit, {
        summary:"Pennsylvania raised Samuel Atlee’s eight musket companies at Chester in spring 1776. Atlee was captured and Caleb Parry killed on Long Island on 27 August.",
        staff:[["Colonel","Samuel J. Atlee"],["Lt. Col.","Caleb Parry"],["Major","James Potts (until 11 July)"]],
        count:8, companies:["Patrick Anderson","Peter Z. Lloyd","Francis Murray","Abraham Marshall","Thomas Herbert","Abraham Dehuff","John Nice","Joseph Howell Jr."],
        roles:{Captain:1,Lieutenant:1,Ensign:1,Sergeants:2,Corporals:2,Drummer:1,Fifer:1,Privates:52},
        companyNote:"The March plan allowed 52 privates per company. The figures distribute the battalion’s officers, noncommissioned officers and musicians equally.",
        sources:[rolls(257),rolls(472)]
      });
      return;
    }
    if (name === "Pennsylvania State Rifle Regiment") {
      const lists = [
        ["Henry Shade","Casper Weitzel","Richard Brown","Philip Albright","Lewis Farmer","Andrew Long"],
        ["John Murray","John Marshall","William Peebles","Henry Christ Jr.","Joseph Erwin","Peter Grubb Jr."]
      ];
      Object.assign(unit, {
        summary:"Samuel Miles raised two battalions of six companies each at Marcus Hook. The March plan called for 500 men in each battalion.",
        note:"The order groups the company rolls by battalion. Henry Shade’s company passed to John McGowan in October.",
        staff:[["Colonel","Samuel Miles"],["1st Battalion","Lt. Col. James Piper and Maj. Ennion Williams"],["2nd Battalion","Lt. Col. Daniel Brodhead and Maj. John Patton"],["Chaplain","William Rogers"]],
        count:12, companies:lists.flatMap((list,b) => list.map(captain => ({captain,arm:"light",title:(b ? "2nd" : "1st") + " Battalion · Rifle company"}))),
        roles:{Captain:1,Lieutenants:3,Sergeants:4,Drummer:1,Fifer:1,"Rank and file":72},
        companyNote:"The March plan specified 72 rank and file in each company. The figures divide the battalion’s other positions equally among the six companies.",
        sources:[rolls(256),rolls(263),rolls(322),rolls(420),heitman]
      });
      return;
    }
    const line = name.startsWith("13th");
    const captains = ["Patrick Anderson","John Marshall","John Nice","Matthew Scott","James F. Moore","John Spear","John Clark","Robert Gray","John Robb","James Carnahan","John Pugh"];
    Object.assign(unit, {
      summary:line ? "The State Regiment of Foot joined the Pennsylvania Line on 12 November 1777 as the 13th Pennsylvania. It merged into the 2nd Pennsylvania on 1 July 1778." :
        "The 30 April plan combined eight musket and two rifle companies. John Pugh’s independent company joined on 17 June, bringing the return to eleven.",
      note:line ? "Stewart reported on 27 October that Captain Pugh had resigned. He divided Pugh’s men among the other ten companies." :
        "Ludwick Sprogell’s return of 20 June 1777 lists the captains in this order and reports 477 privates present fit for duty.",
      staff:[["Colonel","Walter Stewart"],["Lt. Col.","Lewis Farmer"],["Major","John Murray"],["Second major",year === 1778 ? "Francis Murray (captured in February)" : "Francis Murray"],["Adjutant","Francis Ruth"],["Quartermaster","Andrew Lytle"]],
      early:false, switchPeriod:null,
      count:line ? 10 : 11, companies:captains.slice(0,line ? 10 : 11).map((captain,i) => ({captain,
        number:String(i+1), title:(i+1) + (["st","nd","rd"][i] || "th") + " Company",
        note:i===10 ? "Former French Creek powder mill guard" : ""})),
      strength:line ? "" : "477 privates fit for duty", partialRoles:true, roles:{Captain:1}, caption:line ? "Continental roster" : "June 1777 return",
      companyTitle:"Company officers", companyNote:line ? "The roster names ten remaining captains. Individual company strengths are uncertain." : "The return records each captain and gives the strength for the regiment as a whole.",
      sources:[rolls(520),rolls(522),wright(268),["Pennsylvania Archives · Fifth Series, Vol. III, p. 693","https://wolfensberger.org/pages/library/books/Pennsylvania/pennsylvaniaarch24penn.pdf#page=703"]]
    });
  }

  function volunteers(unit, row) {
    const name = row[2];
    if (name.endsWith("Philadelphia Associates")) {
      const [officers,ncos,rank] = [[41,24,341],[32,36,360],[40,46,400],[33,39,285],[19,23,180]][parseInt(name,10)-1];
      Object.assign(unit, {
        summary:"This volunteer battalion served with Hugh Mercer’s Flying Camp in New Jersey. The July 1776 return lists " + officers + " officers, " + ncos + " noncommissioned officers and " + rank + " rank and file present under arms.",
        note:"The July return gives battalion totals. Pennsylvania introduced compulsory militia districts the following year.",
        strength:rank + " rank and file under arms", staff:[["Flying Camp","Brig. Gen. Hugh Mercer"]], count:null, companies:[], roles:null, sources:[guide]
      });
      return;
    }
    const label = name.split(" · ")[1].replace("Wm ","William ");
    const captured = ["Frederick Watts","William Montgomery","Richard McAllister"].includes(label);
    const phila = name.startsWith("Philadelphia");
    const detail = label === "John Cadwalader" ? "Lt. Col. John Nixon led Cadwalader’s battalion while the colonel commanded the brigade." :
      captured ? "The regiment retained its colonel’s name after his capture at Fort Washington." :
      label === "James Moore" ? "The Trenton Ferry list questions Moore’s identification and also lists Captain Thomas Strawbridge." :
      "The order of battle identifies the command without a company breakdown.";
    Object.assign(unit, {
      summary:phila ? "The Philadelphia volunteers assembled at Bristol with John Cadwalader’s brigade on 25 December 1776." :
        "James Ewing’s brigade included this regiment near Trenton Ferry on 25 December 1776.",
      note:detail, staff:[[captured ? "Captured colonel" : label === "James Moore" ? "Attributed colonel" : "Colonel",label]],
      count:null, companies:label === "James Moore" ? [{title:"Company listed",captain:"Thomas Strawbridge"}] : [], roles:null, sources:[guide,trenton]
    });
    if (label === "John Cadwalader") unit.staff.push(["Lt. Col.","John Nixon"]);
    if (label === "Jacob Morgan") unit.staff.push(["Major","Joseph Cowperthwaite"]);
  }

  window.warRosters.add((code, year, row, unit) => {
    if (code !== "PA" || year < 1776 || year > 1783) return;
    const [, , name, service] = row;
    if (service === "Militia") {
      if (year === 1776) volunteers(unit,row);
      else district(unit,row,year);
    } else if (service === "State troops" || name === "13th Pennsylvania Regiment") {
      stateTroops(unit,name,year);
    } else if (service === "Continental Army") {
      continental(unit,year,name);
    }
  });
})();
