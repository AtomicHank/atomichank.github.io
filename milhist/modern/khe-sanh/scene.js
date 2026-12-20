window.battle = {
  folder: "khe-sanh",
  phases: [["Hill posts", 0], ["Siege", 5], ["Pegasus", 11]],
  events: [
    ["20 Jan", "20 January 1968", "Advance on Hill 881N",
      "India Company meets dug-in North Vietnamese troops on Hill 881 North. A prisoner warns of an imminent attack. The Marines return to Hill 881 South.", "Outposts on alert"],
    ["21 Jan", "20–21 January 1968", "Ammunition dump hit",
      "Kilo Company repels an assault on Hill 861. Morning shellfire blows up the combat base’s main ammunition dump. The village defenders withdraw to the base.", "Hill 861 holds"],
    ["22 Jan", "22 January 1968", "Covering the flanks",
      "The 1st Battalion, 9th Marines takes up positions at the quarry. Echo Company moves from Hill 558 to a ridge overlooking the gap beside Hill 861. It becomes Hill 861A.", "Operation Niagara begins"],
    ["27 Jan", "27 January 1968", "The Rangers arrive",
      "South Vietnam’s 37th Ranger Battalion flies into Khe Sanh. The Rangers dig in along the eastern perimeter, where the runway extends beyond the wire.", "Eastern defenses extended"],
    ["5 Feb", "5 February 1968", "Fight for Hill 861A",
      "North Vietnamese troops break into the north side of Echo Company’s hilltop perimeter. The Marines counterattack and recover the lost ground.", "Reinforcements by helicopter"],
    ["7 Feb", "6–7 February 1968", "Lang Vei falls",
      "North Vietnamese infantry and PT-76 tanks overrun the Special Forces camp at Lang Vei. Helicopters lift out survivors. Others leave on foot for Khe Sanh.", "Southwestern camp lost"],
    ["8 Feb", "8 February 1968", "Hill 64",
      "The 325C Division breaches Alpha Company’s outpost on Hill 64. Reinforcements help retake it. The Marines then pull back 500 meters to the quarry perimeter.", "Outpost withdrawn"],
    ["10 Feb", "10–12 February 1968", "Airlift under fire",
      "A Marine C-130 takes fire and crashes after landing. Hercules landings become rare. Smaller C-123s still touch down, and crews drop supplies west of the strip.", "Cargo drops to the west"],
    ["23 Feb", "23 February 1968", "A day of shellfire",
      "Marines count 1,307 incoming rounds. Beyond the wire, the defenders spot the first North Vietnamese trenches approaching the base from the southeast.", "Trenches near the perimeter"],
    ["29 Feb", "29 February–1 March 1968", "The eastern wire",
      "North Vietnamese troops advance on the Rangers after dark. Artillery and air strikes break up repeated attempts to reach the wire on the base’s eastern side.", "37th Rangers hold"],
    ["March", "March 1968", "Cargo at runway level",
      "A Hercules skims the runway. As the crew opens the ramp, a parachute pulls the cargo pallet clear. It slides to a stop on the ground while the aircraft climbs away.", "Low-altitude extraction"],
    ["1 Apr", "1 April 1968", "West from Ca Lu",
      "Two Marine battalions advance along Route 9 as engineers start repairs. Helicopters fly Army cavalrymen from Landing Zone Stud to Cates and Mike ahead of the column.", "Operation Pegasus begins"],
    ["4 Apr", "4–5 April 1968", "Hill 471",
      "Marines move out of the quarry, take Hill 471 and hold off a counterattack. From Landing Zone Wharton, the 1st Battalion, 5th Cavalry attacks near the old French fort.", "Two advances converge"],
    ["6 Apr", "6 April 1968", "First contact by air",
      "South Vietnamese paratroopers fly into the combat base for the first linkup. The U.S. Army’s 2nd Battalion, 12th Cavalry takes over Hill 471 from the Marines.", "Relief troops at the base"],
    ["8 Apr", "8 April 1968", "The ground linkup",
      "The 2nd Battalion, 7th Cavalry reaches the 26th Marines at Khe Sanh. The formal relief is complete, but engineers still have work to do before trucks can get through.", "Garrison relieved"],
    ["11 Apr", "11 April 1968", "Route 9 reopens",
      "Engineers open the road from Ca Lu to Khe Sanh. Trucks can now reach a garrison supplied for months by air. Fighting continues on the hills beyond the combat base.", "Road traffic restored"]
  ],
  units: {
    "i326": ["I/3/26", "India Company, 3rd Battalion, 26th Marines", 0],
    "k326": ["K/3/26", "Kilo Company, 3rd Battalion, 26th Marines", 1],
    "e226": ["E/2/26", "Echo Company, 2nd Battalion, 26th Marines", 4],
    "226": ["2/26", "2nd Battalion, 26th Marines", 0],
    "126": ["1/26", "1st Battalion, 26th Marines", 3],
    "19": ["1/9", "1st Battalion, 9th Marines", 6],
    "21": ["2/1", "2nd Battalion, 1st Marines", 11],
    "23": ["2/3", "2nd Battalion, 3rd Marines", 11],
    "rgr": ["37 Rgr", "37th Ranger Battalion, South Vietnam", 3, "green"],
    "84": ["84/8", "84th Company, 8th Airborne Battalion, South Vietnam", 13, "green"],
    "304": ["304", "304th Division, People’s Army of Vietnam", 9, "red"],
    "325C": ["325C", "325C Division, People’s Army of Vietnam", 0, "red"],
    "5-7": ["5/7 Cav", "5th Battalion, 7th Cavalry, U.S. Army", 11],
    "2-7": ["2/7 Cav", "2nd Battalion, 7th Cavalry, U.S. Army", 14],
    "1-5": ["1/5 Cav", "1st Battalion, 5th Cavalry, U.S. Army", 12],
    "2-12": ["2/12 Cav", "2nd Battalion, 12th Cavalry, U.S. Army", 13]
  },
  art: {hills: "hills.webp", base: "base.webp", route: "route.webp", huey: "huey.svg", herc: "c130.svg", phrog: "ch46.svg"},
  key: [["Allied", "#73c7ff"], ["PAVN", "#ed6956"], ["Supply", "#ffd766"]],
  draw({ctx, w, k, i, u, t, still, images, bg, point, unit, label, note, line, arrow, dot, area, ramp, mix, blend, ease}) {
    const allied = "#1b77b2", enemy = "#bf392c", supply = "#ffcf57";
    const dark = "#213635", blue = "#123f5c", red = "#7a301f", teal = "#205138";
    const fraction = (start, end) => ease(ramp(u, start, end));
    const tau = 2 * Math.PI;
    const compact = w < 500;

    // Draw aircraft at a legible size independently of map scale. Bearings
    // are measured in screen space as the aspect ratio changes on mobile.
    function aircraft(id, from, to, p, size, altitude = 1) {
      const img = images[id];
      if (!img.naturalWidth) return;
      const [x0, y0] = point(from), [x1, y1] = point(to);
      const zoom = k * size / img.naturalWidth;
      const width = img.naturalWidth * zoom, height = img.naturalHeight * zoom;
      ctx.save();
      ctx.translate(mix(x0, x1, p), mix(y0, y1, p));
      ctx.rotate(Math.atan2(y1 - y0, x1 - x0));
      ctx.shadowOffsetX = (2 + 11 * altitude) * k;
      ctx.shadowOffsetY = (2 + 16 * altitude) * k;
      ctx.shadowBlur = (2 + 4 * altitude) * k;
      ctx.shadowColor = "#1a1e1dcf";
      ctx.drawImage(img, -width/2, -height/2, width, height);
      ctx.shadowColor = "transparent";
      const rotor = (mast, count, sign, radius) => {
        ctx.save();
        ctx.translate(mast * width, 0);
        const r = width * radius;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, tau);
        ctx.strokeStyle = "#fffee27a";
        ctx.lineWidth = k;
        ctx.fillStyle = "#fffddd33";
        ctx.fill();
        ctx.stroke();
        ctx.rotate(still ? 1 : sign * t * 9);
        for (let b = 0; b < count; b++) {
          ctx.rotate(tau / count);
          ctx.fillStyle = "#202724b5";
          ctx.fillRect(0, -1.5*k, r, 3*k);
          ctx.fillStyle = "#ffcf57";
          ctx.fillRect(.89*r, -1.5*k, .11*r, 3*k);
        }
        ctx.restore();
      };
      if (id === "phrog") {
        rotor(-32/112, 3, 1, .41);
        rotor(30/112, 3, -1, .41);
      } else if (id === "huey") rotor(.25, 2, 1, .53);
      ctx.restore();
    }

    // One plume grows, drifts and dissipates. All timing is relative to
    // the playhead so reversing a burst also restores the earlier smoke.
    function burst(pos, age, size) {
      if (age < 0 || age > 1) return;
      const [x, y] = pos, a = Math.sqrt(age);
      ctx.save();
      ctx.globalAlpha = 1 - age;
      dot(pos, size * (.3 + a), "#552516aa", "#f7e79467", 1.5);
      if (!still && age < .35) {
        dot(pos, size * (.22 + a), "#e8631eee", "#ffbe56", 2);
        dot(pos, size * (.35 - age), "#fff5a4");
      }
      for (let j = 0; j < 11; j++) {
        const d = size * a * (j/5 + .55), phase = j * 2.4;
        const p = [x + Math.cos(phase)*d + size*a, y + Math.sin(phase)*d - 2*size*a];
        dot(p, size * (.25 + a*.43), j%3 ? "#2e2f2e89" : "#b6ac8b9b");
      }
      ctx.restore();
    }
    function salvo([x,y], start, end, spreadX, spreadY, count, radius = 11) {
      for (let n = 0; n < count; n++) {
        const a = 2.4*n, r = Math.sqrt((n + 1) / count);
        const where = [x + Math.cos(a)*spreadX*r, y + Math.sin(a)*spreadY*r];
        const launch = mix(start, end, (n*.618034) % 1);
        burst(where, (u - launch) / .31, radius);
      }
    }
    function routeLine(path, width = 3.2) {
      line(path, "#483323a8", width + 3);
      line(path, supply, width, [7,5]);
    }
    function post(title, where, offset, active = false) {
      dot(where, 7, active ? "#ffbe47" : "#fff3c9", dark, 2);
      dot(where, 2.6, dark);
      label(title, where, offset, active ? "#ffbe47" : dark);
    }
    function ring(p, color, radius = 16) {
      dot(p, radius, color + "29", "#fff2cc", 4);
      dot(p, radius, null, color, 2);
    }
    function pallet(p, size) {
      const [x,y] = point(p), s = size*k;
      ctx.save();
      ctx.translate(x,y);
      ctx.scale(s,s);
      ctx.fillStyle = "#b7813e";
      ctx.strokeStyle = "#403522";
      ctx.lineWidth = .16;
      ctx.fillRect(-.65,-.48,1.3,.96);
      ctx.strokeRect(-.65,-.48,1.3,.96);
      ctx.fillStyle = "#ffe795";
      ctx.fillRect(-.42,-.45,.16,.9);
      ctx.fillRect(.26,-.45,.16,.9);
      ctx.restore();
    }
    function parachute(p, size, angle, opening) {
      const [x,y] = point(p), s = size*k;
      ctx.save();
      ctx.translate(x,y);
      ctx.rotate(angle);
      ctx.scale(s, s*opening);
      ctx.lineWidth = .06;
      ctx.strokeStyle = "#fff8d9";
      for (let n = -2; n <= 2; n++) {
        ctx.beginPath();
        ctx.moveTo(0,0);
        ctx.lineTo(1.05,.47*n);
        ctx.stroke();
      }
      ctx.fillStyle = "#fff1c4";
      ctx.strokeStyle = "#564227";
      ctx.beginPath();
      ctx.arc(1.05,0,.98,-Math.PI/2,Math.PI/2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#c9653b";
      for (const dy of [-.6,.6]) {
        ctx.beginPath();
        ctx.moveTo(1.05,dy-.18);
        ctx.quadraticCurveTo(2,dy-.1,2.035,0);
        ctx.quadraticCurveTo(1.8,dy-.09,1.05,dy+.18);
        ctx.fill();
      }
      ctx.restore();
    }

    function outposts() {
      bg("hills");
      const north = [181,111], south = [175,233], kHill = [305,247], eHill = [332,202];
      const hill558 = [411,147], camp = [614,359], village = [658,521];
      const langVei = [252,583], quarry = [459,359], picket = [410,351];
      // The posts form a screen across the higher ground west of the Rào Quán.
      const west = [[536,359],[577,336],[673,347],[647,382],[596,378]];
      area(west, "#084d6026", blue, 2.4, [5,3]);
      ring(south, allied);
      ring(kHill, allied);
      if (i >= 2) ring(eHill, allied, 14);
      ring(hill558, allied);
      if (i <= 4) {
        unit("325C", compact ? [255,64] : [182,55]);
        post("881N", north, compact ? [53,22] : [50,0], i === 0);
        post("881S", south, compact && i === 0 ? [0,55] : [-52,4]);
        post("861", kHill, [38,20], i === 1);
        post("558", hill558, [48,-2]);
        if (i >= 2) post("861A", eHill, [-45,-22], i === 4);
      } else {
        post("881S", south, [-43,15]);
        post("861", kHill, [-41,5]);
        post("558", hill558, [44,-3]);
      }
      post(compact ? "Combat base" : "Khe Sanh combat base", camp, [42,-49], i === 1);
      if (i === 0) {
        const path = [south, [166,173], [180,136]];
        const advance = .15 + .85 * fraction(0,.41);
        const retreat = fraction(.60,.95);
        arrow(path, allied, advance, 1-.7*retreat);
        if (retreat) arrow([[190,136],[205,170],[181,224]], allied, retreat);
        const position = blend(south, [179,138], advance * (1-retreat));
        unit("i326", position, compact ? [-67, Math.max(-6, (96-point(position)[1])/k)] : [-56,-22]);
        salvo([177,139],.17,.54,30,18,8);
      } else if (i <= 4) unit("i326", south, [12,55]);
      if (i <= 4) {
        unit("k326", kHill, [4,65]);
        unit("226", hill558, [compact ? 17 : 5,-58]);
      }
      unit("126", camp, [83,17]);
      if (i === 1) {
        arrow([[171,398],[231,343],[284,264]], enemy, .45+.55*fraction(0,.28));
        salvo([284,260],0,.31,31,37,11);
        arrow([[278,236],[278,262],[259,290]], allied, fraction(.25,.5));
        const hit = [631,368];
        burst(hit, (u-.31)/.85, 32);
        salvo(camp,.25,.97,58,25,17);
        arrow([[795,609],[750,548],village], enemy, fraction(.38,.73));
        arrow([village,[689,455],[651,389]], allied, fraction(.64,.99));
        label("Ammo dump", hit, [-39,64], red);
      }
      if (i === 2 || i === 4) {
        if (i === 2) {
          arrow([hill558,[376,159],eHill], allied, fraction(0,.62));
          unit("e226", blend(hill558,eHill,fraction(0,.62)), [56,38]);
          arrow([camp,[530,376],quarry], allied, fraction(.25,.9));
          unit("19", blend(camp,quarry,fraction(.25,.9)), [-28,66]);
        } else {
          unit("e226", eHill, [57,26]);
          arrow([[326,73],[353,129],[330,190]], enemy, .2+.8*fraction(0,.37));
          salvo(eHill,.13,.54,22,18,9);
          arrow([[338,213],[319,190],[309,150]], allied, fraction(.31,.62));
          const end = [364,215], approach = [787,395];
          if (u > .48) {
            routeLine([approach,end], 2.4);
            aircraft("phrog",approach,end,fraction(.48,.97),53,1-fraction(.87,.99));
          }
        }
        post("Quarry", quarry, [-20,32]);
      }
      if (i === 6) {
        post("Quarry", quarry, [-5,55], true);
        ring(quarry, allied);
        unit("19", quarry, [17,-63]);
        unit("325C", [252,337]);
        post("Hill 64",picket,[-55,47],true);
        arrow([[228,413],[323,365],picket],enemy,.26+.74*fraction(0,.31));
        arrow([[362,277],[404,312],picket],enemy,.17+.83*fraction(0,.39));
        salvo(picket,0,.62,21,24,13);
        arrow([[467,372],[436,376],[412,359]],allied,fraction(.27,.58),1,3.5);
        arrow([[411,342],[446,342],[458,353]],allied,fraction(.64,.98),1,3.5);
        salvo([361,347],.36,.63,23,24,7);
      }
      if (w >= 355) {
        ring(langVei, i === 6 ? enemy : allied, 10);
        label("Lang Vei", langVei, [55,-24], i === 6 ? red : dark);
      }
      label("Khe Sanh village", village, [47,32]);
      note("Route 9", [862,394]);
      note("Rào Quán", [693,219]);
      if (!compact || i <= 1) post("950", [542,111], [41,-2]);
      if (i <= 4) note("Hill 471", [581,467]);
    }

    function langVei() {
      // Enlarge the southwest corner so the old landing strip and the
      // Special Forces camp can be distinguished on a narrow screen.
      bg("hills",[56,220,666,440]);
      const camp = [837,208], sf = [294,545], pickup = [365,525];
      const attack = .22+.78*fraction(0,.49);
      const lost = u >= .48;
      area([[257,524],[293,503],[330,541],[313,562],[265,566]], lost ? "#9a342c6e" : "#23639877", lost ? red : dark,2);
      line([[336,535],[393,518]],"#4c4636",9);
      line([[336,535],[393,518]],"#ffedab",1.3,[5,3]);
      post("Lang Vei",sf,[-52,-52],true);
      label("Old camp",pickup,[66,-6],dark);
      post(compact ? "Combat base" : "Khe Sanh combat base",camp,[-50,-52]);
      unit("126",camp,[25,55]);
      unit("304",[177,381]);
      const lead = arrow([[18,552],[128,547],[229,547],sf],enemy,attack);
      arrow([[343,661],[324,599],sf],enemy,attack);
      label("PT-76 tanks",[128,547],[-4,-30],red);
      // The first tracked vehicles break the wire ahead of the infantry.
      for (let j = 0; j < 3; j++) {
        const [x,y] = point(lead);
        ctx.save();
        ctx.translate(x,y);
        ctx.scale(k,k);
        ctx.translate(-18-29*j, j%2 ? -4 : 4);
        ctx.fillStyle = "#191e18";
        ctx.fillRect(-10,-8,20,16);
        ctx.fillStyle = "#99965c";
        ctx.fillRect(-11,-5.5,22,11);
        ctx.fillStyle = "#454934";
        ctx.fillRect(-2,-1.6,20,3.2);
        ctx.beginPath();
        ctx.arc(-2,0,4.4,0,tau);
        ctx.fill();
        ctx.restore();
      }
      salvo(sf,.12,.87,39,26,15,12);
      const evac = [pickup,[428,453],[524,385],[677,318],[796,265]];
      arrow(evac, allied,fraction(.5,.99),1,3.5);
      if (u > .35 && u < .63) {
        aircraft("phrog",camp,pickup,fraction(.35,.63),57,1-fraction(.54,.63));
        aircraft("huey",[768,138],[287,422],fraction(.35,.63),41);
      } else if (u >= .63) {
        aircraft("phrog",pickup,camp,fraction(.63,1),57,fraction(.63,.68));
        aircraft("huey",[287,422],[768,138],fraction(.63,1),41);
      }
      label("Khe Sanh village",[903,452],[-55,32]);
      note("Route 9",[669,415]);
      note("Quarry",[608,208]);
    }

    function airfield() {
      bg("base");
      const east = [[750,217],[835,224],[875,335],[821,438],[788,481],[687,503]];
      area([...east,[756,472],[819,363],[805,220]], "#32796e44", teal, 2.8, [7,3]);
      line(east, "#e5f8dc", 1.4, [3,6]);
      const easternPost = [824,398];
      unit("126", [468,165], [1,-20]);
      unit("rgr", easternPost, [-61,6]);
      label("37th Rangers", [792,475], [-43,41], i === 9 ? "#ffbe47" : teal);
      label("Khe Sanh combat base", [513,395], [0,5], blue);
      label("Route 9", [298,567], [-65,10]);
      note("Runway", [590,199]);
      const runway = x => [x, 229+(x-249)*.08];
      if (i === 3) {
        const path = [[445,292],[535,335],[724,357],easternPost];
        arrow(path, allied, .21+.79*fraction(.08,.88));
        for (let j = 0; j < 5; j++) {
          const at = blend(east[j],east[j+1],.5);
          dot(at, 4, "#faf5de", teal, 2);
        }
        note("Eastern sector", [861,196]);
        label("Unloading area", path[0], [-83,17]);
      }
      if (i === 7) {
        const dz = [[55,272],[174,284],[182,418],[61,416]];
        area(dz, "#ffd0473d", "#fadb64", 2.5, [6,4]);
        label("Drop zone", [119,381], [8,54], "#ffbe47");
        salvo([787,259],0,.44,109,66,8);
        routeLine([[63,312],[175,320],[313,335]],2);
        const start = [953,368], end = [-128,295];
        const p = ramp(u,0,.87);
        aircraft("herc",start,end,p,91);
        for (let j = 0; j < 4; j++) {
          const release = .605 + .024*j;
          if (u < release) continue;
          const down = ramp(u,release,.87+.036*j);
          const dest = [163-j*24,299+j*25];
          const loc = blend(blend(start,end,release/.87),dest,down);
          if (down < 1) parachute(loc,14,-Math.PI/2,ramp(down,0,.12) * (1-ramp(down,.89,1)));
          pallet(loc,10);
        }
      }
      if (i === 8 || i === 9) {
        const trenches = [
          [[919,625],[913,585],[866,579],[867,552],[840,546],[845,517],[823,513]],
          [[964,524],[941,505],[946,486],[926,490],[902,472],[910,447],[879,432]],
          [[570,668],[552,634],[560,625],[536,605],[545,581],[519,557]]
        ];
        for (const path of trenches) {
          line(path,"#714426",7);
          line(path,"#ca9965",3.9);
          line(path,"#532f22",1.3,[5,3]);
        }
        label("PAVN trenches", [867,552], [-80,30],red);
        if (i === 8) {
          salvo([499,306],-.15,1,351,164,45,17);
          salvo([774,281],0,.95,137,139,14,12);
          label("Artillery positions", [387,462], [-78,49]);
        } else {
          unit("304", [931,534], [17,-17]);
          arrow([[886,619],[880,552],[858,493],[846,452]],enemy,.21+.79*fraction(0,.37));
          arrow([[997,367],[944,392],[879,397]],enemy,.21+.79*fraction(.17,.48));
          arrow([[942,102],[888,146],[835,191]],enemy,.21+.79*fraction(.35,.67));
          salvo([848,459],.12,.84,35,34,11,15);
          salvo([914,386],.27,.97,45,30,11,14);
          salvo([866,177],.49,.98,53,30,8,15);
        }
      }
      if (i === 10) {
        const p = ramp(u,0,.96);
        const start = runway(945), end = runway(-142);
        const skid = .5;
        const path = [runway(575),runway(261)];
        routeLine(path);
        label("Extraction zone", runway(321), [0,-57], "#ffbe47");
        const height = 1 - .93*fraction(.01,.27) + .93*fraction(.64,.85);
        if (u > skid) {
          const pull = ramp(u,skid,.82);
          const deploy = ramp(u,skid,.58);
          const position = blend(runway(474),runway(267),1-(1-pull)**2);
          const inflate = deploy * (1-.86*fraction(.81,.98));
          parachute(position, 30,.08,inflate);
          pallet(position, 17);
        }
        aircraft("herc",start,end,p,108,height);
        label("West end",runway(249),[-71,0]);
        note("East approach", [836,192]);
      }
    }

    function pegasus() {
      bg("route");
      const stud = [878,139], caLu = [916,271], cates = [595,298], mike = [642,398];
      const thor = [508,435], wharton = [451,517], fort = [381,503], hill = [345,478];
      const base = [348,387], quarry = [310,411];
      const road = [caLu,[865,282],[771,337],[661,370],[594,393],[610,435],[610,458],
        [580,440],[551,458],thor,[453,464],[395,464],[344,427],[322,386]];
      function lift(start, end, a, b) {
        const p = fraction(a,b);
        line([start,end],"#15344aaf",5);
        line([start,end],"#b8e4fa",2.5,[6,6]);
        if (p > 0 && p < 1) aircraft("huey",start,end,p,48,.2+.8*Math.sin(p*Math.PI));
        return blend(start,end,p);
      }
      post(compact ? "Khe Sanh" : "Khe Sanh combat base",base,[0,-53],i === 13 || i === 14);
      post("Ca Lu",caLu,[0,45]);
      if (i <= 13) post("LZ Stud",stud,[-43,-52],i === 11);
      unit("126",base,[-71,-12]);
      if (i === 11) {
        post("LZ Cates",cates,[-52,-23],true);
        post("LZ Mike",mike,[15,51],true);
        const first = lift(stud,cates,.12,.67);
        const second = lift([890,173],mike,.48,.96);
        unit("5-7",first,[-33,-39]);
        unit("2-7",second,[46,12]);
        const p = .09+.91*fraction(0,.95);
        const north = arrow([[910,254],[848,260],[765,316],[698,333]],allied,p);
        const south = arrow([[919,287],[879,301],[807,349],[750,378]],allied,p);
        unit("21",north,[28,-50]);
        unit("23",south,[19,53]);
        routeLine(road.slice(0,3));
        note("Engineers", [823,396]);
      }
      if (i === 12 || i === 13) {
        post("Hill 471",hill,[-53,9],true);
        post("LZ Wharton",wharton,[40,35]);
        post("LZ Thor",thor,[44,-38]);
        if (i === 12) {
          unit("304",[313,532],[-45,11]);
          const p = .1+.9*fraction(0,.47);
          const assault = arrow([quarry,[322,442],hill],allied,p);
          unit("19",assault,[-69,-26]);
          const advance = arrow([wharton,[429,498],fort],allied,.13+.87*fraction(0,.6));
          unit("1-5",advance,[0,48]);
          arrow([[308,567],[333,526],hill],enemy,fraction(.49,.84));
          salvo(hill,.35,.9,23,22,10,9);
          salvo(fort,.24,.63,19,21,6,9);
          label("French fort",fort,[55,-18]);
        } else {
          const flight = lift(stud,base,.08,.72);
          const relief = lift(wharton,hill,.48,.94);
          unit("84",flight,[14,-57]);
          unit("2-12",relief,[12,56]);
          unit("19",blend(hill,[227,410],fraction(.69,1)),[-60,-25]);
          arrow([hill,[280,450],[227,410]],allied,fraction(.69,1),.85,3);
          salvo([459,458],.17,.71,22,15,7,8);
        }
        unit("2-7",thor,[49,26]);
      }
      if (i === 14) {
        post("LZ Thor",thor,[47,30]);
        const pos = arrow(road.slice(9),allied,.06+.94*fraction(0,.88),1,5);
        unit("2-7",pos,[19,60]);
        unit("84",base,[78,-8]);
        ring(base,allied,28);
        post("Hill 471",hill,[-48,7]);
        unit("2-12",hill,[-58,54]);
      }
      if (i === 15) {
        unit("2-7",base,[72,9]);
        routeLine(road,5);
        // Space the convoy by distance along the road, including its switchbacks.
        const pts = road.map(point);
        const dist = [0];
        for (let j = 1; j < pts.length; j++) {
          const [x,y] = pts[j], [a,b] = pts[j-1];
          dist.push(dist[j-1]+Math.hypot(x-a,y-b));
        }
        for (let m = 0; m < 5; m++) {
          const d = (1.45*u+.15)*dist.at(-1)-m*34*k;
          const j = dist.findIndex(l => l >= d);
          if (j < 1) continue;
          const screen = blend(pts[j-1], pts[j], ramp(d,dist[j-1],dist[j]));
          ctx.save();
          ctx.translate(...screen);
          ctx.rotate(Math.atan2(pts[j][1]-pts[j-1][1],pts[j][0]-pts[j-1][0]));
          ctx.scale(k,k);
          ctx.fillStyle = "#242721";
          ctx.fillRect(-12,-7,22,14);
          ctx.fillStyle = "#808148";
          ctx.fillRect(-11,-5,13,10);
          ctx.fillStyle = "#afa675";
          ctx.fillRect(4,-5,6,10);
          ctx.fillStyle = "#fffbab";
          ctx.fillRect(10,-5,2,2);
          ctx.fillRect(10,3,2,2);
          ctx.restore();
        }
        label("Route 9 open",road[4],[7,-64],"#ffbe47");
      } else {
        note("Route 9",[705,327]);
      }
      if (!compact || i >= 14) {
        note("Khe Sanh village",[384,558]);
        note("Rào Quán",[394,347]);
        note("Lang Vei",[186,552]);
      }
    }

    if (i >= 11) pegasus();
    else if (i === 3 || i >= 7) airfield();
    else if (i === 5) langVei();
    else outposts();
  }
};
