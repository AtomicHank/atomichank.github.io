// Fallujah, November–December 2004. Coordinates refer to the full 1000 × 660
// illustration. The sequence follows Gott, maps 27–30, and the USMC chronology.
window.battle = {
  folder: "fallujah",
  eventHints: { 4: "Jolan", 5: "Flank" },
  phases: [["Cordon", 0], ["Advance", 4], ["Searches", 8]],
  events: [
    ["5 Nov", "5 November 2004", "Sealing the city",
      "The 2nd Brigade of the U.S. 1st Cavalry Division takes up positions outside Fallujah. Coalition troops watch the roads as the assault force gathers.",
      "Outer cordon forming"],
    ["7 Nov", "7 November 2004", "The peninsula",
      "Iraq’s 36th Commando Battalion takes Fallujah General Hospital. Marines of Task Force Wolfpack secure the western approaches to both bridges.",
      "Western crossings"],
    ["8 Nov", "8 November 2004", "North of the railway",
      "Many fighters expect an attack from the south or east. Two Marine regimental combat teams assemble to the north, each with a U.S. Army task force.",
      "Operation al-Fajr"],
    ["8 Nov PM", "8 November · Evening", "Through the embankment",
      "Engineers open gaps through the raised railway. Delayed at their own crossing, the Marines of 1/3 move east to use Task Force 2-2’s breach.",
      "Northern edge of Fallujah"],
    ["9 Nov", "9 November 2004", "Into Jolan",
      "Task Force 2-7 takes Jolan Park. To the west, the Marines of 3/5 work their way through the narrow streets between the railway and the river.",
      "Regimental Combat Team 1"],
    ["9 Nov", "9 November 2004", "An exposed flank",
      "Task Force 2-2 reaches Highway 10 ahead of the Marines on its right. Fighters move back into the gap. The Army column turns north to clear the streets behind it.",
      "Regimental Combat Team 7"],
    ["10 Nov", "10 November 2004", "The east bank",
      "Task Force 2-7 reaches the bridges from inside the city. Both regimental teams secure Highway 10, opening a supply route across Fallujah.",
      "Phase Line Fran · Highway 10"],
    ["11 Nov", "11 November 2004", "The industrial district",
      "The 1st Battalion, 8th Marines, and Task Force 2-2 push south into the industrial district. In the west, Task Force 2-7 advances beyond the New Bridge.",
      "South of Highway 10"],
    ["13–15 Nov", "13–15 November 2004", "The southern edge",
      "The assault reaches Fallujah’s southern outskirts. Some units have already begun searching houses behind the advance. Fighting continues on both sides of the highway.",
      "Phase Line Jena"],
    ["15–16 Nov", "15–16 November 2004", "Back through the city",
      "U.S. troops turn north. Iraqi battalions help search neighborhoods for fighters, hidden weapons and explosives. The New Bridge reopens on 16 November.",
      "House searches underway"],
    ["20–25 Nov", "20–25 November 2004", "A smaller force",
      "The Army task forces and Task Force Wolfpack leave for other parts of Anbar. Regimental Combat Team 1 takes charge of the remaining searches in Fallujah.",
      "Regimental Combat Team 1"],
    ["9–16 Dec", "9–16 December 2004", "Fighting in the north",
      "A month after crossing the railway, the 3rd Battalion, 5th Marines, fights a series of engagements in the same northwestern neighborhoods.",
      "Northwestern Fallujah"],
    ["23–24 Dec", "23–24 December 2004", "The first families",
      "Iraqi and U.S. troops reopen the city district by district. Residents of al-Andalus show proof of address at checkpoints. Many find their homes uninhabitable.",
      "Restricted civilian return"]
  ],
  units: {
    "2-bde": ["2 BCT", "2nd Brigade Combat Team, 1st Cavalry Division", 0],
    "36-cdo": ["36 CDO", "36th Iraqi Commando Battalion", 1, "green"],
    "3-lar": ["3 LAR", "3rd Light Armored Reconnaissance Battalion", 1],
    "3-5": ["3/5", "3rd Battalion, 5th Marines", 4],
    "3-1": ["3/1", "3rd Battalion, 1st Marines", 4],
    "2-7": ["TF 2-7", "Task Force 2-7, 2nd Battalion, 7th Cavalry", 4],
    "1-8": ["1/8", "1st Battalion, 8th Marines", 5],
    "1-3": ["1/3", "1st Battalion, 3rd Marines", 5],
    "2-2": ["TF 2-2", "Task Force 2-2, 2nd Battalion, 2nd Infantry", 5],
    "1-iif": ["1 IIF", "1st Battalion, Iraqi Intervention Force", 9, "green"],
    fighters: ["Fighters", "Insurgent groups in Fallujah", 0, "red"]
  },
  art: { city: "city.webp" },
  key: [["Advance", "#1a66b0"], ["Resistance", "#b73925"], ["Search", "#0f8078"]],
  views: ["Follow action", "Entire city", "West sector", "East sector"],

  draw({ctx, w, k, i, u, t, view, still, bg, point, unit, label, note, line, arrow, dot, area, ramp, mix, blend, ease}) {
    const full = [0, 0, 1000, 660];
    const west = [0, 111, 640, 422], east = [367, 58, 630, 416];
    const shots = [full, [0, 192, 442, 292], [99, 0, 696, 459], [99, 0, 696, 459],
      [89, 73, 456, 301], [362, 61, 514, 339], [63, 135, 701, 463],
      [208, 155, 635, 419], [112, 121, 794, 524], [110, 108, 790, 521],
      [39, 78, 815, 538], [117, 92, 420, 277], full];
    // Reserve the end of each scene for the camera, keeping alternate views fixed.
    const [left, top, width, height] = [blend(shots[i], shots[i + 1] || full,
      still ? 0 : ease(ramp(u, .82, 1))), full, west, east][view];
    const project = ([x, y]) => [(x - left) * 1000 / width, (y - top) * 660 / height];
    bg("city", [left, top, width, height]);
    const blue = "#165fa8", navy = "#173f65", red = "#b73925", teal = "#087772";
    const sand = "#ffbe47", white = "#fff2cd";
    const highway = [[0,435],[85,400],[155,394],[206,385],[272,373],[355,345],
      [428,314],[533,304],[652,291],[735,284],[815,281],[1000,278]];
    const rail = [[0,192],[168,170],[340,153],[482,132],[599,131],[810,158],[1000,184]];
    const bridges = [[218,323],[233,380]];
    const tag = (text, xy, offset, color) => label(text, project(xy), offset, color);
    const pin = (id, xy, offset) => unit(id, project(xy), offset);
    const road = (path, ...args) => line(path.map(project), ...args);
    const time = still ? 0 : t;

    // Position small vehicles by distance along a route. Project the whole route
    // first so that vehicles and their shadows follow bends at every screen size.
    function traffic(path, progress, count, civilian = false) {
      const points = path.map(p => point(project(p)));
      const lengths = points.map(([x,y], n) => n ? Math.hypot(x-points[n-1][0],y-points[n-1][1]) : 0);
      const total = lengths.reduce((a,b) => a+b);
      for (let n=0; n<count; n++) {
        let travel = total * progress - n * 27*k;
        if (travel < 0 || travel > total) continue;
        let j=1;
        while (j < points.length-1 && travel > lengths[j]) travel -= lengths[j++];
        const a = points[j-1], b = points[j];
        const [x,y] = blend(a, b, travel / lengths[j]);
        ctx.save();
        ctx.translate(x,y);
        ctx.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));
        ctx.scale(k,k);
        ctx.fillStyle = "#392e25bf";
        ctx.fillRect(-10,-5,22,12);
        ctx.fillStyle = civilian ? "#ffedc5" : "#25466a";
        ctx.fillRect(-10,-5,20,10);
        ctx.fillStyle = civilian ? "#126c64" : "#ceae77";
        ctx.fillRect(-9,-4,12,8);
        ctx.fillStyle = civilian ? "#172b2c" : "#fff3c9";
        ctx.fillRect(4,-4,5,8);
        ctx.fillStyle = "#234249";
        ctx.fillRect(6,-3,2,6);
        ctx.restore();
      }
    }

    // Route and counter use the same moving tip. Offset the counter to leave
    // the arrowhead and the street below it visible.
    function advance(id, path, offset, start=0, finish=.77, color=blue) {
      const pos = arrow(path.map(project), color, mix(.08,1,ease(ramp(u,start,finish))), 1, 5);
      if (id) unit(id, pos, offset);
    }
    function resistance(list) {
      list.forEach((xy, j) => {
        const pos = project(xy);
        const phase = (time*.65+j*.37) % 1;
        dot(pos, 12, "#bc281b4d", "#8e2317bd", 1.5);
        ctx.save();
        ctx.globalAlpha = 1-phase;
        dot(pos, 12+phase*15, null, "#8d2918", 2);
        ctx.restore();
        const [x,y] = point(pos);
        ctx.save();
        ctx.translate(x,y);
        ctx.rotate(Math.PI/4);
        ctx.scale(k,k);
        ctx.fillStyle = red;
        ctx.fillRect(-6,-6,12,12);
        ctx.strokeStyle = white;
        ctx.lineWidth = 1.6;
        ctx.strokeRect(-6,-6,12,12);
        ctx.restore();
      });
    }

    // A row of courtyards lights up in sequence. Previously searched blocks
    // fade to emphasize that the same neighborhood could see later fighting.
    function search(origin, columns, rows, angle, delay=0) {
      const v = ramp(u,delay,.8);
      const c = Math.cos(angle), s = Math.sin(angle);
      const local = (x,y) => [origin[0]+x*c-y*s,origin[1]+x*s+y*c];
      for (let row=0; row<rows; row++) for (let col=0; col<columns; col++) {
        const age = v*columns*rows - row*columns - (row%2 ? columns-1-col : col);
        if (age < 0) continue;
        const x=col*23, y=-row*16;
        area([local(x,y),local(x+20,y),local(x+20,y-12),local(x,y-12)].map(project),
          age<1.6 ? "#13a89bd9" : "#0d827660", age<1.6 ? white : teal, 1.4);
      }
    }

    // A continuous landmark in both close-ups and the city-wide view.
    if (i===3) {
      ctx.save();
      ctx.fillStyle="#13273e66";
      ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);
      ctx.restore();
    }
    road(highway, "#564436b5", 6);
    road(highway, "#ffd284", 2.8);
    if (i<5) {
      road(rail, "#43291b", 3);
      road(rail, "#f5dbc0", 1.5, [3,5]);
    }
    if (i<=9) {
      const perimeter = [[917,139],[876,194],[843,274],[815,377],[754,475],[661,556],[525,600],[321,602]];
      road(perimeter, white, 5);
      road(perimeter, navy, 3.5, [8,6]);
      perimeter.forEach(pos => dot(project(pos),4,navy,white,1.3));
      if (i===0 || i===8) pin("2-bde",[754,475],[48,28]);
    }

    switch (i) {
      case 0:
        arrow([[977,427],[871,439],[764,472]].map(project),blue,.38+.62*ease(ramp(u,0,.7)),1,5);
        arrow([[949,579],[867,529],[763,484]].map(project),blue,.24+.76*ease(ramp(u,.09,.78)),1,5);
        traffic([[899,536],[865,468],[818,360],[784,279]],.3+.7*ease(ramp(u,0,.8)),3);
        resistance([[335,388],[575,475],[641,358],[664,209]]);
        pin("fighters",[529,405]);
        tag("Fallujah",[451,237],undefined,sand);
        tag("Outer cordon",[815,377],[59,-6],navy);
        tag("Highway 10",[532,304],[0,-25]);
        tag("Railway",[397,144],[0,-23]);
        break;
      case 1:
        if (view===1 || view===3) {
          pin("2-bde",[754,475],[48,28]);
          resistance([[575,475],[641,358],[664,209]]);
          pin("fighters",[529,405]);
        }
        advance("36-cdo",[[29,422],[103,343],[165,326],[169,305]],[-34,-31],0,.69);
        advance("3-lar",[[8,433],[86,400],[160,394],[207,384]],[0,49],.05,.74);
        advance(null,[[104,343],[158,332],[195,326]],undefined,.29,.72);
        tag("General Hospital",[169,305],[0,-70],sand);
        tag("Old Bridge",bridges[0],[70,-20]);
        tag("New Bridge",bridges[1],[74,17]);
        break;
      case 2:
        for (const [id,x,y] of [["3-5",214,104],["3-1",286,92],["2-7",355,81],
          ["1-8",459,71],["1-3",557,65],["2-2",652,74]]) {
          const end = y+36;
          advance(id,[[x,y-24],[x,end]],[0,-52],0,.75);
        }
        tag("RCT 1",[286,24],undefined,navy);
        tag("RCT 7",[556,24],undefined,navy);
        tag("Railway",[400,142],[0,28],sand);
        pin("fighters",[604,338]);
        resistance([[340,391],[462,398],[684,351],[683,235]]);
        break;
      case 3:
        advance("3-5",[[214,140],[222,184],[240,214]],[-42,-2]);
        advance("3-1",[[286,128],[302,156],[300,185]],[0,-51],.12);
        advance("2-7",[[355,117],[358,155],[366,192]],[41,-8]);
        advance("1-8",[[459,107],[461,140],[465,173]],[-28,-39]);
        advance("2-2",[[652,110],[659,151],[678,217]],[39,-25],0,.6);
        advance("1-3",[[557,101],[557,121],[652,110],[659,151],[595,160]],[-25,-42],.24,.81);
        resistance([[267,232],[334,258],[484,215],[657,230]]);
        tag("Railway station",[309,167],[-28,51]);
        tag("Shared breach",[658,138],[63,-48],sand);
        break;
      case 4:
        if (view===1 || view===3) {
          pin("1-8",[465,173]);
          pin("1-3",[595,160]);
          pin("2-2",[678,217]);
          resistance([[621,205],[656,238]]);
        }
        advance("3-5",[[240,214],[253,247],[275,284]],[-38,-15]);
        advance("3-1",[[300,185],[320,193],[342,241]],[39,24],.14);
        advance("2-7",[[366,192],[352,218],[314,225]],[32,-52],0,.6);
        pin("fighters",[283,290],[17,39]);
        resistance([[258,263],[301,244],[343,283]]);
        tag("Jolan Park",[314,225],[-53,-35],sand);
        tag("Railway station",[309,167],[0,-29]);
        break;
      case 5:
        if (view===1 || view===2) {
          pin("3-5",[275,284]);
          pin("3-1",[342,241]);
          pin("2-7",[314,225]);
          resistance([[258,263],[301,244],[343,283]]);
        }
        advance("1-8",[[465,173],[469,238],[474,269]],[-40,-20]);
        advance("1-3",[[595,160],[565,164],[568,208]],[-40,-27],.16);
        arrow([[678,217],[684,288]].map(project),blue,.1+.9*ease(ramp(u,0,.37)),1,5);
        if (u<.37) pin("2-2",[mix(678,684,ease(ramp(u,0,.37))),mix(224,288,ease(ramp(u,0,.37)))],[44,12]);
        else advance("2-2",[[684,288],[657,287],[647,221]],[45,-4],.37,.78);
        advance("fighters",[[596,247],[625,241],[653,253]],[-26,41],.17,.54,red);
        resistance([[621,205],[656,238]]);
        tag("Highway 10",[519,305],[-5,35],sand);
        break;
      case 6:
        advance("2-7",[[314,225],[333,266],[282,319],[252,325],[272,373]],[-42,33]);
        advance("3-5",[[275,284],[291,312]],[32,-32]);
        advance("3-1",[[342,241],[356,292],[381,335]],[39,-25]);
        advance("1-8",[[474,269],[481,308]],[0,-49]);
        advance("1-3",[[568,208],[571,247],[580,295]],[0,-47]);
        advance("2-2",[[647,221],[660,246],[674,289]],[36,-22]);
        traffic(highway.slice(4,10).reverse(),.18+.75*ease(ramp(u,.29,.83)),4);
        tag("Old Bridge",bridges[0],[-60,-30]);
        tag("New Bridge",bridges[1],[-69,26]);
        tag("Highway 10",[513,306],[0,43],sand);
        break;
      case 7:
        advance("2-7",[[272,373],[308,388],[342,425]],[-34,11]);
        advance("3-1",[[381,335],[405,369],[424,401]],[28,-39]);
        advance("1-8",[[481,308],[497,333],[535,386]],[-37,-14]);
        advance("2-2",[[674,289],[686,322],[635,372]],[48,19]);
        advance("1-3",[[580,295],[588,344]],[29,-26],.15);
        resistance([[346,407],[571,397],[626,368]]);
        pin("fighters",[561,440],[42,21]);
        tag("Industrial district",[584,362],[5,65],sand);
        tag("Highway 10",[550,304],[0,-60]);
        break;
      case 8:
        road([[316,612],[854,490]],"#382f25",3.5,[11,6]);
        tag("Phase Line Jena",[625,542],[0,32],sand);
        advance("2-7",[[342,425],[388,483],[433,558]],[-39,0]);
        advance("3-1",[[424,401],[465,476],[476,528]],[43,2]);
        advance("3-5",[[308,362],[349,412],[371,468]],[-52,10]);
        advance("1-8",[[535,386],[543,440],[551,498]],[-34,-26]);
        advance("1-3",[[588,344],[591,390],[603,440]],[28,-32]);
        advance("2-2",[[635,372],[648,426],[663,494]],[42,3]);
        search([260,298],4,4,-.23);
        search([494,249],6,4,-.10,.15);
        resistance([[421,424],[553,471],[574,528]]);
        break;
      case 9:
        advance("2-7",[[433,558],[385,503],[351,452]],[-42,17],0,.7,teal);
        advance("3-1",[[476,528],[466,439],[421,383]],[-39,13],.13,.77,teal);
        advance("1-8",[[551,498],[545,421],[531,376]],[44,15],0,.74,teal);
        advance("2-2",[[663,494],[631,410],[612,348]],[39,-5],.1,.78,teal);
        pin("1-iif",[274,237],[-37,-24]);
        search([279,296],5,5,-.21);
        search([452,405],4,5,-.12,.15);
        search([563,426],3,4,-.08,.24);
        tag("New Bridge",bridges[1],[-55,28],sand);
        traffic(highway.slice(1,7),.12+.9*ease(ramp(u,.29,.82)),3);
        break;
      case 10:
        search([277,304],4,5,-.16);
        search([483,292],8,6,-.12,.05);
        search([516,516],4,5,-.11,.18);
        pin("3-5",[274,287],[-40,-18]);
        pin("3-1",[405,389],[-43,28]);
        tag("RCT 1",[404,273],[0,-30],navy);
        traffic(highway.slice(6),.2+.8*ease(ramp(u,0,.8)),4);
        traffic(highway.slice(0,6).reverse(),.2+.8*ease(ramp(u,.11,.82)),4);
        pin("2-2",[mix(530,945,ease(ramp(u,0,.8))),289],[0,48]);
        pin("2-7",[mix(299,-36,ease(ramp(u,.11,.82))),379],[0,48]);
        break;
      case 11:
        advance("3-5",[[220,199],[263,190],[272,228],[297,275]],[-47,16],0,.74,teal);
        search([265,268],5,4,-.2);
        resistance([[271,250],[340,228],[364,279]]);
        pin("fighters",[344,259],[44,23]);
        tag("Jolan Park",[314,225],[45,-42]);
        tag("Railway station",[309,167],[0,-28]);
        break;
      case 12:
        traffic(highway.slice(5).reverse(),.08+.91*ease(ramp(u,.02,.94)),5,true);
        dot(project([781,281]),7,teal,white,2);
        tag("Entry checks",[781,281],[24,56]);
        tag("General Hospital",[169,305],[1,-38]);
        tag("Fallujah",[445,239],undefined,sand);
        break;
    }

    // Leave room for counters on small screens. These secondary map names
    // disappear first if a unit or callout needs the space.
    const names = [["Euphrates",119,273],["Jolan",277,234],["Askari",602,205],
      ["Nazal",378,421],["Shuhada",522,510],["Highway 10",429,307],
      ["Highway 11",838,429],["Baghdad →",910,256]];
    for (const [name,x,y] of names) {
      if (name==="Highway 10" && [0,5,6,7].includes(i)) continue;
      if (i===0 && name==="Highway 11") continue;
      if (w<500 && name!=="Euphrates" && name!=="Highway 10") continue;
      note(name,project([x,y]));
    }
  }
};
