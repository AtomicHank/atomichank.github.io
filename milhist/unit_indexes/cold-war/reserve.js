// Division allotments and selected nondivisional commands. The first postwar
// year records the force being raised. Later entries generally use year-end status.
(() => {
  const sources = [
    'Postwar divisional allotments, tables 18 and 19',
    'Mobilization and the postwar reserve, 1950–56',
    'Pentomic and training divisions, chart 33',
    'ROAD conversions and the Berlin crisis, tables 24 and 25',
    'Reserve reorganization, tables 26 and 30 and chart 41',
    'The Total Army, tables 32 and 33 and chart 43'
  ].map((title, i) => [`U.S. Army, Maneuver and Firepower · ${title}`,
    `https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/lineage/m-f/chapter${i + 8}.htm`]);
  function source(title, url) {
    return sources.push([title, url]) - 1;
  }
  const ny = source('New York National Guard · 27th Division history', 'https://dmna.ny.gov/arng/27bct/?id=history');
  const ca = source('California Military Museum · 40th Armored Brigade lineage', 'https://www.militarymuseum.org/LH40thAB.html');
  const ok = source('U.S. Army · Oklahoma’s 45th Division lineage', 'https://history.army.mil/LinkClick.aspx?fileticket=gL_vdr-lJgY%3D&portalid=143#page=1');
  const tn = source('Tennessee National Guard · 30th Armored Division', 'https://www.tn.gov/military/who-we-are/our-history-military.html');
  const korea = source('National Guard Bureau · The National Guard in the Korean War', 'https://www.nationalguard.mil/portals/31/Documents/About/Publications/Documents/The%20National%20Guard%20in%20the%20Korean%20War.pdf');
  const texas = source('U.S. Army · 49th Armored Division Artillery', 'https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=215');
  const calif = source('California Military Museum · The 40th Infantry Division', 'https://www.militarymuseum.org/division.html');
  const transition = source('U.S. Army · Reserve forces, FY 1974', 'https://history.army.mil/LinkClick.aspx?fileticket=3Sl1a17c_54%3D&portalid=143#page=83');
  const ct = source('43rd Infantry Division Association · Germany, 1950–53', 'https://www.43rd-infantry-division.org/wp-content/uploads/2017/02/web-Jan-Mar-2010.pdf#page=2');
  const pa = source('USAREUR · 28th Infantry Division in Germany', 'https://www.usarmygermany.com/units/28th%20Inf%20Div/USAREUR_28th%20Inf%20Div.htm');
  const oh = source('Ohio National Guard · The 37th Division at Camp Polk', 'https://www.ong.ohio.gov/about-us/history/publications/2022/2022-01-10.pdf#page=1');
  const il = source('Albany Democrat-Herald · 44th Division at Fort Lewis, May 1953', 'https://oregonnews.uoregon.edu/lccn/sn96088460/1953-05-14/ed-1/seq-5.pdf#page=1');
  const rows = [];
  const ordinal = n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : (['th','st','nd','rd'][n % 10] || 'th'));
  function add(component, from, to, name, station, type, refs, note = '', units = [], id = '') {
    rows.push({ component, from, to, name, station, type, refs, note, units, id });
  }
  const ng = (...args) => add('ng', ...args);
  const reserve = (...args) => add('usar', ...args);
  const regiment = (...numbers) => numbers.map(n => ordinal(n) + ' Infantry Regiment');
  function division(component, n, type, from, to, station, refs, note = '', units = []) {
    const designation = {armor:'Armored Division', infantry:'Infantry Division', mechanized:'Infantry Division (Mechanized)',
      airborne:'Airborne Division', training:'Division'}[type];
    const id = n + (type === 'armor' ? 'AD' : 'ID');
    add(component, from, to, ordinal(n) + ' ' + designation, station, type, refs, note, units, id);
  }
  const guardDiv = (...args) => division('ng', ...args);
  const reserveDiv = (...args) => division('usar', ...args);

  // Before 1959, state allotments and federal postings are separate entries
  // where a state retained a second, locally raised headquarters.
  const states = {
    26:'Massachusetts', 27:'New York', 28:'Pennsylvania', 29:'Maryland and Virginia',
    30:'Tennessee and North Carolina', 31:'Alabama and Mississippi', 32:'Wisconsin', 33:'Illinois',
    34:'Iowa and Nebraska', 35:'Kansas and Missouri', 36:'Texas', 37:'Ohio', 38:'Indiana',
    39:'Arkansas and Louisiana', 40:'California', 41:'Washington and Oregon', 42:'New York',
    43:'Connecticut, Rhode Island and Vermont', 44:'Illinois', 45:'Oklahoma', 46:'Michigan',
    47:'Minnesota and North Dakota', 48:'Georgia and Florida', 49:'California', 51:'Florida and South Carolina'
  };
  const called = {28:1950, 31:1951, 37:1952, 40:1950, 43:1950, 44:1952, 45:1950, 47:1951};
  const home = (n, from, to, note = '', units = []) =>
    guardDiv(n, 'infantry', from, to, states[n], [0,1], note, units);
  for (const key of Object.keys(states)) {
    const n = Number(key);
    if (n === 49) {
      guardDiv(52, 'infantry', 1946, 1946, 'California', [0], 'Postwar allotment. Renumbered as the 49th Infantry Division in 1947.');
      home(49, 1947, 1958);
      continue;
    }
    home(n, 1946, 1946, n === 45 ? 'Oklahoma received federal recognition on 5 September 1946.' :
      'Postwar division allotment. State headquarters organized in 1946–47, with subordinate units still forming.');
    if (n === 27) {
      home(n, 1947, 1947);
      guardDiv(27, 'infantry', 1948, 1954, states[n], [0,ny], 'New York converted the division to armor in February 1955.',
        [...regiment(105,108,174), '127th Tank Battalion', '152nd Engineer Battalion', '134th Medical Battalion',
         '156th Field Artillery Battalion', '170th Field Artillery Battalion', '249th Field Artillery Battalion']);
    } else if (n === 30) {
      home(n, 1947, 1953);
      guardDiv(n, 'infantry', 1954, 1958, 'North Carolina', [1,tn], 'Tennessee formed a separate armored division in 1954.');
    } else if (n === 48) {
      home(n, 1947, 1954);
    } else if (n in called) {
      home(n, 1947, called[n] - 1);
      if (n !== 40 && n !== 44) home(n, 1954, 1958, 'Returned to state control in 1954.');
    } else home(n, 1947, 1958);
  }
  const posting = (n, from, to, station, note, units = [], refs = [1,korea]) =>
    guardDiv(n, 'infantry', from, to, station, refs, note, units);
  posting(28, 1950, 1950, 'Camp Atterbury, Indiana', 'Pennsylvania National Guard in federal service.', [], [1,pa]);
  posting(28, 1951, 1953, 'West Germany', 'Pennsylvania furnished the division for NATO service.', regiment(109,110,112), [1,pa]);
  posting(43, 1950, 1950, 'Camp Pickett, Virginia', 'Federal service before deployment to Europe.');
  posting(43, 1951, 1953, 'West Germany', 'Connecticut, Rhode Island and Vermont supplied this Seventh Army division.', regiment(102,169,172), [1,ct]);
  posting(31, 1951, 1951, 'Fort Jackson, South Carolina', 'Mobilized from Alabama and Mississippi.');
  posting(31, 1952, 1953, 'Camp Atterbury, Indiana', 'The division moved to Camp Carson in early 1954.', [],
    [1,source('Indiana Military · History of Camp Atterbury', 'https://www.indianamilitary.org/Camp%20Atterbury/History/history_of_camp_atterbury.htm')]);
  posting(37, 1952, 1953, 'Camp Polk, Louisiana', 'Ohio mobilized the division in January 1952. It moved to Fort Riley in 1954.', [], [1,oh]);
  posting(44, 1952, 1953, 'Fort Lewis, Washington', 'The Illinois division moved from Camp Cooke in December 1952. Illinois relinquished the division in 1954.', regiment(129), [1,il]);
  posting(47, 1951, 1953, 'Camp Rucker, Alabama', 'Minnesota and North Dakota supplied this stateside training force.');
  posting(40, 1950, 1950, 'Camp Cooke, California', 'The California division mobilized in September.');
  posting(40, 1951, 1951, 'Japan', 'The division moved to Korea in January 1952.');
  posting(45, 1950, 1950, 'Camp Polk, Louisiana', 'Oklahoma mobilized the division in September. It entered Korea in December 1951.');
  for (const [n, start, place, ref] of [
    [28, 1953, 'Pennsylvania', source('28th Infantry Division Association · Lineage and honors', 'https://28id.org/history/lineage-honors')],
    [31, 1953, 'Alabama and Mississippi', 0],
    [40, 1952, 'Los Angeles, California', ca],
    [43, 1952, 'Connecticut, Rhode Island and Vermont', source('U.S. Army · 43rd Division Artillery lineage', 'https://history.army.mil/portals/143/Images/Publications/catalog/60-11-p1.pdf#page=273')],
    [45, 1952, 'Oklahoma City, Oklahoma', ok],
    [47, 1953, 'Minnesota and North Dakota', 0]
  ]) {
    ng(start, 1953, ordinal(n) + ' Infantry Division (NGUS)', place, 'headquarters', [1,ref],
      'The state raised a replacement organization while the original division served on federal duty. The two consolidated in 1954.', [], n + 'ID');
  }

  guardDiv(27, 'armor', 1955, 1957, 'New York', [1,ny], 'New York retained the division number when its infantry regiments converted to armored infantry battalions.',
    [...[105,108,174,175].map(n => ordinal(n) + ' Armored Infantry Battalion'),
     ...[127,205,208,274].map(n => ordinal(n) + ' Tank Battalion'),
     '152nd Armored Engineer Battalion', '27th Armored Signal Battalion', '134th Armored Medical Battalion']);
  guardDiv(27, 'armor', 1958, 1958, 'New York', [1,ny]);
  guardDiv(30, 'armor', 1954, 1958, 'Tennessee', [1,tn]);
  guardDiv(40, 'armor', 1954, 1958, 'California', [1,ca], 'The 40th converted to armor on 1 July 1954.');
  guardDiv(48, 'armor', 1955, 1958, 'Georgia and Florida', [1]);
  for (const [n, place] of [[49,'Texas'],[50,'New Jersey']]) {
    guardDiv(n, 'armor', 1946, 1946, place, [0], 'Postwar armored division allotment. Units organized during 1946–47.');
    guardDiv(n, 'armor', 1947, 1958, place, [0]);
  }

  // Battle group–regiment pairs from the 1961–62 divisional charts in US Divisions.
  const groups = {
    26: '1-101 1-104 1-181 1-182 1-220',
    28: '1-109 1-110 1-111 2-111 1-112',
    29: '1-115 2-115 1-116 2-116 1-175',
    30: '1-119 2-119 1-120 2-120 3-120',
    31: '1-155 2-155 1-167 2-167 1-200',
    32: '1-127 2-127 3-127 1-128 2-128',
    33: '1-129 2-129 1-130 2-130 1-131',
    34: '1-133 2-133 1-134 2-134 1-168',
    35: '1-137 2-137 1-138 1-140 2-140',
    36: '1-141 1-142 2-142 1-143 2-143',
    37: '1-145 1-147 1-148 2-148 1-166',
    38: '1-151 1-152 2-152 1-293 2-293',
    39: '1-153 2-153 1-156 2-156 3-156',
    41: '1-161 2-161 1-162 1-186 2-186',
    42: '1-71 1-106 1-107 1-165 1-251',
    43: '1-102 2-102 1-169 2-169 1-172',
    45: '1-179 2-179 1-180 2-180 1-279',
    46: '1-125 2-125 1-126 2-126 1-225',
    47: '1-135 2-135 3-135 1-136 2-136',
    49: '1-159 2-159 1-184 2-184 1-185',
    51: '1-118 2-118 3-118 1-211 2-211',
    63: '3-21 3-31 3-30 3-27 3-15',
    77: '1-305 1-306 1-307 3-1 3-26',
    79: '3-12 1-315 1-313 1-314 3-34',
    81: '3-29 1-322 3-47 1-345 4-32',
    83: '3-28 3-11 3-2 3-10 4-19',
    90: '1-358 1-359 3-20 1-357 3-23',
    94: '3-5 3-13 3-16 3-18 3-35',
    96: '1-381 1-383 3-38 3-22 1-59',
    102: '3-7 3-9 4-6 3-4 3-14',
    103: '1-409 1-411 3-17 1-410 3-3',
  };
  function pentomic(component, n, station, armor = false) {
    const type = armor ? 'armor' : 'infantry';
    division(component, n, type, 1959, 1960, station, [2], armor ? 'Combat commands continued to control the maneuver battalions.' : 'The reserve components adopted the five-battle-group structure in 1959.');
    const units = armor ? ['Combat Command A','Combat Command B','Combat Command C'] :
      groups[n].split(' ').map(pair => {
        const [group, reg] = pair.split('-').map(Number);
        return `${ordinal(group)} Battle Group, ${ordinal(reg)} Infantry`;
      });
    const mobilized = n === 32 || (n === 49 && armor);
    if (mobilized) division(component, n, type, 1961, 1961, armor ? 'Fort Hood, Texas' : 'Fort Polk, Louisiana', [2,3],
      'The Berlin crisis brought the division into federal service in October 1961.', units);
    division(component, n, type, mobilized ? 1962 : 1961, 1962, station, [2,3],
      mobilized ? 'Returned to state control in 1962.' : 'The accompanying division chart identifies the 1961–62 formations.', units);
  }
  const selected = {
    28:['3rd Brigade, 28th Infantry Division','3rd Brigade, 29th Infantry Division','3rd Brigade, 37th Infantry Division'],
    38:['76th Brigade, 38th Infantry Division','2nd Brigade, 46th Infantry Division','3rd Brigade, 33rd Infantry Division'],
    47:['2nd Brigade, 47th Infantry Division','1st Brigade, 32nd Infantry Division','3rd Brigade, 45th Infantry Division']
  };
  const roadInfantry = 'The 1963 reserve ROAD plan called for six infantry battalions and two tank battalions.';
  const armorStates = {27:'New York',30:'Tennessee',40:'California',48:'Georgia and Florida',49:'Texas',50:'New Jersey'};
  for (const [key, station] of Object.entries(armorStates)) {
    const n = Number(key);
    pentomic('ng', n, station, true);
    guardDiv(n, 'armor', 1963, 1967, station, [3], 'The 1963 Guard plan provided four mechanized infantry battalions and five tank battalions.');
  }
  for (const [key, place] of Object.entries(states)) {
    const n = Number(key);
    if ([27,40,44,48].includes(n)) continue;
    const station = n === 30 ? 'North Carolina' : place;
    pentomic('ng', n, station);
    if ([34,35,43,51].includes(n)) continue;
    const changed = selected[n] || [36,41,49].includes(n);
    guardDiv(n, 'infantry', 1963, changed ? 1964 : 1967, station, [3,4], roadInfantry);
    if (selected[n]) {
      guardDiv(n, 'infantry', 1965, 1966, station, [4], 'The Selected Reserve Force paired this headquarters with brigades from three divisions.', selected[n]);
      guardDiv(n, 'infantry', 1967, 1967, station, [4], 'The Army revised its Selected Reserve Force in 1967.');
    } else if (changed) {
      guardDiv(n, 'infantry', 1965, 1967, station, [4], 'One brigade became a separate formation under the 1965 Selected Reserve Force plan.');
    }
  }

  for (const [n, place] of [[26,'Massachusetts and Connecticut'], [28,'Pennsylvania, Maryland and Virginia'],
    [38,'Indiana, Michigan and Ohio'], [42,'New York and Pennsylvania'], [47,'Minnesota, Iowa and Illinois']]) {
    guardDiv(n, 'infantry', 1968, n === 26 ? 1975 : 1976, place, [4,5], 'The 1968 reorganization grouped brigades from several states under a single division headquarters.');
  }
  guardDiv(26, 'infantry', 1976, 1976, 'Massachusetts and Connecticut', [5], 'June 1976 brigade assignments.',
    ['1st Brigade, Massachusetts','3rd Brigade, Massachusetts','43rd Brigade, Connecticut']);
  guardDiv(50, 'armor', 1968, 1976, 'New Jersey, New York and Vermont', [4,5]);
  guardDiv(30, 'armor', 1968, 1972, 'Tennessee, Alabama and Mississippi', [4,5]);
  guardDiv(30, 'mechanized', 1968, 1973, 'North Carolina, South Carolina and Georgia', [4,5,transition], 'The three states fielded separate mechanized brigades in 1974.');
  guardDiv(40, 'mechanized', 1974, 1976, 'Long Beach, California', [5,calif], 'California reorganized three separate brigades as the 40th in January 1974.');
  guardDiv(49, 'armor', 1973, 1976, 'Austin, Texas', [5,texas], 'Texas reestablished this division in November 1973.', ['49th Armored Division Artillery','249th Signal Battalion']);

  const brigade = (n, from, to, station, kind = 'Infantry', note = '', units = [], component = 'ng') =>
    add(component, from, to, ordinal(n) + ' ' + (kind === 'Mechanized' ? 'Infantry Brigade (Mechanized)' : kind + ' Brigade'),
      station, kind === 'Armored' ? 'armorBrigade' : 'infantryBrigade',
      [2,3,4,5].filter(i => from <= [0,0,1962,1967,1973,1976][i] && to >= [0,0,1959,1963,1965,1971][i]), note, units);
  const hawaiiBrigade = source('Hawaii Department of Defense · 29th Infantry Brigade history','https://dod.hawaii.gov/blog/history-of-the-29th-infantry-brigade-combat-team/');
  ng(1959,1962,'29th Infantry Brigade','Hawaii','infantryBrigade',[2,hawaiiBrigade],
    'The brigade formed in January 1959.', ['1st Battle Group, 299th Infantry','2nd Battle Group, 299th Infantry']);
  ng(1963,1964,'29th Infantry Brigade','Hawaii','infantryBrigade',[3,hawaiiBrigade],
    'The brigade reorganized into three infantry battalions in April 1963.');
  brigade(29,1965,1967,'Hawaii and California','Infantry','Selected Reserve Force.');
  ng(1968,1969,'29th Infantry Brigade','Schofield Barracks, Hawaii','infantryBrigade',[4,hawaiiBrigade],
    'The brigade served on active duty in Hawaii from May 1968 to December 1969. Individual soldiers went to Vietnam.',
    ['1st Battalion, 299th Infantry','2nd Battalion, 299th Infantry','100th Battalion, 442nd Infantry']);
  brigade(29,1970,1971,'Honolulu, Hawaii');
  brigade(29,1972,1976,'Honolulu, Hawaii','Infantry','Hawaii provided the third brigade for the 25th Infantry Division under the roundout plan.');
  brigade(92,1959,1976,'San Juan, Puerto Rico');
  brigade(258,1959,1967,'Phoenix, Arizona');
  for (const [n, place] of [[53,'Florida and South Carolina'],[86,'Vermont and Connecticut'],[67,'Nebraska and Iowa']]) {
    brigade(n,1963,1963,place);
    brigade(n,1964,1967,place,n === 67 ? 'Mechanized' : 'Armored');
  }
  brigade(67,1968,1976,'Lincoln, Nebraska','Mechanized');
  brigade(69,1963,1967,'Kansas and Missouri');
  brigade(69,1968,1969,'Fort Carson, Colorado','Infantry','Kansas brigade mobilized in May 1968. Iowa provided the 2nd Battalion, 133rd Infantry.', ['2nd Battalion, 133rd Infantry']);
  brigade(69,1970,1976,'Topeka, Kansas');
  brigade(36,1965,1972,'Texas');
  brigade(41,1965,1975,'Oregon');
  brigade(49,1965,1973,'California');
  for (const [n, place] of [[32,'Wisconsin'],[81,'Washington']]) {
    brigade(n,1968,1970,place);
    brigade(n,1971,1976,place,'Mechanized');
  }
  for (const [n, place] of [[33,'Illinois'],[39,'Arkansas'],[45,'Oklahoma'],[53,'Florida']]) brigade(n,1968,1976,place);
  brigade(256,1968,1974,'Louisiana');
  brigade(40,1968,1973,'California','Armored');
  brigade(40,1968,1973,'California');
  brigade(71,1968,1972,'Texas','Airborne');
  brigade(72,1968,1972,'Texas','Mechanized');
  for (const [n, place] of [[30,'Tennessee'],[31,'Alabama'],[155,'Mississippi']]) brigade(n,1973,1976,place,'Armored');
  for (const [n, place] of [[30,'North Carolina'],[218,'South Carolina']]) brigade(n,1974,1976,place,'Mechanized');
  brigade(48,1974,1974,'Georgia','Mechanized');
  const roundout = source('Army National Guard History · The roundout program', 'https://www.govinfo.gov/content/pkg/GOVPUB-D101-PURL-gpo112198/pdf/GOVPUB-D101-PURL-gpo112198.pdf#page=244');
  for (const [n, place, start, parent] of [[256,'Louisiana',1975,5], [48,'Georgia',1975,24], [41,'Oregon',1976,7]]) {
    ng(start,1976,ordinal(n) + ' Infantry Brigade' + (n === 48 ? ' (Mechanized)' : ''),place,'infantryBrigade',[5,roundout],
      'The brigade would join the ' + ordinal(parent) + ' Infantry Division on mobilization under the roundout plan.');
  }

  // The Organized Reserves became the Organized Reserve Corps in 1948
  // and the Army Reserve in 1952. Numbers changed as the mission changed.
  const areas = {
    63:'California', 70:'Michigan', 75:'Texas', 76:'New England', 77:'New York', 78:'New Jersey and Delaware',
    79:'Pennsylvania', 80:'Virginia, Maryland and Washington, D.C.', 81:'Georgia and the Carolinas',
    83:'Ohio', 84:'Indiana', 85:'Illinois and the upper Midwest', 87:'Alabama, Tennessee, Mississippi and Florida',
    89:'Kansas, Nebraska, Wyoming and Colorado', 90:'Texas', 91:'California, Oregon and Washington',
    94:'Massachusetts', 95:'Oklahoma, Arkansas and Louisiana', 96:'Montana, Washington, Idaho, Nevada and Utah',
    98:'New York', 100:'Kentucky and West Virginia', 102:'Missouri and Illinois',
    103:'Iowa, Minnesota and the Dakotas', 104:'Washington and Oregon', 108:'Georgia, Florida, North Carolina and Alabama'
  };
  const training = {70:'Michigan and Indiana', 76:'New England', 78:'New Jersey', 80:'Virginia',
    84:'Wisconsin', 85:'Illinois and Missouri', 89:'Kansas, Colorado and Nebraska', 91:'California',
    95:'Oklahoma and Louisiana', 98:'New York', 100:'Kentucky', 104:'Washington', 108:'North and South Carolina'};
  const roadPosts = {63:'Bell, California', 77:'New York, New York', 81:'Atlanta, Georgia', 83:'Cleveland, Ohio',
    90:'Austin, Texas', 102:'St. Louis, Missouri'};
  const organizing = 'Postwar allotment. The Army activated its reserve divisions between September 1946 and November 1947, initially with officer cadres.';
  for (const [n, place, successor] of [[19,'California, Oregon and Arizona',63],[21,'Michigan and Illinois',70],[22,'Texas and Oklahoma',75]]) {
    reserveDiv(n, 'armor', 1946, 1946, place, [0], organizing);
    reserveDiv(n === 19 ? 13 : n, 'armor', 1947, 1951, place, [0,1], 'The ' + ordinal(successor) + ' Infantry Division replaced this formation in 1952.');
  }
  for (const [key, area] of Object.entries(areas)) {
    const n = Number(key);
    if (n > 75) {
      const type = [80,84,100,108].includes(n) ? 'airborne' : 'infantry';
      reserveDiv(n, type, 1946, 1946, area, [0], organizing);
      reserveDiv(n, type, 1947, 1951, area, [0,1], 'Reserve cadre. The station lists the postwar recruiting area.');
    }
    if ([75,87].includes(n)) {
      reserveDiv(n, 'infantry', 1952, 1956, area, [1], 'The division furnished personnel for a maneuver area command.');
      reserve(1957, 1976, ordinal(n) + ' Maneuver Area Command', n === 75 ? 'Texas' : 'Alabama', 'headquarters', [1,5],
        'Directed field exercises for reserve units.');
    } else if (n in training) {
      const cut = n === 104 ? 1958 : 1954;
      reserveDiv(n, 'infantry', 1952, cut, area, [1,2]);
      if (cut < 1958) reserveDiv(n, 'training', 1955, 1958, area, [1],
        'The infantry division served as a replacement training center cadre before the formal 1959 conversion.');
      const mission = 'Three basic training regiments, one advanced individual training regiment and one common specialist regiment prepared replacements.';
      reserveDiv(n, 'training', 1959, n === 100 ? 1960 : 1967, training[n], [2,4], mission);
      if (n === 100) {
        reserveDiv(n, 'training', 1961, 1961, 'Fort Chaffee, Arkansas', [3], 'Activated in October for the Berlin crisis to operate the training center.');
        reserveDiv(n, 'training', 1962, 1967, training[n], [2,3,4], mission);
      }
      const basic = ['1st Brigade (Basic Combat Training)','2nd Brigade (Basic Combat Training)',
        '3rd Brigade (Advanced Individual Training)','4th Brigade (Combat Support Training)'];
      reserveDiv(n, 'training', 1968, 1973, training[n], [4,5], 'Two basic combat training brigades, one advanced individual training brigade and one combat support training brigade.', basic);
      const drop = [76,78,80,85,91].includes(n) ? 3 : [89,100].includes(n) ? 4 : 0;
      reserveDiv(n, 'training', 1974, n === 89 ? 1974 : 1976, training[n], [5], drop === 3 ?
        'The Army eliminated the advanced individual training brigade.' : drop === 4 ?
        'The Army eliminated the combat support training brigade.' : 'The division retained all four training brigades.',
        basic.filter((_, i) => i + 1 !== drop));
    } else {
      reserveDiv(n, 'infantry', 1952, 1958, area, [1,2]);
      pentomic('usar', n, area);
      if (n in roadPosts) {
        reserveDiv(n, 'infantry', 1963, 1964, roadPosts[n], [3,4], roadInfantry + ' The Army inactivated the division in 1965.');
      } else {
        reserve(1963, 1964, ordinal(n) + ' Command Headquarters (Division)', area, 'headquarters', [3,4],
          'The former division headquarters coordinated local training and administration.', [], n + 'ID');
      }
    }
  }
  reserve(1975, 1976, '5th Brigade (Training)', 'Lincoln, Nebraska', 'training',
    [5,source('National Park Service · Sixth Army records, 1975 training brigade', 'https://www.nps.gov/goga/learn/historyculture/upload/Army-Records-Collections-All.pdf#page=130')],
    'This armor training brigade drew personnel from the former 89th Division. It had one squadron and two battalions.',
    ['1st Battalion, 355th Regiment', '3rd Battalion, 355th Regiment', '2nd Squadron, 322nd Cavalry']);
  for (const [n, place] of [[157,'Pennsylvania'], [187,'Massachusetts'], [191,'Helena, Montana'], [205,'Fort Snelling, Minnesota']]) {
    const end = {191:1967,157:1970,205:1975}[n] || 1976;
    brigade(n,1963,end,place,'Infantry','Organized in 1963 from former divisional units.',[],'usar');
  }
  brigade(205,1976,1976,'Fort Snelling, Minnesota','Infantry','The brigade took over the Arctic contingency mission from the 41st Infantry Brigade on 4 July 1976.',[],'usar');
  brigade(157,1971,1976,'Horsham, Pennsylvania','Mechanized','Two mechanized infantry battalions and one tank battalion in the June 1974 table.',[],'usar');

  const arcom = (n, year, station, url) => reserve(year, 1976, ordinal(n) + ' Army Reserve Command', station, 'headquarters',
    [source('Army Reserve · ' + ordinal(n) + ' command history', 'https://www.usar.army.mil/Commands/' + url)],
    'Regional administrative and training command.', [], n + 'ID');
  arcom(63,1968,'Southern California, Arizona and Nevada','Geographic/63rd-Readiness-Division/About-Us/our-history/');
  arcom(81,1967,'Southeastern United States','Support/81st-RSC/About-Us/');
  arcom(102,1967,'St. Louis, Missouri','Functional/80th-TNG-CMD/102nd-TD-MS/About-Us/');

  // Nondivisional formations. The same 100th Battalion appears as an attachment
  // on the Guard brigade chart and here under its permanent component.
  const hawaii = source('Hawaii Department of Defense · Postwar reorganization', 'https://dod.hawaii.gov/blog/1946-hawaii-national-guard-reestablishment-post-wwii/');
  const hawaiiArtillery = source('Hawaii Department of Defense · Conversion of the 298th', 'https://dod.hawaii.gov/blog/history-of-the-103rd-troop-command/');
  ng(1947,1956,'298th Regimental Combat Team','Oahu and Kauai, Hawaii','infantryRegiment',[hawaii,hawaiiArtillery],
    'Conversion to antiaircraft artillery began in December 1956.');
  ng(1957,1958,'298th Antiaircraft Artillery Group','Honolulu, Hawaii','artillery',[hawaiiArtillery],
    'The 298th Regimental Combat Team provided the nucleus for this group.',
    ['158th Antiaircraft Artillery Battalion','297th Antiaircraft Artillery Battalion','298th Antiaircraft Artillery Battalion',
     '121st Signal Detachment','122nd Signal Detachment']);
  ng(1947,1958,'299th Regimental Combat Team','Hawaii, Maui and Molokai','infantryRegiment',[hawaii,2]);
  const idaho = source('U.S. Army · 116th Armored Cavalry lineage', 'https://www.benning.army.mil/Armor/eARMOR/content/issues/1987/JAN_FEB/ArmorJanuaryFebruary1987web.pdf#page=56');
  const nv = source('U.S. Army · 422nd Signal Battalion lineage', 'https://history.army.mil/Portals/143/LineageAndHonorsDocuments/Signal/422d%20Signal%20Battalion.pdf?ver=Y5IJokfbsdoYDsijhtQ8DA%3D%3D#page=2');
  ng(1947,1948,'116th Mechanized Cavalry Reconnaissance Squadron','Southwestern Idaho','cavalry',[idaho]);
  ng(1947,1948,'183rd Infantry Regiment','Southeastern Idaho','infantryRegiment',[idaho]);
  ng(1949,1966,'116th Armored Cavalry Regiment','Idaho','cavalryRegiment',[idaho],
    'Most of the 183rd Infantry joined the 116th Mechanized Cavalry Reconnaissance Squadron in 1949. The 3rd Battalion became an engineer battalion.');
  ng(1967,1971,'116th Armored Cavalry Regiment','Idaho and Nevada','cavalryRegiment',[idaho,nv],
    'Nevada supplied the 3rd Squadron from December 1967.');
  ng(1972,1976,'116th Armored Cavalry Regiment','Idaho','cavalryRegiment',[idaho,nv]);
  ng(1972,1972,'150th Composite Battalion','Nevada','support',[nv],'The headquarters came from the 3rd Squadron, 116th Armored Cavalry.');
  ng(1973,1974,'150th Service Battalion','Nevada','support',[nv]);
  ng(1975,1976,'150th Service Battalion','Stead, Nevada','support',[nv]);
  ng(1968,1976,'45th Artillery Group','Enid, Oklahoma','artillery',
    [source('U.S. Army · 45th Fires Brigade lineage','https://history.army.mil/Portals/143/LineageAndHonorsDocuments/FieldArtillery/45th%20Fires%20Brigade.pdf?ver=uWy-dPbC7qax-UaproCI6g%3D%3D#page=2')],
    'Oklahoma converted the 45th Division Artillery headquarters into a separate group on 1 February 1968.');
  const nisei = source('U.S. Army · 100th Battalion, 442nd Infantry lineage', 'https://history.army.mil/LinkClick.aspx?fileticket=gs2Fiye8knk%3D&portalid=143#page=1');
  for (const [start,end] of [[1947,1958],[1959,1963],[1964,1967],[1968,1969],[1970,1976]]) {
    reserve(start, end, '100th ' + (start === 1959 ? 'Battle Group' : 'Battalion') + ', 442nd Infantry',
      'Fort DeRussy, Hawaii', 'infantryBattalion', [nisei,4],
      start === 1968 ? 'Mobilized with Hawaii’s 29th Infantry Brigade from May 1968 until December 1969.' : '');
  }
  const signal = source('U.S. Army · Signal Corps, 302nd Signal Battalion',
    'https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/S%20PDF/signal-corps.pdf#page=480');
  reserve(1947,1947,'302nd Signal Heavy Construction Battalion','Louisville, Kentucky','signal',[signal]);
  reserve(1948,1949,'302nd Signal Heavy Construction Battalion','Philadelphia, Pennsylvania','signal',[signal]);
  reserve(1951,1951,'302nd Signal Aviation Construction Battalion','Frederick, Maryland','signal',[signal]);
  reserve(1952,1952,'302nd Signal Construction Battalion','Frederick, Maryland','signal',[signal]);
  reserve(1953,1958,'302nd Signal Battalion','Frederick, Maryland','signal',[signal],'',
    ['Company A','Company B','Company C','Company D']);
  reserve(1959,1962,'302nd Signal Battalion Headquarters','Frederick, Maryland','headquarters',[signal],
    'In May 1959 Companies A and B became the separate 558th and 559th Signal Companies. The Army disbanded Companies C and D.');

  const transport = (n, version) => source('U.S. Army · ' + ordinal(n) + ' Transportation Battalion lineage',
    'https://history.army.mil/Portals/143/LineageAndHonorsDocuments/Transportation/Headquarters%20and%20Headquarters%20Detachment%20' +
    ordinal(n) + '%20Transportation%20Battalion.pdf?ver=' + version + '%3D%3D');
  const nyPort = transport(354,'BsqUyG7vvDtgYTbJriHnjQ');
  const indiana = transport(766,'32mb3rGcwJ08jSbeJV7uNg');
  const georgia = transport(814,'0CbwXOACgQBVgYlfBPNKgw');
  reserve(1947,1953,'354th Transportation Port Battalion','New York, New York','support',[nyPort]);
  reserve(1954,1958,'354th Transportation Battalion','New York, New York','support',[nyPort]);
  reserve(1959,1967,'354th Transportation Battalion','Brooklyn, New York','support',[nyPort],
    'The headquarters entered active service on 1 October 1961 and returned to reserve status on 13 August 1962.');
  reserve(1968,1976,'354th Transportation Battalion','Fort Totten, New York','support',[nyPort]);
  reserve(1959,1959,'766th Transportation Battalion','Gary, Indiana','support',[indiana]);
  reserve(1960,1967,'766th Transportation Battalion','East Chicago, Indiana','support',[indiana]);
  reserve(1972,1976,'766th Transportation Battalion','Evansville, Indiana','support',[indiana]);
  reserve(1948,1951,'814th Transportation Truck Battalion','Athens, Georgia','support',[georgia]);

  // Regimental lineages give recognition and conversion dates. Split only the
  // affected intervals, retaining a posting's earlier sources and named units.
  const lineageRoot = 'https://history.army.mil/Portals/143/LineageAndHonorsDocuments/';
  const honors = [
    [26, 181, 1947, 1958, 'InfantryIncludingRangers/181st%20Infantry%20Regiment.pdf?ver=fa73ReJVZj_40JO-Y7Qj1A%3D%3D#page=4'],
    [28, 109, 1946, 1958, 'InfantryIncludingRangers/109th%20Infantry%20Regiment.pdf?ver=N8MfcALj8-gwPdgvgvu8yw%3D%3D#page=2'],
    [28, 110, 1946, 1958, 'InfantryIncludingRangers/110th%20Infantry%20Regiment.pdf?ver=fnWHwkWkrZ0n5M94onH7Rg%3D%3D#page=2'],
    [28, 112, 1947, 1958, 'InfantryIncludingRangers/112th%20Infantry%20Regiment.pdf?ver=EwDOtcvf_L4qGXlVFbry2g%3D%3D#page=2'],
    [29, 115, 1946, 1958, 'Engineers/244th%20Engineer%20Comapny.pdf?ver=pSmVHFiczwVUY9Em4wbjXg%3D%3D#page=6'],
    [29, 116, 1948, 1958, 'InfantryIncludingRangers/116th%20Infantry%20Regiment.pdf?ver=onpUkmIViWwoK0D7hv9AHg%3D%3D#page=3'],
    [29, 175, 1946, 1958, 'InfantryIncludingRangers/175th%20Infantry%20Regiment.pdf?ver=Ee4cTyW_ZICqjweuI1WM7w%3D%3D#page=3'],
    [32, 128, 1947, 1958, 'InfantryIncludingRangers/128th%20Infantry%20Regiment.pdf?ver=bfKDrUnHxbymjGEHLma3Kw%3D%3D#page=3'],
    [32, 127, 1949, 1958, 'InfantryIncludingRangers/127th%20Infantry%20Regiment.pdf?ver=-yLc9Wu8gG1YsCKhvd3Sbg%3D%3D#page=3'],
    [44, 130, 1947, 1953, 'InfantryIncludingRangers/130th%20Infantry%20Regiment.pdf?ver=WDhKWwOubAfF1_DLfmJ5Rg%3D%3D#page=3'],
    [33, 130, 1954, 1958, 'InfantryIncludingRangers/130th%20Infantry%20Regiment.pdf?ver=WDhKWwOubAfF1_DLfmJ5Rg%3D%3D#page=4'],
    [34, 133, 1946, 1958, 'InfantryIncludingRangers/133d%20Infantry%20Regiment.pdf?ver=N5QZ33XROMdS5KSEPCNZFA%3D%3D#page=2'],
    [34, 168, 1947, 1958, 'InfantryIncludingRangers/168th%20Infantry%20Regiment.pdf?ver=g1ZSpZWFyl0dT4zh3bE1AA%3D%3D#page=2'],
    [35, 137, 1947, 1958, 'InfantryIncludingRangers/137th%20Infantry%20Regiment.pdf?ver=4JkgcWt2SCjq4ytJ1Su3FA%3D%3D#page=2'],
    [37, 145, 1946, 1958, 'ArmoredCavalry/145th%20Armored%20Regiment.pdf#page=2'],
    [37, 148, 1946, 1958, 'InfantryIncludingRangers/148th%20Infantry%20Regiment.pdf?ver=0X-nvUrAHcL8nFdeErRKLQ%3D%3D#page=5'],
    [39, 153, 1946, 1958, 'InfantryIncludingRangers/153d%20Infantry%20Regiment.pdf?ver=X5bJ6GQftkOk2QYKwidHnw%3D%3D#page=2'],
    [41, 161, 1947, 1958, 'InfantryIncludingRangers/161st%20Infantry%20Regiment.pdf?ver=FIPfOX73MQ-OzG6CqulbCQ%3D%3D#page=2'],
    [45, 179, 1946, 1958, 'InfantryIncludingRangers/179th%20Infantry%20Regiment.pdf?ver=TEzBpqtRerThe4hXvxz1jg%3D%3D#page=2'],
    [45, 180, 1946, 1958, 'ArmoredCavalry/180th%20Cavalry%20Regiment.pdf?ver=_YyFacTLDX8WvoyMr4OIXg%3D%3D#page=2'],
    [45, 279, 1946, 1958, 'InfantryIncludingRangers/279th%20Infantry%20Regiment.pdf?ver=bJ5Y1KXAa_8oxHiYToIkDQ%3D%3D#page=2'],
    [46, 126, 1946, 1958, 'InfantryIncludingRangers/126th%20Infantry%20Regiment.pdf?ver=0ULg3-hLwqGHggIP4aH5aQ%3D%3D#page=2'],
    [49, 184, 1947, 1958, 'InfantryIncludingRangers/184th%20Infantry%20Regiment.pdf?ver=dA7ziWl0HR9dodokli_Meg%3D%3D#page=2'],
    [51, 118, 1947, 1958, 'InfantryIncludingRangers/118th%20Infantry%20Regiment.pdf?ver=amaQke_HR-n6zlcxL_x9cw%3D%3D#page=2'],
    [76, 304, 1946, 1958, 'TrainingUnits/304th%20Regiment.pdf?ver=Cw_vg9pujGeSbbCGAHkhyw%3D%3D#page=1'],
    [78, 311, 1946, 1958, 'TrainingUnits/311th%20Regiment.pdf?ver=hvg6E2IOFaCHg5OrCUrAUw%3D%3D#page=1'],
    [79, 313, 1950, 1958, 'TrainingUnits/313th%20Regiment.pdf?ver=Uy52hzZuxsFd8JAvru75OA%3D%3D#page=1'],
    [81, 322, 1946, 1958, 'TrainingUnits/322d%20Regiment.pdf?ver=sZsHNZ5xPQkSkjHzpmfSng%3D%3D#page=1'],
    [85, 337, 1947, 1958, 'TrainingUnits/337th%20Regiment.pdf?ver=9bWQabR0TV-Ds9Jcfj-mOw%3D%3D#page=1'],
    [89, 353, 1947, 1958, 'TrainingUnits/353d%20Regiment.pdf?ver=Tp4TPboJ3c9ARapNnxPRQQ%3D%3D#page=1'],
    [90, 357, 1947, 1958, 'TrainingUnits/357th%20Regiment.pdf?ver=kJcXjYr4YtmXxloYzjsKwg%3D%3D#page=1'],
    [90, 358, 1947, 1958, 'TrainingUnits/358th%20Regiment.pdf?ver=xr91i0DiRwkhLB8P7w2EFA%3D%3D#page=1'],
    [95, 379, 1947, 1958, 'TrainingUnits/379th%20Regiment.pdf?ver=XstoFKGmMtl9_L7eNL9ksg%3D%3D#page=1'],
    [98, 390, 1946, 1958, 'TrainingUnits/390th%20Regiment.pdf?ver=zUX2NZcDrESFEHe2wGxGJA%3D%3D#page=1'],
    [100, 397, 1946, 1958, 'TrainingUnits/397th%20Regiment.pdf?ver=Cf1mtDePo6cjLUiYD3yH9Q%3D%3D#page=1'],
  ];
  function record(id, first, last, ref, names) {
    for (const row of rows.slice()) {
      if (row.id !== id || row.to < first || row.from > last || row.type === 'headquarters') continue;
      if (row.from < first) {
        rows.push({...row, to: first - 1});
        row.from = first;
      }
      if (row.to > last) {
        rows.push({...row, from: last + 1});
        row.to = last;
      }
      row.refs = [...new Set([...row.refs, ref])];
      row.units = [...new Set([...row.units, ...names])];
    }
  }
  for (const [div, reg, first, last, path] of honors) {
    const ref = source('U.S. Army · ' + ordinal(reg) + ' Infantry lineage', lineageRoot + path);
    if (reg === 397) {
      record('100ID',1946,1949,ref,['397th Parachute Infantry Regiment']);
      record('100ID',1950,1951,ref,['397th Airborne Infantry Regiment']);
      record('100ID',1952,1958,ref,regiment(reg));
    } else {
      record(div + 'ID', first, last, ref, regiment(reg));
      if (reg === 118) record('51ID',1947,1958,ref,regiment(218));
    }
  }
  record('37ID',1946,1958,source('U.S. Army · 166th Infantry lineage', 'https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/148th%20Infantry%20Regiment.pdf?ver=0X-nvUrAHcL8nFdeErRKLQ%3D%3D#page=2'),regiment(166));
  record('49ID',1947,1958,source('California Military Museum · 185th Infantry', 'https://www.militarymuseum.org/185th%20Inf%20Regt%20History.html'),regiment(185));
  record('49ID',1955,1958,source('U.S. Army · Company B, 159th Infantry', 'https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/M%20Pdf/cmhPub_60-9-1.pdf?ver=L4ig3OF_uZv503ubdd5hoA%3D%3D#page=216'),regiment(159));
  record('40AD',1954,1958,source('U.S. Army · 160th Infantry lineage', 'https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/160th%20Infantry%20Regiment.pdf?ver=7wwVwaXGB8wwqlkmV5WNuA%3D%3D#page=3'),
    ['161st Armored Infantry Battalion', '224th Armored Infantry Battalion']);
  record('40AD',1954,1958,source('U.S. Army · 134th Tank Battalion lineage', 'https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/185th%20Infantry%20Regiment.pdf?ver=U0s62nWVr8a-qu-P4jnQ_w%3D%3D#page=5'), ['134th Tank Battalion']);
  record('42ID',1954,1954,source('New York National Guard · December 1954 strength report', 'https://museum.dmna.ny.gov/application/files/5916/8477/6653/AG_Report_1954.pdf#page=30'),
    ['165th Infantry Regiment', '104th Field Artillery Battalion', '105th Field Artillery Battalion', '42nd Quartermaster Company']);
  record('43ID',1947,1950,source('Connecticut Guardian · Reorganization of the 43rd Division', 'https://d34w7g4gy10iej.cloudfront.net/pubs/pdf_46126.pdf#page=23'),
    [...regiment(102,169,172), '192nd Field Artillery Battalion', '963rd Field Artillery Battalion']);
  window.coldWar.add('reserve', sources, rows);
})();
