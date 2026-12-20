(() => {
  "use strict";

  const city = [743,307], mill = [760,264], hilltop = [740,287];
  const kalach = [479,299], link = [540,330], airstrip = [658,282];
  const serafimovich = [246,56], kletskaya = [397,119], kotelnikovo = [406,584];
  const don = [[-8,29],[92,47],[148,30],[212,35],serafimovich,[297,70],[320,102],
    [355,123],kletskaya,[457,143],[504,174],[568,146],[585,153],[551,179],
    [529,182],[515,215],[497,223],[521,242],[502,268],[469,287],[466,311],
    [483,325],[456,346],[419,342],[370,383],[338,387],[322,425],[283,441],
    [257,480],[199,514],[175,566],[131,600],[47,617],[12,653],[-11,663]];
  const volga = [[688,-12],[741,53],[750,98],[807,151],[806,191],[787,243],
    [777,270],[761,304],[769,342],[793,378],[840,388],[884,430],[923,442],[1010,505]];
  const pocket = [[575,270],[610,233],[648,239],[698,223],[763,227],[769,253],
    [751,302],[753,334],[668,344],[623,326],[585,321]];
  const north = [[399,83],[386,166],[414,217],[476,261],[501,298],link];
  const south = [[787,472],[716,440],[671,396],[600,363],link];
  const tank = [[260,53],[248,124],[286,187],[372,244],[424,270],[466,295]];

  window.battle = Industrial.scene({
    folder: "stalingrad",
    phases: [["The Volga",0],["Uranus",3],["The pocket",6],["Surrender",9]],
    views: ["Follow action","Whole map","Riverfront","Kalach","Relief attempt"],
    cameras: [[0,0,1000,660],[553,163,346,228],[246,118,576,380],[170,144,776,512]],
    follow: [0,1,1,0,0,2,0,3,2,1,1,1],
    key: [["Soviets","#b02f23"],["Axis","#165c99"],["Fighting","#ffbe47"]],
    events: [
      ["23 Aug", "23 August 1942", "Tanks reach the Volga", "German tanks sweep east across the steppe and reach the Volga north of Stalingrad. German bombers set the city ablaze. Civilians crowd the river crossings.", "The northern approaches are cut"],
      ["14 Sep", "14 September 1942", "Across the river", "German troops push through central Stalingrad. Soviet reinforcements cross the Volga under fire to join the 62nd Army on the narrow strip of ground along the west bank.", "Ferries supply the defenders"],
      ["14–15 Oct", "14–15 October", "The tractor factory", "The German Sixth Army attacks the industrial district. Troops overrun the tractor factory and reach the river again, cutting Soviet positions along the bank into separate groups.", "Fighting moves through the factories"],
      ["19 Nov", "19 November 1942", "Operation Uranus", "From bridgeheads on the Don, Soviet forces break through the Romanian Third Army. Two armored columns turn southeast behind the Germans fighting in Stalingrad.", "The northern flank gives way"],
      ["20 Nov", "20 November", "South of the city", "Soviet troops attack through the lake district south of Stalingrad. The 4th Mechanized Corps breaks through the Romanian Fourth Army and heads northwest.", "A second thrust toward the Don"],
      ["22–23 Nov", "22–23 November", "The ring closes", "The Soviet 26th Tank Corps seizes the Don bridge at Kalach. East of the river, the 4th Tank Corps meets the 4th Mechanized Corps near Sovetsky, cutting off the Sixth Army.", "The last land route closes"],
      ["Late Nov", "Late November 1942", "Supply by air", "German transports fly fuel, food and ammunition into airfields inside the pocket. Bad weather, Soviet fire and a shortage of planes keep deliveries far below what the troops need.", "Pitomnik airfield inside the pocket"],
      ["12–23 Dec", "12–23 December", "Winter Storm", "German tanks drive northeast from Kotelnikovo to reopen a land route. They reach the Myshkova River, where Soviet reinforcements block the way. The Sixth Army stays in place.", "The relief attempt fails"],
      ["10–16 Jan", "10–16 January 1943", "Operation Ring", "The Soviet Don Front attacks from the west. German forces fall back toward the city. The loss of Pitomnik on 16 January takes away the main airfield inside the pocket.", "Supplies dwindle"],
      ["26 Jan", "26 January", "The pocket splits", "Soviet soldiers advancing from the west meet troops of the 62nd Army at Mamayev Kurgan. The Germans in the factory district lose contact with those in the city center.", "Two isolated groups remain"],
      ["31 Jan", "31 January", "Paulus surrenders", "The Soviet 64th Army surrounds the department store where Field Marshal Friedrich Paulus has his headquarters. Paulus falls into Soviet hands and the southern group surrenders.", "Fighting continues in the north"],
      ["2 Feb", "2 February 1943", "The last positions", "The remaining German troops in the northern factories surrender. More than five months after the first tanks reached the river, the battle for Stalingrad ends.", "The Red Army holds the city"]
    ],
    units: {
      su62: ["62 A","Soviet 62nd Army",1,"red","army"],
      su26: ["26 Tk","Soviet 26th Tank Corps, 5th Tank Army",3,"red","tank"],
      su4: ["4 Tk","Soviet 4th Tank Corps, 21st Army",5,"red","tank"],
      su4m: ["4 Mech","Soviet 4th Mechanized Corps, 51st Army",4,"red","tank"],
      su2: ["2 Gds","Soviet 2nd Guards Army",7,"red","army"],
      su64: ["64 A","Soviet 64th Army",10,"red","army"],
      de6: ["6 A","German Sixth Army",2,"blue","army"],
      de57: ["LVII Pz","German LVII Panzer Corps",7,"blue","tank"],
      ro3: ["RO 3","Romanian Third Army",3,"blue","army"],
      ro4: ["RO 4","Romanian Fourth Army",4,"blue","army"]
    },
    terrain({river, hill, lake, rail, road, wood, line, town, area}) {
      hill([453,185],94,35,14);
      hill([564,243],54,34,-32);
      hill([691,362],41,96,11);
      hill([346,174],67,29,48);
      hill([131,273],89,42,19);
      for (const [x,y] of [[110,35],[406,111],[568,164],[463,320],[241,468],[742,88],
        [805,216],[814,318],[829,365],[895,413],[637,475],[361,376]]) wood([x,y],29,10,-38);
      river(don,12);
      river([[72,-10],[118,111],[180,182],[191,214],[144,240],[159,315],[243,324],[307,373],[360,381]],5);
      river([[732,423],[650,418],[603,434],[556,432],[493,456],[460,445],[418,461],[364,414],[336,408]],5);
      river([[663,502],[603,491],[569,517],[499,501],[457,522],[386,514],[319,533],[253,493]],4);
      river([[787,145],[854,188],[835,257],[843,294],[817,334],[867,367],[957,408],[1012,416]],7);
      river(volga,22);
      lake([[766,376],[775,389],[769,401],[771,419],[763,422],[756,396]]);
      lake([[741,426],[755,438],[748,455],[749,464],[737,459],[733,445]]);
      lake([[717,471],[726,474],[733,489],[727,502],[717,494],[722,487]]);
      lake([[714,512],[731,516],[736,527],[732,539],[714,543],[719,534]]);
      road([[-5,350],[131,356],[251,314],[364,277],kalach,[610,293],city]);
      road([serafimovich,[224,113],[232,189],[311,236],[412,259],kalach],3);
      road([kletskaya,[468,150],[528,197],[579,244],[677,265],mill],3);
      road([city,[689,347],[654,444],[562,510],kotelnikovo,[226,674]],3);
      rail([[-8,416],[167,382],[272,363],[388,387],[463,341],link,[654,311],city]);
      rail([[267,666],kotelnikovo,[541,530],[578,467],[654,434],[714,379],[744,344],city,mill,[782,193],[744,138],[661,-7]]);
      for (const p of [kalach,link,serafimovich,kletskaya,kotelnikovo,[392,382],[233,191],[588,473]]) town(p,11);
      for (const p of [[751,280],[740,294],city,[746,327],[748,342]]) town(p,11);
      hill(hilltop,11,6,-45);
      // Long factory roofs distinguish the industrial district from the city center.
      for (let j=0; j<6; j++) {
        const x = 755-j*1.5, y = 250+j*5;
        area([[x,y],[x+13,y+3],[x+12,y+6],[x-1,y+3]],"#826455","#3d3931",.8);
        line([[x,y],[x+13,y+3]],"#fff4d5",.85);
      }
      line([[647,278],[669,286]],"#332e2e",5);
      line([[647,278],[669,286]],"#fff3c7",1,[4,3]);
    },
    draw({i, f, u, t, still, line, area, arrow, label, note, unit, move, dot, burst, blue, red, gold, ramp, blend}) {
      const cream = "#fff4d8", ink = "#2e3531";
      const reduced = pocket.map(p => blend(p, [731,294],.68));
      if (i >= 3) {
        area([[0,0],[1000,0],[1000,660],[0,660]], i >= 7 ? "#e1eef346" : "#e1eef326");
      }
      if (i < 3) {
        if (!i) {
          move("de6",[[465,198],[559,200],[689,195],[788,217]],f,[-14,-43]);
          unit("su62",[704,297],[54,40]);
          arrow([[459,550],[587,422],[709,344]],blue,f);
          label("Kalach",kalach,[-50,-8]);
        } else {
          // Ferries shuttle west, perpendicular to the two riverbanks.
          for (const [a,b] of [[[788,315],[750,315]],[[801,278],[768,276]]]) {
            line([a,b],red,1.8,[3,5]);
            const [x,y] = blend(a,b,still ? .5 : (t*.32+a[0]*.1)%1);
            area([[x-4,y],[x-1,y-2],[x+4,y-2],[x+4,y+2],[x-1,y+2]],red,cream,1);
          }
          if (i === 1) {
            move("de6",[[610,297],[688,291],[738,306]],f,[-28,-40]);
            arrow([[681,348],[742,329]],blue,f);
            unit("su62",[750,314],[50,25]);
          } else {
            move("de6",[[690,251],[731,263],mill],f,[-42,-19]);
            arrow([[714,284],[758,275]],blue,f);
            unit("su62",[765,282],[49,14]);
            burst(mill,.77);
          }
          label("Tractor factory",mill,[71,-33],i === 2 ? gold : ink);
          label("Mamayev Kurgan",hilltop,[-82,7]);
          note("Volga",[801,337]);
        }
        burst(city);
        burst([746,326],.73);
      } else if (i < 6) {
        line([[14,32],[227,94],[366,142],[522,158],[581,195],[773,209],[754,313],
          [705,357],[724,459],[676,526],[667,658]],ink,2,[6,6]);
        const advance = (a,b) => a+(b-a)*f;
        const progress = i === 3 ? advance(0,.35) : i === 4 ? advance(.35,.62) : advance(.62,1);
        move("su26",tank,progress,[-45,15]);
        move("su4",north,progress,[2,-43]);
        if (i > 3) move("su4m",south,i === 4 ? f*.53 : advance(.53,1),[15,40]);
        else unit("su4m",south[0]);
        if (i === 3) {
          unit("ro3",[302,122],[0,40],1-.55*f);
          burst([259,104]);
          burst([391,141]);
          label("Serafimovich",serafimovich,[-82,13]);
          label("Kletskaya",kletskaya,[59,-21]);
        }
        if (i < 5) {
          unit("ro4",[709,437],[-47,-12],i === 3 ? 1 : 1-.55*f);
          if (i === 4) burst([724,446]);
        } else {
          label("Sovetsky",link,[-45,32],gold);
          if (f > .64) area(pocket,"#165c992a",blue,2,[4,5]);
        }
        label("Kalach",kalach,[-39,20]);
      } else if (i < 9) {
        const shape = i === 8 ? pocket.map((p,j) => blend(p,reduced[j],f)) : pocket;
        area(shape,"#165c992e",blue,2.5,[5,4]);
        if (i === 6) {
          for (const [j,from] of [[0,[22,359]],[1,[105,473]]]) {
            line([from,airstrip],blue,2.3,[8,6]);
            const [x,y] = blend(from,airstrip,still ? .4+.29*j : (t*.19+j*.5)%1);
            const plane = [[16,0],[11,3],[4,3],[-2,16],[-5,16],[-3,3],[-11,2],[-14,6],
              [-16,6],[-15,0],[-16,-6],[-14,-6],[-11,-2],[-3,-3],[-5,-16],[-2,-16],[4,-3],[11,-3]];
            area(plane.map(([a,b]) => [x+a,y+b-a*.2]),blue,cream,1.3);
          }
          label("Pitomnik",airstrip,[-60,-32],gold);
        } else if (i === 7) {
          move("de57",[kotelnikovo,[515,513],[561,483],[599,437]],f,[-42,22]);
          move("su2",[[721,386],[657,399],[610,424]],f,[45,18]);
          burst([601,431]);
          label("Kotelnikovo",kotelnikovo,[-69,-10]);
          label("Myshkova", [556,432],[-55,-24]);
        } else {
          for (const p of [[530,245],[525,307],[612,370]]) arrow([p,airstrip],red,f);
          label("Pitomnik",airstrip,[-43,-31],gold);
          burst(airstrip);
        }
        label("Kalach",kalach,[-48,-9]);
      } else {
        const top = [[714,252],[755,240],[765,263],[756,279],[717,275]];
        const bottom = [[719,298],[745,295],[749,327],[721,330],[704,314]];
        if (i === 9) {
          area(reduced,"#165c993f",blue,2,[5,4]);
          arrow([[631,287],hilltop],red,f);
          move("su62",[[763,288],hilltop],f,[53,15]);
          label("Mamayev Kurgan",hilltop,[-30,-32],gold);
        } else {
          area(top,i === 11 && f > .78 ? "#b02f232d" : "#165c993f",i === 11 ? red : blue,2);
          if (i === 10) {
            area(bottom,"#165c993f",blue,2);
            move("su64",[[705,365],[723,336],city],f,[-40,35]);
            label("Department store",city,[82,12],gold);
          } else {
            move("su62",[[745,298],[752,276],mill],f,[47,19]);
            arrow([[697,250],[741,259]],red,f);
            dot(mill,7,red,cream,2);
          }
          label("Tractor factory",mill,[65,-28],i === 11 ? gold : ink);
        }
      }
      if (i >= 3 && i <= 8) {
        unit("de6",[701,288],[-14,-43]);
        unit("su62",[752,315],[45,9]);
      }
      if (i === 9 || i === 10) unit("de6",city,[-48,15],i === 10 ? 1-f : 1);
      if (i !== 10) label("Stalingrad",city,[0,31]);
      if (!i || (i >= 3 && i < 9)) {
        note("Don",[524,188]);
        note("Volga",[848,206]);
        note("Chir",[167,272]);
      }
    }
  });
})();
