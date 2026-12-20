(() => {
  "use strict";

  const cherbourg = [204, 80], carentan = [344, 227], bayeux = [547, 240];
  const caen = [675, 283], stLo = [402, 313], avranches = [303, 507];
  const mortain = [458, 522], falaise = [737, 413], argentan = [802, 478];
  const chambois = [851, 461], orne = [716, 255], drop = [333, 191];
  const beaches = [
    ["Utah", [422, 69], [369, 177], [349, 187]],
    ["Omaha", [505, 69], [480, 200], [475, 210]],
    ["Gold", [611, 89], [593, 212], [580, 234]],
    ["Juno", [659, 90], [642, 215], [635, 246]],
    ["Sword", [726, 104], [704, 226], [693, 246]]
  ];

  // The beach sector and the two peninsulas share a single coastline.
  const coast = [
    [-10,538],[56,531],[75,514],[102,523],[104,535],[130,542],[159,540],
    [183,546],[229,536],[296,506],[260,502],[234,485],[221,455],[202,438],
    [213,422],[208,392],[192,374],[203,358],[191,339],[195,307],[184,286],
    [166,245],[154,215],[138,210],[125,189],[136,163],[128,144],[101,117],
    [95,92],[75,77],[85,49],[115,56],[148,75],[174,84],cherbourg,[218,71],
    [241,77],[268,71],[297,74],[326,65],[319,95],[326,110],[314,118],
    [319,133],[345,155],[369,177],[381,195],[376,212],[405,193],[428,194],
    [451,191],[480,200],[529,207],[571,214],[593,212],[642,215],[660,212],
    [680,220],[704,226],[718,235],[740,229],[777,231],[829,212],[864,189],
    [895,178],[921,178],[948,171],[979,177],[1008,168],[1008,150],[951,158],
    [924,148],[907,155],[883,135],[874,125],[882,87],[909,51],[938,37],[976,11],[1008,-17]
  ];

  window.battle = Industrial.scene({
    folder: "normandy",
    phases: [["D-Day", 0], ["Inland", 3], ["Breakout", 6], ["Falaise", 9]],
    views: ["Follow action", "Whole map", "Landing beaches", "Cotentin", "Avranches", "Falaise pocket"],
    cameras: [[0,0,1000,660], [225,16,600,396], [48,0,540,356], [100,195,686,453], [487,274,510,337]],
    follow: [1,1,1,1,2,0,3,3,3,0,4,4],
    key: [["Allies", "#165c99"], ["Germany", "#b02f23"], ["Fighting", "#ffbe47"]],
    eventHints: { 0: "Night", 1: "Morning", 2: "Afternoon" },
    events: [
      ["6 Jun", "6 June 1944 · night", "Behind the beaches", "American paratroopers land behind Utah to secure roads off the beach. On the eastern flank, British glider troops seize bridges over the Caen Canal and the Orne.", "Airborne landings on both flanks"],
      ["6 Jun", "6 June · morning", "Five landing beaches", "The Americans go ashore at Utah and Omaha. German fire pins many troops down at Omaha. Farther east, the British land at Gold and Sword and the Canadians at Juno.", "First waves reach the coast"],
      ["6 Jun", "6 June · afternoon", "A gap near Sword", "The German 21st Panzer Division attacks north of Caen. Some troops reach the sea between Juno and Sword before withdrawing. The British fall short of Caen.", "Caen remains in German hands"],
      ["12 Jun", "12 June 1944", "Carentan links the landings", "The U.S. 101st Airborne Division takes Carentan. Roads through the town connect the forces from Utah with those coming west from Omaha.", "A continuous Allied beachhead"],
      ["18–27 Jun", "18–27 June", "Cut off Cherbourg", "American forces reach the west coast of the Cotentin Peninsula and turn north. They capture Cherbourg, but German demolition crews have wrecked its port.", "Repairs delay use of the port"],
      ["9–19 Jul", "9–19 July", "Two road junctions", "British and Canadian troops fight through Caen on both sides of the Orne. American troops push through the hedgerows and enter Saint-Lô on 18 July.", "Armor concentrated around Caen"],
      ["25 Jul", "25 July 1944", "Operation Cobra", "Bombers strike German positions west of Saint-Lô. U.S. First Army infantry open a gap for armored columns to drive through the hedgerow country.", "Breakthrough west of Saint-Lô"],
      ["30–31 Jul", "30–31 July", "The Avranches corridor", "American columns pass through Avranches. Beyond the town one road leads west into Brittany and another opens the way around the German southern flank.", "The road south opens"],
      ["7 Aug", "7 August 1944", "Counterattack at Mortain", "German tanks drive west from Mortain to cut the corridor. American troops hold key ground. Allied aircraft attack the German columns as the mist lifts.", "The corridor stays open"],
      ["8–13 Aug", "8–13 August", "Turning north", "U.S. Third Army troops drive north from Le Mans toward Argentan. From the opposite direction the First Canadian Army attacks toward Falaise.", "German retreat routes narrow"],
      ["16–18 Aug", "16–18 August", "An escape route", "Canadian troops take Falaise and push on to Trun. German columns stream east through the gap. U.S. First Army takes over the drive north from the Argentan sector.", "The gap runs through Chambois"],
      ["19–21 Aug", "19–21 August 1944", "Meeting at Chambois", "Polish and American troops meet at Chambois on 19 August. Fighting continues for two days as German troops try to break out. Many escape, leaving much of their equipment behind.", "The Falaise pocket closes"]
    ],
    units: {
      us101: ["101 Abn", "U.S. 101st Airborne Division", 3, "blue", "infantry"],
      uk6: ["6 Abn", "British 6th Airborne Division", 0, "blue", "infantry"],
      us1: ["US 1", "U.S. First Army", 6, "blue", "army"],
      uk2: ["UK 2", "British Second Army", 5, "blue", "army"],
      ca3: ["CA 3", "3rd Canadian Infantry Division", 1, "blue", "infantry"],
      us3: ["US 3", "U.S. Third Army", 9, "blue", "army"],
      ca1: ["CA 1", "First Canadian Army", 10, "blue", "army"],
      pl1: ["PL 1", "Polish 1st Armoured Division", 11, "blue", "tank"],
      de21: ["21 Pz", "German 21st Panzer Division", 2, "red", "tank"],
      de7: ["DE 7", "German Seventh Army", 8, "red", "army"]
    },
    terrain({sea, hill, river, town, rail, road, wood, line}) {
      hill([469,419],125,53,-20);
      hill([660,409],92,42,23);
      hill([863,429],40,19,21);
      hill([469,519],53,34,65);
      for (const [x,y,r] of [[226,142,31],[265,216,33],[478,255,30],[388,378,25],
        [423,436,41],[495,474,37],[536,353,50],[564,399,29],[620,551,58],[832,454,25],
        [920,430,44],[863,286,41],[696,517,40],[783,585,56],[126,594,47]]) {
        wood([x,y],r,r*.48,-25);
      }
      sea([...coast,[-25,-17]]);
      // Douve, Vire, Sée, Orne and Dives.
      river([[215,102],[235,132],[218,172],[251,193],[271,225],carentan,[378,207]],5);
      river([[476,431],[460,404],[418,385],[414,348],stLo,[406,275],[385,242],[391,206]],6);
      river([mortain,[419,509],[377,517],[335,502],avranches,[273,517]],5);
      river([[902,516],argentan,[720,486],[648,462],[617,421],[634,382],[625,349],caen,orne,[717,235]],6);
      river([[782,461],[807,412],[792,360],[739,311],[766,280],[768,230]],4);
      road([cherbourg,[311,183],carentan,[394,220],bayeux,caen,[765,297],[893,266],[1010,290]]);
      road([[169,197],[245,203],carentan,stLo,[463,416],mortain,[600,526],argentan,chambois,[1010,403]]);
      road([[248,226],[254,315],[266,345],avranches,[278,575],[301,674]]);
      road([[215,441],avranches,mortain,[426,666]]);
      road([[266,345],stLo,[472,281],bayeux]);
      road([caen,falaise,argentan,[831,670]]);
      road([falaise,[790,424],[836,441],chambois],3);
      rail([cherbourg,[301,149],carentan,[390,231],bayeux,caen,[780,289],[893,274],[1008,277]]);
      rail([[392,233],stLo,[350,358],[262,351],[286,449],avranches,[289,574]]);
      for (const [p,r] of [[cherbourg,15],[carentan,10],[stLo,15],[bayeux,12],[caen,22],
        [avranches,12],[mortain,8],[falaise,13],[argentan,12],[chambois,6],[[836,441],7],
        [[266,345],9],[[311,183],6],[[463,416],10],[[893,266],12]]) town(p,r);
      line([[173,74],[191,64],[211,66],[231,61]],"#594d3c",2.5,[12,3]);
      for (const [, , [x,y]] of beaches) {
        const dy = x === 369 ? 10 : 2;
        line([[x-12,y-dy],[x+12,y+dy]],"#f6d894",5);
      }
    },
    draw({i, f, u, t, still, view, line, area, arrow, label, note, unit, move, dot, burst, blue, red, gold, ramp, ease, blend}) {
      const ink = "#243b40", cream = "#fff0ca";
      const stage = (a,b) => still ? 1 : ease(ramp(u,a,b));
      function port(p) {
        const [x,y] = p;
        line([[x-14,y-12],[x-11,y-19],[x+10,y-15],[x+13,y-9]], ink, 4, [6,2]);
        line([[x-14,y-12],[x-11,y-19],[x+10,y-15],[x+13,y-9]], cream, 2, [6,2]);
        line([[x,y],[x,y-10]], ink, 3);
      }
      if (i <= 3) {
        for (const [j,[name,from,to,inland]] of beaches.entries()) {
          if (i < 2) {
            // Three landing craft stream down each approach lane.
            const progress = i === 0 ? f*.34 : .34+.66*stage(j < 2 ? 0 : .19, .85);
            line([from,to],cream,1.6,[5,5]);
            for (let n = -1; n <= 1; n++) {
              const [x,y] = blend(from,to,Math.max(0,progress-.1*Math.abs(n)));
              const dx = x+n*9, h = (to[0]-from[0])/(to[1]-from[1]);
              line([[dx-3-16*h,y-16],[dx,y],[dx+3-16*h,y-16]],"#fff9dcbe",1.7);
              area([[dx-2-4*h,y-4],[dx+2-4*h,y-4],[dx+2+4*h,y+4],[dx-2+4*h,y+4]],ink,cream,1);
            }
            if (j === 1) unit("us1",blend(from,to,progress),[-44,-14]);
            if (j === 2) unit("uk2",blend(from,to,progress),[-41,-16]);
            if (j === 3) unit("ca3",blend(from,to,progress),[38,-33]);
          }
          if (i > 0) {
            const a = i > 1 ? 1 : stage(j < 2 ? .46 : .65,1);
            arrow([to,inland],blue,a);
            if (i === 1 && (j === 1 || j === 4)) burst(inland, j === 1 ? 1 : .65);
          }
          label(name,to,[0,-30],gold);
        }
        if (!i) {
          move("us101",[[242,172],[306,179],drop],f,[-29,38]);
          move("uk6",[[777,65],[759,209],orne],f,[45,11]);
          label("Orne bridges",orne,[85,40]);
          label("Ste-Mère-Église",[311,183],[-43,-26]);
        } else {
          unit("uk6",orne,[51,21]);
          if (i === 3) {
            move("us101",[drop,[333,212],carentan],f,[-40,0]);
            move("us1",[[474,210],[392,220],[354,228]],f,[12,40]);
            port([573,214]);
            label("Mulberry B",[573,195],[0,-33]);
          } else unit("us101",drop,[-30,28]);
        }
        if (i === 2) {
          const counter = [[678,278],[677,249],[670,217]];
          const advance = still ? 1 : stage(0,.66)-.78*stage(.71,1);
          move("de21",counter,advance,[39,42]);
          unit("ca3",[636,252],[-40,22]);
          unit("uk2",[697,246],[63,-16]);
          burst([677,241]);
        } else unit("de21",[672,287],[43,14]);
        unit("de7",[433,255],[-15,14]);
      } else if (i === 4) {
        arrow([[332,200],[265,214],[158,210]],blue,stage(0,.39));
        move("us1",[[328,204],[248,182],[235,135],cherbourg],stage(.25,1),[49,-9]);
        arrow([[217,205],[170,156],[187,95]],blue,stage(.34,1));
        line([[168,209],[272,231],carentan,[391,248],[484,272]],blue,3,[8,4]);
        label("Cherbourg",cherbourg,[0,-38],gold);
        unit("de7",[414,284]);
        note("Cotentin",[165,134]);
      } else if (i === 5) {
        move("uk2",[[619,255],[646,263],caen,[693,301]],f,[46,-34]);
        move("ca3",[[655,252],[671,276],[676,306]],f,[-44,16]);
        move("us1",[[392,258],[410,282],stLo],f,[-51,0]);
        unit("de7",[370,338],[-45,18]);
        unit("de21",[715,303],[51,17]);
        burst(stLo);
        burst(caen);
        port([573,214]);
      } else if (i < 9) {
        const advance = [[345,293],[340,323],[324,353],[292,409],[288,466],avranches];
        if (i === 6) {
          for (let n=0; n<5; n++) {
            const target = [313+n*14,311+4*Math.sin(n)];
            line([[target[0]+18,217],target],"#33393499",1.5,[5,6]);
            if (!still && u<.7) dot(blend([target[0]+18,217],target,(t*.65+n/5)%1),3,gold,ink);
            if (u < .81 || still) burst(target,.77);
          }
          move("us1",advance.slice(0,3),stage(.32,1),[-48,-6]);
          unit("de7",[373,360],[42,28]);
        } else if (i === 7) {
          move("us1",advance.slice(2),f,[-48,-5]);
          move("de7",[[371,360],[406,392],[480,454]],f,[38,0]);
        } else {
          arrow(advance,blue);
          arrow([avranches,[287,572],[187,608]],blue);
          arrow([avranches,[294,563],[457,612],[697,643]],blue);
          move("de7",[[524,478],mortain,[403,508]],f,[44,-26]);
          unit("us1",[392,504],[-48,-15]);
          burst([421,508]);
        }
        unit("uk2",[674,323]);
        label("Avranches",avranches,[2,32],gold);
        label("Mortain",mortain,[20,31]);
        note("Bocage",[476,380]);
      } else {
        const trun = [836,441];
        if (i === 9) {
          move("us3",[[871,644],[824,569],[801,504]],f,[47,10]);
          move("ca1",[[680,316],[701,357],[726,386]],f,[-43,-22]);
          move("de7",[[462,515],[529,494],[587,457]],f,[6,42]);
          unit("uk2",[596,377]);
          label("From Le Mans",[857,619],[-73,0]);
        } else {
          const start = i === 10 ? 544+84*f : 628+115*f;
          area([[start,446],[start+43,410],[728,428],[824,454],[851,468],[789,469],[start+50,492]],"#a933232b",red,2,[5,6]);
          if (i === 10) {
            move("ca1",[[726,386],falaise,trun],f,[-26,-37]);
            move("de7",[[582,464],[713,451],[783,458]],f,[-35,26]);
            unit("us1",[797,504],[24,38]);
            arrow([[761,459],chambois,[956,432]],red,f);
          } else {
            unit("ca1",trun,[-48,-31]);
            move("pl1",[[826,395],[872,426],chambois],f,[52,-31]);
            move("us1",[[818,517],[843,488],chambois],f,[38,41]);
            unit("de7",[782,453],[-40,20],1-f);
            burst([847,450]);
          }
          label("Chambois",chambois,[69,4],gold);
          label("Trun",trun,[-12,-26]);
        }
        label("Falaise",falaise,[-52,-8]);
        label("Argentan",argentan,[-23,32]);
      }
      if (i <= 5) label("Carentan",carentan,[0,29]);
      if (i < 9) label("Saint-Lô",stLo,[45,0]);
      if (i !== 4) label("Caen",caen,[-46,8]);
      if (i <= 5) note("English Channel",[531,53]);
      if (i < 4) note("Bayeux",bayeux);
      if (view === 2 && i >= 4) {
        for (const [name,,p] of beaches) label(name,p,[0,-30]);
      }
    }
  });
})();
