(() => {
  const town = [534, 186], mcpherson = [302, 136], cemetery = [544, 264];
  const culps = [650, 289], orchard = [319, 463], den = [396, 534];
  const roundTop = [455, 554], angle = [502, 368], wheatfield = [381, 492];
  const unionLine = [[658, 323], culps, [612, 264], [562, 249], [523, 267],
    [508, 334], angle, [484, 435], [479, 497], roundTop];
  const confederateLine = [[204, 564], [237, 445], [303, 354], [360, 251],
    [395, 169], [516, 117], [650, 143], [739, 220], [752, 295]];

  window.battle = Industrial.scene({
    folder: "gettysburg",
    phases: [["First contact", 0], ["The flanks", 3], ["The center", 7]],
    views: ["Follow action", "Whole map", "Town approaches", "Union left", "Culp’s Hill", "Cemetery Ridge"],
    cameras: [[0,0,1000,660], [60,0,694,458], [124,294,551,364], [378,89,471,311], [167,206,493,325]],
    follow: [1,1,1,0,2,2,3,3,4,4,0],
    key: [["Union", "#4997d0"], ["Confederate", "#ef6854"], ["Fire", "#ffbe47"]],
    events: [
      ["1 Jul", "1 July 1863 · morning", "The road into town", "Henry Heth’s Confederates follow the Chambersburg Pike toward Gettysburg. John Buford’s Union cavalry dismounts and fights a delaying action west of town.", "McPherson Ridge · west of town"],
      ["1 Jul", "1 July · late morning", "Infantry to the rescue", "John Reynolds brings Union infantry up from the south. His men reach McPherson Ridge in time to help Buford, but a bullet kills Reynolds near the woods.", "I Corps arrives from the south"],
      ["1 Jul", "1 July · afternoon", "Through Gettysburg", "Richard Ewell’s men strike from the north as the Confederates renew their push from the west. Union troops retreat through the streets and rally on Cemetery Hill.", "The Union holds the high ground"],
      ["2 Jul", "2 July · afternoon", "Sickles moves forward", "The Union line curves around the hills like a fishhook. Daniel Sickles takes III Corps out toward the Peach Orchard. His men must now defend two sides of a sharp corner.", "A gap opens on the Union left"],
      ["2 Jul", "2 July · late afternoon", "Little Round Top", "John Bell Hood’s Confederates push through the rocks at Devil’s Den and climb toward Little Round Top. Strong Vincent’s brigade reaches the hill just in time to defend it.", "The southern end of the line"],
      ["2 Jul", "2 July · early evening", "The orchard falls", "Lafayette McLaws’s division attacks across the farms. The Union line breaks at the Peach Orchard. Survivors fall back toward Cemetery Ridge as reinforcements fight in the Wheatfield.", "III Corps loses the corner"],
      ["2 Jul", "2 July · dusk", "A foothold on Culp’s Hill", "At the other end of the line, Ewell attacks. Confederates occupy some of the lower earthworks, but George Greene’s New Yorkers hold the upper hill.", "The Union right · east of town"],
      ["3 Jul", "3 July · morning", "The works reclaimed", "Union troops return to the lower slopes of Culp’s Hill. After hours of close fighting they regain the lost works. Both ends of George Meade’s line still hold.", "Culp’s Hill · lower slopes"],
      ["3 Jul", "3 July · early afternoon", "A cannonade across the farms", "From Seminary Ridge, Confederate gunners try to silence the Union batteries before the infantry attacks. Smoke obscures the far ridge. Many Union guns survive.", "The target shifts to the center"],
      ["3 Jul", "3 July · afternoon", "Pickett’s Charge", "George Pickett’s Virginians advance alongside troops under James Pettigrew and Isaac Trimble. They cross the Emmitsburg Road under fire. A few men get over the stone wall at the Angle.", "The assault reaches II Corps"],
      ["3–4 Jul", "3–4 July 1863", "The center holds", "Winfield Hancock’s II Corps drives the attackers back across the fields. On 4 July, Robert E. Lee begins the withdrawal toward Virginia. His invasion of the North is over.", "The Confederates withdraw"]
    ],
    eventHints: ["Morning", "Infantry", "Retreat", "Orchard", "Round Top", "Wheatfield", "Dusk", "Morning", "Artillery", "Charge", "Retreat"],
    units: {
      buford: ["Buford", "1st Cavalry Division, Union Cavalry Corps", 0, "blue", "cavalry"],
      reynolds: ["I Corps", "Union I Corps, initially under John Reynolds", 1, "blue", "infantry"],
      howard: ["XI Corps", "Oliver Howard’s Union XI Corps", 2, "blue", "infantry"],
      sickles: ["III Corps", "Daniel Sickles’s Union III Corps", 3, "blue", "infantry"],
      vincent: ["Vincent", "Strong Vincent’s brigade, Union V Corps", 4, "blue", "infantry"],
      greene: ["Greene", "George Greene’s brigade, Union XII Corps", 6, "blue", "infantry"],
      hancock: ["II Corps", "Winfield Hancock’s Union II Corps", 9, "blue", "infantry"],
      heth: ["Heth", "Henry Heth’s division, Confederate Third Corps", 0, "red", "infantry"],
      ewell: ["Ewell", "Richard Ewell’s Confederate Second Corps", 2, "red", "infantry"],
      hood: ["Hood", "John Bell Hood’s division, Confederate First Corps", 4, "red", "infantry"],
      mclaws: ["McLaws", "Lafayette McLaws’s division, Confederate First Corps", 5, "red", "infantry"],
      pickett: ["Pickett", "George Pickett’s division, Confederate First Corps", 9, "red", "infantry"],
      pettigrew: ["Pettigrew", "Heth’s division under James Pettigrew on 3 July, Confederate Third Corps", 9, "red", "infantry"]
    },
    terrain(m) {
      for (const [p, rx, ry, rot] of [
        [mcpherson, 49, 113, 25], [[333,283], 40, 240, 24], [cemetery, 67, 37, 0],
        [[494,393], 43, 143, 9], [culps, 58, 63, -30], [roundTop, 42, 36, 0],
        [[444,619], 49, 55, 11], [orchard, 45, 30, 0], [[190,104], 37, 116, 26]
      ]) m.hill(p, rx, ry, rot);
      for (const [p, rx, ry, rot] of [
        [[120,296],78,25,50], [[313,170],30,17,-25], [[361,286],70,16,-63],
        [[203,485],31,78,19], [[648,296],34,46,-30], [[699,341],32,19,45],
        [[765,157],68,23,-45], [[582,480],51,35,10], [[345,518],32,15,6],
        [[361,576],50,24,30], [[461,605],47,30,-30], [[940,399],60,119,55],
        [[87,554],57,18,15], [[837,551],116,45,-16], [[660,47],65,15,-10]
      ]) m.wood(p, rx, ry, rot);
      m.river([[262,0],[248,103],[214,133],[201,193],[181,216],[182,302],[131,363],[85,371],[0,474]], 4);
      m.river([[607,0],[638,98],[696,180],[725,254],[707,312],[743,351],[753,418],[829,518],[862,540],[905,660]], 7);
      m.river([[426,397],[451,437],[418,495],[413,544],[394,591],[371,660]], 3);
      m.town(town, 54);
      m.town([536,232], 20);
      for (const route of [
        [[0,38],[130,77],mcpherson,town,[680,161],[1000,102]],
        [[391,0],town, [541,245],[591,318],[739,418],[1000,609]],
        [[521,0],town,[525,268],[511,453],[550,660]],
        [[829,0],[604,137],town,[459,231],[326,265],[0,364]],
        [[1000,278],[690,211],town,[509,262],[418,354],orchard,[135,660]],
        [[38,419],orchard,[382,480],[457,488],[517,472]]
      ]) m.road(route, 3);
      m.rail([[521,148],[651,142],[811,77],[1000,59]]);
      m.line([[469,150],[445,160],[393,146],[371,134],[274,104],[132,35]], "#635240ad", 2, [5,4]);
      // Fences, orchard rows and the stone wall at the Angle.
      for (const p of [[422,289],[389,368],[310,407],[466,470],[268,143],[587,382],[312,217]]) m.town(p, 7);
      for (let x = 0; x < 5; x++) for (let y = 0; y < 4; y++) {
        m.dot([319 + x * 5 - y * 3, 467 + y * 4], 1.8, "#596c39");
      }
      m.line([[513,311],[503,354],[496,353],[491,382],[479,416]], "#574634", 3);
      m.line([[513,311],[503,354],[496,353],[491,382],[479,416]], "#edd9aa", 1.6, [3,1]);
    },
    draw({ i, f, t, still, blue, red, gold, line, unit, arrow, move, burst, label, note, dot, ramp, ease, blend }) {
      const part = (from, to) => ease(ramp(f, from, to));
      function front(points, color) {
        line(points, "#fff2cdcf", 7);
        line(points, color, 4.6);
      }
      function guns(from, to, n) {
        const shot = still ? .77 : (t * .57 + .27 * n) % 1;
        line([from, to], "#64301899", 1.5, [4, 5]);
        dot(from, 4.8, red, "#ffe8a6", 1.7);
        dot(blend(from, to, shot), 3.7, gold, "#563220");
        if (shot > .72 || still) burst(to);
      }
      if (i < 3) {
        const north = [556, 83], west = [280, 141];
        if (i === 0) {
          move("heth", [[111,72],[193,96],west], f, [-12,-48]);
          move("buford", [[214,102],[257,123],mcpherson], f, [47,24]);
          move("reynolds", [[379,402],[449,311],[416,240]], f, [28,29]);
          burst([254,119]);
        } else if (i === 1) {
          unit("heth", west, [-19,-46]);
          move("reynolds", [[416,240],[361,214],[307,156]], f, [-7,47]);
          unit("buford", [321,118], [33,-28]);
          move("howard", [town,[528,124],north], f, [37,0]);
          burst([302,164]);
        } else {
          move("ewell", [[667,24],north,[536,162]], f, [40,-22]);
          move("howard", [north,town,cemetery], part(0,.86), [51,2]);
          move("reynolds", [[307,156],[412,190],town,[524,262]], part(.08,.93), [-41,30]);
          move("heth", [west,[366,163]], f, [-28,-33]);
          arrow([[361,163],town], red, part(.24,1));
          burst([520,134]);
        }
        label("McPherson Ridge", mcpherson, [0,-24], i < 2 ? gold : undefined);
        note("Chambersburg Pike", [190,66]);
        note("Seminary Ridge", [338,266]);
      } else {
        front(unionLine, blue);
        front(confederateLine, red);
        unit("hancock", angle, [43,-3]);
        unit("greene", culps, [-25,38]);
        if (i <= 5) {
          const left = [476,456];
          if (i === 3) move("sickles", [left,orchard], f, [6,47]);
          if (i === 4) unit("sickles", orchard, [-5,-45]);
          if (i === 5) move("sickles", [orchard,[410,443],left], part(.31,1), [9,-46]);
          if (i === 4 || i === 5) {
            front([[382,395],orchard,wheatfield,den], blue);
            burst(den);
          }
          if (i === 4) {
            move("hood", [[209,547],[288,536],den], f, [-30,36]);
            arrow([[262,546],[356,586],[431,573]], red, part(.24,1));
            move("vincent", [[529,476],[475,502],roundTop], part(0,.73), [41,28]);
          } else unit("hood", i === 3 ? [209,547] : den, [-33,21]);
          if (i === 5) {
            move("mclaws", [[221,463],orchard], f, [-42,1]);
            arrow([[238,489],[320,501],wheatfield], red, f);
            unit("vincent", roundTop, [39,16]);
            burst(orchard);
            burst(wheatfield);
          } else unit("mclaws", [221,463], [-34,-21]);
          label("Peach Orchard", orchard, [0,-22], i === 4 ? undefined : gold);
          if (i >= 4) {
            label("Devil’s Den", den, [-55,23]);
            label("Wheatfield", wheatfield, [0,-27]);
          }
        }
        if (i === 6 || i === 7) {
          const lower = [663,323];
          if (i === 6) {
            move("ewell", [[769,251],[723,304],lower], f, [41,-16]);
            arrow([[622,185],[571,248]], red, f);
          } else {
            move("ewell", [lower,[726,298],[753,274]], f, [42,-20]);
            arrow([[609,350],lower], blue, f);
          }
          burst(lower);
          label("Lower works", lower, [9,32]);
          note("Baltimore Pike", [552,343]);
        }
        if (i >= 8) {
          const pickett = [[264,416],[371,411],[438,390],angle];
          const pettigrew = [[320,308],[410,337],[503,352]];
          if (i === 8) {
            unit("pickett", pickett[0], [-36,30]);
            unit("pettigrew", pettigrew[0], [-30,-30]);
            for (let n = 0; n < 6; n++) guns([332 - n * 14,295 + n * 26], [524 - n * 6,310 + n * 21], n);
          } else if (i === 9) {
            move("pickett", pickett, f, [-18,40]);
            move("pettigrew", pettigrew, f, [-30,-41]);
            burst([423,377]);
            burst([490,359]);
          } else {
            move("pickett", pickett.reverse(), part(0,.65), [-41,13], 1 - .6 * f);
            move("pettigrew", pettigrew.reverse(), part(0,.65), [-22,-44], 1 - .6 * f);
            arrow([[362,256],[255,287],[112,331],[28,358]], red, part(.5,1));
            note("To Fairfield", [126,367]);
          }
          label("The Angle", angle, [48,27], gold);
          note("Emmitsburg Road", [375,434]);
        }
        label("Little Round Top", roundTop, [7,42], i === 4 ? gold : undefined);
        label("Culp’s Hill", culps, [-10,-29], i === 6 || i === 7 ? gold : undefined);
        note("Cemetery Ridge", [550,419]);
        note("Seminary Ridge", [276,362]);
      }
      label("Gettysburg", town, [38,-25]);
      label("Cemetery Hill", cemetery, [30,30], i === 2 ? gold : undefined);
      note("Rock Creek", [763,389]);
    }
  });
})();
