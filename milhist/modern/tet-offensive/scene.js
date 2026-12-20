// The Saigon and Huế chapters return to the same night at different scales.
// Position keys in the two city chapters use their respective drawing grids.
window.battle = {
  folder: "tet-offensive",
  eventHints: { 4: "Radio", 5: "Embassy", 6: "Airfield", 7: "Hwy 1", 8: "Track", 9: "River", 10: "Phú Bài" },
  phases: [["South Vietnam", 0], ["Saigon", 4], ["Huế", 9]],
  events: [
    ["21 Jan", "21 January 1968", "Fire at Khe Sanh",
      "North Vietnamese guns open fire on the U.S. Marine base at Khe Sanh. Allied commanders watch the northern frontier as the Tết holiday approaches.", "Near the Laotian border"],
    ["30 Jan", "30 January 1968", "A day early",
      "Attacks begin in Nha Trang and the Central Highlands a day ahead of the main offensive. News from the first towns gives other garrisons a few hours of warning.", "Coast and Central Highlands"],
    ["31 Jan", "31 January 1968", "Cities under attack",
      "North Vietnamese and Viet Cong forces strike across South Vietnam. In Saigon they target the seat of government. In Huế they seize much of the city.", "From Quảng Trị to the delta"],
    ["1 Feb", "1 February 1968", "Landing at Mỹ Tho",
      "U.S. helicopters put a company of the 3rd Battalion, 47th Infantry on the Mỹ Tho waterfront. It secures a landing site for troops arriving by river.", "Mekong Delta"],
    ["31 Jan", "31 January 1968 · Saigon", "The radio goes silent",
      "In central Saigon, Viet Cong teams attack the palace, embassy and radio station. An officer cuts the studio link to the transmitter, stopping a planned broadcast.", "Before dawn · City center"],
    ["31 Jan", "31 January 1968 · Saigon", "The embassy wall",
      "Sappers blast through the outer wall. The chancery holds. U.S. military police and Marine guards retake the grounds and the staff declare the compound secure by 9 a.m.", "U.S. Embassy compound"],
    ["31 Jan", "31 January 1968 · Saigon", "The western gate",
      "At 3:20 a.m., fire from the Vinatexco textile mill hits the air base. The Viet Cong 267th Battalion pushes through the western perimeter toward the runways.", "Tân Sơn Nhứt Air Base"],
    ["31 Jan", "31 January 1968 · Saigon", "Cavalry on Highway 1",
      "By 6:30 a.m., Troop C of the 3rd Squadron, 4th Cavalry reaches the factory from Hóc Môn. Fighting on the flank helps the defenders stop the assault.", "Northwest of the air base"],
    ["1 Feb", "31 January–1 February 1968", "The racetrack",
      "South Vietnamese Rangers and Task Force Gibler drive the 6th Bình Tân Battalion from Phú Thọ racetrack. They clear nearby streets into the following day.", "Chợ Lớn · Western Saigon"],
    ["31 Jan", "31 January 1968 · Huế", "On both riverbanks",
      "North Vietnamese troops enter the Citadel and the southern city. Two strongpoints hold out at the South Vietnamese headquarters in Mang Cá and the U.S. advisory compound.", "Perfume River"],
    ["31 Jan", "31 January 1968 · Huế", "Relief from Phú Bài",
      "Marine companies follow Highway 1 to the U.S. compound. A further push across the Nguyễn Hoàng Bridge draws heavy fire from the Citadel and turns back.", "Highway 1 · An Cựu Bridge"],
    ["2 Feb", "2–6 February 1968", "Block by block",
      "U.S. Marines fight west from the advisory compound, forcing their way through walled gardens and houses to reach the provincial headquarters.", "Huế · South of the river"],
    ["7 Feb", "7–10 February 1968", "A bridge destroyed",
      "Sappers drop a span of the Nguyễn Hoàng Bridge. Landing craft bring troops of the South Vietnamese 3rd Regiment to Mang Cá as the Marines secure the southern city.", "Huế · River crossings"],
    ["13 Feb", "13–20 February 1968", "Inside the Citadel",
      "The 1st Battalion, 5th Marines pushes down the eastern side of the Citadel. South Vietnamese forces attack on its right. Each stone wall shelters another position.", "Huế · Đông Ba Gate"],
    ["24 Feb", "24–25 February 1968", "The southern gate",
      "South Vietnamese troops retake the gate and sweep the Imperial Palace on 24 February. Organized resistance in the Citadel ends the next day.", "Huế · Imperial Palace"]
  ],
  units: {
    mar26: ["26 USMC", "26th Marines, U.S. Marine Corps", 0],
    "3-47": ["3/47", "3rd Battalion, 47th Infantry, U.S. Army", 3],
    f100: ["F100", "F100 Special Action Group, Viet Cong", 4, "red"],
    mp716: ["716 MP", "716th Military Police Battalion, U.S. Army", 5],
    vc267: ["267", "267th Battalion, Viet Cong", 6, "red"],
    c34: ["C/3-4", "Troop C, 3rd Squadron, 4th Cavalry, U.S. Army", 7],
    vc6: ["6 BT", "6th Bình Tân Battalion, Viet Cong", 8, "red"],
    ar38: ["38 Rgr", "38th Ranger Battalion, South Vietnamese Army", 8, "green"],
    "3-7": ["3/7", "3rd Battalion, 7th Infantry, U.S. Army", 8],
    nva6: ["6 PAVN", "6th Regiment, People’s Army of Vietnam", 9, "red"],
    nva4: ["4 PAVN", "4th Regiment, People’s Army of Vietnam", 9, "red"],
    ar1: ["1 ARVN", "1st Division, South Vietnamese Army", 9, "green"],
    "1-1": ["1/1", "1st Battalion, 1st Marines, U.S. Marine Corps", 10],
    "2-5": ["2/5", "2nd Battalion, 5th Marines, U.S. Marine Corps", 10],
    ar3: ["3 ARVN", "3rd Regiment, South Vietnamese Army", 12, "green"],
    "1-5": ["1/5", "1st Battalion, 5th Marines, U.S. Marine Corps", 13]
  },
  art: { coast: "coast.webp", saigon: "saigon.webp", hue: "hue.webp" },
  key: [["PAVN / VC", "#f25c41"], ["Allies", "#49b2ff"], ["Fighting", "#ffcb54"]],
  views: ["Follow action", "Full area"],
  draw({ ctx, w, k, i, u, t, view, still, bg, point, unit, label, note, line, arrow, dot, area, ramp, mix, blend, ease }) {
    const red = "#b52b22", blue = "#115dae", gold = "#ffbe47", ivory = "#fff4d5";
    const ink = "#213432", friendly = "#113f60", opposing = "#73271e";
    const small = w < 510;
    const time = (a = .04, b = .85) => ease(ramp(u, a, b));
    const campaign = i < 4, saigon = i >= 4 && i < 9;
    const map = campaign ? "coast" : saigon ? "saigon" : "hue";
    const full = [0, 0, 1000, 660];
    // Source crop [left, top, width]. The overview keeps the same projection
    // through the first waves so points of attack can be compared over time.
    const crops = [
      [30, 8, 957], [30, 8, 957], [30, 8, 957], [214, 348, 425],
      [253, 126, 660], [315, 172, 540], [30, 2, 650], [30, 2, 650], [36, 185, 701],
      [137, 54, 856], [146, 82, 854], [303, 156, 675], [160, 26, 830], [170, 12, 656], [178, 57, 644]
    ];
    const crop = view === 1 ? full : crops[i];
    const [x0, y0, span] = crop;
    bg(map, [x0, y0, span, span * .66]);
    const project = ([x, y]) => [(x - x0) * 1000 / span, (y - y0) * 1000 / span];
    const city = ([x, y]) => project(saigon
      ? [(x - 190) * 1000 / 730, (y - 490) * 660 / 476]
      : [(x - 203) * 1000 / 696, y * 660 / 459]);
    const geo = (longitude, latitude) => project([(longitude - 99.9) * 62.5, (18.12 - latitude) * 65.2]);
    function flare(pos, delay = 0, scale = 1) {
      // Expanding rings remain tied to each objective when changing scale.
      ctx.save();
      for (let j = 0; j < 2; j++) {
        const f = still ? .18 + .4 * j : (t / 2 + delay + j / 2) % 1;
        ctx.globalAlpha = .95 * (1 - f);
        dot(pos, (8 + 30 * f) * scale, "#ffb72a35", "#802e14", 4);
        dot(pos, (8 + 30 * f) * scale, null, gold, 2.4);
      }
      ctx.restore();
      dot(pos, 6, gold, opposing, 2);
    }
    function site(title, pos, offset, color = ink) {
      dot(pos, 4, ivory, color, 2);
      label(title, pos, offset, color);
    }
    const route = (track, color, progress, alpha = 1, weight = 4) =>
      arrow(track.map(city), color, progress, alpha, weight);
    const sector = (corners, color, strength = 1) => {
      if (strength <= 0) return;
      ctx.save();
      ctx.globalAlpha = strength;
      area(corners.map(city), color + "40", color, 2, [7, 4]);
      ctx.restore();
    };
    if (campaign) {
      // Only a selection of cities is plotted. Ripples group attacks by date,
      // not by exact arrival time within the same night.
      const khe = geo(106.73, 16.65), myTho = geo(106.36, 10.36);
      const towns = [
        ["Huế", 107.58, 16.47, 2, [75, -16]],
        ["Saigon", 106.69, 10.78, 2, [74, 3]],
        ["Đà Nẵng", 108.2, 16.05, 1, [77, 9]],
        ["Nha Trang", 109.19, 12.25, 1, [80, 8]],
        ["Pleiku", 108, 13.98, 1, [-72, 0]],
        ["Ban Mê Thuột", 108.05, 12.67, 1, [-97, 0]],
        ["Quảng Trị", 107.19, 16.75, 2, [60, -39]],
        ["Kon Tum", 107.99, 14.35, 1, [-89, -17]],
        ["Hội An", 108.33, 15.88, 1, [76, 35]],
        ["Quy Nhơn", 109.2, 13.78, 1, [79, 0]],
        ["Quảng Ngãi", 108.8, 15.12, 2, [88, 32]],
        ["Biên Hòa", 106.82, 10.94, 2, [79, -33]],
        ["Mỹ Tho", 106.36, 10.36, 2, [68, 34]],
        ["Vĩnh Long", 105.97, 10.25, 2, [-83, -24]],
        ["Cần Thơ", 105.78, 10.04, 2, [-81, 13]],
        ["Bến Tre", 106.38, 10.24, 2, [83, 24]]
      ];
      if (i === 0) {
        // Artillery fire at the northern base precedes the urban attacks.
        const [x, y] = point(khe);
        for (let j = 0; j < 4; j++) {
          const f = still ? .65 : (t * .55 + j * .25) % 1;
          const source = point(geo(106.5 + j * .07, 16.79 + j * .02));
          ctx.save();
          ctx.beginPath();
          for (let step = 0; step < 15; step++) {
            const z = f * (.22 + .78 * step / 14);
            ctx.lineTo(mix(source[0], x, z), mix(source[1], y, z) - 78 * k * z * (1 - z));
          }
          ctx.strokeStyle = red;
          ctx.lineWidth = 2.4 * k;
          ctx.stroke();
          ctx.restore();
        }
        flare(khe, .4, 1.4);
        unit("mar26", khe, [-73, 50]);
        label("Khe Sanh", khe, [-84, -25], opposing);
      } else if (i < 3) site("Khe Sanh", khe, [-80, -15], friendly);
      towns.forEach(([title, lon, lat, wave, offset], j) => {
        const pos = geo(lon, lat);
        const focus = wave === i;
        if (focus) flare(pos, (j * .37) % 1, .77);
        else dot(pos, wave < i ? 4.5 : 3.2, wave < i ? red : ink, ivory, 1.5);
        if (i === 3 && title === "Mỹ Tho") return;
        if (i === 3 && j < 11 && j !== 1) return;
        if (j >= 6 && (i < wave || (small && !focus && i !== 3))) return;
        if (i < 3 && ((small && [10, 11, 13].includes(j)) || j === 15)) return;
        label(title, pos, offset, focus ? opposing : ink);
      });
      if (i === 3) {
        // Protecting the waterfront allowed subsequent riverborne landings.
        const base = geo(106.27, 10.35);
        const track = [geo(106.03, 10.24), geo(106.16, 10.32), base, myTho];
        const landing = arrow(track, blue, time(.12, .87), 1, 4);
        unit("3-47", landing, [-27, -77]);
        flare(myTho);
        label("Mỹ Tho", myTho, [91, -6], friendly);
        note("Mekong Delta", geo(105.4, 10.86));
        note("South China Sea", geo(107.42, 9.91));
      } else {
        note("North Vietnam", geo(105.55, 17.68));
        note("South Vietnam", geo(107.22, 11.84));
        note("Laos", geo(104.15, 16.36));
        note("Thailand", geo(101.94, 14.6));
        note("Cambodia", geo(104.15, 12.38));
        note("South China Sea", geo(112.39, 13.28));
        note("Mekong Delta", geo(105.9, 9.31));
      }
      return;
    }

    if (saigon) {
      const radio = city([634, 756]), embassy = city([619, 750]);
      const palace = city([594, 772]), gate = city([370, 650]);
      const mill = city([349, 642]), field = city([448, 616]);
      const track = city([491, 810]), staff = city([520, 673]);
      note("Saigon River", city([718, 822]));
      if (i <= 5) {
        // Separate teams moved inside the city before the shooting began.
        // Mark objectives individually rather than infer exact street routes.
        const targets = [palace, embassy, radio];
        targets.forEach((p, j) => {
          if (i === 4 || j === 1) flare(p, j * .26, i === 4 ? .8 : 1.3);
          else dot(p, 4, ivory, ink, 2);
        });
        unit("f100", i === 4 ? radio : embassy, i === 4 ? [94, -13] : [98, 20]);
        if (i === 4) {
          // A radio signal vanishes when the transmitter link is cut.
          const f = 1 - time(.45, .73);
          for (let j = 0; j < 3; j++) {
            const a = still ? j * .24 + .13 : (t * .39 + j / 3) % 1;
            const [x, y] = point(radio);
            ctx.save();
            ctx.globalAlpha = f * (1 - a);
            ctx.beginPath();
            ctx.arc(x, y, (24 + a * 113) * k, -.55, .55);
            ctx.strokeStyle = red;
            ctx.lineWidth = 4 * k;
            ctx.stroke();
            ctx.restore();
          }
        } else {
          const relief = route([[566, 715], [590, 728], [609, 739], [619, 750]], blue, time(.05, .72));
          unit("mp716", relief, [-59, -35]);
          if (u > .72) dot(embassy, 7, ivory, blue, 3);
        }
        label("U.S. Embassy", embassy, [65, -69], i === 4 || u < .72 ? opposing : friendly);
        label("Radio station", radio, [85, 66], i === 4 ? opposing : ink);
        label("Independence Palace", palace, [-85, 52], i === 4 ? opposing : ink);
        site("General Staff", staff, [-53, -42]);
        note("Chợ Lớn", city([456, 852]));
      } else if (i <= 7) {
        const thrust = [[323, 663], [350, 652], [370, 650], [383, 643], [399, 639]];
        const breach = route(thrust, red, i === 6 ? time(.06, .83) : 1, i === 6 ? 1 : .72, 5);
        unit("vc267", breach, [-18, 73]);
        flare(gate, .3);
        if (i === 7) {
          const column = route([[281, 518], [292, 533], [314, 558], [343, 596], [353, 620]],
            blue, time(.01, .76), 1, 5);
          unit("c34", column, [-66, 0]);
          flare(mill, 0);
          label("From Hóc Môn", city([292, 533]), [86, -15], friendly);
          note("Highway 1", city([308, 587]));
        }
        const reserve = [[457, 659], [424, 651], [403, 646]];
        route(reserve, blue, i === 6 ? time(.43, .95) : 1);
        label("Gate 51", gate, [63, 53], opposing);
        site("Vinatexco mill", mill, [-90, 0], opposing);
        label("Tân Sơn Nhứt Air Base", field, [14, -63], friendly);
        site("General Staff", staff, [25, 44]);
        note("Saigon", city([574, 735]));
      } else {
        const west = route([[340, 863], [377, 853], [430, 834], [467, 818]], blue, time(.03, .76));
        const south = route([[442, 926], [468, 883], [491, 869], [491, 826]], blue, time(.09, .81));
        unit("ar38", west, [-21, -48]);
        unit("3-7", south, [48, 23]);
        unit("vc6", track, [27, -71]);
        flare(track, .7, 1.2);
        if (u > .75) route([[491, 810], [509, 793], [513, 763]], red, time(.75, .98));
        label("Phú Thọ racetrack", track, [109, -6], u < .8 ? opposing : friendly);
        note("Chợ Lớn", city([422, 873]));
        note("Phú Lâm", city([350, 822]));
        site("Independence Palace", palace, [-61, -42]);
      }
      if (view === 1 && (i <= 5 || i === 8)) label("Tân Sơn Nhứt", field, [10, -43], friendly);
      return;
    }
    // Huế. The colored areas follow the walls, canals and riverbanks. They
    // show the broad direction of the fighting rather than exact front lines.
    const mangCa = city([575, 115]), macv = city([704, 277]);
    const palace = city([599, 233]), southernGate = city([604, 274]);
    const province = city([644, 312]), crossing = city([681, 272]);
    const citadel = [[437, 179], [591, 63], [679, 219], [540, 316]];
    const triangle = [[558, 345], [696, 262], [795, 319], [788, 356], [643, 374]];
    const north = [[532, 107], [591, 63], [619, 116], [563, 148]];
    const outside = i === 9 ? .12 + .88 * time(.14, .75) : 1;
    const southTaken = i < 11 ? 0 : i === 11 ? .6 * time() : i === 12 ? .6 + .4 * time() : 1;
    const northTaken = i < 13 ? 0 : i === 13 ? .64 * time() : .64 + .36 * time();
    sector(triangle, red, outside * (1 - southTaken));
    sector(triangle, blue, southTaken);
    sector(citadel, red, outside * (1 - northTaken));
    sector(citadel, blue, northTaken);
    if (i <= 13) sector(north, blue);
    if (i === 9) {
      const west = route([[356, 138], [401, 139], [438, 170], [492, 161], [551, 129]], red, time(0, .74), 1, 5);
      const south = route([[737, 410], [709, 394], [706, 354], [713, 319], [718, 294]], red, time(.04, .86), 1, 5);
      route([[386, 263], [434, 234], [521, 212], [600, 188]], red, time(.12, .91), .9);
      unit("nva6", west, [-29, -59]);
      unit("nva4", south, [66, 0]);
      flare(mangCa, .2);
      flare(macv, .58);
    }
    if (i === 10) {
      const first = [[850, 427], [790, 356], [740, 326], [704, 277]];
      const second = [[871, 432], [790, 356], [740, 326], [705, 289], [687, 281], [665, 256]];
      const lead = route(first, blue, time(0, .54), 1, 5);
      const follow = route(second, blue, time(.14, .80) - time(.82, 1) * .17, .92);
      unit("1-1", lead, [-61, 27]);
      unit("2-5", follow, [67, 25]);
      if (u > .58) flare(city([666, 255]), .4);
      label("From Phú Bài", city([846, 422]), [-98, 1], friendly);
      site("An Cựu Bridge", city([788, 355]), [58, -45]);
    }
    if (i === 11) {
      const west = route([[704, 278], [680, 296], [644, 312]], blue, time(), 1, 5);
      const parallel = route([[712, 289], [700, 306], [678, 327], [663, 340]], blue, time(.13, .94));
      unit("2-5", west, [-61, -22]);
      unit("1-1", parallel, [21, 60]);
      flare(province, 0);
      label("Provincial HQ", province, [-113, 24], u > .78 ? friendly : opposing);
    }
    if (i === 12) {
      const water = [[704, 131], [708, 104], [715, 78], [709, 54], [685, 32], [622, 50], [575, 64]];
      const landing = route(water, blue, time(.03, .87), 1, 4);
      unit("ar3", landing, [66, -17]);
      const lead = route([[648, 317], [621, 337], [594, 350]], blue, time(), 1, 4);
      unit("2-5", lead, [7, 62]);
      if (u < .55) flare(crossing, .0);
    }
    if (i >= 12) {
      const [x, y] = crossing;
      for (const sign of [-1, 1]) {
        const path = [[x - 9, y - sign * 9], [x + 9, y + sign * 9]];
        line(path, ivory, 6);
        line(path, opposing, 3.5);
      }
    }
    if (i >= 13) {
      const left = route([[587, 127], [609, 151], [630, 181], [647, 210]], blue,
        i === 13 ? time(.03, .82) : 1, i === 13 ? 1 : .55, 5);
      unit("1-5", left, [62, -21]);
      const approach = route([[559, 143], [532, 156], [520, 185], [505, 211]], blue,
        i === 13 ? time(.13, .91) : 1, i === 13 ? 1 : .56);
      if (i === 13) {
        unit("ar3", approach, [-60, 29]);
        site("Đông Ba Gate", city([653, 182]), [92, -38]);
        flare(city([619, 176]), .33);
      } else {
        const sweep = route([[536, 183], [562, 194], [579, 218], [595, 232]], blue, time(.31, .88), 1, 5);
        unit("ar3", sweep, [-71, -18]);
        route([[542, 271], [565, 278], [603, 274]], blue, time(.0, .39));
        if (u < .52) flare(southernGate);
        else {
          // A South Vietnamese flag replaced the Viet Cong banner at the gate.
          const [x, y] = point(southernGate);
          const height = 50 * k;
          const raise = time(.52, .78);
          const mast = [[x, y], [x, y - height]];
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(...mast[0]);
          ctx.lineTo(...mast[1]);
          ctx.strokeStyle = ivory;
          ctx.lineWidth = 5 * k;
          ctx.stroke();
          ctx.strokeStyle = ink;
          ctx.lineWidth = 2.4 * k;
          ctx.stroke();
          // The field and three stripes share the colors of the ARVN counters.
          ctx.translate(x + 1.5 * k, y - height * (.55 + .45 * raise));
          ctx.scale(k, k);
          ctx.fillStyle = "#ffda19";
          ctx.fillRect(0, 0, 34, 22);
          ctx.fillStyle = "#bc2029";
          for (let stripe = 0; stripe < 3; stripe++) ctx.fillRect(0, 7 + stripe * 3, 34, 1.7);
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1.2;
          ctx.strokeRect(0, 0, 34, 22);
          ctx.restore();
          dot(southernGate, 5, ivory, blue, 2);
        }
        label("Southern gate", southernGate, [27, 55], u > .4 ? friendly : ink);
      }
    }
    if (i !== 11) {
      unit("ar1", mangCa, [-42, -46]);
      site("Mang Cá", mangCa, [50, -31], friendly);
    }
    if (i < 13 || view === 1) {
      site("U.S. advisory compound", macv, [108, -28], friendly);
      if (i >= 10) label(i < 12 ? "Nguyễn Hoàng Bridge" : "Bridge destroyed", crossing, [71, -82], i < 12 ? ink : opposing);
    }
    if (i !== 11) site("Imperial Palace", palace, i < 13 ? [-75, 26] : [98, i === 14 ? -4 : 33], i === 14 && u > .85 ? friendly : ink);
    note("Citadel", city([493, 166]));
    note("Perfume River", city([497, 346]));
    note("Gia Hội", city([752, 150]));
    note("Highway 1", city([430, 135]));
  }
};
