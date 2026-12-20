window.battle = Industrial.scene({
  folder: "midway",
  sea: true,
  phases: [["The atoll", 0], ["Carrier strikes", 4], ["Last attacks", 8]],
  views: ["Follow action", "Whole map", "Midway Atoll", "Japanese carriers", "U.S. carriers", "Carrier battle"],
  cameras: [[0,0,1000,660], [346,287,557,368], [51,28,610,403], [475,0,525,347], [108,0,830,548]],
  follow: [0,0,1,0,4,2,4,4,4,0,3,3],
  key: [["U.S.", "#165c99"], ["Japan", "#b02f23"], ["Hits", "#ffbe47"]],
  events: [
    ["04:30", "4 June · 04:30", "Aircraft leave four decks", "Admiral Nagumo launches 108 aircraft against Midway. Northeast of the atoll, the U.S. carriers Enterprise, Hornet and Yorktown are waiting. Neither fleet can see the other.", "Japanese strike bound southeast"],
    ["05:30", "4 June · from 05:30", "A scout breaks silence", "A Catalina flying boat reports Japanese ships northwest of Midway. More reports follow. The defenders send their aircraft up before the incoming bombers can catch them on the ground.", "Patrol reports reach the carriers"],
    ["06:30", "4 June · about 06:30", "Over the airfield", "The Japanese formation bombs the base. Marine fighters suffer heavy losses, but the airfield on Eastern Island stays open. The Japanese strike leader calls for another attack.", "Midway can still launch aircraft"],
    ["07:00", "4 June · from 07:00", "Two attacks take shape", "Aircraft from Midway attack the Japanese fleet without scoring a hit. Far to the east, Enterprise and Hornet launch their own strike groups. Yorktown follows.", "The U.S. carriers commit"],
    ["09:30", "4 June · from about 09:30", "Torpedo planes go in low", "The American torpedo squadrons arrive separately. Japanese fighters and antiaircraft guns cut them down. None scores a hit. All fifteen planes of Hornet’s Torpedo Squadron 8 are lost.", "Three squadrons attack in turn"],
    ["10:22", "4 June · about 10:22", "Three carriers burn", "Dive bombers from Enterprise attack Kaga and Akagi. Almost simultaneously, Yorktown’s bombers hit Soryu. Fires spread through all three carriers. Hiryu escapes to the north.", "One Japanese flight deck remains"],
    ["Noon", "4 June · about noon", "Hiryu strikes back", "Hiryu’s dive bombers find Yorktown and score three hits. The carrier stops. Her crew puts out fires, repairs the flight deck and gets the ship moving again.", "Yorktown regains power"],
    ["14:30", "4 June · about 14:30", "A second blow", "Torpedo planes from Hiryu hit Yorktown twice. Her crew abandons ship. Meanwhile a Yorktown scout finds Hiryu and radios its position.", "The last Japanese carrier located"],
    ["17:00", "4 June · about 17:00", "The last carrier strike", "Enterprise launches dive bombers, some from Yorktown’s air group. They find Hiryu and set her ablaze. Neither fleet can bring its damaged carriers back into action.", "All four Japanese carriers disabled"],
    ["5 June", "5 June · morning", "The invasion is off", "By morning all four Japanese carriers have sunk or been scuttled. Japan gives up the landing and withdraws west. Farther east, Yorktown is still afloat.", "U.S. aircraft pursue the retreat"],
    ["6 June", "6 June · afternoon", "A submarine gets through", "A salvage crew has Yorktown under tow. The Japanese submarine I-168 slips past her escorts. Torpedoes hit the carrier and sink the destroyer Hammann alongside her.", "The tow ends"],
    ["7 June", "7 June · dawn", "Yorktown rolls over", "After a final night afloat, Yorktown capsizes and sinks. Enterprise and Hornet survive. The U.S. Navy has stopped the invasion and Japan has lost four fleet carriers.", "Midway remains in U.S. hands"]
  ],
  units: {
    enterprise: ["Enterprise", "USS Enterprise, Task Force 16, Rear Admiral Raymond Spruance", 8, "blue", "carrier"],
    hornet: ["Hornet", "USS Hornet, Task Force 16", 4, "blue", "carrier"],
    yorktown: ["Yorktown", "USS Yorktown, Task Force 17, Rear Admiral Frank Jack Fletcher", 7, "blue", "carrier"],
    patrol: ["Patrol", "U.S. Navy PBY Catalina patrol aircraft from Midway", 1, "blue", "air"],
    akagi: ["Akagi", "Akagi, Vice Admiral Chūichi Nagumo’s flagship, Carrier Division 1", 5, "red", "carrier"],
    kaga: ["Kaga", "Kaga, Carrier Division 1", 5, "red", "carrier"],
    soryu: ["Soryu", "Soryu, Carrier Division 2", 5, "red", "carrier"],
    hiryu: ["Hiryu", "Hiryu, Carrier Division 2, Rear Admiral Tamon Yamaguchi", 7, "red", "carrier"],
    i168: ["I-168", "Japanese submarine I-168, Lieutenant Commander Yahachi Tanabe", 10, "red", "ship"]
  },
  terrain({ land, area, line, town }) {
    // Enlarged reef, lagoon and the triangular runway layout on Eastern Island.
    const reef = [[533,579],[503,551],[506,513],[530,485],[576,476],[599,455],[635,454],[672,471],[698,480],[731,517],[743,548],[733,574],[704,586],[659,589],[608,575]];
    area(reef,"#8ed7c77d","#cdf4dc9f",11);
    line(reef,"#f9f4d1",2,[4,7]);
    land([[549,546],[570,537],[584,547],[602,563],[587,570],[562,566],[547,557]]);
    land([[641,534],[670,543],[700,564],[652,573],[635,561]]);
    land([[619,539],[627,536],[629,542],[621,544]]);
    town([568,555],11);
    const runways = [[644,541],[686,562],[643,566],[644,541]];
    line(runways,"#f4e4b9",6);
    line(runways,"#51565a",3.5);
    line(runways,"#f7edd2",.7,[2,2]);
  },
  draw(a) {
    const { ctx, point, i, f, u, t, k, still, blue, red, note, unit, label, dot, line, arrow, burst, ramp, blend } = a;
    const { vessel, wreck, salvo } = Fleet(a);
    const time = i + f;
    const atoll = [658,556];

    function flight(path, color, progress, single = false) {
      line(path,color + "ae",2,[6,6]);
      const p = arrow(path,color,progress,.9,3);
      // Routes steadily advance either east or west, even through a dogleg.
      const east = path.at(-1)[0] > path[0][0] ? 1 : -1;
      let leg = 1;
      while (leg < path.length - 1 && (p[0] - path[leg][0]) * east > 0) leg++;
      const [x,y] = point(path[leg-1]), [ex,ey] = point(path[leg]);
      ctx.save();
      ctx.translate(...point(p));
      ctx.rotate(Math.atan2(ex-x,y-ey));
      ctx.scale(k,k);
      const shape = [[0,-16],[2,-14],[3,-5],[16,-2],[16,2],[3,1],[2,10],[7,12],[7,14],[0,13],[-7,14],[-7,12],[-2,10],[-3,1],[-16,2],[-16,-2],[-3,-5],[-2,-14]];
      for (const n of single ? [0] : [-1,1,0]) {
        ctx.save();
        if (n) {
          ctx.translate(n*23,23);
          ctx.scale(.72,.72);
        }
        ctx.beginPath();
        for (const pt of shape) ctx.lineTo(...pt);
        ctx.closePath();
        ctx.lineWidth = 2.7;
        ctx.strokeStyle = "#fff9dd";
        ctx.fillStyle = color;
        ctx.stroke();
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
      return p;
    }
    function burning([x,y]) {
      for (let n = 0; n < 7; n++) {
        const d = ((still ? 0 : t * .42) + n/7) % 1;
        dot([x-d*36,y-d*51],5+11*d,"#25313c6b");
      }
      burst([x,y],.85);
    }
    function deck(id, x, y, offset, hit, sinks, color = red) {
      const hours = Math.min(time,hit);
      const jp = color === red;
      const p = [x + hours*(jp ? 13 : -12), y + hours*(jp ? 9 : 5)];
      if (time >= sinks) {
        wreck(p);
        if (i === 9 || id === "yorktown") label(window.battle.units[id][0],p,offset);
      } else {
        const alpha = Math.min(1,(sinks-time)*2);
        vessel(p,jp ? 125 : 247,color,"carrier",alpha,time < hit);
        unit(id,p,offset,alpha);
        if (time > hit && time < 9.1) burning(p);
      }
      return p;
    }
    const akagi = deck("akagi",247,177,[54,-27],5.66,9.57);
    const kaga = deck("kaga",123,215,[-60,18],5.6,9.28);
    const soryu = deck("soryu",232,296,[-31,50],5.74,9.32);
    const hiryu = deck("hiryu",143,72,[59,-19],8.77,9.88);
    const yorktown = deck("yorktown",784,215,[-20,54],7.58,11.76,blue);
    // The undamaged carriers pursue the retreat, leaving the salvage ships.
    const enterprise = i < 10 && deck("enterprise",844,86,[-48,-38],Infinity,Infinity,blue);
    const hornet = i < 10 && deck("hornet",934,155,[41,46],Infinity,Infinity,blue);

    if (i <= 2) {
      const incoming = [[203,223],[411,368],atoll];
      flight(incoming,red,time/3);
      if (i <= 1) {
        const scout = flight([atoll,[381,239],[286,146]],blue,Math.min(1,time * .65),true);
        unit("patrol",scout,[34,-39]);
        if (i === 1) {
          line([scout,yorktown],"#f7f5c9",2,[1,7]);
          dot(blend(scout,yorktown,f),4,"#fff2c6","#183347");
          flight([atoll,[387,421]],blue,f);
        }
      } else {
        flight([atoll,[570,423]],blue,f,true);
        if (f > .52) {
          burst([569,554]);
          burst(atoll);
        }
        label("Sand Island",[569,554],[-5,34]);
        label("Eastern Island",atoll,[36,39]);
      }
    }
    if (i === 3) {
      flight([[387,421],[239,329],kaga],blue,f);
      flight([enterprise,[536,269]],blue,f);
      flight([hornet,[600,333]],blue,ramp(u,.21,1));
      if (f > .5) burst([kaga[0]+29,kaga[1]+7],.7);
    }
    if (i === 4) {
      for (const [j,from,to] of [[0,[600,333],soryu],[1,[536,269],kaga],[2,yorktown,hiryu]]) {
        const progress = ramp(u,j*.28,j*.28+.43);
        if (!progress) continue;
        const target = [to[0]+48,to[1]+36];
        if (progress < 1) flight([from,target],blue,progress);
        else line([from,target],blue,1.8,[5,6]);
        if (progress > .7) burst(target,.8);
      }
    }
    if (i === 5) {
      for (const [j,from,to] of [[0,[105,405],kaga],[1,[192,442],akagi],[2,[581,332],soryu]]) {
        flight([from,to],blue,ramp(u,j*.1,.56+j*.08),true);
      }
    }
    if (i === 6 || i === 7) {
      const route = i === 6 ? [[480,84],yorktown] : [[542,290],yorktown];
      flight([hiryu,...route],red,ramp(u,0,.78));
      if (i === 6 && f > .61 && f < .92) burning(yorktown);
      if (i === 7) flight([yorktown,[431,206],hiryu],blue,f,true);
    }
    if (i === 8) flight([enterprise,[496,80],hiryu],blue,ramp(u,0,.75));
    if (i === 9) {
      const p = arrow([[266,371],[49,394]],red,f);
      vessel(p,264,red);
      label("Withdrawal",p,[0,38]);
    }
    if (i === 10) {
      const sub = blend([927,78],[817,183],f);
      vessel(sub,226,red,"boat");
      unit("i168",sub,[49,6]);
      vessel([yorktown[0]+14,yorktown[1]-15],247,blue,"boat",1-f,false);
      salvo(sub,yorktown,0,true);
    }
    if (i === 11 && f < .76) dot(yorktown,15+f*37,null,"#e3fffd",2);
    label("Midway Atoll",[623,501],i === 2 ? [102,-40] : [-59,-12]);
    note("North Pacific Ocean",[463,47]);
    note("To Pearl Harbor",[867,540]);
  }
});
