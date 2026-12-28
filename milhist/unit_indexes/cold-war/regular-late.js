// Regular Army outside Korea and Vietnam. The station belongs to the headquarters
// unless the entry identifies a detached formation or an earlier dated snapshot.
(() => {
  const rows = [];
  const sources = [];
  const source = (title, url) => sources.push([title, url]) - 1;
  const wilson = (chapter, title) => source('CMH · Maneuver and Firepower, ch. ' + chapter + ' · ' + title,
    'https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/lineage/m-f/chapter' + chapter + '.htm');
  const pentomic = wilson(10, 'Atomic age divisions');
  const road = wilson(11, 'ROAD · Tables 24 and 25');
  const deployments = wilson(12, 'Deployments and returns · Tables 27, 29 and 31');
  const total = wilson(13, 'The Total Army · Tables 32–34');
  const cmh = 'https://history.army.mil/portals/143/Images/Publications/catalog/';
  const germany = 'https://www.usarmygermany.com/Units/';
  const pent = source('Battle Order · Pentomic divisions and brigades', 'https://www.battleorder.org/post/us-orbat-pentomic');
  const shield = source('CMH · Forging the Shield, USAREUR in 1962', cmh + '45-3.pdf#page=491');
  const mechanization = source('CMH · Mechanization in Germany, 1961–63', cmh + '45-3.pdf#page=471');
  const fy76 = source('Army Historical Summary · FY 1976, operational forces', 'https://history.army.mil/LinkClick.aspx?fileticket=u0bU8te3eTs%3D&portalid=143#page=18');
  const marne = source('3rd Infantry Division · Organization and stations', germany + '3rd%20Inf%20Div/USAREUR_3rd%20Inf%20Div.htm');
  const pathfinder = source('8th Infantry Division · Station lists and The Arrow', germany + '8th%20Inf%20Div/USAREUR_8th%20Inf%20Div.htm');
  const victory = source('24th Infantry Division · German station lists', germany + '24th%20Inf%20Div/USAREUR_24th%20Inf%20Div.htm');
  const forward = source('1st Infantry Division (Forward) · Redesignation and stations', germany + '1st%20Inf%20Div/USAREUR_1st%20Inf%20DivFwd.htm');
  const army64 = source('Seventh Army · 1 August 1964', germany + '7th%20Army/USAREUR_7th%20Army%20D.htm');
  const army66 = source('Seventh Army · 1 July 1966', germany + '7th%20Army/USAREUR_7th%20Army%20E.htm');
  const conversions = source('USAREUR · Battalion exchanges and new armor battalions, 1966–72', germany + 'USAREUR_Divisions.htm');
  const marne74 = source('3rd Division · July 1974 station list', germany + '3rd%20Inf%20Div/Images_List%201.htm');
  const marneBrigades = source('3rd Division · Brigade and battalion histories', germany + '3rd%20Inf%20Div/USAREUR_3rd%20Inf%20Div%203.htm');
  const pathfinder74 = source('8th Division · Airborne transfers and 1974 brigade rosters', germany + '8th%20Inf%20Div/USAREUR_8th%20Inf%20Div%202.htm');
  const victoryForward = source('24th Division · REFORGER and battalion stations', germany + '24th%20Inf%20Div/USAREUR_24th%20Inf%20Div%201.htm');
  const gimlets = source('21st Infantry · Battalion lineages', 'https://www.25thida.org/units/infantry/21st-infantry-regiment/');
  const hawaii = source('25th Infantry Division Association · Unit rosters by period', 'https://www.25thida.org/units/division-organization/');
  const carson = source('Fort Carson history · 5th and 9th Infantry Divisions', 'https://home.army.mil/carson/8716/4822/6058/Fort_Carson_historybook.pdf#page=80');
  const reflag = source('CMH · Reflagging the Army', 'https://history.army.mil/Portals/143/UnitHistory/Reflagging%20the%20Army.pdf#page=7');
  const berlin = source('U.S. Army Berlin · Berlin Brigade history', 'https://www.archives.gov/files/research/foreign-policy/cold-war/berlin-wall-1962-1987/dvd/pdfs/essays/PP-05.pdf#page=34');
  const crisis = source('CMH · Berlin reinforcements', cmh + '45-6.pdf#page=389');

  const ordinal = n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th','st','nd','rd'][n % 10] || 'th');
  const numbered = (level, branch, pairs) => pairs.split(' ').map(pair => {
    const [unit, regiment] = pair.split('-').map(Number);
    return ordinal(unit) + ' ' + level + ', ' + ordinal(regiment) + ' ' + branch;
  });
  const groups = pairs => numbered('Battle Group', 'Infantry', pairs);
  const infantry = pairs => numbered('Battalion', 'Infantry', pairs);
  const armor = pairs => numbered('Battalion', 'Armor', pairs);
  const artillery = pairs => numbered('Battalion', 'Artillery', pairs);
  const add = (from, to, type, name, station, refs, note, units, extra) => {
    rows.push({from, to, component:'ra', type, name, station, refs, note, units: units || [], ...extra});
  };
  function division(id, type, station, from, to, refs, note, units, extra) {
    const branch = id.endsWith('AD') ? 'Armored' : id === '1CD' ? 'Cavalry'
      : type === 'airborne' || id === '101ID' ? 'Airborne' : 'Infantry';
    const name = ordinal(parseInt(id, 10)) + ' ' + branch + ' Division';
    add(from, to, type, name, station, refs, note, units, {id, ...extra});
  }
  const riley = 'Fort Riley, Kansas';
  const benning = 'Fort Benning, Georgia';
  const hood = 'Fort Hood, Texas';
  const lewis = 'Fort Lewis, Washington';
  const bragg = 'Fort Bragg, North Carolina';
  const campbell = 'Fort Campbell, Kentucky';
  const schofield = 'Schofield Barracks, Hawaii';
  const knox = 'Fort Knox, Kentucky';
  const polk = 'Fort Polk, Louisiana';
  const fortCarson = 'Fort Carson, Colorado';
  const stewart = 'Fort Stewart, Georgia';
  const meade = 'Fort George G. Meade, Maryland';
  const devens = 'Fort Devens, Massachusetts';
  const augsburg = 'Augsburg, West Germany';
  const wurzburg = 'Würzburg, West Germany';
  const kreuznach = 'Bad Kreuznach, West Germany';
  const early = {structure:'pentomic', rifles:4};
  const late = {structure:'pentomic'};
  const airborne = {structure:'pentomic', rifles:5};
  const firstRoad = {structure:'road'};

  // Individual conversion dates come from Wilson's tables 24 and 25.
  division('1ID','infantry',riley,1957,1958,[pentomic,pent,pathfinder,victory],
    'The division adopted battle groups in February 1957. Its original groups began rotating to Germany in late 1958.',
    groups('2-2 1-16 1-18 1-26 2-28'), early);
  division('1ID','infantry',riley,1959,1961,[pent,road],
    'The division trained recruits before resuming its strategic reserve role during the Berlin crisis.');
  division('1ID','infantry',riley,1962,1963,[road,berlin,
    source('Secretary of the Army · Berlin rotations','https://www.govinfo.gov/content/pkg/GOVPUB-D-c892593ea8d0ab4a8a857d9d00713f2b/pdf/GOVPUB-D-c892593ea8d0ab4a8a857d9d00713f2b.pdf#page=122')],
    'Four Fort Riley battle groups took turns in West Berlin during Operation Long Thrust. The division kept the battle group structure through 1963.',
    groups('2-12 1-13 2-26 1-28'),late);
  division('1ID','infantry',riley,1964,1964,[road],'The division converted to ROAD in January 1964.');
  division('1ID','mechanized',riley,1970,1976,[deployments,total,forward],
    'The division took over the 24th Division’s NATO reinforcement mission in April 1970. Its forward brigade served in West Germany.',
    ['1st Brigade','2nd Brigade','3rd Brigade (Forward)']);
  add(1970,1976,'infantryBrigade','3rd Brigade, 1st Infantry Division','West Germany',[forward,total],
    'The 24th Division’s forward brigade became the 1st Division’s forward force at Augsburg in April 1970. Its headquarters later moved to Göppingen.',null,{id:'1ID'});

  division('2ID','infantry',benning,1958,1963,[pentomic,road],
    'At Fort Benning the 2nd took the place of the returning 10th Division. It retained battle groups until April 1964.',null,late);
  division('2ID','infantry',benning,1964,1964,[road,reflag],
    'The 2nd Brigade supported the 11th Air Assault Division in field trials before the Army exchanged division colors in 1965.',
    ['2nd Battalion, 23rd Infantry','1st Battalion, 38th Infantry','2nd Battalion, 38th Infantry']);
  const thirdGroups = groups('2-4 1-7 1-15 1-30 2-38');
  division('3ID','infantry',benning,1957,1957,[pent,marne],'The 3rd reorganized on 1 July ahead of its rotation to West Germany.',thirdGroups,early);
  division('10ID','infantry',wurzburg,1957,1957,[pentomic,pent],'The 10th began its conversion in July. The 3rd replaced it in 1958.',null,early);
  division('3ID','infantry',wurzburg,1958,1959,[marne,pent],
    'Five battle groups occupied posts in Bamberg, Aschaffenburg and Schweinfurt.',
    [...thirdGroups, ...armor('1-68'), ...artillery('1-9 1-10'), '2nd Squadron, 7th Cavalry','10th Engineer Battalion','123rd Signal Battalion','3rd Medical Battalion','35th Transportation Battalion'], early);
  division('3ID','infantry',wurzburg,1960,1961,[marne,mechanization],
    'The 3rd kept its five infantry battle groups as Seventh Army prepared for mechanization.',thirdGroups,late);
  division('3ID','mechanized',wurzburg,1962,1962,[marne,mechanization],
    'The division received M113s and became mechanized by March 1962 while retaining five battle groups.',thirdGroups,late);
  division('3ID','mechanized',wurzburg,1963,1965,[road,marne,army64],
    'The August 1963 conversion replaced battle groups with battalions. The 1964 list includes seven mechanized infantry and three tank battalions.',
    [...infantry('1-4 1-7 2-7 1-15 2-15 1-30 2-30'), ...armor('1-64 2-64 3-64'), ...artillery('1-9 1-10 2-39 2-41 3-76'), '3rd Squadron, 7th Cavalry','10th Engineer Battalion','123rd Signal Battalion','3rd Medical Battalion','703rd Maintenance Battalion']);
  // The July 1966 compilation still lists 2-7. Use the explicit May
  // replacement record and the division's later station list for this change.
  const marneLine = [...infantry('1-4 1-7 1-15 2-15 1-30 2-30'), ...armor('1-64 2-64 3-64 4-64')];
  division('3ID','mechanized',wurzburg,1966,1971,[conversions,army66,deployments,marneBrigades],
    'In May 1966 the 4th Battalion, 64th Armor replaced the 2nd Battalion, 7th Infantry at Aschaffenburg. The 1969 Army table confirms six mechanized infantry and four tank battalions.',
    [...marneLine,'3rd Squadron, 7th Cavalry','10th Engineer Battalion','123rd Signal Battalion','3rd Medical Battalion','703rd Maintenance Battalion']);
  division('3ID','mechanized',wurzburg,1972,1976,[total,marne74,marneBrigades,fy76],
    'Army tables show five tank battalions from 1972. The July 1974 station list identifies four, all from the 64th Armor. The 2nd Battalion, 15th Infantry served at Wildflecken.',
    [...marneLine,'3rd Squadron, 7th Cavalry','1st Battalion, 10th Field Artillery','2nd Battalion, 39th Field Artillery','2nd Battalion, 41st Field Artillery','1st Battalion, 76th Field Artillery','3rd Battalion, 67th Air Defense Artillery','10th Engineer Battalion','123rd Signal Battalion','3rd Medical Battalion','703rd Maintenance Battalion','3rd Supply and Transportation Battalion']);

  division('4ID','infantry',lewis,1957,1962,[pent,road],
    'The division served in the strategic reserve and trained at Fort Lewis.');
  division('4ID','infantry',lewis,1963,1964,[road],'The 4th converted to ROAD in October 1963.');
  division('4ID','infantry',lewis,1965,1965,[deployments],
    'The division reorganized in November and began training replacements for its 1966 deployment.',
    [...infantry('1-8 2-8 3-8 1-12 2-12 3-12 1-22 2-22 3-22'), ...armor('2-34'), '1st Squadron, 10th Cavalry','4th Engineer Battalion','124th Signal Battalion']);
  division('4ID','mechanized',fortCarson,1970,1976,[deployments,total,fy76],
    'The 4th replaced the 5th at Fort Carson in December 1970. By 1973 it fielded six mechanized infantry and four tank battalions.');
  add(1976,1976,'infantryBrigade','4th Brigade, 4th Infantry Division','West Germany',[total,fy76],
    'Brigade 76 drew rotating battalions from Fort Carson and Fort Riley.',null,{id:'4ID'});

  division('5ID','mechanized',fortCarson,1962,1964,[road,carson],
    'One of the first two ROAD divisions. Its 2nd Brigade served at Fort Devens and a tank battalion supported tests at Fort Irwin.',null,firstRoad);
  add(1962,1964,'infantryBrigade','2nd Brigade, 5th Infantry Division',devens,[road,deployments],
    'The brigade took over reserve training duties from the separate 2nd Infantry Brigade.',null,{id:'5ID', ...firstRoad});
  division('5ID','mechanized',fortCarson,1965,1967,[deployments,carson],
    'The 2nd Brigade headquarters returned from Fort Devens in 1965 and rebuilt its ranks in Colorado.');
  division('5ID','mechanized',fortCarson,1968,1969,[deployments,carson],
    'The 1st Brigade deployed to Vietnam. The division headquarters and the 2nd and 3rd Brigades remained at Fort Carson.',
    ['2nd Brigade','3rd Brigade','7th Engineer Battalion','5th Medical Battalion']);
  add(1974,1974,'infantryBrigade','1st Brigade, 5th Infantry Division',polk,[total],
    'The Army organized the first two maneuver battalions before activating the division headquarters.',null,{id:'5ID'});
  division('5ID','mechanized',polk,1975,1976,[total,carson,fy76],
    'The headquarters activated in September 1975. Louisiana’s 256th Infantry Brigade was designated to round out the division.');
  division('6ID','infantry',campbell,1967,1967,[deployments],
    'Activated in November as a strategic reserve, with a brigade in Hawaii. The Army inactivated the division in July 1968.',
    ['1st Brigade','2nd Brigade','4th Brigade','6th Signal Battalion','6th Aviation Battalion']);
  division('7ID','infantry','Fort Ord, California',1974,1976,[total,fy76,
    source('Army National Guard · Round-out assignments','https://www.govinfo.gov/content/pkg/GOVPUB-D101-PURL-gpo112198/pdf/GOVPUB-D101-PURL-gpo112198.pdf#page=244')],
    'The headquarters and 1st Brigade activated in October 1974. Oregon’s 41st Infantry Brigade would provide the round-out brigade.');

  division('8ID','infantry',kreuznach,1957,1958,[pent,pathfinder],
    'The June 1958 roster shows the five original groups before the exchange with Fort Riley.',
    groups('1-5 2-8 2-12 1-13 1-28'),early);
  division('8ID','infantry',kreuznach,1959,1961,[pathfinder,mechanization],
    'The 504th and 505th provided airborne battle groups. The roster follows the June 1960 organization.',
    [...groups('1-16 1-18 1-26 1-504 1-505'), ...armor('2-68'), '3rd Squadron, 8th Cavalry','12th Engineer Battalion','8th Signal Battalion','8th Medical Battalion']);
  division('8ID','mechanized',kreuznach,1962,1962,[pathfinder,mechanization],
    'The division combined airborne and mechanized battle groups before shifting to brigades in 1963.',
    [...groups('1-16 1-18 1-504 1-505'),'3rd Squadron, 8th Cavalry','12th Engineer Battalion','8th Signal Battalion'],late);
  division('8ID','mechanized',kreuznach,1963,1965,[pathfinder,army64],
    'The airborne battalions of the 509th served alongside mechanized infantry. The roster follows the December 1963 station list.',
    [...infantry('1-13 2-13 1-39 1-87 2-87 1-509 2-509'), ...armor('1-68 2-68 3-68'), ...artillery('1-2 7-16 1-28 5-81 5-83'), '3rd Squadron, 8th Cavalry','12th Engineer Battalion','8th Signal Battalion','708th Maintenance Battalion','8th Medical Battalion']);
  const pathfinderLine = [...infantry('1-13 2-13 1-39 1-87'),...armor('1-68 2-68 3-68 5-68'),'3rd Squadron, 8th Cavalry'];
  const airborne509 = ['1st Battalion, 509th Infantry (Airborne)','2nd Battalion, 509th Infantry (Airborne)'];
  division('8ID','mechanized',kreuznach,1966,1971,[conversions,army66,deployments,pathfinder74],
    'The 5th Battalion, 68th Armor replaced the 2nd Battalion, 87th Infantry in 1966. Two of the six infantry battalions retained an airborne role.',
    [...pathfinderLine,...airborne509,'12th Engineer Battalion','8th Signal Battalion','708th Maintenance Battalion','8th Medical Battalion']);
  division('8ID','mechanized',kreuznach,1972,1972,[total,conversions,pathfinder74],
    'The 4th Battalion, 69th Armor joined the division at Mainz in September 1972, raising its tank strength to five battalions.',
    [...pathfinderLine,...airborne509,'4th Battalion, 69th Armor']);
  division('8ID','mechanized',kreuznach,1973,1976,[total,pathfinder74,fy76],
    'In 1973 the 2nd Battalions of the 28th and 87th Infantry replaced both airborne battalions. The roster follows the division’s 1974 guide.',
    [...pathfinderLine,...infantry('2-28 2-87'),'4th Battalion, 69th Armor','1st Battalion, 59th Air Defense Artillery']);
  division('9ID','training',fortCarson,1957,1959,[pentomic,carson],
    'The division trained soldiers at Fort Carson. Its troop strength fell to a caretaker staff by 1960.');
  division('9ID','infantry',riley,1966,1966,[deployments,source('CMH · Riverine Operations, 1966–1969', cmh + '90-18.pdf#page=53')],
    'Autumn 1966, before the December embarkation for Vietnam. Recruits trained with their assigned battalions at Fort Riley.',
    [...infantry('2-39 3-39 4-39 2-47 3-47 4-47 2-60 3-60 5-60'), ...artillery('2-4 1-11 3-34 1-84'), '3rd Squadron, 5th Cavalry','15th Engineer Battalion','9th Signal Battalion','9th Medical Battalion']);
  division('9ID','infantry',lewis,1972,1976,[total,fy76],
    'The division activated at Fort Lewis in April 1972 with seven infantry battalions, one mechanized infantry battalion and one armor battalion.');
  division('24ID','infantry',augsburg,1958,1958,[pent,victory],
    'The July organization combined three infantry and two airborne groups from the transition out of the 11th Airborne Division.',
    groups('1-19 1-21 1-34 1-187 1-503'),early);
  division('24ID','infantry',augsburg,1959,1961,[victory,mechanization],
    'The 2nd and 28th Infantry supplied groups from Fort Riley. The roster follows the June 1959 station list.',
    [...groups('2-2 1-19 1-21 2-28 1-34'),'3rd Engineer Battalion','24th Signal Battalion','2nd Squadron, 9th Cavalry','24th Medical Battalion']);
  division('24ID','mechanized',augsburg,1962,1962,[victory,mechanization],
    'The 2nd Battle Group, 19th Infantry took over at Gablingen. The division retained battle groups through mechanization.',
    [...groups('1-19 2-19 1-21 2-28 1-34'),'3rd Engineer Battalion','24th Signal Battalion','2nd Squadron, 9th Cavalry','24th Medical Battalion'],late);
  division('24ID','mechanized',augsburg,1963,1964,[road,victory,army64],
    'The division converted to ROAD in February 1963. The roster follows the December 1963 station list.',
    [...infantry('1-19 2-19 3-19 1-21 2-21 1-34 2-34'), ...armor('1-70 2-70 3-70'), ...artillery('2-7 3-11 1-13 1-34 1-35'), '2nd Squadron, 9th Cavalry','3rd Engineer Battalion','24th Signal Battalion','724th Maintenance Battalion','24th Medical Battalion']);
  division('24ID','mechanized',augsburg,1965,1965,[victory,conversions],
    'The station lists suggest that the 2nd Battalion, 19th Infantry stood down during 1965. The 5th Battalion, 32nd Armor was already attached.',
    [...infantry('1-19 3-19 1-21 2-21 1-34 2-34'), ...armor('1-70 2-70 3-70'),'5th Battalion, 32nd Armor (attached)']);
  division('24ID','mechanized',augsburg,1966,1967,[army66,conversions,victoryForward],
    'The July 1966 list shows six infantry battalions and three tank battalions, with the 5th Battalion, 32nd Armor attached in Munich.',
    [...infantry('1-19 3-19 1-21 2-21 1-34 2-34'),...armor('1-70 2-70 3-70'),'5th Battalion, 32nd Armor (attached)',...artillery('2-7 3-11 1-13 1-34 1-35'),'2nd Squadron, 9th Cavalry','3rd Engineer Battalion','24th Signal Battalion','724th Maintenance Battalion','24th Medical Battalion']);
  division('24ID','mechanized',riley,1968,1969,[deployments,victoryForward,gimlets,
    source('Armor · Units inactivated at Fort Riley in 1970','https://mcoecbamcoepwprd01.blob.core.usgovcloudapi.net/library/CavalryArmorJournal/1970s/1970Jul-Dec.pdf#page=80')],
    'Under REFORGER the headquarters and two brigades moved to Kansas while the 3rd Brigade stayed in Germany.',
    ['1st Brigade','2nd Brigade','3rd Brigade (Forward)',...infantry('1-19 2-21 1-34'), ...armor('1-70 2-70'),'2nd Squadron, 9th Cavalry','3rd Engineer Battalion']);
  add(1968,1969,'infantryBrigade','3rd Brigade, 24th Infantry Division',augsburg,[deployments,forward,victoryForward],
    'The brigade headquarters moved from Munich to Augsburg. The forward force retained infantry and artillery in Bavaria.',
    [...infantry('1-21 3-19'),...artillery('1-34 1-35')],{id:'24ID'});
  add(1974,1974,'infantryBrigade','1st Brigade, 24th Infantry Division',stewart,[total],
    'The brigade formed in October 1974 ahead of its parent division.',null,{id:'24ID'});
  division('24ID','infantry',stewart,1975,1976,[total,fy76,gimlets,
    source('CMH · 2nd Battalion, 19th Infantry','https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/2d%20Battalion%2019th%20Infantry%20Regiment.pdf#page=2'),
    source('CMH · 3rd Engineer Battalion','https://history.army.mil/Portals/143/LineageAndHonorsDocuments/Engineers/3d%20Engineer%20Battalion.pdf#page=1'),
    source('CMH · 5th Battalion, 52nd Air Defense Artillery','https://history.army.mil/Portals/143/LineageAndHonorsDocuments/AirDefenseArtillery/5th%20Battalion%2052d%20Air%20Defense%20Artillery%20Regiment.pdf#page=2')],
    'The division built up around its first brigade. The listed battalions activated at Fort Stewart in 1975. Georgia’s 48th Infantry Brigade would round out the division.',
    ['1st Brigade', ...infantry('2-19 2-21'),'3rd Engineer Battalion','5th Battalion, 52nd Air Defense Artillery']);

  const tropical = ['3rd Squadron, 4th Cavalry','65th Engineer Battalion','125th Signal Battalion','25th Medical Battalion'];
  division('25ID','infantry',schofield,1957,1957,[hawaii],
    'Five battle groups replaced the regiments in Hawaii.',[...groups('1-14 2-19 2-21 1-27 1-35'),...tropical],early);
  division('25ID','infantry',schofield,1958,1960,[hawaii],
    'The 2nd Battle Group, 19th Infantry stood down in March 1958, leaving four infantry groups on Oahu.',
    [...groups('1-14 2-21 1-27 1-35'),...tropical]);
  add(1960,1960,'infantryBattalion','2nd Airborne Battle Group, 503rd Infantry','Okinawa',[hawaii,road],
    'Assigned to the Hawaii-based 25th Division from June 1960 to July 1961.',null,{id:'25ID', ...airborne});
  add(1961,1962,'infantryBattalion','2nd Airborne Battle Group, 503rd Infantry','Okinawa',[hawaii,road],
    'The group remained on Okinawa after leaving the 25th Division. It joined the new 173rd Airborne Brigade in March 1963.',null,airborne);
  division('25ID','infantry',schofield,1961,1961,[hawaii],
    'The 2nd Battle Group, 19th Infantry returned to active service in March.',[...groups('1-14 2-19 2-21 1-27 1-35'),...tropical]);
  division('25ID','infantry',schofield,1962,1962,[hawaii],
    'The second group of the 35th joined in February.',[...groups('1-14 2-21 1-27 1-35 2-35'),...tropical]);
  division('25ID','infantry',schofield,1963,1964,[hawaii,road],
    'Three brigade headquarters controlled seven infantry battalions and a tank battalion.',
    [...infantry('1-14 2-14 1-5 1-27 2-27 1-35 2-35'), ...armor('1-69'), ...artillery('1-8 2-9 7-11 3-13'), ...tropical]);
  division('25ID','infantry',schofield,1965,1965,[hawaii,deployments],
    'The headquarters and two brigades remained in Hawaii as the 3rd Brigade began deploying to Vietnam.',
    ['1st Brigade','2nd Brigade']);
  add(1969,1969,'infantryBrigade','4th Brigade, 25th Infantry Division',schofield,[hawaii,deployments],
    'The brigade activated in December as the Pacific reserve while its division headquarters served in Vietnam.',
    [...infantry('2-5 3-14 3-27'),'5th Battalion, 13th Artillery','Troop H, 10th Cavalry','76th Engineer Company','425th Support Battalion'],{id:'25ID'});
  add(1970,1971,'infantryBrigade','1st Brigade, 25th Infantry Division',schofield,[hawaii,deployments],
    'In December 1970 the 1st Brigade took over the Pacific reserve mission. The division headquarters returned with only a skeleton staff.',
    [...infantry('2-5 1-14 1-27'),'3rd Battalion, 13th Artillery','Troop H, 10th Cavalry','76th Engineer Company','425th Support Battalion'],{id:'25ID'});
  division('25ID','infantry',schofield,1972,1976,[hawaii,total],
    'The Army rebuilt the 25th as a two-brigade division in Hawaii.',
    [...infantry('1-5 1-19 1-27 1-14 1-21 1-35'), ...artillery('1-8 2-11 3-13'), ...tropical,'25th Aviation Battalion','725th Maintenance Battalion']);

  // Airborne, air assault and armored forces.
  division('11ID','airborne',augsburg,1957,1957,[pent,pentomic,
    source('511th Parachute Infantry · Division timeline','https://www.511thparachuteinfantry.com/511_2025/about-the-unit/unit-timeline.html')],
    'The division adopted airborne battle groups in March 1957. Two remained with the 24th Division in 1958.',
    groups('1-187 2-502 1-503 2-504 2-505'),airborne);
  add(1963,1964,'airmobile','11th Air Assault Division (Test)',benning,[road,reflag],
    'The Army tested helicopter transport and fire support with a division that borrowed additional units for field trials.',
    [...infantry('1-187 1-188 1-511'),'226th Aviation Battalion','227th Aviation Battalion','228th Aviation Battalion','229th Aviation Battalion'],{id:'11ID'});
  const allAmerican = source('82nd Airborne Division · Pentomic assignments','https://en.wikipedia.org/wiki/82nd_Airborne_Division#Cold_War');
  division('82ID','airborne',bragg,1957,1958,[pent,allAmerican],
    'The September 1957 organization preceded the exchange of two battle groups with the forces in Germany in the winter of 1958–59.',
    groups('1-325 2-501 2-503 1-504 1-505'),airborne);
  division('82ID','airborne',bragg,1959,1959,[pent,allAmerican],
    'The 187th and 503rd sent battle groups from Germany in exchange for the 504th and 505th.',
    groups('1-187 1-325 2-501 1-503 2-503'),airborne);
  division('82ID','airborne',bragg,1960,1962,[pent,allAmerican],
    'The 2nd Battle Group, 504th Infantry replaced the group that moved to Okinawa.',
    groups('1-187 1-325 2-501 1-503 2-504'),airborne);
  division('82ID','airborne',bragg,1963,1963,[road,allAmerican],
    'The 1st Battle Group, 503rd Infantry left for Okinawa. The division retained battle groups until May 1964.',
    groups('1-187 1-325 2-501 2-504'),airborne);
  division('82ID','airborne',bragg,1964,1967,[road,deployments],
    'The division supplied the airborne force for the 1965 Dominican Republic intervention.',
    [...infantry('1-325 2-325 3-325 1-504 2-504 1-505 2-505 1-508 2-508'), '1st Squadron, 17th Cavalry','307th Engineer Battalion','82nd Signal Battalion','307th Medical Battalion']);
  division('82ID','airborne',bragg,1968,1968,[deployments],
    'The 3rd Brigade deployed to Vietnam. The Army organized a 4th Brigade to take its place at Fort Bragg.',
    ['1st Brigade','2nd Brigade','4th Brigade']);
  division('82ID','airborne',bragg,1969,1976,[deployments,total,fy76],
    'The 3rd Brigade returned in December 1969 and replaced the temporary 4th Brigade.',
    ['1st Brigade','2nd Brigade','3rd Brigade']);
  division('101ID','airborne',campbell,1957,1963,[pentomic,road,
    source('101st Airborne Division · Five battle groups','https://en.wikipedia.org/wiki/101st_Airborne_Division')],
    'The division pioneered the five-group airborne organization and kept it until February 1964.',
    groups('2-187 1-327 1-501 1-502 1-506'),airborne);
  division('101ID','airborne',campbell,1964,1964,[road],
    'The division converted to ROAD in February 1964.', ['1st Brigade','2nd Brigade','3rd Brigade']);
  division('101ID','airborne',campbell,1965,1966,[deployments],
    'Division headquarters and two brigades remained at Fort Campbell after the 1st Brigade deployed to Vietnam.',
    ['2nd Brigade','3rd Brigade']);
  add(1971,1971,'airborneBrigade','3rd Brigade, 101st Airborne Division',campbell,[deployments],
    'The brigade returned in December, ahead of division headquarters.',null,{id:'101ID'});
  division('101ID','airmobile',campbell,1972,1973,[deployments,total],
    'The headquarters returned in March 1972. The division initially retained a parachute brigade alongside airmobile forces.');
  division('101ID','airmobile',campbell,1974,1976,[total,fy76],
    'In 1974 the division shifted entirely to helicopter assault and adopted the air assault designation.');
  division('1CD','cavalry',hood,1971,1971,[deployments,total],
    'The division began testing a mix of armor, airmobile and cavalry formations. Its 3rd Brigade remained in Vietnam.',
    ['1st Brigade','2nd Brigade','4th Brigade']);
  division('1CD','cavalry',hood,1972,1974,[deployments,total],
    'The 3rd Brigade returned in June 1972. The division tested combined air and ground operations at Fort Hood.');
  division('1CD','armor',hood,1975,1976,[total,fy76],
    'The 1st Cavalry converted to an armored division as the 6th Cavalry Brigade took on air combat duties.');
  const airCombat = source('Army Aviation · 6th Cavalry Brigade, June 1975, pp. 26–28',
    'https://armyaviationmagazine.com/images/archive/backissues/1975/75_06.pdf#page=26');
  add(1975,1976,'airCavalryBrigade','6th Cavalry Brigade (Air Combat)',hood,[airCombat,total,fy76],
    'The brigade activated in February 1975. This June 1975 roster shows its air cavalry and attack helicopter squadrons. The Army planned a second attack unit.',
    ['Headquarters Troop','4th Squadron, 9th Cavalry','7th Squadron, 17th Cavalry','34th Support Battalion','55th Signal Company']);

  add(1957,1958,'armorBrigade','Combat Command A, 1st Armored Division',polk,[pent,pentomic],
    'The Army retained one combat command when the rest of the division stood down in December 1957.',null,{id:'1AD'});
  add(1959,1961,'armorBrigade','Combat Command A, 1st Armored Division',hood,[road,
    source('Armored Sentinel · Fort Hood, April 1965','https://texashistory.unt.edu/ark:/67531/metapth254832/m1/7/')],
    'The command moved to Fort Hood in 1959. It formed the nucleus of the rebuilt division in 1962.',null,{id:'1AD'});
  division('1AD','armor',hood,1962,1970,[road,deployments],
    'The 1st Armored Division tested ROAD in 1962. Its three brigades replaced combat commands.',
    ['1st Brigade','2nd Brigade','3rd Brigade'],firstRoad);
  division('1AD','armor','Ansbach, West Germany',1971,1976,[deployments,total,source('U.S. Army · 1st Armored Division','https://www.army.mil/1stad')],
    'The division took over the 4th Armored Division’s forces in West Germany in 1971.');
  division('2AD','armor','West Germany to Fort Hood, Texas',1957,1957,[pent],
    'Operation Gyroscope exchanged the 2nd and 4th Armored Divisions over the winter of 1957–58.');
  division('2AD','armor',hood,1958,1962,[road,pent],
    'The division returned from West Germany and trained at Fort Hood.');
  division('2AD','armor',hood,1963,1974,[road,deployments,total],
    'The division adopted brigade headquarters in July 1963 and provided a stateside armored reserve.');
  division('2AD','armor',hood,1975,1976,[total,fy76],
    'The 4th Brigade formed in Texas when the 3rd deployed to Germany.',
    ['1st Brigade','2nd Brigade','4th Brigade']);
  add(1975,1976,'infantryBrigade','3rd Brigade, 2nd Armored Division','Grafenwöhr, West Germany',[total],
    'Brigade 75 operated as a mechanized brigade with rotating battalions from Texas.',null,{id:'2AD'});
  division('3AD','armor','Frankfurt, West Germany',1957,1962,[pent,shield],
    'The division retained combat commands under the 1957 armored organization.');
  division('4AD','armor','Göppingen, West Germany',1957,1962,[pent,shield],
    'The division began replacing the 2nd Armored Division in November 1957 and completed the move in January 1958.');
  division('3AD','armor','Frankfurt, West Germany',1963,1966,[road,army64,army66,total],
    'The division adopted ROAD in October 1963. The 1964 roster shows five mechanized and six tank battalions.',
    [...infantry('1-36 2-36 3-36 1-48 2-48'),...armor('1-32 2-32 3-32 1-33 2-33 3-33'),'3rd Squadron, 12th Cavalry','23rd Engineer Battalion','143rd Signal Battalion','45th Medical Battalion','122nd Maintenance Battalion']);
  division('3AD','armor','Frankfurt, West Germany',1967,1976,[deployments,total,fy76],
    'The 1969 and 1974 Army tables both list five mechanized infantry and six tank battalions.');
  division('4AD','armor','Göppingen, West Germany',1963,1970,[road,deployments,army64,army66],
    'The 1964 roster shows five mechanized and six tank battalions. The division transferred its mission to the 1st Armored Division in 1971.',
    [...infantry('1-51 2-51 3-51 1-54 2-54'), ...armor('1-35 3-35 4-35 1-37 2-37 3-37'), '2nd Squadron, 4th Cavalry','24th Engineer Battalion','144th Signal Battalion','46th Medical Battalion','126th Maintenance Battalion']);

  // Separate brigades and regiments. Retain geographic detachments even
  // when the unit's parent appears on a different theater's page.
  add(1957,1957,'infantryRegiment','4th Regimental Combat Team',devens,[pentomic],
    'The 2nd Infantry Brigade replaced the combat team in February 1958.');
  add(1958,1961,'infantryBrigade','1st Infantry Brigade',benning,[pentomic,road],
    'The brigade supported the Infantry School with two infantry battle groups and composite artillery.');
  add(1958,1961,'infantryBrigade','2nd Infantry Brigade',devens,[pentomic,road],
    'The two battle groups had their own artillery, reconnaissance, engineers, armor and supply units.');
  add(1962,1972,'infantryBrigade','197th Infantry Brigade',benning,[road,deployments,total],
    'The brigade adopted ROAD and supported instruction at the Infantry School. It lost one infantry battalion in 1965.',null,firstRoad);
  add(1973,1976,'infantryBrigade','197th Infantry Brigade',benning,[total,fy76],
    'The brigade joined the strategic reserve in March 1973 with one infantry, one mechanized infantry and one tank battalion.',
    [], {model:['Headquarters Company','Mechanized Infantry Battalion','Tank Battalion']});
  add(1962,1976,'infantryBrigade','193rd Infantry Brigade','Fort Kobbe, Canal Zone',[road,deployments,total],
    'The brigade defended the Panama Canal. A regular infantry battalion replaced its airborne battalion during the Vietnam buildup.',null,firstRoad);
  add(1962,1967,'armorBrigade','194th Armored Brigade','Fort Ord, California',[road],
    'The Combat Developments Command used this brigade to evaluate new equipment.',null,firstRoad);
  add(1968,1971,'armorBrigade','194th Armored Brigade',knox,[deployments,
    source('Armor · Change of command at Fort Knox, 1968','https://mcoecbamcoepwprd01.blob.core.usgovcloudapi.net/library/CavalryArmorJournal/1960s/1968Jul-Dec.pdf#page=55')],
    'In April 1968 the brigade took over the 16th Armor Group’s training mission.');
  add(1972,1974,'headquarters','194th Armored Brigade',knox,[total],
    'The headquarters controlled support elements while the Armor School directly supervised the combat units.');
  add(1975,1976,'armorBrigade','194th Armored Brigade',knox,[total,fy76],
    'The Army began restoring the brigade to the strategic reserve in October 1975.');
  const alaska = source('U.S. Army Alaska · Command history','https://www.army.mil/article/163011/usarak_history');
  const alaskaGroups = source('U.S. Army Alaska · The two battle groups','https://emrlibrary.gov.yk.ca/cw/c1989_089.pdf#page=2');
  const richardson = source('Fort Richardson · The Cold War','https://home.army.mil/alaska/application/files/6315/0912/6115/Fort_Richardson_Cold_War.pdf#page=31');
  add(1957,1962,'infantryBattalion','1st Battle Group, 9th Infantry','Fairbanks area, Alaska',[alaskaGroups,
    source('CMH · 1st Battalion, 9th Infantry lineage','https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/1st%20Battalion%209th%20Infantry%20Regiment.pdf#page=1')],
    'The Army detached this group from the 2nd Division in December 1957 to guard air bases in the Fairbanks area.');
  add(1957,1962,'infantryBattalion','1st Battle Group, 23rd Infantry','Fort Richardson, Alaska',[alaskaGroups,richardson],
    'The group guarded Anchorage after the 2nd Division headquarters left Alaska. It organized an airborne company in 1962.');
  add(1962,1962,'engineer','548th Engineer Battalion','Fort Richardson, Alaska',[richardson],
    'Soldiers from the battalion helped build a flood barrier to protect the airstrip at Galena.');
  add(1963,1971,'infantryBrigade','171st Infantry Brigade','Fort Wainwright, Alaska',[road,alaska],
    'The brigade covered interior Alaska until the December 1972 consolidation.');
  add(1963,1976,'infantryBrigade','172nd Infantry Brigade','Fort Richardson, Alaska',[road,alaska,total],
    'The brigade covered southern Alaska and assumed statewide responsibilities at the end of 1972.');
  add(1963,1964,'airborneBrigade','173rd Airborne Brigade','Okinawa',[road,deployments],
    'Two battalions of the 503rd formed the airborne reserve for the western Pacific.',infantry('1-503 2-503'));
  add(1971,1971,'airborneBrigade','173rd Airborne Brigade',campbell,[deployments],
    'The brigade returned from Vietnam in 1971. Its headquarters stood down in January 1972.');
  add(1965,1965,'infantryBrigade','196th Infantry Brigade',devens,[deployments],
    'The brigade formed in September from the cadre left at Fort Devens by the 5th Division.');
  add(1966,1966,'infantryBrigade','11th Infantry Brigade',schofield,[deployments],
    'The Army organized the brigade in July 1966 to replace forces sent from Hawaii to Vietnam.');

  const city = 'West Berlin';
  add(1957,1957,'infantryRegiment','6th Infantry Regiment',city,[berlin],
    'The regiment served as the American garrison’s infantry force.');
  add(1958,1960,'headquarters','U.S. Army Garrison, Berlin',city,[berlin,crisis],
    'Two infantry battle groups and a tank company guarded the American sector.',
    [...groups('2-6 3-6'),'Company F, 40th Armor']);
  add(1961,1962,'infantryBrigade','Berlin Brigade',city,[berlin,crisis],
    'The brigade formed in December 1961 around two resident battle groups. Temporary reinforcements rotated through the city.',
    [...groups('2-6 3-6'),'Company F, 40th Armor']);
  add(1963,1971,'infantryBrigade','Berlin Brigade',city,[berlin],
    'The two resident battle groups became battalions in September 1963.', infantry('2-6 3-6'));
  add(1972,1976,'infantryBrigade','Berlin Brigade',city,[berlin],
    'A September 1972 redesignation brought all three battalions under the 6th Infantry name.',infantry('2-6 3-6 4-6'));

  const dragoons = source('Armor · 2nd Armored Cavalry history', 'https://www.benning.army.mil/Armor/eARMOR/content/issues/1986/MAY_JUN/ArmorMayJune1986web.pdf#page=28');
  const rifles = source('Fort Hood · 3rd Cavalry Regiment history','https://home.army.mil/hood/units-tenants/3cr/3d-cavalry-regiment-history');
  const sixth = source('U.S. Army · 6th Cavalry lineage','https://www.army.mil/2id');
  const blackhorse = source('11th Armored Cavalry Regiment · Germany','https://www.usarmygermany.com/Units/ArmoredCav/USAREUR_11thACR.htm');
  const acr = (from,to,n,station,refs,note) => add(from,to,'cavalryRegiment',ordinal(n)+' Armored Cavalry Regiment',station,refs,note);
  acr(1957,1957,2,meade,[dragoons],'The 2nd and 3rd exchanged stations under Operation Gyroscope.');
  acr(1958,1976,2,'West Germany',[dragoons,shield,fy76],'The regiment returned to Germany in 1958 and screened the frontier with Czechoslovakia.');
  acr(1957,1957,3,'West Germany',[dragoons,rifles],'The 3rd served in Europe between rotations with the 2nd Cavalry.');
  acr(1958,1960,3,meade,[dragoons,crisis],'The regiment returned from West Germany in 1958.');
  acr(1961,1967,3,'Kaiserslautern, West Germany',[crisis,shield,rifles],'The Army sent the 3rd to Germany during the Berlin crisis as Seventh Army’s mobile reserve.');
  acr(1968,1971,3,lewis,[rifles],'The regiment returned from Germany in July 1968.');
  acr(1972,1976,3,'Fort Bliss, Texas',[rifles,fy76],'The regiment trained in desert operations and prepared for REFORGER exercises.');
  acr(1957,1962,6,knox,[sixth],'The regiment supported training at Fort Knox until its October 1963 inactivation.');
  acr(1967,1970,6,meade,[sixth],'The Army reactivated the regiment in March 1967 and retained it until March 1971.');
  acr(1957,1963,11,'Straubing, West Germany',[blackhorse,shield],'The regiment patrolled the VII Corps sector in Bavaria.');
  acr(1964,1965,11,meade,[blackhorse],'The regiment returned from Bavaria before deploying to Vietnam in 1966.');
  acr(1957,1971,14,'Fulda, West Germany',[shield,reflag,army66],'The 14th screened the Fulda Gap for V Corps.');
  acr(1972,1976,11,'Fulda, West Germany',[blackhorse,reflag,fy76],'The 11th took over the 14th Armored Cavalry Regiment’s frontier mission in May 1972.');

  const ranger = source('U.S. Army Special Operations Command · Ranger battalions','https://www.army.mil/usasoc');
  add(1974,1976,'infantryBattalion','1st Battalion (Ranger), 75th Infantry',stewart,[ranger],
    'The battalion trained at Fort Benning and parachuted into Fort Stewart in July 1974.');
  add(1974,1976,'infantryBattalion','2nd Battalion (Ranger), 75th Infantry',lewis,[ranger],
    'The second Ranger battalion formed on the West Coast in 1974.');

  // Headquarters, special forces and selected nondivisional support units.
  const seventh = source('U.S. Army · Seventh Army history','https://www.7atc.army.mil/Portals/17/Documents/7ATC_2020PCSguide.pdf#page=4');
  add(1957,1966,'headquarters','Seventh Army','Stuttgart, West Germany',[seventh,shield,army64,army66],
    'V and VII Corps controlled the principal U.S. ground forces in West Germany.',['V Corps','VII Corps']);
  add(1967,1976,'headquarters','U.S. Army Europe and Seventh Army','Heidelberg, West Germany',[seventh,total],
    'The two headquarters merged at Heidelberg.',['V Corps','VII Corps']);
  const sf = source('Fort Carson · 10th Special Forces Group history','https://home.army.mil/carson/units-tenants/tenants/10sfg/10sfg-history');
  add(1957,1967,'headquarters','10th Special Forces Group','Bad Tölz, West Germany',[sf],
    'The group operated from Bavaria until September 1968.');
  add(1968,1976,'headquarters','10th Special Forces Group',devens,[sf],
    'The group returned to Massachusetts in September 1968, leaving its 1st Battalion in West Germany.',['1st Battalion']);
  add(1968,1976,'headquarters','1st Battalion, 10th Special Forces Group','West Germany',[sf],
    'The battalion stayed in Germany after its group headquarters moved to Massachusetts.');
  const seventhSF = source('CMH · 7th Special Forces Group lineage','https://history.army.mil/LinkClick.aspx?fileticket=Z9rX3ym6Dv0%3D&portalid=143#page=2');
  add(1957,1959,'headquarters','77th Special Forces Group',bragg,[seventhSF],
    'The 77th consolidated with the 7th Special Forces Group in June 1960.');
  add(1960,1976,'headquarters','7th Special Forces Group',bragg,[seventhSF],
    'The Fort Bragg headquarters continued after the consolidation with the 77th Group. Individual overseas teams are outside this entry.');
  const engineer = source('21st Theater Sustainment Command · 7th Engineer Brigade history','https://www.21tsc.army.mil/Units/7th-Engineer-Brigade/mod/108208/player/0/video/1003231');
  add(1957,1968,'engineer','7th Engineer Brigade','Rhein-Main Air Base, West Germany',[engineer],
    'The brigade built airfields and installations in Europe and North Africa.');
  add(1969,1976,'engineer','7th Engineer Brigade','Stuttgart area, West Germany',[engineer],
    'The brigade shifted to combat support for VII Corps in June 1969.');
  add(1963,1966,'signal','22nd Signal Group','West Germany',
    [source('22nd Signal Group · Lineage and history',germany + 'Signal/USAREUR_22ndSigBde.htm')],
    'The group established long-range radio links for U.S. forces supporting NATO.');
  const medical = source('Army Medical Logistics Command · Medical materiel in Europe','https://www.amlc.army.mil/USAMMC-E/History/');
  add(1957,1967,'medical','U.S. Army Medical Depot, Einsiedlerhof','Einsiedlerhof, West Germany',[medical],
    'The former Rhein Medical Depot took operational control of the 67th Medical Depot in 1957.');
  add(1968,1974,'medical','U.S. Army Medical Materiel Center, Europe','Einsiedlerhof, West Germany',[medical],
    'The depot and the theater medical supply division combined in October 1968.');
  add(1975,1976,'medical','U.S. Army Medical Materiel Center, Europe','Pirmasens, West Germany',[medical],
    'The center moved to Pirmasens in November 1975.');

  add(1966,1966,'headquarters','V Corps Artillery','West Germany',[army66],
    'Selected battalions from the 1 July 1966 Seventh Army list.',artillery('2-5 3-80 5-77 6-9 2-18 3-79 2-92 4-18 1-32 2-75 2-83'));
  add(1966,1966,'headquarters','37th Engineer Group','West Germany',[army66],
    'The group provided combat engineers to V Corps.',['54th Engineer Battalion','317th Engineer Battalion']);
  add(1966,1966,'signal','32nd Signal Battalion','West Germany',[army66],
    'The 1 July 1966 troop list places this corps signal battalion under V Corps.');
  window.coldWar.add('late', sources, rows);
})();
