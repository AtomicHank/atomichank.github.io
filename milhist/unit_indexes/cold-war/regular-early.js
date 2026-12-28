// Year-end stations, 1946–1956. A division's named elements are a selection
// from the unit histories. Dates for the training centers follow Wilson's
// tables 20 and 22 and his account of the 1956 closures.
(() => {
  "use strict";
  const cmh = "https://history.army.mil/portals/143/Images/Publications/catalog/";
  const europe = "https://www.usarmygermany.com/Units/";
  const wilson = cmh + "60-14.pdf#page=";
  const shield = cmh + "45-3.pdf#page=";
  const citations = {
    peace: ["Wilson · An Interlude of Peace", wilson + 229],
    war: ["Wilson · The Korean War and Its Aftermath", wilson + 259],
    rotate: ["Wilson · Postwar stations and Operation Gyroscope", wilson + 273],
    pilot: ["Wilson · Airborne division trials", wilson + 296],
    police: ["Army Center of Military History · The U.S. Constabulary", "https://history.army.mil/Unit-History/Force-Structure-Support/The-US-Constabulary-in-Post-War-Germany-1946-52/"],
    occupation: ["Army Combat Studies Institute · Austria", "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/mcgrath_boots.pdf#page=38"],
    sixteen: ["16th Infantry Association · Austria and Berlin", "https://16thinfassn.org/history/historical-galleries/cold-war-1/"],
    berlin: ["The City Becomes a Symbol · Berlin garrison", cmh + "45-4.pdf#page=163"],
    sixth: ["Berlin Command · 6th Infantry", europe + "Berlin%20Brigade/USAREUR_Berlin%20Brigade%202.htm"],
    trust: ["Forging the Shield · Trieste", shield + 146],
    trieste: ["Adjutant General · Trieste station list, June 1952", europe + "TRUST/TRUST_List3.htm"],
    signal: ["USAREUR · Signal construction battalions", europe + "Signal/USAREUR_12thSigGp.htm"],
    bridging: ["USAREUR · 54th Engineer Battalion", europe + "Engineer/USAREUR_54thEngrBn.htm"],
    ord: ["History of Fort Ord · Training missions", "https://www.militarymuseum.org/History%20of%20Fort%20Ord%201917-1972.pdf#page=10"],
    corps: ["Forging the Shield · Seventh Army and the cavalry screen", shield + 46],
    groups: ["Forging the Shield · Artillery and armored groups", shield + 142],
    gun: ["Forging the Shield · 868th Field Artillery", shield + 128],
    truck: ["Army Transportation Corps · 27th Transportation Battalion", "https://transportation.army.mil/history/unit_history/27tb.html"],
    regiments: ["USAREUR · Infantry stations, 1951–58", europe + "Infantry/USAREUR_Infantry%20Units%201.htm"],
    red: ["USAREUR · 1st Division Artillery", europe + "1st%20Inf%20Div/USAREUR_1st%20Inf%20Div%203.htm"],
    armor: ["USAREUR · 2nd Armored Division", europe + "2nd%20Armd%20Div/USAREUR_2nd%20Armd%20Div%201.htm"],
    wheels: ["2nd Armored Division · Camp Hood units, 1948–49", "https://2ndarmoredhellonwheels.com/units/unitinfo/"],
    tank: ["37th Tank Battalion · Assignment to the 4th Armored Division", "https://irp.cdn-website.com/625ee03c/files/uploaded/History-PDF-Battalion-Page-.pdf#page=15"],
    ninth: ["USAREUR · 9th Infantry Division", europe + "9th%20Inf%20Div/USAREUR_9th%20Inf%20Div.htm"],
    tenth: ["USAREUR · 10th Infantry Division", europe + "10th%20Inf%20Div/USAREUR_10th%20Inf%20Div.htm"],
    carson: ["Fort Carson · 9th Infantry Division", "https://home.army.mil/carson/8716/4822/6058/Fort_Carson_historybook.pdf#page=81"],
    benning: ["15th Infantry Association · Postwar moves", "https://www.15thinfantry.org/documents/issues/October2002.pdf#page=5"],
    hood: ["1st Armored Division · Fort Hood roster, 1954", "https://books.google.com/books/about/1st_Armored_Division_Fort_Hood_Texas.html?id=EIEgogEACAAJ"],
    polk: ["Fort Polk · Exercise Sagebrush", "https://home.army.mil/polk/about/history"],
    scouts: ["Philippine Scouts Heritage Society · Postwar units", "https://www.philippinescouts.org/the-scouts/history/postwwii-scouts"],
    pacific: ["U.S. Army · A Soldier in Kyushu", "https://www.army.mil/article/4604/a_soldier_in_kyushu"],
    ocean: ["The Army in the Pacific · Alaska and Hawaii", cmh + "70-120-1.pdf#page=57"],
    schofield: ["Army Lineage Series · 5th Regimental Combat Team", cmh + "60-3-1.pdf#page=94"],
    tropic: ["25th Infantry Division Association · Infantry assignments", "https://www.25thida.org/units/infantry/"],
    osaka: ["25th Infantry Division Association · Division history", "https://www.25thida.org/division/"],
    reserves: ["34th Infantry · Japan, 1950–52", "https://thekwe.org/topics/branch_accounts/army/p_history_34_inf.htm"],
    cav: ["1st Cavalry Division Association · Occupation of Japan", "https://1cda.org/history/history-99fa/"],
    returns: ["Army Medical Department · Dates in Korea by unit", "https://achh.army.mil/history/book-korea-reister-ch1/"],
    airborne: ["U.S. Army · 11th Airborne Division", "https://www.army.mil/11thairborne"],
    rakkasans: ["Fort Campbell · 187th Airborne rotations", "https://home.army.mil/campbell/4615/5665/9604/Historic_Context_for_the_Cold_War_2006.pdf#page=39"],
    paratroops: ["508th Infantry · Regimental history, 1951–57", "https://ufdcimages.uflib.ufl.edu/AA/00/04/77/37/00064/12-2015.pdf#page=24"],
    japan: ["Library of Congress · Airborne rotation, July 1955", "https://tile.loc.gov/storage-services/service/ndnp/fu/batch_fu_belleview_ver01/data/sn83016244/00517170677/1955070701/0051.pdf#page=1"],
    test: ["327th Infantry · Fort Campbell battle groups", "https://327infantry.org/wp-content/uploads/2022/03/ABU-LOCATOR-LIST.pdf#page=7"],
    americal: ["Americal Legacy Foundation · Caribbean garrisons", "https://www.americalfoundation.org/cold-war/"],
    alaska: ["U.S. Army Alaska · Fort Richardson in the Cold War", "https://home.army.mil/alaska/application/files/6315/0912/6115/Fort_Richardson_Cold_War.pdf#page=26"],
    indianhead: ["U.S. Army · 2nd Infantry Division", "https://www.army.mil/2id"],
    green: ["Fort Carson · 10th Special Forces Group", "https://home.army.mil/carson/units-tenants/tenants/10sfg/10sfg-history"],
    groupsf: ["Army Center of Military History · First Special Forces groups", cmh + "90-23-1.pdf#page=17"]
  };
  const keys = Object.keys(citations);
  const rows = [];
  function add(from, to, type, name, station, note, units, references, id) {
    const refs = references.split(" ").map(key => keys.indexOf(key));
    rows.push({ from, to, component: "ra", name, station, type, note, units, refs, ...(id && { id }) });
  }
  const ord = n => n + (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th");
  const series = (kind, numbers) => numbers.map(n => ord(n) + " " + kind);
  const infantry = (...numbers) => series("Infantry Regiment", numbers);
  const air = (...numbers) => series("Airborne Infantry Regiment", numbers);
  const artillery = (...numbers) => series("Field Artillery Battalion", numbers);
  const armor = (...numbers) => series("Tank Battalion", numbers);
  const rifles = (...numbers) => series("Armored Infantry Battalion", numbers);
  const titles = { infantry: "Infantry", armor: "Armored", airborne: "Airborne" };
  function division(from, to, n, type, station, note, units, refs) {
    add(from, to, type, ord(n) + " " + titles[type] + " Division", station, note, units, refs, n + (type === "armor" ? "AD" : "ID"));
  }

  // Occupation forces and the General Reserve. Keep detached elements
  // geographically visible even when the division headquarters was elsewhere.
  const bigRedOne = [...infantry(16, 18, 26), ...artillery(5, 7, 32, 33)];
  division(1946, 1947, 1, "infantry", "Germany", "The 16th Infantry served separately in Austria and Berlin.", [...infantry(18, 26), ...artillery(5, 7, 32, 33)], "peace occupation berlin red");
  division(1948, 1954, 1, "infantry", "Germany", "The 16th Infantry rejoined the division in Germany in 1948.", bigRedOne, "peace occupation corps regiments red");
  division(1955, 1956, 1, "infantry", "Fort Riley, Kansas", "The 1st and 10th Divisions exchanged stations in the first Operation Gyroscope rotation.", bigRedOne, "rotate regiments red");
  const indianhead = infantry(9, 23, 38);
  division(1946, 1949, 2, "infantry", "Fort Lewis, Washington", "General Reserve on the Pacific coast.", indianhead, "peace indianhead");
  division(1954, 1955, 2, "infantry", "Fort Lewis, Washington", "The division took over the 44th Infantry Division’s station after returning from Korea.", indianhead, "rotate indianhead");
  division(1956, 1956, 2, "infantry", "Fort Richardson, Alaska", "The division exchanged stations with the 71st Infantry Division.", indianhead, "rotate indianhead");
  division(1946, 1947, 3, "infantry", "Camp Campbell, Kentucky", "The division returned from Germany in September 1946.", infantry(7, 15, 30), "peace benning");
  division(1948, 1949, 3, "infantry", "Fort Benning, Georgia", "The division split its forces between Fort Benning and Fort Devens, Massachusetts.", infantry(7, 15, 30), "peace benning");
  division(1954, 1956, 3, "infantry", "Fort Benning, Georgia", "The division returned from Korea and took over the 47th Infantry Division’s station.", infantry(7, 15, 30), "rotate benning");
  division(1946, 1946, 88, "infantry", "Italy", "The division guarded the northeastern frontier before the Trieste garrison became a separate force.", infantry(349, 350, 351), "peace trust occupation");
  division(1946, 1946, 12, "infantry", "Philippines", "The Army reorganized the Philippine Division with Philippine Scouts and disbanded the division the following year.", [...infantry(43, 44, 45, 57), ...artillery(23, 24, 88), "56th Engineer Battalion"], "peace scouts");
  division(1946, 1949, 24, "infantry", "Kyushu, Japan", "Occupation duty across southern Japan.", infantry(19, 21, 34), "peace pacific");
  division(1952, 1952, 24, "infantry", "Japan", "The division returned to Japan in February 1952. It went back to Korea in July 1953.", infantry(19, 21, 34), "war returns reserves");
  division(1946, 1946, 25, "infantry", "Japan", "Occupation duty in the Osaka area.", infantry(4, 27, 35), "peace osaka");
  division(1947, 1949, 25, "infantry", "Japan", "The 24th Infantry joined the division in February 1947.", infantry(24, 27, 35), "peace tropic");
  division(1954, 1956, 25, "infantry", "Schofield Barracks, Hawaii", "The division moved from Korea to Hawaii in October 1954.", infantry(14, 27, 35), "rotate tropic");
  division(1948, 1949, 7, "infantry", "Japan", "The division moved out of Korea during the occupation drawdown.", infantry(17, 31, 32), "peace war");
  function cavalry(from, to, note, regiments) {
    add(from, to, "infantry", "1st Cavalry Division", "Japan", note, [...series("Cavalry Regiment", regiments), ...artillery(99)], "peace cav war returns", "1CD");
  }
  cavalry(1946, 1948, "The division occupied the Tokyo area with four dismounted cavalry regiments.", [5, 7, 8, 12]);
  cavalry(1949, 1949, "In March the division adopted the three-regiment infantry organization and inactivated the 12th Cavalry.", [5, 7, 8]);
  cavalry(1951, 1956, "The division returned to Japan at the end of December 1951. Its cavalry regiments served as infantry.", [5, 7, 8]);
  division(1946, 1956, 82, "airborne", "Fort Bragg, North Carolina", "The Army kept the division in its strategic reserve. The 325th started the period as glider infantry.", air(325, 504, 505), "peace war");
  division(1946, 1948, 11, "airborne", "Japan", "The occupation division combined glider and parachute infantry.", ["187th Glider Infantry Regiment", "188th Glider Infantry Regiment", "511th Parachute Infantry Regiment"], "peace airborne");
  division(1949, 1949, 11, "airborne", "Camp Campbell, Kentucky", "The division returned from Japan with two active regimental combat teams.", air(187, 511), "peace airborne");
  division(1950, 1950, 11, "airborne", "Fort Campbell, Kentucky", "The 187th left for Korea as a separate regimental combat team.", air(188, 511), "war airborne");
  division(1951, 1955, 11, "airborne", "Fort Campbell, Kentucky", "Airborne reserve in the United States.", air(188, 503, 511), "war airborne regiments");
  division(1956, 1956, 11, "airborne", "Augsburg, Germany", "The division replaced the 5th Infantry Division in southern Germany.", air(188, 503, 511), "rotate airborne regiments");
  division(1956, 1956, 101, "airborne", "Fort Campbell, Kentucky", "The Army tested its five-battle-group airborne organization here before the wider Pentomic conversion.", [187, 327, 501, 502, 506].map(n => "Airborne Battle Group, " + ord(n) + " Infantry"), "pilot test");
  rows[rows.length - 1].structure = "pentomic";
  rows[rows.length - 1].rifles = 5;

  // The training divisions staffed replacement centers. Their titles and
  // patches remained in use even though the centers did not field divisions.
  function center(from, to, n, branch, station) {
    const note = "The division ran a training center for individual replacements.";
    add(from, to, "training", ord(n) + " " + titles[branch] + " Division", station, note, [], "peace war rotate", n + (branch === "armor" ? "AD" : "ID"));
  }
  center(1947, 1954, 3, "armor", "Fort Knox, Kentucky");
  center(1947, 1949, 4, "infantry", "Fort Ord, California");
  center(1947, 1949, 5, "infantry", "Fort Jackson, South Carolina");
  center(1947, 1953, 9, "infantry", "Fort Dix, New Jersey");
  center(1948, 1953, 10, "infantry", "Fort Riley, Kansas");
  center(1948, 1948, 17, "airborne", "Camp Pickett, Virginia");
  center(1948, 1948, 101, "airborne", "Camp Breckinridge, Kentucky");
  center(1948, 1955, 5, "armor", "Camp Chaffee, Arkansas");
  center(1950, 1955, 6, "armor", "Fort Leonard Wood, Missouri");
  center(1950, 1955, 6, "infantry", "Fort Ord, California");
  center(1950, 1952, 7, "armor", "Camp Roberts, California");
  center(1950, 1953, 8, "infantry", "Fort Jackson, South Carolina");
  center(1950, 1952, 101, "airborne", "Camp Breckinridge, Kentucky");
  center(1951, 1952, 5, "infantry", "Indiantown Gap, Pennsylvania");
  center(1954, 1955, 69, "infantry", "Fort Dix, New Jersey");
  center(1954, 1955, 101, "airborne", "Fort Jackson, South Carolina");

  // Mobilization, replacements for federalized Guard divisions and the
  // initial transatlantic and Alaska exchanges under Operation Gyroscope.
  division(1950, 1950, 4, "infantry", "Fort Benning, Georgia", "The division left the Fort Ord training center to prepare for service in Europe.", infantry(8, 12, 22), "war regiments");
  division(1951, 1955, 4, "infantry", "Germany", "The division joined Seventh Army during the NATO buildup.", infantry(8, 12, 22), "war corps regiments");
  division(1956, 1956, 4, "infantry", "Fort Lewis, Washington", "The division returned from Germany and took over the 71st Division’s position at Fort Lewis.", infantry(8, 12, 22), "rotate regiments");
  const fifth = infantry(2, 10, 11);
  division(1954, 1955, 5, "infantry", "Germany", "The division replaced the federalized 43rd Infantry Division in May 1954.", fifth, "rotate regiments");
  add(1956, 1956, "training", "5th Infantry Division", "Fort Ord, California", "The 11th Airborne took over the German garrisons. At Fort Ord the 5th assumed the 6th Division’s training mission.", [], "rotate ord", "5ID");
  division(1954, 1955, 8, "infantry", "Fort Carson, Colorado", "The division replaced the 31st Infantry Division when the latter returned to state control.", infantry(13, 28, 61), "rotate regiments");
  division(1956, 1956, 8, "infantry", "Germany", "The division exchanged stations with the 9th Infantry Division.", infantry(5, 13, 28), "rotate regiments carson");
  const ninth = infantry(39, 47, 60);
  division(1954, 1955, 9, "infantry", "Göppingen, Germany", "The division took over from the Pennsylvania National Guard’s 28th Infantry Division.", [...ninth, ...artillery(26, 34, 60, 84), ...armor(61)], "rotate ninth");
  division(1956, 1956, 9, "infantry", "Fort Carson, Colorado", "The division returned from Germany under Operation Gyroscope.", ninth, "rotate carson ninth");
  division(1954, 1954, 10, "infantry", "Fort Riley, Kansas", "The division replaced the 37th Infantry Division in the General Reserve.", infantry(85, 86, 87), "rotate tenth");
  division(1955, 1956, 10, "infantry", "Germany", "The regiments occupied posts in Bamberg, Schweinfurt and Aschaffenburg.", [...infantry(85, 86, 87), ...artillery(25, 35, 40, 85), ...armor(62)], "rotate tenth");
  division(1954, 1955, 23, "infantry", "Fort Amador, Panama Canal Zone", "The 33rd Infantry served at Fort Kobbe, the 65th at Camp Losey in Puerto Rico and the 29th at Fort Benning in Georgia.", infantry(29, 33, 65), "rotate americal");
  division(1954, 1955, 71, "infantry", "Fort Richardson, Alaska", "The 53rd Infantry served in Alaska. The division also controlled regiments at Fort Lewis, Washington.", infantry(4, 5, 53), "rotate alaska");
  const ironsides = [...armor(1, 4, 13), ...rifles(25, 701, 702), "16th Armored Engineer Battalion", "47th Armored Medical Battalion"];
  division(1951, 1954, 1, "armor", "Fort Hood, Texas", "The Army reactivated the division in March 1951. The selected battalions reflect its 1954 Fort Hood roster.", ironsides, "war hood");
  division(1955, 1956, 1, "armor", "Fort Polk, Louisiana", "The division established its new headquarters after Exercise Sagebrush in 1955.", armor(1, 4, 13), "hood polk");
  division(1946, 1947, 2, "armor", "Camp Hood, Texas", "Postwar reductions left the division far below authorized strength.", [], "peace");
  division(1948, 1949, 2, "armor", "Camp Hood, Texas", "The division also kept elements at Fort Sill, Oklahoma.", [...armor(66), "17th Armored Engineer Battalion", "82nd Reconnaissance Battalion", "14th Armored Field Artillery Battalion", "508th Armored Field Artillery Battalion"], "peace wheels");
  division(1950, 1950, 2, "armor", "Fort Hood, Texas", "The division remained in the General Reserve while infantry divisions deployed to Korea.", [], "war");
  division(1951, 1956, 2, "armor", "Germany", "Seventh Army’s armored division during the NATO buildup.", [...armor(29, 57, 66, 67), ...rifles(12, 41, 42), "17th Armored Engineer Battalion"], "war armor");
  division(1955, 1955, 3, "armor", "Fort Knox, Kentucky", "The Army converted the training division into a combat formation.", [], "rotate");
  division(1956, 1956, 3, "armor", "Frankfurt, Germany", "The division replaced the 4th Infantry Division in Germany.", rifles(29, 36, 37), "rotate regiments");
  division(1954, 1956, 4, "armor", "Fort Hood, Texas", "Fourth Army activated the division in June 1954 with the new M48 tank.", armor(37), "rotate tank");

  // Independent commands, detachments and supporting formations.
  const con = (...numbers) => series("Constabulary Regiment", numbers);
  add(1946, 1946, "headquarters", "U.S. Constabulary", "Germany", "Three brigades supervised nine regiments in the U.S. zone. The 4th Regiment reported separately in Austria.", con(1, 2, 3, 5, 6, 10, 11, 14, 15), "police");
  add(1947, 1947, "headquarters", "U.S. Constabulary", "Germany", "Two brigade headquarters remained after the 1947 reductions.", con(2, 6, 11, 14, 15), "police");
  add(1948, 1949, "headquarters", "U.S. Constabulary", "Germany", "German police took over more local duties. The 2nd, 6th and 14th Regiments converted to armored cavalry in 1948.", ["2nd Constabulary Brigade"], "police");
  add(1946, 1947, "cavalryRegiment", "4th Constabulary Regiment", "Austria", "The regiment’s Austrian squadrons operated separately from the U.S. Constabulary in Germany.", ["4th Constabulary Squadron", "24th Constabulary Squadron"], "occupation police");
  add(1946, 1947, "infantryRegiment", "16th Infantry Regiment", "Glasenbach, Austria", "The 1st Battalion served in Vienna, the 2nd near Salzburg and the 3rd in Berlin.", ["1st Battalion, 16th Infantry", "2nd Battalion, 16th Infantry"], "sixteen occupation berlin", "1ID");
  add(1946, 1947, "infantryBattalion", "3rd Battalion, 16th Infantry", "Berlin, Germany", "The battalion provided the infantry contingent of the U.S. sector alongside the 16th Constabulary Squadron.", [], "berlin occupation", "1ID");
  add(1947, 1953, "infantryRegiment", "351st Infantry Regiment", "Free Territory of Trieste", "Trieste United States Troops retained the regiment after the 88th Infantry Division closed. The garrison withdrew in 1954.", [], "peace trust");
  add(1952, 1952, "headquarters", "Trieste United States Troops", "Free Territory of Trieste", "The Adjutant General’s June station list identifies these garrison elements.", ["351st Infantry Regiment", "88th Armored Reconnaissance Company", "7106th Engineer Service Company", "7107th Engineer General Service Company", "7th Station Hospital", "281st Military Police Service Company", "23rd Ordnance Maintenance Company", "23rd Quartermaster Company", "7105th Signal Service Company", "9th Transportation Truck Company"], "trieste trust");
  add(1948, 1954, "infantryRegiment", "350th Infantry Regiment", "Austria", "The regiment replaced the 16th Infantry in June 1948 and stayed until the occupation ended in 1955.", [], "occupation");
  add(1950, 1956, "infantryRegiment", "6th Infantry Regiment", "Berlin, Germany", "The regiment joined Berlin Command in October 1950.", [], "sixth regiments");
  add(1950, 1951, "headquarters", "2nd Constabulary Brigade", "Germany", "These were the last operational Constabulary units. They stood down in December 1952.", ["15th Constabulary Squadron", "24th Constabulary Squadron"], "police");
  for (const n of [2, 6, 14]) {
    add(1948, 1956, "cavalryRegiment", ord(n) + " Armored Cavalry Regiment", "Germany", "The regiment converted from the Constabulary in 1948 and screened the frontier. Its maneuver elements carried battalion designations.", ["1st Battalion", "2nd Battalion", "3rd Battalion"], "police corps");
  }
  add(1950, 1950, "headquarters", "Seventh Army", "Germany", "The Army activated this headquarters in November as the U.S. Constabulary headquarters closed.", ["1st Infantry Division"], "police corps");
  add(1951, 1956, "headquarters", "Seventh Army", "Germany", "The two corps controlled the main American ground force in West Germany.", ["V Corps", "VII Corps"], "corps groups");
  add(1953, 1953, "headquarters", "19th Armored Cavalry Group", "Frankfurt, Germany", "V Corps placed its mobile reserve under this headquarters in January 1953.", [...armor(141, 322, 510), ...rifles(373)], "groups");
  add(1953, 1954, "headquarters", "42nd Field Artillery Group", "Germany", "Seventh Army organized the group to support its 280 mm gun battalions. The 868th arrived in October 1953.", artillery(868), "groups gun");
  add(1952, 1952, "headquarters", "10th Special Forces Group", "Fort Bragg, North Carolina", "The Army organized its first Special Forces group here in June 1952.", [], "green");
  add(1953, 1956, "headquarters", "10th Special Forces Group", "Bad Tölz, Germany", "The group moved from Fort Bragg to Bavaria in 1953.", [], "green");
  add(1953, 1956, "headquarters", "77th Special Forces Group", "Fort Bragg, North Carolina", "The Army activated the second Special Forces group in September 1953.", [], "groupsf");
  add(1949, 1949, "infantryRegiment", "4th Regimental Combat Team", "Fort Richardson, Alaska", "The 4th Infantry formed the core of the postwar combat team.", infantry(4), "ocean");
  add(1949, 1949, "infantryRegiment", "5th Regimental Combat Team", "Schofield Barracks, Hawaii", "The final elements of the combat team left Korea for Hawaii in June 1949.", infantry(5), "ocean schofield");
  add(1950, 1951, "infantryRegiment", "34th Infantry Regiment", "Japan", "The regiment returned from Korea and trained replacements while the 24th Infantry Division remained in Korea.", [], "war reserves", "24ID");
  const team187 = ["187th Airborne Infantry Regiment", "674th Airborne Field Artillery Battalion"];
  add(1951, 1952, "infantryRegiment", "187th Airborne Regimental Combat Team", "Japan", "The team left Korea in June 1951. It deployed there again from May to October 1952.", team187, "airborne returns");
  add(1953, 1954, "infantryRegiment", "187th Airborne Regimental Combat Team", "Japan", "The team returned to Japan in October 1953 after the armistice.", team187, "rakkasans");
  add(1955, 1955, "infantryRegiment", "187th Airborne Regimental Combat Team", "Fort Bragg, North Carolina", "The 508th took over the team’s station in Japan in July.", team187, "rakkasans japan");
  const team508 = ["508th Airborne Infantry Regiment", "519th Airborne Quartermaster Company"];
  add(1951, 1951, "infantryRegiment", "508th Airborne Regimental Combat Team", "Fort Benning, Georgia", "The Army formed the combat team in August around a three-battalion regiment.", [team508[0]], "paratroops");
  add(1952, 1954, "infantryRegiment", "508th Airborne Regimental Combat Team", "Fort Benning, Georgia", "The 519th joined the combat team in September 1952.", team508, "paratroops");
  add(1955, 1955, "infantryRegiment", "508th Airborne Regimental Combat Team", "Japan", "The team replaced the 187th in the July air rotation.", [...team508, "427th Airborne Antiaircraft Artillery Battery"], "paratroops japan");
  add(1951, 1956, "engineer", "54th Engineer Battalion", "Leipheim, Germany", "The battalion moved to Leipheim in October 1951. Its work included bridging the Danube and improving the Hohenfels training area.", [], "bridging");
  add(1952, 1955, "signal", "40th Signal Construction Battalion", "Karlsruhe, Germany", "The battalion built communications lines for Seventh Army.", [], "signal");
  add(1956, 1956, "signal", "25th Signal Battalion", "Karlsruhe, Germany", "The battalion replaced the 40th in March, taking over its signal construction mission.", [], "signal");
  const transport = (...numbers) => series("Transportation Company", numbers);
  const truck = (from, to, station, note, units) => add(from, to, "support", "27th Transportation Battalion", station, note, units, "truck");
  truck(1949, 1950, "Germany", "The Army reactivated the truck battalion at Wetzlar. Its crews drove supplies to Berlin after the blockade ended.", []);
  truck(1951, 1952, "Kornwestheim, Germany", "The battalion supported Seventh Army and joined the 10th Transportation Highway Group.", []);
  truck(1953, 1954, "Kornwestheim, Germany", "The October 1953 roster included one medium and five light truck companies.", transport(10, 24, 63, 100, 544, 590));
  truck(1955, 1955, "Kornwestheim, Germany", "Seventh Army reassigned four truck companies in December and transferred petroleum transport to the battalion.", transport(10, 40, 62, 109, 590));
  add(1956, 1956, "support", "4th Transportation Battalion", "Germany", "The battalion took over the 27th’s truck companies in the spring rotation. The 62nd subsequently joined the 29th Battalion.", transport(10, 40, 109, 590), "truck");
  window.coldWar.add("early", Object.values(citations), rows);
})();
