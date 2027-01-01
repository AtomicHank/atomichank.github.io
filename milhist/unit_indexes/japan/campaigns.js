// Japan's deployed forces. Division links identify parent organizations and do not add troops.
(() => {
  'use strict';

  const jacar = (code, label) => [`JACAR · ${label} (${code})`, `https://www.jacar.archives.go.jp/das/meta/${code}`];
  const glossary = (number, name) => [`JACAR · ${name} Division`,
    `https://www.jacar.go.jp/english/exhibition/glossary_en/term4/0010-0080-${String(10 * (number + 1)).padStart(4, '0')}.html`];
  const unit = (title, short, kind, level, options) => ({title, short, kind, level, ...options});
  const item = (title, short, kind, note) => unit(title, short, kind, 'list', {note});
  const division = (id, name, station, note) => unit(`${name} Division`, String(id), 'inf', 'list',
    {link: `div${id}`, station, note});
  const group = (title, short, kind, level, station, units) => ({title, short, kind, level, station, units});
  const infantry = n => unit(`${n}th Infantry Regiment`, String(n), 'inf', 'reg');
  const wing = (brigade, station, ...regiments) => group(`${brigade} Infantry Brigade`,
    brigade.slice(0, -2), 'inf', 'brigade', station, regiments.map(infantry));
  const himeji = ['Kobe University · Himeji units in Shandong, 1914–15',
    'https://www.econ.kobe-u.ac.jp/wp/wp-content/uploads/2025/03/yushuronbun_ishihara.pdf#page=32'];
  const stations = ['Illustrated History of Qingdao · Japanese railway posts and reliefs, 1914–16',
    'https://www.daowen.com/lilun/1933003.html'];

  function siege() {
    return {
      id: 'qingdao', kind: 'campaign', level: 'division', number: '18',
      title: 'Siege of Qingdao', japanese: '独立第十八師団', station: 'Shandong, China', date: 'September–November 1914',
      notes: [
        'Lieutenant General Kamio Mitsuomi led the reinforced 18th Division against the German base at Qingdao (Tsingtao). The garrison surrendered on 7 November. The chart covers the Japanese forces ashore.',
        'The 29th Brigade joined from the 15th Division. The three brigade headings follow their positions in the siege. The division links lead to their home organizations.',
        'The Japanese campaign history numbers the siege battalions 1 through 4. Nafziger gives 1, 2, 4 and 5. This chart uses the Japanese numbering and draws additional support detachments from Nafziger’s September list.'
      ],
      sources: [
        ['Japanese campaign history · Table 2, force organization', 'https://koki.o.oo7.jp/Kriegsgefangene_seto.htm'],
        ['George Nafziger · Japanese Forces Attacking Tsingtao, September 1914', 'https://www.314th.org/Nafziger-Collection-of-Orders-of-Battle/914JIAA.pdf'],
        ['Hajime Araki · Artillery at Qingdao', 'https://heitansen.okigunnji.com/2023/11/08/post-506/'],
        ['Japanese field artillery · Battery strength before and after the 1915 change', 'https://mltr.ganriki.net/unc0091k.html'],
        himeji, stations, glossary(18, '18th')
      ],
      groups: [
        group('Independent 18th Division', '18', 'hq', 'division', 'Kamio Mitsuomi', [
          division(18, '18th', 'Kurume', 'Supplied the divisional headquarters and the 23rd and 24th Brigades.'),
          division(15, '15th', 'Toyohashi', 'Supplied the 29th Brigade.'),
          division(10, '10th', 'Himeji', 'Supplied the 2nd Battalion of the 39th Infantry Regiment.')
        ]),
        wing('23rd', 'Right wing', 46, 55),
        wing('24th', 'Center', 48, 56),
        wing('29th', 'Left wing', 34, 67),
        group('Detached infantry and cavalry', 'DET', 'inf', 'list', 'Shandong', [
          unit('2nd Battalion, 39th Infantry Regiment', '2', 'inf', 'bn', {part: 2, parent: '39'}),
          unit('1st Independent Infantry Battalion', '1', 'inf', 'bn', {station: 'Zhangdian–Jinan',
            note: 'Guarded the railway with a cavalry detachment.'}),
          item('2nd Independent Infantry Battalion', '2', 'inf',
            'Nafziger lists this battalion. Its relationship to the 39th Infantry detachment is uncertain.'),
          unit('22nd Cavalry Regiment', '22', 'cav', 'reg')
        ]),
        group('Field artillery', 'FA', 'art', 'list', 'Qingdao', [
          unit('24th Field Artillery Regiment', '24', 'art', 'reg', {bns: 2, companies: 3, guns: 6,
            note: 'Six batteries, each with six Type 38 field guns. The Army reduced the battery establishment to four guns in 1915.'}),
          item('Three mountain batteries', 'MT', 'mountain', 'Nafziger gives the count only.'),
          unit('2nd Heavy Field Artillery Regiment', '2', 'heavy', 'reg',
            {bns: 2, companies: 3, note: 'Six batteries of 12 cm howitzers.'}),
          unit('3rd Heavy Field Artillery Regiment', '3', 'heavy', 'reg',
            {bns: 2, companies: 2, note: 'Four batteries of 12 cm howitzers.'})
        ]),
        group('Independent siege artillery', 'SG', 'heavy', 'brigade', 'Qingdao', [
          unit('1st Independent Siege Artillery Battalion', '1', 'heavy', 'bn', {companies: 3}),
          unit('2nd Independent Siege Artillery Battalion', '2', 'heavy', 'bn',
            {companies: 2, note: '20 cm and 24 cm howitzers.'}),
          unit('3rd Independent Siege Artillery Battalion', '3', 'heavy', 'bn',
            {companies: 3, note: 'The 1st Battery brought four 10 cm guns.'}),
          item('4th Independent Siege Artillery Battalion', '4', 'heavy', 'Three batteries. Araki records four 28 cm howitzers for the battalion.'),
          unit('Independent Siege Artillery Battery', 'SG', 'heavy', 'co', {note: '15 cm howitzers.'}),
          unit('Naval Heavy Artillery Detachment', 'IJN', 'heavy', 'bn', {companies: 3, note: 'Three batteries of 12 cm and 15 cm naval guns ashore.'}),
          item('Mortar detachment and siege park', 'MR', 'heavy')
        ]),
        group('Engineers and communications', 'ENG', 'pioneer', 'list', 'Shandong', [
          unit('18th Engineer Battalion', '18', 'pioneer', 'bn', {companies: 2}),
          unit('4th Independent Engineer Battalion', '4', 'pioneer', 'bn', {companies: 3}),
          item('18th Division bridging train', '18', 'pioneer'),
          item('Four railway battalions', 'RR', 'pioneer'),
          unit('Telegraph Company', 'TG', 'signal', 'co'),
          item('Two field telegraph detachments', 'FT', 'signal'),
          item('Wireless telegraph detachment', 'WT', 'signal'),
          item('Army aircraft detachment', 'AIR', 'air'),
          item('Airship detachment', 'AS', 'air', 'Included in the September force list.')
        ]),
        group('Transport and medical services', 'TR', 'train', 'list', 'Shandong', [
          unit('18th Train Battalion', '18', 'train', 'bn'),
          item('5th and 6th lines of communication units', 'LOC', 'train', 'Supplied by the 1st Division.'),
          item('1st–15th Land Transport Battalions', 'LT', 'train'),
          item('1st–4th Naval Transport Battalions', 'NT', 'train'),
          item('1st Construction Battalion', '1', 'pioneer'),
          item('28th Armory Battalion', '28', 'train'),
          item('18th Division medical unit and four field hospitals', '18', 'medical'),
          item('29th Reserve Hospital', '29', 'medical')
        ])
      ]
    };
  }

  const garrisonStudy = ['Waseda University · Military administration in Qingdao, pp. 30–33',
    'https://waseda.repo.nii.ac.jp/record/65171/files/Honbun-8805.pdf#page=36'];
  const civilPeriod = ['Asian Studies · Qingdao administration and four garrison battalions, p. 89',
    'https://www.jstage.jst.go.jp/article/asianstudies/54/1/54_78/_pdf#page=12'];
  const fortieth = ['40th Infantry Regiment · Deployment chronology', 'https://shinkokunippon.blog122.fc2.com/blog-entry-1567.html'];
  const garrisonHQ = (station, ...units) => group('Garrison services', 'HQ', 'hq', 'list', station, units);
  const guard = (n, note) => unit(`${n} Garrison Infantry Battalion`, n[0], 'inf', 'bn', {note});
  const police = () => item('Military police detachment', 'MP', 'hq');
  const telegraph = () => item('Telegraph detachment', 'TG', 'signal');
  const services = () => [
    police(), item('Field post office', 'PO', 'signal'),
    item('Ordnance depot', 'ORD', 'train'), item('Garrison hospital', 'H', 'medical')
  ];
  const garrison = (date, notes, sources, groups) => ({
    id: 'qingdao', kind: 'campaign', level: 'army', number: 'Q',
    title: 'Qingdao Garrison', japanese: '青島守備軍', station: 'Shandong, China', date,
    notes, sources, groups
  });

  // The first occupation force and the incoming brigade overlapped. Keep their reports separate.
  function garrison1915() {
    return garrison('March–April 1915', [
      'The garrison took over on 1 December 1914. The 1st, 3rd, 4th, 5th and 8th Independent Infantry Battalions guarded the Qingdao–Jinan railway. The 6th guarded the Longkou–Gaomi telegraph line. The 2nd and 7th held Qingdao.',
      'The 8th Brigade arrived in stages during March. Its two regiments appear together here. The original eight battalions describe the earlier deployment and are excluded from the brigade chart.'
    ], [
      garrisonStudy, himeji, stations,
      jacar('C03024548200', 'Qingdao garrison report, 21–31 March 1915'),
      fortieth
    ], [
      group('8th Mixed Brigade', '8', 'inf', 'brigade', 'Fangzi · Shandong Railway', [
        unit('10th Infantry Regiment', '10', 'inf', 'reg',
          {station: 'Qingdao, Gaomi and Jiaozhou', note: 'Arrived with brigade headquarters on 19–20 March. Detachments guarded both rail and telegraph lines.'}),
        unit('40th Infantry Regiment', '40', 'inf', 'reg',
          {station: 'Fangzi–Jinan', note: 'Landed on 30–31 March. Two companies stayed at Tottori, and the 1st Battalion returned in November.'})
      ]),
      group('March landing force', 'DET', 'hq', 'list', 'Qingdao', [
        unit('Cavalry squadron', 'CAV', 'cav', 'co'),
        unit('Engineer company', 'ENG', 'pioneer', 'co'),
        item('Field artillery detachment', 'FA', 'art'),
        item('Train detachment', 'TR', 'train'),
        division(10, '10th', 'Himeji', 'Home formation of the 8th Brigade.')
      ]),
      garrisonHQ('Original occupation force',
        unit('Field artillery battery', 'FA', 'art', 'co'),
        item('Heavy artillery battalion', 'HA', 'heavy'),
        item('Temporary Railway Regiment', 'RR', 'pioneer', 'Transferred operations to the Railway Bureau on 28 March. The last troops returned in early April.'),
        telegraph(),
        item('Military police', 'MP', 'hq', '64 men in the Qingdao district and 45 in Licun.'),
        item('Ordnance depot', 'ORD', 'train'),
        item('Garrison hospital', 'H', 'medical')
      )
    ]);
  }

  function garrison1916() {
    return garrison('September–December 1916', [
      'On 9 September four garrison infantry battalions took over from the 8th Mixed Brigade. The 10th and 40th Infantry Regiments returned to Japan. The stations below reflect the September handover.',
      'After a telegraph line was cut east of Yaogou station on 17 December, the military police investigated and the local garrison sent out night patrols.'
    ], [
      fortieth, stations,
      jacar('C03024700800', '10th Infantry Regiment relief expenses, October 1916'),
      jacar('C03024700900', '1st and 3rd Division transfers, September 1916'),
      jacar('C03024701200', 'Garrison hospital personnel, October 1916'),
      jacar('C03024801500', 'Qingdao garrison report, 11–20 December 1916')
    ], [
      group('Garrison infantry', 'GD', 'inf', 'list', 'Headquarters at Fangzi', [
        guard('1st', 'Gaomi, with two companies at Asahi Barracks in Qingdao.'),
        guard('2nd', 'Fangzi. The 3rd Division recorded its transfer of horses to this battalion on 5 September.'),
        guard('3rd', 'Jinan, with one company each at Weixian and Zhangdian.'),
        guard('4th', 'Qingdao, Wannian Barracks.')
      ]),
      garrisonHQ('Ōtani Kikuzō',
        ...services(),
        division(1, '1st', 'Tokyo', 'The 1st and 16th Cavalry Regiments and the 1st Train Battalion supplied horses.'),
        division(3, '3rd', 'Nagoya', 'Supplied the 2nd Garrison Infantry Battalion.')
      )
    ]);
  }

  function garrison1917() {
    return garrison('August–October 1917', [
      'Ōtani Kikuzō commanded the occupation force. The August reports identify troops of the 1st and 3rd Battalions, the telegraph detachment and the ordnance depot.',
      'An ordinance of 29 September separated civil administration from military duties. About 2,400 men in four infantry battalions guarded Qingdao and the railway to Jinan. The company drawings show the wartime model. The garrison operated at lower strength.'
    ], [
      ['Japanese Army · Active officers’ register, 1 September 1917', 'https://dl.ndl.go.jp/pid/930892'],
      jacar('C03024804200', 'Garrison medical report, 7 August 1917'),
      jacar('C03024801800', '3rd Battalion personnel return, August 1917'),
      civilPeriod, garrisonStudy
    ], [
      group('Garrison infantry', 'GD', 'inf', 'list', 'Shandong Railway', [
        guard('1st'), guard('2nd'), guard('3rd', 'The 10th Division received notice of a sergeant’s return to his parent unit in August.'), guard('4th')
      ]),
      garrisonHQ('Qingdao', telegraph(), ...services())
    ]);
  }

  function garrison1918() {
    return garrison('February and September 1918', [
      'Hongō Fusatarō commanded the garrison early in the year. A February order records a replacement officer for the 3rd Battalion. The two companies below sailed from Ujina on 6 September with a later relief.',
      'The four battalions follow the garrison organization established in 1916. The September companies appear separately because their battalion assignments in Shandong remain uncertain.'
    ], [
      civilPeriod, garrisonStudy, stations,
      jacar('C03024878100', '3rd Battalion replacement order, 2 February 1918'),
      ['Kunio Murakami · Troops of the 9th Division at Qingdao, p. 15', 'https://oisr-org.ws.hosei.ac.jp/images/oz/contents/764_02.pdf#page=10']
    ], [
      group('Garrison infantry', 'GD', 'inf', 'list', 'February', [
        guard('1st'), guard('2nd'), guard('3rd', 'The Army ordered the 24th Infantry Regiment to send a lieutenant.'), guard('4th'),
        division(12, '12th', 'Kokura', 'The 24th Infantry Regiment belonged to this division.')
      ]),
      garrisonHQ('Qingdao', ...services()),
      group('9th Division relief companies', '9', 'inf', 'list', 'September', [
        unit('8th Company, 35th Infantry Regiment', '8', 'inf', 'co', {parent: '35', note: '156 men sailed from Ujina.'}),
        unit('5th Company, 69th Infantry Regiment', '5', 'inf', 'co', {parent: '69'}),
        division(9, '9th', 'Kanazawa', 'Both companies returned to Ujina in September 1919.')
      ])
    ]);
  }

  function siberia() {
    return {
      id: 'siberia', kind: 'campaign', level: 'army', number: 'V',
      title: 'Siberian Intervention', japanese: '浦塩派遣軍', station: 'Vladivostok and Transbaikal', date: 'August–December 1918',
      notes: [
        'General Ōtani Kikuzō commanded the Japanese expedition. The 12th Division landed at Vladivostok and advanced north along the Ussuri. The 7th and 3rd Divisions approached Transbaikal by rail through Manchuria.',
        'The 3rd Division relieved the 7th in September. The division links show their home establishments. The detachments below belonged to those divisions and the support units follow the dates the Army reported them ready.',
        'Japan began withdrawing troops in October. From a peak of 72,400, the force fell to about 26,000 by mid-December. The intervention continued after the Armistice of 11 November.'
      ],
      sources: [
        glossary(12, '12th'), glossary(7, '7th'),
        ['Japan Ministry of Defense · Siberian deployment and reliefs', 'https://www.mod.go.jp/pco/niigata/files/sirakabe/sirakabe12.pdf#page=1'],
        ['Kokugakuin University · 12th Division at Khabarovsk, 23 October 1918', 'https://www2.kokugakuin.ac.jp/kaihatsu/maa/resource_rt07.html'],
        ['3rd Division · Transbaikal operations in September 1918', 'https://shinkokunippon.blog122.fc2.com/blog-entry-1807.html'],
        jacar('C06032022400', 'Expeditionary troops, 23 August 1918'),
        jacar('C06032022700', 'Railway troops and divisional support, 29 August 1918'),
        jacar('C06032022800', '7th Division readiness report, 4 September 1918'),
        ['Shusuke Takahara · America’s Withdrawal from Siberia and Japan–US Relations, pp. 90–91',
          'https://jaas.gr.jp/doc/2013/05Takahara.pdf#page=4']
      ],
      groups: [
        group('Vladivostok Expeditionary Army', 'V', 'hq', 'army', 'Ōtani Kikuzō', [
          division(12, '12th', 'Maritime and Amur provinces', 'Landed at Vladivostok in August and took Khabarovsk in September.'),
          division(7, '7th', 'Manchuria to Transbaikal', 'Elements of the division opened the western route in August.'),
          division(3, '3rd', 'Transbaikal', 'Assumed railway security duties from the 7th Division in September.')
        ]),
        group('12th Division at Khabarovsk', '12', 'inf', 'division', '23 October', [
          unit('14th Infantry Regiment', '14', 'inf', 'reg', {note: 'Photographed at the division memorial ceremony.'}),
          unit('24th Infantry Regiment', '24', 'inf', 'reg', {note: 'Also present at the ceremony.'})
        ]),
        group('7th Division mobilization', '7', 'inf', 'division', 'August', [
          unit('27th Infantry Regiment', '27', 'inf', 'reg', {bns: 2, mg: false,
            note: 'The 12 August return excludes the 3rd Battalion and machine gun unit. The latter reported ready on 21 August.'}),
          unit('7th Cavalry Regiment', '7', 'cav', 'reg', {note: 'Reported ready on 13 August.'})
        ]),
        group('3rd Division railway guards', '3', 'inf', 'division', 'Chita · September', [
          unit('6th Infantry Regiment', '6', 'inf', 'reg', {station: 'Changchun to Manzhouli', note: 'Led the advance from Changchun on 21 September.'}),
          item('Nakaya Detachment', '5', 'inf', 'The commander of the 5th Infantry Brigade led the detachment near Nerchinsk.'),
          item('Yoshie Detachment', '30', 'inf', 'The commander of the 30th Infantry Brigade led the detachment near Verkhneudinsk, now Ulan-Ude.')
        ]),
        group('Army artillery and aviation', 'HQ', 'hq', 'list', 'August mobilization', [
          item('Independent Heavy Field Artillery Battalion', 'HA', 'heavy', '11 August'),
          item('1st Air Unit', '1', 'air', '13 August'),
          item('2nd Air Unit', '2', 'air', '21 August'),
          item('Aviation depot', 'DEP', 'air', '21 August')
        ]),
        group('Railway, signals and supply', 'TR', 'train', 'list', 'August mobilization', [
          item('1st Railway Unit', '1', 'pioneer', '8 August'),
          item('2nd Railway Unit', '2', 'pioneer', '23 August'),
          item('1st Wireless Telegraph Unit', '1', 'signal', '13 August'),
          item('1st Provisional Survey Unit', '1', 'pioneer', '13 August'),
          item('1st Fuel Collection Unit', '1', 'train', '13 August'),
          item('12th Division remount depot', '12', 'train', '19 August')
        ])
      ]
    };
  }

  window.JPCampaigns = year => {
    switch (year) {
      case 1914: return [siege()];
      case 1915: return [garrison1915()];
      case 1916: return [garrison1916()];
      case 1917: return [garrison1917()];
      case 1918: return [garrison1918(), siberia()];
      default: return [];
    }
  };
})();
