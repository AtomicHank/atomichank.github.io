"use strict";
(() => {
  const jmsdf = "https://www.mod.go.jp/msdf/";
  const wiki = page => "https://ja.wikipedia.org/wiki/" + encodeURIComponent(page);
  const history = ["JMSDF · Self Defense Fleet chronology", jmsdf+"sf/english/about/history/index.html"];
  const mineHistory = ["JMSDF · Mine warfare units since 1945",jmsdf+"mf/changesmissions.html"];
  const early = ["National Institute for Defense Studies · Development of the escort force", "https://www.nids.mod.go.jp/publication/senshi/pdf/201503/05.pdf#page=13"];
  const safety = ["Guard Force · organization and transfers",wiki("警備隊_(保安庁)")];
  const escorts = ["Fleet Escort Force · dated organization tables and flagships",wiki("護衛艦隊")];
  const register = ["Japanese destroyers and escorts · hull histories","https://en.wikipedia.org/wiki/List_of_destroyers_of_Japan"];
  const numbers = ["JMSDF · ship numbers",jmsdf+"equipment/ships/list/"];
  const surface = ["JMSDF · Fleet Surface Force and subordinate units",jmsdf+"suf/index.html"];
  const submarine = ["Fleet Submarine Force · command history",wiki("潜水艦隊")];
  const link = (title,note,id) => ({title,note,kind:"navy",level:"list",...(id ? {link:"sea-"+id} : {})});
  const ship = (title,kind,note) => ({title,kind,level:"ship",note});
  const group = (title, ...units) => ({title,units:units.filter(Boolean)});
  const flotilla = n => "Escort Flotilla "+n;

  // Each class uses consecutive hull numbers. The final year is exclusive.
  // Keep commissioning data separate from the dated tactical assignments below.
  const series = [
    ["Asakaze","DD",181,["Asakaze",1954,1969],["Hatakaze",1954,1969]],
    ["Ariake","DD",183,["Ariake",1959,1974],["Yūgure",1959,1974]],
    ["Asahi","DE",262,["Asahi",1955,1975],["Hatsuhi",1955,1975]],
    ["Harukaze","DD",101,["Harukaze",1956,1985],["Yukikaze",1956,1985]],
    ["Ayanami","DD",103,["Ayanami",1958,1986],["Isonami",1958,1987],["Uranami",1958,1986],["Shikinami",1958,1987]],
    ["Ayanami","DD",110,["Takanami",1960,1989],["Ōnami",1960,1990],["Makinami",1960,1990]],
    ["Murasame","DD",107,["Murasame",1959,1988],["Yūdachi",1959,1987],["Harusame",1959,1989]],
    ["Akizuki","DD",161,["Akizuki",1960,1993],["Teruzuki",1960,1993]],
    ["Yamagumo","DD",113,["Yamagumo",1966,1995],["Makigumo",1966,1995],["Asagumo",1967,1998]],
    ["Yamagumo","DD",119,["Aokumo",1972,2003],["Akigumo",1974,2005],["Yūgumo",1978,2005]],
    ["Takatsuki","DD",164,["Takatsuki",1967,2002],["Kikuzuki",1968,2003],["Mochizuki",1969,1999],["Nagatsuki",1970,1996]],
    ["Minegumo","DD",116,["Minegumo",1968,1999],["Natsugumo",1969,1999],["Murakumo",1970,2000]],
    ["Hatsuyuki","DD",122,["Hatsuyuki",1982,2010],["Shirayuki",1982,2016],["Mineyuki",1984,2013],["Sawayuki",1984,2013],
      ["Hamayuki",1983,2012],["Isoyuki",1985,2014],["Haruyuki",1985,2014],["Yamayuki",1985,2020],
      ["Matsuyuki",1986,2021],["Setoyuki",1986,2021],["Asayuki",1987,2020],["Shimayuki",1987,2021]],
    ["Asagiri","DD",151,["Asagiri",1988,2026],["Yamagiri",1989,2025],["Yūgiri",1989],["Amagiri",1989],
      ["Hamagiri",1990],["Setogiri",1990],["Sawagiri",1990],["Umigiri",1991]],
    ["Murasame","DD",101,["Murasame",1996],["Harusame",1997],["Yūdachi",1999],["Kirisame",1999],["Inazuma",2000],
      ["Samidare",2000],["Ikazuchi",2001],["Akebono",2002],["Ariake",2002]],
    ["Takanami","DD",110,["Takanami",2003],["Ōnami",2003],["Makinami",2004],["Sazanami",2005],["Suzunami",2006]],
    ["Akizuki","DD",115,["Akizuki",2012],["Teruzuki",2013],["Suzutsuki",2014],["Fuyuzuki",2014]],
    ["Asahi","DD",119,["Asahi",2018],["Shiranui",2019]],
    ["Amatsukaze","DDG",163,["Amatsukaze",1965,1995]],
    ["Tachikaze","DDG",168,["Tachikaze",1976,2007],["Asakaze",1979,2008],["Sawakaze",1983,2010]],
    ["Hatakaze","DDG",171,["Hatakaze",1986,2020],["Shimakaze",1988,2021]],
    ["Kongō","DDG",173,["Kongō",1993],["Kirishima",1995],["Myōkō",1996],["Chōkai",1998]],
    ["Atago","DDG",177,["Atago",2007],["Ashigara",2008]],
    ["Maya","DDG",179,["Maya",2020],["Haguro",2021]],
    ["Haruna","DDH",141,["Haruna",1973,2009],["Hiei",1974,2011]],
    ["Shirane","DDH",143,["Shirane",1980,2015],["Kurama",1981,2017]],
    ["Hyūga","DDH",181,["Hyūga",2009],["Ise",2011]],
    ["Izumo","DDH",183,["Izumo",2015],["Kaga",2017]],
    ["Akebono","DE",201,["Akebono",1956,1976]],
    ["Ikazuchi","DE",202,["Ikazuchi",1956,1976],["Inazuma",1956,1977]],
    ["Isuzu","DE",211,["Isuzu",1961,1988],["Mogami",1961,1987],["Kitakami",1964,1990],["Ōi",1964,1990]],
    ["Chikugo","DE",215,["Chikugo",1971,1996],["Ayase",1971,1996],["Mikuma",1971,1997],["Tokachi",1972,1998],
      ["Iwase",1972,1998],["Chitose",1973,1999],["Niyodo",1974,1999],["Teshio",1975,2000],
      ["Yoshino",1975,2001],["Kumano",1975,2001],["Noshiro",1977,2003]],
    ["Ishikari","DE",226,["Ishikari",1981,2007]],
    ["Yūbari","DE",227,["Yūbari",1983,2010],["Yūbetsu",1984,2010]],
    ["Abukuma","DE",229,["Abukuma",1989],["Jintsū",1990],["Ōyodo",1991],["Sendai",1991],["Chikuma",1993],["Tone",1993]],
    ["Mogami","FFM",1,["Mogami",2022],["Kumano",2022],["Noshiro",2022],["Mikuma",2023],["Yahagi",2024],
      ["Agano",2024],["Niyodo",2025],["Yūbetsu",2025],["Natori",2026],["Nagara",2026]]
  ];
  const hulls = series.flatMap(([type,code,first,...ships]) => ships.map(([name,from,until],i) =>
    ({type,code,no:first+i,name,from,until})));
  function hull({name,code,no,type}) {
    const kind = code==="DDH" && no>=181 ? "carrier" : ["DE","FFM"].includes(code) ? "frigate" : "destroyer";
    return ship(name,kind,code+"-"+no+" · "+type+" class");
  }

  // Dates apply to the entire snapshot. A number with no division means
  // ships directly under that flotilla. Numbers below 20 identify FFMs.
  const escortTables = {
    1961:["1 September",162,
      [[0,102],[7,201,202,203],[8,104,106],[9,103,105]],
      [[0,101],[1,183,184],[5,181,182],[10,107,108,109],[11,110,111,112]],
      [[0,297],[3,296,298],[4,284,292,293],[6,262,263]]],
    1966:["16 July",161,
      [[0,162,163],[8,104,106],[9,103,105]],
      [[0,101],[10,107,108,109],[11,110,111,112],[21,113,114]],
      [[0,102],[7,201,202,203],[31,211,212],[32,213,214]]],
    1971:["1 February",161,
      [[0,163],[8,104,106],[22,116,117,118]],
      [[0,164],[1,165,166],[21,113,114,115]],
      [[0,167],[10,107,108,109],[12,101,102]],
      [[0,162],[9,103,105],[11,110,111,112]]],
    1981:["27 March",161,
      [[0,164],[22,116,117,118],[51,142,143],[61,163,169]],
      [[0,168],[1,165,166],[23,115,119,120],[52,141,144]],
      [[0,167],[10,107,108,109],[21,113,114,121]],
      [[0,162],[9,103,105],[35,218,220,225]]],
    1998:["20 March",168,
      [[0,143],[1,101,102],[5,153,154,158],[61,171,174]],
      [[0,144],[2,132,133],[6,151,152,157],[62,170,173]],
      [[0,141],[3,124,126],[7,125,155,156],[63,172,175]],
      [[0,142],[4,127,128,131],[8,129,130],[64,169,176]]]
  };
  const earlyFrigates = {284:"Momi",292:"Tsuge",293:"Kaede",296:"Tochi",297:"Shii",298:"Maki"};
  const surfaceGroups = [
    ["Yokosuka",183,[1,179,107,153,154],[4,103,112,114,120],[7,173,117,109,102]],
    ["Kure",184,[2,105,106,113,158],[5,108,119,157,180],[8,101,111,174]],
    ["Maizuru",181,[3,175,177,118,156],[6,178,176,104,115],[9,110,116,155]]
  ];

  window.JPMaritime = function(year) {
    const y = Number(year);
    if (!Number.isInteger(y) || y<1945 || y>2026) return [];
    const records = [];
    function card(id,number,title,japanese,station,date,notes,groups,sources,level="squadron") {
      records.push({id:"sea-"+id,number:String(number),kind:"navy",level,title,japanese,station,date,notes,
        groups:groups.filter(g=>g && g.units.length),sources:sources.map(pair=>[...pair])});
    }
    const yearLabel = String(y);
    if (y<1954) {
      const guard = y>=1952;
      const agency = y===1945 ? "Second Demobilization Ministry" : y<1948 ? "Second Demobilization Bureau" : guard ? "Guard Force" : "Maritime Safety Agency";
      const note = y<1948 ? "The Second Demobilization Ministry took over clearance work in December 1945 and became a bureau in June 1946. The regional lists cover the demobilization period. Individual offices closed as their sectors cleared." :
        guard ? "The National Safety Agency took over the clearance ships and crews in August 1952. They continued to clear wartime mines." :
        "The Transport Ministry assumed responsibility in January 1948 and moved the work to the Maritime Safety Agency on 1 May. In June 1950 a new headquarters took on wreck removal and explosive disposal as well.";
      const branch = (port,offices) => group(port+" · Demobilization office",...offices.map(name=>link(name,"Minesweeping branch")));
      const routes = y<1948 ? [
        branch("Yokosuka",["Yokosuka"]),branch("Kure",["Kure","Shimonoseki","Tokuyama","Saiki","Senzaki"]),
        branch("Sasebo",["Sasebo","Hakata"]),branch("Maizuru",["Maizuru","Sakai","Tsuruga","Fushiki","Nanao","Niigata"]),
        branch("Osaka",["Ise","Hanshin"]),branch("Ōminato",["Ōminato"])
      ] : guard ? [group("District assignments",link("Minesweeping divisions","Guard Force district commands","safety")),
        y===1952 && group("Channel proving · June",ship("Sōei Maru","auxiliary","Channel proving ship"),
          ship("Yūchidori","patrol","Joined the proving runs in June"))] : [
        group(y>=1950?"Channel Clearance Headquarters":"Minesweeping Section",
          link("Shimonoseki","Channel clearance"),y<=1949 && ship("Eishō Maru","auxiliary",y===1949?"Withdrawn in November":"Channel proving ship"),
          ship("Sōei Maru","auxiliary","Channel proving ship")),
        y===1951 && group("Headquarters · July",link("Administration","Coordination"),link("Minesweeping","Route clearance"),
          link("Salvage","Civilian recovery and disposal oversight"))
      ];
      card("mines","M","Postwar minesweeping","航路啓開","Japanese waters",yearLabel+" · "+agency,[note],[
        ...routes,
        y===1950 && group("Korean War",link("Special Minesweeping Force","Korean ports · October–December","korea"))
      ],[mineHistory,["JMSDF · History of channel clearance, organization tables",jmsdf+"mf/img/02_changesmissions/02.pdf#page="+(y<1948?20:22)],
        ...(y>=1948 && y<=1952 ? [["JMSDF · Channel proving vessels",jmsdf+"mf/img/02_changesmissions/02.pdf#page=82"]] : []), ...(guard ? [safety] : [])]);
      if (y===1950) {
        const mines = (n,ids) => group("Minesweeping Division "+n,
          ...ids.map(id=>ship("MS-"+String(id).padStart(2,"0"),"minesweeper",id===14?"Lost off Wonsan":"Minesweeper")));
        card("korea","K","Special Minesweeping Force","日本特別掃海隊","Korean waters","October–December 1950",
          ["These detachments served at different times. MS-14 struck a mine off Wonsan in October. The lists show the sweepers in the first four detachments."],[
            group("Command ship",ship("Yūchidori","patrol","Maritime Safety Agency")),
            mines(1,[20,2,4,7]),mines(2,[3,6,14,17]),mines(3,[24,19,1,5,16]),mines(4,[25,22,30,10,11,12,57])
          ],[mineHistory,["NIDS · Japanese minesweepers in Korea","https://www.nids.mod.go.jp/publication/mh_tokushu/pdf/mh003.pdf#page=6"],
            ["Japanese Special Minesweeping Force · detachment lists",wiki("日本特別掃海隊")]]);
      }
      if (guard) {
        card("safety","P","Guard Force","保安庁警備隊","Japan",yearLabel+" · National Safety Agency",
          [y===1952 ? "The Coastal Safety Force formed in April. It became the Guard Force on 1 August. The first ten numbered minesweeping divisions followed in November." :
            "Ume led the first flotilla in April. Momi led the second in August. The force added two more district commands and its first air unit in September."],[
            group("District commands",link("Yokosuka","Pacific coast"),link("Maizuru","Sea of Japan"),
              y===1953 && link("Sasebo","September"),y===1953 && link("Ōminato","September")),
            y===1952 && group("Channel clearance",...Array.from({length:10},(_,i)=>link("Minesweeping Division "+(i+1),"November 1952"))),
            y===1953 && group("Flotilla 1 · April",ship("Ume","frigate","Command ship"),link("Division 1","Four patrol frigates"),link("Division 2","Four patrol frigates")),
            y===1953 && group("Flotilla 2 · August",ship("Momi","frigate","Command ship"),link("Division 11","Six landing support ships"),link("Division 12","Six landing support ships")),
            y===1953 && group("Yokosuka District",link("Tateyama Air Group","Naval aviation"))
          ],[safety,history,early],"fleet");
      }
      return records;
    }
    const inventory = hulls.filter(h=>h.from<=y && (!h.until || y<h.until));
    const byNo = n => earlyFrigates[n] ? ship(earlyFrigates[n],"frigate","PF-"+n+" · Kusu class") : hull(inventory.find(h=>h.no===n));
    const grouped = (title,...numbers) => group(title,...numbers.map(byNo));
    const mineTitle = y===2026 ? "Amphibious and Mine Warfare Group" : y>=2000 ? "Mine Warfare Force" : "Mine warfare flotillas";
    const subTitle = y>=1981 ? "Fleet Submarine Force" : y>=1973 ? "Submarine flotillas" : "Submarine Flotilla 1";
    const fleet = y===2026 ? "Fleet Surface Force" : "Fleet Escort Force";
    const summary = y===2026 ? "On 23 March the Fleet Surface Force brought escorts, mine warfare, amphibious ships and coastal patrol units under one command." :
      y===2025 ? "The Japan Self-Defense Forces Joint Operations Command opened in March. The Fleet Escort Force and Mine Warfare Force remained separate this year." :
      y>=1961 ? "The Self Defense Fleet directs seagoing operations. The ship register groups vessels by class. Dated command tables show recorded assignments." :
      "The Maritime Self-Defense Force formed in July 1954. Its first fleet included two escort flotillas and a patrol flotilla.";
    card("fleet","F","Self Defense Fleet","自衛艦隊","Japan",yearLabel+" · JMSDF",[summary],[
      y<1961 && group("Surface forces",link(flotilla(1),"Escort ships"),link(flotilla(2),"Escort ships"),
        y===1954 && link("Patrol Flotilla 1","Landing support ships · July"),y===1960 && link(flotilla(3),"Formed in December")),
      y>=1961 && group("Fleet commands",link(fleet,"Surface forces",y===2026?"surface":"escort"),
        link("Fleet Air Force","Maritime aviation","air"),y>=1965 && link(subTitle,"Submarines","subs"),
        y<2026 && link(mineTitle,y<1969?"Flotilla 2 under fleet command":"Mine countermeasures","mines")),
      y<1961 && group("Separate command",link(mineTitle,"Under the Defense Agency","mines")),
      group("Shore commands",link("Naval districts","Separate JMSDF commands","districts")),
      y>=1955 && y<1965 && group("Submarine service",link("JMSDF submarines","Boats and support units","subs")),
      y>=1973 && group("Fleet support",link("Fleet Training and Development Command","Training and evaluation"),
        y>=1980 && y<2026 && link(y>=2015 ? "Oceanography ASW Support Command" : "Oceanographic Command","Oceanographic support"),
        y>=1997 && y<2026 && link("Fleet Intelligence Command","Intelligence support")),
      y<2026 && group("Reference",link("Destroyers and escorts","Hulls by class","destroyers")),
      y===1991 && group("Overseas operation",link("Operation Gulf Dawn","Persian Gulf","gulf")),
      y===2009 && group("Overseas operation",link("First escort rotation","Gulf of Aden","aden"))
    ],[history,early,escorts,mineHistory, ...(y===2026?[surface]:[])],"fleet");

    const north = [
      link("Hakodate Base","Hakodate"),
      y>=1971 && link(y>=2025?"Yoichi Base Detachment":"Yoichi Defense Unit",y>=2025?"Hakodate Base":"Yoichi"),
      y>=1974 && link("Wakkanai Base Detachment",y>=2025?"Hakodate Base":"Wakkanai")
    ];
    const districtNote = y>=2025 ?
      "On 24 March 2025 Ōminato became an area command in Yokosuka District. Hakodate Base also began reporting directly to Yokosuka." :
      "Kure joined the four existing districts when the Maritime Self-Defense Force formed on 1 July 1954.";
    card("districts","R","Naval districts","地方隊","Japan",yearLabel+" · JMSDF",
      [districtNote,"The district headquarters support ships and shore installations separately from the Self Defense Fleet. Each list includes selected outlying bases and detachments."],[
        group("Yokosuka District",link("District Headquarters","Yokosuka"),
          y>=1968 && link("Chichijima Base Detachment","Ogasawara Islands"),
          y>=2025 && link("Ōminato Area Command","Mutsu"),...(y>=2025?north:[])),
        y<2025 && group("Ōminato District",link("District Headquarters","Ōminato"),...north),
        group("Kure District",link("District Headquarters","Kure"),
          y<1968 ? link("Osaka Base","Osaka") : link("Hanshin Base","Kobe"),
          link("Yura Base Detachment",y<1968?"Osaka Base":"Hanshin Base"),y>=1962 && link("Saiki Base Detachment","Saiki")),
        group("Sasebo District",link("District Headquarters","Sasebo"),link("Shimonoseki Base","Shimonoseki"),
          y>=1962 && link("Amami Base Detachment","Setouchi"),
          y>=1970 && link(y>=2026?"Tsushima Base Detachment":"Tsushima Defense Unit",y>=2026?"Shimonoseki Base":"Tsushima"),
          y>=1973 && link("Okinawa Base","Katsuren")),
        group("Maizuru District",link("District Headquarters","Maizuru"),y>=1956 && link("Niigata Base Detachment","Niigata"))
      ],[["JMSDF · Commands and locations",jmsdf+"about/org/"],["Yokosuka District · organization",jmsdf+"yokosuka/butai/index.html"],
        ["Hakodate Base · chronology",jmsdf+"hasaa/shirei.html"],["Kure District · chronology",wiki("呉地方隊")],
        ["Sasebo District · chronology",wiki("佐世保地方隊")],["Maizuru District · chronology",wiki("舞鶴地方隊")],
        ["Yokosuka District · chronology",wiki("横須賀地方隊")],["Ōminato District · chronology",wiki("大湊地方隊")]],"fleet");
    if (y>=1961) {
      const headquarters = y<1973?"Shimofusa":"Atsugi";
      const squadron = (n,note,profile) => ({...link("Air Squadron "+n,note),kind:"navalAir",short:n,profile});
      const patrol = (n,model) => squadron(n,model+" · Maritime patrol",
        model.startsWith("P-1")?"p1":model.startsWith("P-3")?"p3":null);
      const rotor = (n,base) => squadron(n,"SH-60 · "+base,"sh60");
      const wing = (n,base,...units) => group("Fleet Air Wing "+n+" · "+base,...units);
      const flying = [
        wing(1,"Kanoya",patrol(1,y>=2019?"P-1":y>=1989?"P-3C":y>=1970?"P-2J":"P2V-7"),
          y===1961 && patrol(3,"P2V-7"),y>=1973 && y<1984 && squadron(11,"Fixed-wing patrol"),
          y>=1987 && y<2008 && patrol(7,y>=1991?"P-3C":"P-2J")),
        wing(2,"Hachinohe",patrol(2,y>=1985?"P-3C":y>=1971?"P-2J":"P2V-7"),
          y<1971 && squadron(13,"Fixed-wing patrol"),y<1963 && squadron(51,"Evaluation"),
          y>=1963 && y<2008 && patrol(4,y>=1986?"P-3C":y>=1980?"P-2J":"P2V-7")),
        y<1973 && wing(3,"Tokushima",squadron(11,"S2F-1 · Fixed-wing patrol"),y===1961 && squadron(12,"Founding roster · Fixed-wing patrol")),
        y>=1962 && wing(4,headquarters,patrol(3,y>=2015?"P-1":y>=1984?"P-3C":y>=1974?"P-2J":"P2V-7"),
          y>=1963 && y<1969 && squadron(51,"Evaluation"),y>=1963 && y<1981 && squadron(14,"Fixed-wing patrol"),
          y>=1983 && y<2008 && patrol(6,"P-3C")),
        y>=1981 && wing(5,"Naha",patrol(5,y===2026?"P-1 and P-3C":y>=1990?"P-3C":"P-2J"),
          y>=1993 && y<2008 && patrol(9,"P-3C")),
        y<2008 ? wing(21,"Tateyama",squadron(101,"Helicopters"),
          y>=1974 && (y>=1991?rotor(121,"Tateyama"):squadron(121,"Shipborne helicopters")),
          y>=1981 && y<1987 && squadron(122,"Ōmura"),
          y>=1989 && squadron(y<1998?124:123,"Shipborne helicopters")) :
          wing(21,"Tateyama",rotor(21,"Tateyama"),rotor(23,"Maizuru"),rotor(25,"Ōminato"),
            y<2018 && squadron(73,"Search and rescue")),
        y>=1987 && (y<2008 ? wing(22,"Ōmura",squadron(122,"Shipborne helicopters"),squadron(y<1998?123:124,"Shipborne helicopters")) :
          wing(22,"Ōmura",rotor(22,"Ōmura"),rotor(24,"Komatsushima"),y<2018 && squadron(72,"Search and rescue"))),
        y>=1973 && wing(31,"Iwakuni",y<1989 && squadron(31,"PS-1 · Flying boats"),
          y>=1976 && squadron(71,y>=2007?"US-2 · Search and rescue":"Flying boat rescue"),
          y>=1983 && squadron(81,"Electronic warfare and training support"),
          y>=1992 && y<2001 && patrol(8,"P-3C"),y>=2001 && y<2020 && squadron(91,"Reconnaissance")),
        group("Directly assigned aviation units",y>=1969 && squadron(51,"Test and evaluation"),
          y>=1971 && squadron(61,"Air transport"),
          y===1972 && link("Provisional Okinawa Air Unit","Naha"),y>=1973 && y<1981 && link("Okinawa Air Unit","Naha"),
          y>=1974 && squadron(111,"Airborne mine clearance · "+(y<1989?"Shimofusa":"Iwakuni"))),
        group("Air support",y>=1973 && link("Air Traffic Control Unit","Atsugi"),
          y>=1998 && link("Air Repair Squadron 1","Kanoya"),y>=1998 && y<2024 && link("Air Repair Squadron 2","Hachinohe"))
      ];
      const airNote = y===1961 ? "Four wings formed the Fleet Air Force at Shimofusa on 1 September. The headquarters moved to Atsugi in December 1973." :
        y===2026 ? "Naha received its first P-1 on 5 March. It joined the P-3C patrol aircraft of Air Squadron 5." :
        y>=2008 ? "The March 2008 reorganization combined eight fixed-wing patrol squadrons into four and consolidated helicopter squadrons under Wings 21 and 22." :
        "Air Squadron 3 moved from Kanoya to Wing 4 at Shimofusa in 1962. Wing 4 and Fleet Air Force headquarters moved to Atsugi in December 1973.";
      const refs = [history,["JMSDF · Fleet Air Force and directly assigned units",jmsdf+"kuudan/af.html"],
        ["Fleet Air Force · formation and organizational changes",wiki("航空集団")]];
      for (const n of [1,2,4,5,21,22,31]) {
        if (flying.some(g=>g && g.title.startsWith("Fleet Air Wing "+n+" ·"))) refs.push(["Wing "+n+" · squadron and aircraft history",wiki("第"+n+"航空群")]);
      }
      if (y<1973) refs.push(["JMSDF · Tokushima base chronology",jmsdf+"tokusima/kichisyoukai.html"]);
      if (y===2026) refs.push(["QAB · P-1 arrival at Naha","https://www.qab.co.jp/news/20260305285860.html"]);
      card("air","V","Fleet Air Force","航空集団",headquarters,y===1961?"1 September 1961":yearLabel+" · Year end",
        [airNote,"The roster covers selected flying units and aircraft. Squadrons could operate more than one type during conversion."],flying,refs,"fleet");
    }
    if (y<2026) {
      const classes = new Map();
      for (const h of inventory) {
        const key = h.type+" class · "+h.code;
        if (!classes.has(key)) classes.set(key,[]);
        classes.get(key).push(hull(h));
      }
      const refs = [register];
      if (y<1975) refs.push(["Asakaze class · transfers",wiki("あさかぜ型護衛艦")],["Asahi class · transfers",wiki("あさひ型護衛艦_(初代)")]);
      if (y>=2022) refs.push(numbers,["JMSDF · FY 2024 ship deliveries",jmsdf+"operation/hikiwatashi/r6/"]);
      if (y===2025) refs.push(["Yamagiri · training conversion",wiki("やまぎり_(護衛艦)")]);
      card("destroyers","D","Destroyers and escorts","護衛艦","Japan",yearLabel+" · Ship register",
        ["Selected classes by year of entry and withdrawal. Hull numbers identify each ship at commissioning. Some ships later served in training or support roles. This register includes district ships and does not measure combat strength."],
        Array.from(classes,([title,units])=>({title,units})),refs);
    }
    if (y>=1961 && y<2026) {
      const table = escortTables[y];
      const flag = y<1963?162:y<1985?161:y<1998?118:y<2007?168:0;
      const forces = [];
      if (table) {
        const [,flagship,...flotillas] = table;
        forces.push(group("Fleet flagship",byNo(flagship)));
        flotillas.forEach((divisions,i)=>{
          const n = i+1;
          const port = ["Yokosuka","Sasebo","Maizuru",y===1998?"Kure":"Yokosuka"][i];
          forces.push(group(flotilla(n)+" · "+port,...divisions.flatMap(([division,...nos]) =>
            nos.map(no=>{
              const item=byNo(no);
              item.note+=" · "+(division ? "Division "+division : "Direct attachment");
              return item;
            }))));
        });
      } else {
        if (flag) forces.push(group("Flagship · year end",byNo(flag)));
        if (y>=2007 && y<2010) forces.push(group("Direct attachment",byNo(170)));
        const flotillas = Array.from({length:y<1971?3:4},(_,i)=>i+1);
        forces.push(group("Mobile formations",...flotillas.map(n=>link(flotilla(n),y>=2008 ?
          "Escort Divisions "+n+" and "+(n+4) : "Fleet escorts"))));
        if (y>=2008) forces.push(group("Directly controlled units",
          link("Regional escort divisions","District ships transferred in March 2008"),
          link("Training Support Squadron 1","Kure")));
      }
      forces.push(group("Ship register",link("Destroyers and escorts","View all listed classes","destroyers")));
      const note = table ? "The table groups ships by flotilla and identifies their divisions on the date shown." :
        y>=2008 ? "In March 2008 the fleet reorganized the four mobile flotillas into eight divisions. Regional escorts came under the same command." :
        y>=1971 ? "The fourth flotilla joined the force in February 1971. The ship register covers both fleet and district escorts." :
        "The three existing flotillas came under the Fleet Escort Force on 1 September 1961.";
      card("escort","E","Fleet Escort Force","護衛艦隊","Yokosuka",table ? table[0]+" "+y : yearLabel,
        [note],forces,[history,escorts,early,register],"fleet");
    }
    if (y===2026) {
      const groupName = n => "Surface Warfare Group "+n;
      const support = (title,role,names) => group(title,...names.map(name=>ship(name,"auxiliary",role)));
      card("surface","W","Fleet Surface Force","水上艦隊","Yokosuka","From 23 March 2026",
        ["Three groups replaced the four escort flotillas. The summer roster includes Nagara, which joined the Kure patrol unit in June."],[
          group("Surface combatants",...surfaceGroups.map(([port],i)=>link(groupName(i+1),port,"group"+(i+1)))),
          group("Other groups",link("Patrol Defense Group","Five coastal divisions","patrol"),link(mineTitle,"Sasebo","mines"),
            link("Surface Training Group","Training and assessment")),
          support("Replenishment Squadron 1","Fleet replenishment",["Towada","Tokiwa","Hamana","Mashū","Ōmi"]),
          support("Training Support Squadron 1","Training support",["Kurobe","Tenryū"]),
          support("Multipurpose support ships","Fleet support",["Genkai","Amakusa","Hiuchi","Suō","Enshū"])
        ],[history,surface,numbers],"fleet");
      surfaceGroups.forEach(([station,lead,...squadrons],i)=>{
        const n=i+1;
        card("group"+n,n,groupName(n),"第"+n+"水上戦群",station,"2026 · Fleet Surface Force",
          ["The group headquarters controls one helicopter destroyer and three surface warfare squadrons."],[
            grouped("Direct attachment",lead),
            ...squadrons.map(([sq,...ships])=>grouped("Surface Warfare Squadron "+sq,...ships))
          ],[["JMSDF · "+groupName(n),jmsdf+"wg"+n+"hq/index.html"],surface,numbers]);
      });
      const patrol = (n,station,ships,boats=[]) => group("Patrol Division "+n+" · "+station,
        ...ships.map(byNo),...boats.map(name=>ship(name,"patrol","Hayabusa class · missile boat")));
      card("patrol","P","Patrol Defense Group","哨戒防備群","Japan","June 2026 · Fleet Surface Force",
        ["The regional divisions combine Mogami-class frigates, Abukuma-class escorts and Hayabusa-class missile boats."],[
          patrol(1,"Yokosuka",[1,2]),patrol(2,"Kure",[7,10,234,229]),
          patrol(3,"Sasebo",[3,4,230],["Ōtaka","Shirataka"]),
          patrol(4,"Maizuru",[5,6,232],["Hayabusa","Umitaka"]),
          patrol(5,"Ōminato",[8,9,231,233],["Wakataka","Kumataka"])
        ],[surface,numbers]);
    }

    const modern = y===2026;
    const mineGroups = [];
    const mineSources = [mineHistory,history];
    if (y<2000) {
      mineGroups.push(group("Mine clearance",
        link("Mine Warfare Flotilla 1",y<1969?"Defense Agency":"Self Defense Fleet · clearance and training"),
        y>=1961 && link("Mine Warfare Flotilla 2","Self Defense Fleet · development and trials")));
      if (y===1991) mineGroups.push(group("Deployment",link("Operation Gulf Dawn","Six ships","gulf")));
    } else if (y<2025) {
      mineGroups.push(group("Combined mine force",link("Mine countermeasures","Seagoing minesweepers and support ships"),
        y>=2013 && link("Amphibious warfare","Additional mission from 2013")));
    } else {
      const mineUnit = (n,port,names) => group((modern?"Mine Warfare Squadron ":"Minesweeping Division ")+n+" · "+port,
        ...names.map(name=>["Uraga","Bungo"].includes(name) ? ship(name,"auxiliary","Minesweeper tender") :
          ship(name,"minesweeper","Mine countermeasures")));
      if (modern) mineGroups.push(grouped("Direct attachment",182));
      mineGroups.push(mineUnit(1,"Yokosuka",["Uraga","Awaji","Hirado","Chichijima"]),
        mineUnit(modern?2:3,"Kure",["Bungo","Etajima","Nōmi"]),
        mineUnit(modern?3:2,"Sasebo",["Hirashima","Yakushima","Takashima"]));
      if (modern) mineGroups.push(
        mineUnit(4,"Maizuru",["Hatsushima","Aishima"]),mineUnit(5,"Hakodate",["Enoshima","Izushima"]),
        mineUnit(6,"Katsuren",["Shishijima","Kuroshima"]),mineUnit(7,"Kobe",["Aoshima","Miyajima"]));
      mineGroups.push(group("Tactical support",link("Tactical Support Unit","Yokosuka"),link("Kure Detachment","Kure")));
      mineSources.push(["JMSDF · Organization before and after March 2026",jmsdf+"mf/formation.html"],
        ["JMSDF · Amphibious and mine warfare missions",jmsdf+"mf/amwghqabout.html"],numbers);
    }
    if (y>=2016) {
      mineGroups.push(group((modern?"Amphibious Warfare Squadron 1":"Transport Squadron 1")+" · Kure",
        ship("Ōsumi","landing","LST-4001"),ship("Shimokita","landing","LST-4002"),ship("Kunisaki","landing","LST-4003"),
        link("Landing Craft Air Cushion Unit 1","Kure")));
      if (y<2025) mineSources.push(numbers,["JMSDF · Transport unit",jmsdf+"mf/formation.html"]);
    }
    const mineNote = modern ? "The Fleet Surface Force combined the district and fleet mine units in seven squadrons. Ise joined the group directly." :
      y===2025 ? "The JMSDF chart for the period before the March 2026 reorganization places the three minesweeping divisions under the fleet. District sweepers had separate chains of command." :
      y>=2000 ? "The two flotillas combined in March 2000. The force took on amphibious duties in 2013 and gained the transport squadron in 2016." :
      y>=1969 ? "Both flotillas came under the Self Defense Fleet in 1969. The postwar shipping lane clearance program ended in 1985." :
      "The Defense Agency controlled the first flotilla directly from October 1954 until 1969.";
    card("mines","M",mineTitle,modern?"水陸両用戦機雷戦群":y>=2000?"掃海隊群":"掃海部隊",
      modern?"Sasebo":y>=2000?"Yokosuka":"Japan",yearLabel,[mineNote],mineGroups,mineSources);
    if (y>=1955) {
      const subs = [];
      const subRefs = [["JMSDF · Submarine force chronology",jmsdf+"sbf/commander/history.html"],submarine];
      const div = n => link("Submarine Division "+n,"Submarines");
      if (y>=2025) {
        const boats = (title,...names) => group(title,...names.map(([no,name])=>ship(name,"sub","SS-"+no)));
        subs.push(boats("Flotilla 1 · Division 1 · Kure",[507,"Jinryū"],[510,"Shōryū"],[514,"Hakugei"],[516,"Raigei"]),
          boats("Flotilla 1 · Division 3 · Kure",[504,"Kenryū"],[511,"Ōryū"],[596,"Kuroshio"],[600,"Mochishio"]),
          boats("Flotilla 1 · Division 5 · Kure",[501,"Sōryū"],[502,"Unryū"],[503,"Hakuryū"],[508,"Sekiryū"]));
        if (modern) {
          subs.push(boats("Flotilla 2 · Division 2 · Yokosuka",[517,"Chōgei"],[595,"Narushio"],[597,"Takashio"]),
            boats("Flotilla 2 · Division 4 · Yokosuka",[512,"Tōryū"],[515,"Jingei"],[598,"Yaeshio"],[599,"Setoshio"]),
            boats("Flotilla 2 · Division 6 · Yokosuka",[505,"Zuiryū"],[506,"Kokuryū"],[509,"Seiryū"]));
        } else {
          subs.push(group("Submarine Flotilla 2 · Yokosuka",div(2),div(4),div(6)),
            boats("Flotilla 2 · recorded delivery to Division 4",[515,"Jingei"]));
        }
        subs.push(group("Training and trials",link("Submarine Division 11","Kure"),ship("Taigei","sub","Trials submarine"),
          link("Submarine Training Center","Kure"),link("Training detachment","Yokosuka")));
        subRefs.push(["Submarine Flotilla 1 · March 2025",wiki("第1潜水隊群")],["Submarine Flotilla 2 · reassignment history and March 2026 roster",wiki("第2潜水隊群")]);
      } else if (y>=2000) {
        subs.push(group("Submarine Flotilla 1 · Kure",div(1),div(3),div(5)),
          group("Submarine Flotilla 2 · Yokosuka",div(2),div(4),(y<2006 || y>=2018) && div(6)),
          group("Training and trials",link(y>=2024?"Submarine Division 11":"Training Submarine Division 1","Kure"),
            link("Submarine Training Center","Kure"),y>=2002 && link("Training detachment","Yokosuka")));
      } else if (y>=1962) {
        subs.push(group("Command structure",y>=1965 && link("Submarine Flotilla 1","Kure"),y>=1973 && link("Submarine Flotilla 2","Yokosuka"),
          y>=1969 && link("Submarine Training Center","Kure"),y<1965 && div(1)));
        if (y>=1965) subs.push(group("Numbered divisions",(y<1979 || y>=1981) && div(1),div(2),y>=1968 && div(3),
          y>=1972 && div(4),y>=1973 && div(5),y>=1978 && div(6)));
      }
      const types = [
        [1955,1970,"Kuroshio","Former USS Mingo"],[1960,1976,"Oyashio","First postwar domestic boat"],
        [1962,1980,"Hayashio family","Coastal submarines"],[1965,1981,"Ōshio","Submarine"],[1966,1986,"Asashio class","Submarines"],
        [1971,1996,"Uzushio class","Submarines"],[1980,2006,"Yūshio class","Submarines"],[1990,2017,"Harushio class","Submarines"],
        [1998,Infinity,"Oyashio class","Submarines"],[2009,Infinity,"Sōryū class","Submarines"],
        [2022,Infinity,"Taigei","Commissioned in 2022"],[2023,Infinity,"Hakugei","SS-514"],[2024,Infinity,"Jingei","SS-515"]
      ];
      if (y<2025) subs.push(group("Selected boats and classes",...types.filter(([from,to])=>y>=from && y<to).map(([,,name,note])=>ship(name,"sub",note))));
      if (y>=1961) subs.push(group("Rescue ships",
        (y<1989 || y>=2000) && ship("Chihaya","auxiliary",y<1989?"First ship · 1961":"Replacement ship · 2000"),
        y>=1970 && y<2000 && ship("Fushimi","auxiliary","Submarine rescue"),
        y>=1985 && ship("Chiyoda","auxiliary",y<2018?"First ship · 1985":"Replacement ship · 2018")));
      if (y>=2025) subRefs.push(numbers,["JMSDF · Raigei handover",jmsdf+"operation/hikiwatashi/r6/"]);
      if (modern) subRefs.push(["JMSDF · Chōgei handover",jmsdf+"operation/hikiwatashi/r7/"]);
      const subNote = y>=1981 ? "The Fleet Submarine Force brought Kure and Yokosuka under one command in February 1981." :
        y>=1965 ? "Submarine flotillas reported directly to the Self Defense Fleet before the unified submarine command formed in 1981." :
        "Kuroshio arrived on loan from the United States in 1955. Japan commissioned its first domestically built postwar submarine, Oyashio, in 1960.";
      const scope = modern ? "Kure uses its March 2025 roster, the most recent dated table cited here. Yokosuka uses its 10 March 2026 roster." :
        y===2025 ? "The Kure table dates to 14 March. Yokosuka shows the divisions and a documented boat assignment." :
        "Class symbols group boats by design. Named boats have individual symbols.";
      card("subs","S",y<1965?"JMSDF submarines":subTitle,y<1981?"潜水艦部隊":"潜水艦隊",y>=1981?"Yokosuka":"Japan",
        yearLabel,[subNote,scope],
        subs,subRefs,y>=1981?"fleet":"squadron");
    }
    if (y===1991) card("gulf","G","Operation Gulf Dawn","ペルシャ湾掃海派遣部隊","Persian Gulf","April–November 1991",
      ["Six ships sailed from Japan on 26 April to clear mines after the Gulf War."],[
        group("Minesweepers",...["Yurishima","Hikoshima","Awashima","Sakushima"].map(name=>ship(name,"minesweeper","Mine clearance"))),
        group("Support",ship("Hayase","auxiliary","Minesweeper tender"),ship("Tokiwa","auxiliary","Replenishment ship"))
      ],[history,["NIDS · Japanese deployment to the Persian Gulf","https://www.nids.mod.go.jp/english/publication/briefing/pdf/2014/briefing_e193.pdf#page=1"]]);
    if (y===2009) card("aden","A","First anti-piracy escort rotation","派遣海賊対処水上部隊","Gulf of Aden","March 2009",
      ["Two Kure destroyers sailed on 14 March. Maritime patrol aircraft joined the operation in May."],
      [grouped("Surface escort",106,113)],
      [history,["The Japan Times · First escort deployment","https://www.japantimes.co.jp/news/2009/03/14/national/steam-for-somalia-msdf-told/"]]);
    return records;
  };
})();

