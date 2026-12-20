window.battle = Industrial.scene({
  folder: "tsushima",
  sea: true,
  phases: [["The strait", 0], ["The turn", 3], ["Pursuit", 6]],
  views: ["Follow action", "Whole map", "East channel", "Gun battle", "Northward"],
  cameras: [[0,0,1000,660], [130,150,740,488], [310,185,510,337], [310,0,680,449]],
  follow: [0,0,1,2,2,2,3,3,3],
  key: [["Japan", "#165c99"], ["Russia", "#b02f23"], ["Fire", "#ffbe47"]],
  events: [
    ["04:45", "27 May · 04:45", "A report by wireless", "A Japanese patrol ship, Shinano Maru, spots the Russian fleet approaching the strait. Its wireless report reaches Admiral Tōgō on the Korean coast.", "Russian destination · Vladivostok"],
    ["Morning", "27 May · morning", "The eastern channel", "The Russian ships pass east of Tsushima. The Japanese cruiser Izumi shadows them and reports their course. Tōgō takes his fleet around the north end of the island.", "Scouts keep contact"],
    ["13:39", "27 May · 13:39", "Two columns converge", "Tōgō sights the Russian ships. Admiral Rozhestvensky tries to bring his newer battleships across the front of the other column to form a single line.", "Flagships · Mikasa and Suvorov"],
    ["14:05", "27 May · 14:05", "Tōgō turns to port", "Mikasa swings sharply to the left. Each ship astern must pass through the same turn under Russian fire. As they come around, the Japanese ships can fire their broadsides.", "Japanese guns bear on the front"],
    ["14:10", "27 May · from 14:10", "Two ships take the brunt", "The Japanese battleships and armored cruisers concentrate on Suvorov and Oslyabya, the ships that led the Russian columns. Russian shells hit Mikasa in return.", "Heavy fire at the head of the line"],
    ["By 15:10", "27 May · by 15:10", "The flagship veers off", "Suvorov loses steering and swings out of line. Rozhestvensky is wounded. Oslyabya capsizes, leaving the other battleships to find a way past Tōgō.", "Oslyabya sinks"],
    ["Evening", "27 May · evening", "The last daylight salvos", "The fleets lose sight of each other and meet again. Alexander III and Borodino go down near dusk. Japanese torpedo boats finish off the crippled Suvorov.", "Nebogatov leads the survivors"],
    ["Night", "27–28 May · night", "Torpedoes in the dark", "Japanese destroyers and torpedo boats close in from several directions. Searchlights betray some Russian ships. Rear Admiral Nebogatov keeps his group dark and steams north.", "The Russian fleet scatters"],
    ["28 May", "28 May · morning", "The route closes", "Scouts locate Nebogatov’s group after dawn. Japanese warships close around it and open fire. Nebogatov signals surrender. Only a few Russian ships reach Vladivostok.", "Four Russian warships surrender"]
  ],
  units: {
    togo: ["Tōgō", "Japan’s 1st Division, led by the battleship Mikasa", 3, "blue", "ship"],
    kamimura: ["Kamimura", "Vice Admiral Kamimura’s armored cruisers, 2nd Division", 4, "blue", "ship"],
    scouts: ["Scouts", "Japanese patrol ships and cruisers, including Shinano Maru and Izumi", 0, "blue", "ship"],
    boats: ["Boats", "Japanese destroyers and torpedo boats", 7, "blue", "ship"],
    suvorov: ["Suvorov", "Knyaz Suvorov, Admiral Rozhestvensky’s flagship", 3, "red", "ship"],
    oslyabya: ["Oslyabya", "Oslyabya, leading the Russian 2nd Battleship Division", 4, "red", "ship"],
    borodino: ["Borodino", "Borodino and the other battleships of the Russian 1st Division", 5, "red", "ship"],
    nebogatov: ["Nikolai I", "Imperator Nikolai I, Rear Admiral Nebogatov’s flagship", 8, "red", "ship"]
  },
  terrain({ land, hill, town }) {
    // Korean coast, Tsushima, Iki and northern Kyushu.
    land([[-10,-10],[410,-10],[372,25],[367,44],[347,54],[342,71],[315,80],[304,98],[278,119],[252,110],[242,126],[222,140],[188,117],[193,98],[158,110],[165,128],[150,148],[123,143],[113,124],[96,126],[76,153],[59,142],[47,174],[23,147],[-10,169]]);
    land([[130,174],[154,160],[168,169],[158,187],[136,197],[110,180]]);
    land([[360,216],[364,238],[351,254],[354,264],[333,303],[318,327],[308,308],[287,326],[296,293],[304,280],[300,270],[322,256],[328,238],[343,243]]);
    land([[284,341],[298,326],[309,337],[315,369],[293,380],[292,395],[262,411],[268,392],[253,390],[273,369],[266,353]]);
    land([[482,490],[493,474],[512,480],[513,498],[502,511],[485,506]]);
    land([[668,367],[676,359],[684,364],[676,373]]);
    land([[409,672],[415,617],[453,602],[429,587],[464,567],[481,584],[485,560],[520,547],[527,561],[553,566],[581,541],[611,536],[609,550],[639,547],[646,517],[660,497],[703,497],[716,473],[743,489],[748,460],[781,461],[800,488],[824,487],[867,512],[891,553],[911,548],[929,530],[963,539],[978,513],[1010,491],[1010,680]]);
    land([[764,445],[783,409],[813,412],[861,391],[893,402],[929,381],[959,378],[1010,331],[1010,451],[975,448],[966,462],[936,443],[900,469],[854,467],[810,449]]);
    for (const [x,y,rx,ry] of [[220,49,84,40],[326,283,16,42],[284,366,15,26],[624,608,56,34],[781,563,90,54],[953,411,46,18]]) hill([x,y],rx,ry,26);
    town([181,104],11);
  },
  draw(a) {
    const { i, f, still, t, blue, red, gold, label, note, area, line, unit, dot, blend, burst } = a;
    const { sail, salvo, wreck, vessel } = Fleet(a);
    if (i === 7) area([[0,0],[1000,0],[1000,660],[0,660]], "#0a183c88");
    const japan = sail("togo", [
      [233,164], [312,163], [[390,153],[564,174]], [615,228],
      [[468,283],[448,298],[447,314],[463,326],[482,325],[637,274]],
      [712,244], [[752,222],[739,200],[690,191]], [774,118], [754,38], [[676,49],[581,95]]
    ], i < 2 ? 2 : 5, [34,-46]);
    if (i >= 2) unit("kamimura", japan[3], [-25,-54]);
    const [flagship] = sail("suvorov", [
      [278,560], [346,501], [437,422], [512,391], [552,364], [597,339], [[620,338],[638,374]]
    ], i < 5 ? 2 : 1, i < 2 ? [28,-53] : [57,19]);
    const [left] = sail("oslyabya", [
      [193,557], [253,506], [355,445], [413,417], [471,401], [511,383], [527,386]
    ], 1, [-48,-33], 0, "ship", i === 5 ? 1 - f : 1);
    const [rear] = sail("nebogatov", [
      [187,574], [275,522], [341,486], [396,444], [437,416], [468,375],
      [[521,325],[588,281],[622,233]], [655,164], [668,125]
    ], 2, [-55,15], 1);

    if (i <= 1) {
      const [scout] = sail("scouts", [[389,574],[429,548],[485,433]], 1, [58,4], 0, "boat");
      line([scout,japan[0]], "#fff7ce", 2, [1,6]);
      for (let j = 0; j < 3; j++) {
        dot(blend(scout,japan[0], ((still ? 0 : t * .16) + j / 3) % 1), 4, gold, "#293531");
      }
      label("Chinhae Bay", [185,116], [0,-36]);
    }
    if (i === 2 || i === 3) {
      label("Turning point", [447,314], [-61,-35]);
      if (i === 3) salvo(flagship,japan[1]);
    }
    if (i === 4 || i === 5) {
      salvo(japan[0],flagship);
      salvo(japan[1],flagship,.42);
      salvo(japan[3],left,.6);
      salvo(japan[4],left,.13);
      if (i === 4) salvo(flagship,japan[0],.25);
      if (i === 5) {
        burst(flagship);
        if (f > .5) {
          wreck(left);
          label("Oslyabya sinks", left, [-4,36]);
        }
      }
    }
    const [van] = sail("borodino", [[561,362],[555,343],[658,200]],
      i === 5 ? 1 : 2, i === 5 ? [24,61] : [66,12], 5, "ship", i === 6 ? 1 - f : 1);
    if (i === 6) {
      salvo(japan[0],van);
      if (f > .5) {
        wreck([658,200]);
        label("Borodino", [658,200], [68,10]);
      }
      vessel([638,374],165,red,"ship",1-f,false);
      salvo([775,341],[638,374],0,true);
      vessel([775,341],256,blue,"boat");
    }
    if (i === 7) {
      const [boats] = sail("boats", [[903,316],[745,218]], 3, [42,-36], 7, "boat");
      salvo(boats,rear,0,true);
      for (const [x,y] of [[397,214],[480,343]]) {
        const p = blend([x,y],[x+66,y-53],f);
        vessel(p,48,blue,"boat");
        salvo(p,[rear[0]-64,rear[1]+67],.35,true);
      }
      vessel([rear[0]-64,rear[1]+67],330,red);
    }
    if (i === 8) {
      sail("scouts", [[484,262],[581,191]], 2, [-30,43], 8, "boat");
      for (let j = 0; j < 3; j++) vessel(blend([916+j*33,285],[806+j*23,157+j*29],f),322,blue);
      if (f < .56) salvo(japan[0],rear);
      else label("Surrender", rear, [16,56]);
    }
    label("Tsushima", [324,280], [-47,4]);
    label("Okinoshima", [676,366], [61,18]);
    note("To Vladivostok", [641,27]);
    note("KOREA", [221,57]);
    note("Iki", [501,490]);
    note("KYUSHU", [733,572]);
    note("Sea of Japan", [845,71]);
    note("Korea Strait", [153,277]);
  }
});
