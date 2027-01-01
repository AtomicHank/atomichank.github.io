// Permanent units outside the divisions. Campaign detachments are indexed separately.
(() => {
  'use strict';

  const ordinal = number => number + (
    number % 100 >= 11 && number % 100 <= 13 ? 'th' :
    ({ 1: 'st', 2: 'nd', 3: 'rd' }[number % 10] || 'th')
  );
  const stationTable = page => [
    'National Diet Library · Army station table, 1907, scan ' + page,
    'https://upload.wikimedia.org/wikipedia/commons/1/16/NDL767659_%E6%9C%9D%E9%AE%AE%E4%BD%B5%E5%90%88%E5%B8%9D%E5%9B%BD%E5%88%86%E7%9C%8C%E6%96%B0%E5%9B%B3_%E9%99%84%E9%8C%B2.pdf#page=' + page
  ];
  const amendment = (code, date) => [
    'Nagoya University · Army station table amendment, ' + date,
    'https://jahis.law.nagoya-u.ac.jp/lawdb/l/' + code
  ];
  const wartimeArmy = ['The Story of the Great War, vol. III · Japanese Army',
    'https://www.gutenberg.org/cache/epub/29265/pg29265-images.html'];
  const entry = (title, short, kind, station, extra = {}) =>
    ({ title, short: String(short), kind, station, level: 'list', ...extra });
  const regiment = (n, arm, kind, station, extra) =>
    entry(ordinal(n) + ' ' + arm + ' Regiment', n, kind, station, { level: 'reg', ...extra });

  const cavalry = () => [
    ['Narashino', 13, ['City of Narashino · The cavalry station',
      'https://www.city.narashino.lg.jp/citypromotion/shizen/walk/ekikaramap/ekimap_5.html']],
    ['Narashino', 15, ['Japan Search · Narashino brigade headquarters',
      'https://jpsearch.go.jp/en/item/adeac-R100000094_I000010496_00']],
    ['Morioka', 23, ['Iwate · History of the cavalry station',
      'https://pioneer-iwate2.com/history-2-2/']],
    ['Toyohashi', 25, ['Toyohashi · Local history of the garrison',
      'https://www.toyohashijichiren.jp/kouku/koukushi/pdf/kouku34.pdf#page=22']]
  ].map(([station, first, history], i) => ({
    id: 'cav' + (i + 1), kind: 'cav', level: 'brigade', number: String(i + 1),
    title: ordinal(i + 1) + ' Cavalry Brigade', japanese: '騎兵第' + (i + 1) + '旅団', station,
    notes: [
      'Each regiment in the independent brigades had five squadrons. The smaller cavalry regiments attached to divisions had three.',
      'Horse artillery belonged to the artillery arm. It could join the cavalry in the field.'
    ],
    sources: [stationTable(i === 3 ? 13 : 12), history,
      ['Narashino local history · Brigade and divisional squadrons',
        'https://ameblo.jp/sumitainarashino/entry-12904861338.html'],
      ['National Institute for Defense Studies · Cavalry, p. 9, note 26',
        'https://www.nids.mod.go.jp/publication/senshi/pdf/202204/03-1.pdf#page=9']],
    groups: [{ title: 'Brigade cavalry', units: [first, first + 1].map(n =>
      regiment(n, 'Cavalry', 'cav', station, { companies: 5 })) }]
  }));

  const artilleryEstablishments = ['Japanese artillery · 1915 battery sizes and 1918 expansion',
    'https://mltr.ganriki.net/unc0091k.html'];
  const fieldArtillery = year => [
    ['Narashino', 13, 'Tokyo', 'Tokyo'],
    ['Kōnodai', 15, 'Kōnodai', 'Kōnodai'],
    ['Shimoshizu', 17, 'Kōnodai', 'Shimoshizu']
  ].map(([station, first, left, right], i) => ({
    id: 'field' + (i + 1), kind: 'art', level: 'brigade', number: String(i + 1),
    title: ordinal(i + 1) + ' Field Artillery Brigade', japanese: '野砲兵第' + (i + 1) + '旅団', station,
    notes: [
      'The Army grouped the 13th through 18th Field Artillery Regiments in three independent brigades. The artillery regiments of the 13th through 18th Divisions consequently carried numbers 19 through 24.',
      year < 1915 ? 'Each regiment had two battalions of three six-gun batteries, giving it 36 field guns.' :
        'In 1915 the Army reduced field batteries from six guns to four. Each brigade regiment retained two battalions with three field batteries apiece, for a total of 24 field guns.',
      ...(i === 2 && year === 1918 ? [
        'In 1918 a horse artillery battalion brought the 18th Regiment to eight batteries. The 17th retained six.'
      ] : [])
    ],
    sources: [stationTable(13),
      ['Hajime Araki · Japanese artillery history, part 35, brigade stations and regiments',
        'https://heitansen.okigunnji.com/2023/11/08/post-506/'], artilleryEstablishments, wartimeArmy],
    groups: [
      { title: 'Brigade artillery', units: [left, right].map((place, j) =>
        regiment(first + j, 'Field Artillery', 'art', place, { bns: 2, companies: 3, guns: year < 1915 ? 6 : 4 })) },
      ...(i === 2 && year === 1918 ? [{ title: '18th Field Artillery Regiment · Mounted batteries', units: [
        entry('Horse Artillery Battalion', '18', 'horseArt', right, { level: 'bn', companies: 2, guns: 4 })
      ] }] : [])
    ]
  }));

  const heavyArtillery = year => {
    const transition = year === 1918;
    const date = transition ? 'Early 1918' : undefined;
    const sources = [stationTable(14), artilleryEstablishments, wartimeArmy];
    if (transition) sources.push(amendment('207imb023', 'December 1918'),
      ['Nihon University · From fortress artillery to the 1st Field Heavy Artillery Brigade',
        'https://www.nihon-u.ac.jp/assets/20170322134524_1.pdf#page=4']);
    const brigades = [['Yokosuka', 1], ['Shimonoseki', 5]].map(([station, start], i) => ({
      id: 'heavy' + (i + 1), kind: 'heavy', level: 'brigade', number: String(i + 1),
      title: ordinal(i + 1) + ' Heavy Artillery Brigade', japanese: '重砲兵第' + (i + 1) + '旅団',
      station, date, sources,
      notes: [
        i === 0 ? 'The brigade at Yokosuka served the defenses of Tokyo Bay.' :
          'The brigade at Shimonoseki guarded the Kanmon Strait between Honshu and Kyushu.',
        ...(transition ? [i === 0 ?
          'The Army separated mobile heavy guns from fortress artillery during 1918. In December the new 1st Field Heavy Artillery Brigade took the 2nd and 3rd Field Heavy Artillery Regiments.' :
          'This roster precedes the 1918 separation of mobile and fortress artillery.'] : []),
        'The Army station table identifies the regiments. Battery strengths depended on the works they manned.'
      ],
      groups: [{ title: 'Heavy regiments', units: [start, start + 1].map(n =>
        entry(ordinal(n) + ' Heavy Artillery Regiment', n, 'heavy', station)) }]
    }));
    return [...brigades, {
      id: 'fortress', kind: 'heavy', level: 'area', number: 'F',
      title: 'Coastal defenses', japanese: '要塞・警備隊', station: 'Home islands', date,
      notes: [
        'These coastal units served separate fortress districts. The 3rd and 4th Heavy Artillery Regiments appear outside the two numbered brigades in the station table.',
        'The Tsushima garrison had its own infantry battalion at Izuhara and heavy artillery at Kechi.'
      ],
      sources: [...sources,
        ['Yura Fortress · Sites on the Kitan Strait', 'https://kdskenkyu.saloon.jp/pdf/dt10gun.pdf#page=8'],
        ['4th Heavy Artillery Regiment · Hiroshima', 'https://www.war-memoire-db.org/ija_yhar_no4.html']],
      groups: [
        { title: 'Heavy regiments', units: [
          entry('3rd Heavy Artillery Regiment', 3, 'heavy', 'Yura Fortress'),
          entry('4th Heavy Artillery Regiment', 4, 'heavy', 'Hiroshima Bay')
        ] },
        { title: 'Fortress battalions', units: [
          ['Hakodate', 'Hakodate'], ['Maizuru', 'Maizuru'], ['Tsushima', 'Kechi'],
          ['Sasebo', 'Sasebo'], ['Nagasaki', 'Nagasaki']
        ].map(([name, station]) => entry(name + ' Heavy Artillery Battalion', name.slice(0, 2), 'heavy', station)) },
        { title: 'Tsushima garrison', units: [entry('Tsushima Garrison Infantry Battalion', 'Ts', 'inf', 'Izuhara')] }
      ]
    }];
  };

  const communications = year => {
    const opening = year === 1912;
    const expanded = year >= 1915;
    const split = year === 1918;
    const sources = [
      stationTable(14), amendment('202imb011', 'November 1913'),
      ['City of Narashino · Railway Regiment and the 1918 split',
        'https://www.city.narashino.lg.jp/citypromotion/kanko/bunkahistory/rekishi/tetudourentai/history_railway_regiment.html'],
      ['Nakano Public Library · Telegraph troops in Tokyo',
        'https://library.city.tokyo-nakano.lg.jp/lib/files/sunplalaza_sassi1.pdf#page=30'],
      ['Hajime Araki · The Communications Brigade and the first aviation companies',
        'https://heitansen.okigunnji.com/2022/01/12/entry397/']
    ];
    if (expanded) sources.push(amendment('204imb017', 'December 1915'));
    if (split) sources.push(amendment('207imb023', 'December 1918'),
      ['City of Kakamigahara · The 2nd Aviation Battalion at Unuma',
        'https://www.city.kakamigahara.lg.jp/kankobunka/1010039/rekishi/1004915.html']);
    const railway = split ? [
      entry('1st Railway Regiment', 1, 'pioneer', 'Chiba'),
      entry('2nd Railway Regiment', 2, 'pioneer', 'Tsudanuma')
    ] : [1, 2, 3].map(n => entry(ordinal(n) + ' Railway Battalion', n, 'pioneer', n < 3 ? 'Chiba' : 'Tsudanuma'));
    const air = split ? [
      entry('1st Aviation Battalion', 1, 'air', 'Tokorozawa'),
      entry('2nd Aviation Battalion', 2, 'air', 'Unuma, Gifu')
    ] : expanded ? [
      entry('Balloon Company', 'B', 'air', 'Tokorozawa'),
      entry(year === 1915 ? 'Flying Company' : '1st Flying Company', 1, 'air', 'Tokorozawa'),
      ...(year >= 1916 ? [entry('2nd Flying Company', 2, 'air', 'Tokorozawa')] : [])
    ] : [entry('Balloon Unit', 'B', 'air', opening ? 'Nakano, Tokyo' : 'Tokorozawa')];
    return {
      id: 'communications', kind: 'support', level: expanded ? 'area' : 'brigade', number: 'C',
      title: expanded ? 'Communications Command' : 'Communications Brigade',
      japanese: expanded ? '交通兵団' : '交通兵旅団', station: opening ? 'Chiba' : 'Nakano, Tokyo',
      date: opening ? '1912–13' : (split || year === 1915) ? 'December ' + year : String(year),
      notes: [
        opening ? 'In 1913 brigade headquarters moved from Chiba to Tokyo and the balloon unit moved from Nakano to Tokorozawa. The chart shows the original stations.' :
          'Headquarters moved from Chiba to Tokyo in 1913. The balloon unit moved to Tokorozawa that year.',
        ...(expanded ? ['In December 1915 the Army expanded the brigade into a command and organized an aviation battalion with one balloon company and one flying company.'] : []),
        ...(year >= 1916 ? ['The battalion added a second flying company in 1916.'] : []),
        ...(split ? ['The 3rd Railway Battalion at Tsudanuma became the 2nd Railway Regiment in 1918. The 2nd Aviation Battalion moved from Tokorozawa to Unuma that autumn.'] : [])
      ],
      sources,
      groups: [
        { title: split ? 'Railway engineers' : 'Railway Regiment', units: railway },
        { title: 'Telegraph service', units: [entry('Telegraph troops', 'T', 'signal', 'Nakano, Tokyo')] },
        { title: expanded && !split ? 'Aviation Battalion' : 'Aerial observation', units: air }
      ]
    };
  };

  const division = (n, station, note) =>
    entry(ordinal(n) + ' Division', n, 'inf', station, { link: 'div' + n, note });
  const divisionSource = n => ['JACAR · ' + ordinal(n) + ' Division',
    'https://www.jacar.go.jp/exhibition/glossary/term4/0010-0080-' +
      String((n + 1) * 10).padStart(4, '0') + '.html'];

  const taiwan = () => ({
    id: 'taiwan', kind: 'command', level: 'area', number: 'TW',
    title: 'Taiwan garrisons', japanese: '台湾守備隊', station: 'Taipei & Tainan',
    notes: [
      'In 1907 Japan replaced its two mixed brigades in Taiwan with two permanent garrisons. Each had one infantry regiment and a mountain battery.',
      'The Taiwan station table places the 1st Regiment’s first two battalions at Taipei and the third at Taichung. The 2nd Regiment had battalions at Tainan, Fengshan and Hualien, in that order.',
      'The company charts apply the standard infantry pattern to these six battalions. Smaller outposts could draw detachments from the parent units.'
    ],
    sources: [
      ['National Taiwan Library · Garrison organization and stations, table 2, pp. 78–79',
        'https://www.ntl.edu.tw/public/Attachment/2959312346.pdf#page=12'],
      ['JACAR · The transition from mixed brigades to standing garrisons',
        'https://www.jacar.go.jp/exhibition/glossary/term4/0010-0050-0040.html'],
      ['JACAR · Fortress artillery at Keelung and Penghu',
        'https://www.jacar.go.jp/exhibition/glossary/term2/0050-0010-0010-0010-0440.html']
    ],
    groups: [
      ...['Taipei', 'Tainan'].map((station, i) => ({
        title: ordinal(i + 1) + ' Taiwan Garrison · ' + station,
        units: [
          regiment(i + 1, 'Taiwan Infantry', 'inf', station, { bns: 3, companies: 4,
            battalionStations: i ? ['Tainan','Fengshan','Hualien'] : ['Taipei','Taipei','Taichung'] }),
          entry(ordinal(i + 1) + ' Taiwan Mountain Battery', i + 1, 'mountain', station, { level: 'co' })
        ]
      })),
      { title: 'Coastal defenses', units: [
        entry('Keelung Fortress Artillery', 'KL', 'heavy', 'Keelung'),
        entry('Penghu Fortress Artillery', 'PH', 'heavy', 'Penghu Islands')
      ] }
    ]
  });

  const korea = year => {
    const units = year === 1912 ? [division(8, 'Korea', 'Relieved the 2nd Division in 1912.')] :
      year <= 1915 ? [division(9, 'Korea', 'Relieved the 8th Division in 1914.')] : [];
    const permanent = year >= 1915;
    return {
      id: 'korea', kind: 'command', level: 'army', number: 'KR',
      title: year === 1918 ? 'Korea Army' : 'Korea Garrison Army',
      japanese: year === 1918 ? '朝鮮軍' : '朝鮮駐箚軍', station: 'Yongsan, Seoul',
      notes: [
        year>=1916 ? 'The 19th Division and the separate 40th Infantry Brigade served under the garrison command. The 20th Division headquarters opened in April 1919.' :
          'Japan rotated a division through Korea every two years. The division links show the parent formations and their home establishments.',
        ...(permanent ? ['Japan authorized two permanent divisions in 1915. Formation began in 1916 and continued through 1921. The division cards distinguish planned units from those already forming.'] : []),
        ...(year === 1918 ? ['The Army renamed the headquarters in 1918.'] : [])
      ],
      sources: [
        ['JACAR · Korea Garrison Army', 'https://www.jacar.go.jp/exhibition/glossary/term4/0010-0050-0050.html'],
        ['University of Tokyo · Divisional rotations in Korea, p. 3',
          'https://repository.dl.itc.u-tokyo.ac.jp/record/35379/files/HJLP1406.pdf#page=3'],
        ['Japan–Korea Joint History Research · Garrison and fortress commands',
          'https://www.jkcf.or.jp/cms/wp-content/uploads/2019/11/08-0k_j.pdf#page=10']
      ],
      groups: [
        ...(units.length ? [{ title: 'Rotating garrison', units }] : []),
        ...(permanent ? [{ title: year === 1915 ? 'Authorized divisions' : 'Permanent garrison', units: [
          division(19, 'Ranam', 'Northern Korea'),
          year===1915 ? division(20, 'Yongsan', 'Central and southern Korea') :
            entry('40th Infantry Brigade', 40, 'inf', 'Yongsan', {link:'div20',note:'Central and southern Korea'})
        ] }] : []),
        { title: 'Fortress commands', units: [
          entry('Jinhae Bay Fortress Headquarters', 'JH', 'hq', 'Jinhae Bay'),
          entry('Yonghung Bay Fortress Headquarters', 'YH', 'hq', 'Yonghung Bay')
        ] }
      ]
    };
  };

  const kwantung = year => {
    const rotations = year === 1912 ? [[5, 'In southern Manchuria from April 1911.'], [13, 'Arrived in 1913.']] :
      year === 1914 ? [[13, 'Stationed here from 1913 to 1915.']] :
      year <= 1916 ? [[17, 'Stationed here from March 1915 to May 1917.']] :
        [[7, 'The main body arrived in April 1917.']];
    return {
      id: 'kwantung', kind: 'command', level: 'area', number: 'KW',
      title: 'Kwantung Army Department', japanese: '関東都督府陸軍部', station: 'Port Arthur (Lüshun)',
      notes: [
        'The governor-general’s Army Department directed the garrison in the leased territory and along the South Manchuria Railway. The separate Kwantung Army headquarters dates from April 1919.',
        'One division at a time rotated through southern Manchuria. The links show the parent division’s organization.',
        'The Independent Garrison at Gongzhuling protected the railway and its telegraph lines. Its six battalions each had an authorized strength of ' +
          (year >= 1916 ? '646 men from March 1916.' : '636 men.')
      ],
      sources: [
        ['JACAR · Army Department, Office of the Governor-General of Kwantung',
          'https://www.jacar.go.jp/english/exhibition/glossary_en/term2/0050-0030-0010-0010-0020.html'],
        ['Academia Sinica · Railway garrison organization and 1916 changes',
          'https://www.mh.sinica.edu.tw/MHDocument/PublicationDetail/PublicationDetail_10933.pdf#page=23'],
        ...rotations.map(([n]) => divisionSource(n))
      ],
      groups: [
        { title: year === 1912 ? 'Successive rotations' : 'Rotating division', units:
          rotations.map(([n, note]) => division(n, 'Southern Manchuria', note)) },
        { title: 'Independent Garrison · Gongzhuling', units: [1, 2, 3, 4, 5, 6].map(n =>
          entry(ordinal(n) + ' Independent Garrison Battalion', n, 'inf', 'South Manchuria Railway')) }
      ]
    };
  };

  const china = year => ({
    id: 'china', kind: 'command', level: 'army', number: 'CN',
    title: 'China Garrison Army', japanese: year === 1912 ? '清国駐屯軍 → 支那駐屯軍' : '支那駐屯軍',
    station: 'Tianjin',
    notes: [
      'Japan maintained infantry at Tianjin and Beijing under the Boxer Protocol. The Army changed the command’s Japanese name in August 1913.',
      year < 1915 ? 'Two additional battalions reinforced the North China garrison after the 1911 Revolution.' :
        'Japan withdrew both reinforcing battalions in 1915, reducing the garrison to about 600 men.'
    ],
    sources: [
      ['Ibaraki University · China Garrison Army organization and strength, pp. 149–151',
        'https://rose-ibadai.repo.nii.ac.jp/record/15122/files/CSI2010_1710.pdf#page=3'],
      ['JACAR · Tianjin garrison infantry history',
        'https://www.jacar.archives.go.jp/das/meta-en/C11111159700']
    ],
    groups: [
      { title: 'Permanent stations', units: [
        entry('Tianjin Garrison Infantry', 'TJ', 'inf', 'Tianjin'),
        entry('Beijing Garrison Infantry', 'BJ', 'inf', 'Beijing')
      ] },
      ...(year < 1915 ? [{ title: 'Reinforcements', units: [1, 2].map(n =>
        entry(ordinal(n) + ' North China Infantry Battalion', n, 'inf', 'North China')) }] : [])
    ]
  });

  const karafuto = () => ({
    id: 'karafuto', kind: 'command', level: 'area', number: 'KS',
    title: 'Karafuto Garrison', japanese: '樺太守備隊', station: 'Toyohara, southern Sakhalin',
    date: '1912–May 1913',
    notes: [
      'The 7th Division maintained a garrison at Toyohara to defend southern Sakhalin and guard Army buildings. Japan disbanded the garrison in May 1913.',
      'The 7th Division link opens the full parent formation based in Hokkaido. Only a detachment served on Sakhalin.'
    ],
    sources: [
      ['JACAR · Karafuto Garrison', 'https://www.jacar.go.jp/exhibition/glossary/term4/0010-0050-0130.html'],
      ['JACAR · Closure of the garrison and hospital, A04010269400',
        'https://www.jacar.archives.go.jp/das/meta/A04010269400']
    ],
    groups: [
      { title: 'Garrison', units: [
        entry('Karafuto Garrison Headquarters', 'KS', 'hq', 'Toyohara'),
        entry('Karafuto Garrison Hospital', 'KS', 'medical', 'Southern Sakhalin')
      ] },
      { title: 'Parent formation', units: [division(7, 'Asahikawa', 'Hokkaido')] }
    ]
  });

  window.JPIndependent = year => [
    ...cavalry(), ...fieldArtillery(year), ...heavyArtillery(year), communications(year),
    taiwan(), korea(year), kwantung(year), china(year), ...(year === 1912 ? [karafuto()] : [])
  ].map(record => ({ ...record, date: record.date || (year === 1912 ? '1912–13' : String(year)) }));
})();
